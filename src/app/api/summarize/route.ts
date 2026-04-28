/**
 * POST /api/summarize
 *
 * Streams NDJSON so the client can react to progress (esp. the real
 * video duration) before the AI step finishes:
 *
 *   {"type":"duration","durationSeconds": 552}        ← emitted ASAP
 *   {"type":"result", ...SummarizeSuccess}            ← final
 *   {"type":"error",  error, message, usage?}         ← on failure
 *
 * Pipeline:
 *   1. Parse + validate URL → videoId
 *   2. Fetch transcript (cap duration check happens here)
 *   3. EMIT `duration` so the live UsageBar can recalibrate
 *   4. If signed in: enforce plan usage allowance (RATE_LIMIT on overflow)
 *   5. Run AI summarization
 *   6. If signed in: record usage and persist saved summary
 *   7. EMIT `result`
 *
 * Input body: { url: string }
 * Output: NDJSON stream of progress events.
 *
 * Dependencies:
 * - lib/youtube/parse, lib/youtube/transcript
 * - lib/ai/summarize
 * - lib/auth/current-user, lib/auth/usage
 * - lib/db/store
 * - types/summary
 */
import { z } from "zod";
import { extractVideoId, thumbnailUrl } from "@/lib/youtube/parse";
import {
  fetchTranscript,
  fetchVideoTitle,
  TranscriptUnavailableError,
} from "@/lib/youtube/transcript";
import { generateSummary, formatTranscript } from "@/lib/ai/summarize";
import { getCurrentUser } from "@/lib/auth/current-user";
import { canSummarize } from "@/lib/auth/usage";
import {
  getAnonUsage,
  recordAnonUsage,
  recordUsage,
  saveSummary,
} from "@/lib/db/store";
import type { SummarizeError, SummarizeSuccess } from "@/types/summary";

/** Hard cap for unauthenticated visitors. Server-enforced — clearing
 *  cookies / localStorage doesn't bypass it because we record per-IP. */
const ANON_DURATION_LIMIT_SECONDS = 45 * 60;

function getClientIp(req: Request): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  const xri = req.headers.get("x-real-ip");
  if (xri) return xri.trim();
  const cf = req.headers.get("cf-connecting-ip");
  if (cf) return cf.trim();
  return "0.0.0.0";
}

export const runtime = "nodejs";
// 300s — Vercel Pro max. Long podcasts (>2h) need extra headroom for
// transcript fetch + chunked summarization + final merge.
export const maxDuration = 300;

const bodySchema = z.object({ url: z.string().min(1) });

interface ErrExtras {
  usage?: {
    usedSeconds: number;
    allowanceSeconds: number;
    plan: string;
    /** Length of the video that triggered the limit. Lets the modal
     *  show how far over the user would have been. */
    requestedSeconds?: number;
  };
  /** Surfaced when an anonymous limit fires so the client modal can
   *  tell the user exactly which limit and why. */
  anonLimit?: {
    durationSeconds: number;
    limitSeconds: number;
    /** "duration" → video over the 45-min cap.
     *  "quota"    → already used the single free summary. */
    kind: "duration" | "quota";
  };
}

export async function POST(req: Request) {
  let parsed: z.infer<typeof bodySchema>;
  try {
    parsed = bodySchema.parse(await req.json());
  } catch {
    return jsonErr("INVALID_URL", "Missing or invalid url field.", 400);
  }

  const videoId = extractVideoId(parsed.url);
  if (!videoId) {
    return jsonErr("INVALID_URL", "That doesn't look like a valid YouTube URL.", 400);
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (obj: unknown) => {
        controller.enqueue(encoder.encode(JSON.stringify(obj) + "\n"));
      };
      const sendError = (
        code: SummarizeError["error"],
        message: string,
        extras: ErrExtras = {}
      ) => send({ type: "error", error: code, message, ...extras });

      try {
        let transcript;
        try {
          transcript = await fetchTranscript(videoId);
        } catch (e) {
          if (e instanceof TranscriptUnavailableError) {
            sendError(
              "TRANSCRIPT_NOT_AVAILABLE",
              "We couldn't find a transcript for this video."
            );
          } else {
            sendError("UNKNOWN", "Failed to fetch transcript.");
          }
          controller.close();
          return;
        }

        // Tell the client the real video length immediately so the
        // UsageBar can retarget its live climb without overshooting.
        send({ type: "duration", durationSeconds: transcript.durationSeconds });

        // Anonymous-visitor enforcement. Server-side checks that survive
        // the user clearing cookies / localStorage:
        //   - hard 45-min cap per video
        //   - one free summary per IP, ever
        // Both errors surface a dedicated client modal so the visitor
        // is nudged to sign up for the 2h/month free tier.
        const user = await getCurrentUser();
        if (!user) {
          if (transcript.durationSeconds > ANON_DURATION_LIMIT_SECONDS) {
            sendError(
              "ANON_DURATION_LIMIT",
              "This video is longer than the free 45-minute limit.",
              {
                anonLimit: {
                  durationSeconds: transcript.durationSeconds,
                  limitSeconds: ANON_DURATION_LIMIT_SECONDS,
                  kind: "duration",
                },
              }
            );
            controller.close();
            return;
          }
          const ip = getClientIp(req);
          const prior = await getAnonUsage(ip);
          if (prior) {
            sendError(
              "ANON_QUOTA",
              "You've already used your free summary. Create a free account to keep going.",
              {
                anonLimit: {
                  durationSeconds: transcript.durationSeconds,
                  limitSeconds: ANON_DURATION_LIMIT_SECONDS,
                  kind: "quota",
                },
              }
            );
            controller.close();
            return;
          }
          // First-time anon — record the IP BEFORE running the AI so
          // a parallel double-submit can't bypass the cap.
          try {
            await recordAnonUsage({
              ip,
              videoId,
              durationSeconds: transcript.durationSeconds,
              userAgent: req.headers.get("user-agent"),
              createdAt: Date.now(),
            });
          } catch (e) {
            console.warn("[summarize] anon usage record failed", e);
          }
        }

        // Usage enforcement (only when authenticated).
        if (user) {
          if (!user.emailVerifiedAt) {
            sendError(
              "EMAIL_NOT_VERIFIED",
              "Confirm your email before summarizing videos."
            );
            controller.close();
            return;
          }
          const { allowed, snapshot } = await canSummarize(
            user.id,
            transcript.durationSeconds
          );
          if (!allowed) {
            sendError(
              "RATE_LIMIT",
              "You've reached your plan's usage limit. Upgrade to summarize more.",
              {
                usage: {
                  usedSeconds: snapshot.usedSeconds,
                  allowanceSeconds: snapshot.plan.allowanceSeconds,
                  plan: snapshot.plan.id,
                  requestedSeconds: transcript.durationSeconds,
                },
              }
            );
            controller.close();
            return;
          }
        }

        const title = (await fetchVideoTitle(videoId)) ?? "Untitled video";

        // Run summary + transcript-formatting in parallel. The
        // formatter prettifies the raw lowercase transcript (proper
        // casing, punctuation, paragraph breaks, [Music] tag removal)
        // for the Transcript tab. It's a "best effort" pass — any
        // failure resolves to null and we fall back to the raw text.
        let summary;
        let displayTranscript = transcript.text;
        try {
          const [s, f] = await Promise.all([
            generateSummary(
              transcript.text,
              title,
              transcript.durationSeconds
            ),
            formatTranscript(transcript.text),
          ]);
          summary = s;
          if (f) displayTranscript = f;
        } catch (e) {
          console.error("[summarize] AI failure", e);
          sendError("AI_FAILURE", "The AI ran into a problem. Please try again.");
          controller.close();
          return;
        }

        const meta = {
          videoId,
          title,
          thumbnailUrl: thumbnailUrl(videoId),
          durationSeconds: transcript.durationSeconds,
        };

        let savedId: string | undefined;
        if (user) {
          try {
            await recordUsage({
              userId: user.id,
              videoId,
              durationSeconds: transcript.durationSeconds,
            });
            const saved = await saveSummary({
              userId: user.id,
              meta,
              summary,
              transcript: displayTranscript,
              segments: transcript.segments,
            });
            savedId = saved.id;
          } catch (e) {
            console.error("[summarize] persistence failure (non-fatal)", e);
          }
        }

        const payload: SummarizeSuccess = {
          ok: true,
          meta,
          summary,
          transcript: displayTranscript,
          segments: transcript.segments,
          id: savedId,
          language: summary.language,
          translations: {},
        };
        send({ type: "result", ...payload });
        controller.close();
      } catch (e) {
        console.error("[summarize] unexpected error", e);
        try {
          send({ type: "error", error: "UNKNOWN", message: "Unexpected error." });
        } catch {
          /* controller already closed */
        }
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}

function jsonErr(
  code: SummarizeError["error"],
  message: string,
  status: number,
  extras: ErrExtras = {}
) {
  const body: SummarizeError & ErrExtras = {
    ok: false,
    error: code,
    message,
    ...extras,
  };
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
