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
import { generateSummary } from "@/lib/ai/summarize";
import { getCurrentUser } from "@/lib/auth/current-user";
import { canSummarize } from "@/lib/auth/usage";
import { recordUsage, saveSummary } from "@/lib/db/store";
import type { SummarizeError, SummarizeSuccess } from "@/types/summary";

export const runtime = "nodejs";
export const maxDuration = 60;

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

        // Usage enforcement (only when authenticated).
        const user = await getCurrentUser();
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

        let summary;
        try {
          summary = await generateSummary(transcript.text, title);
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

        if (user) {
          try {
            await recordUsage({
              userId: user.id,
              videoId,
              durationSeconds: transcript.durationSeconds,
            });
            await saveSummary({
              userId: user.id,
              meta,
              summary,
              transcript: transcript.text,
            });
          } catch (e) {
            console.error("[summarize] persistence failure (non-fatal)", e);
          }
        }

        const payload: SummarizeSuccess = {
          ok: true,
          meta,
          summary,
          transcript: transcript.text,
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
