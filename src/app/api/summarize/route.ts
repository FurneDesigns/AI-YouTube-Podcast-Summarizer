/**
 * POST /api/summarize
 *
 * Pipeline:
 *   1. Parse + validate URL → videoId
 *   2. Fetch transcript (cap duration check happens here)
 *   3. If signed in: enforce plan usage allowance (RATE_LIMIT on overflow)
 *   4. Run AI summarization
 *   5. If signed in: record usage and persist saved summary
 *
 * Input body: { url: string }
 * Output: SummarizeResponse (success or structured error).
 *
 * Dependencies:
 * - lib/youtube/parse, lib/youtube/transcript
 * - lib/ai/summarize
 * - lib/auth/current-user, lib/auth/usage
 * - lib/db/store
 * - types/summary
 */
import { NextResponse } from "next/server";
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
  /** Optional usage context returned with RATE_LIMIT for the upgrade modal. */
  usage?: { usedSeconds: number; allowanceSeconds: number; plan: string };
}

function err(
  code: SummarizeError["error"],
  message: string,
  status = 400,
  extras: ErrExtras = {}
) {
  const body: SummarizeError & ErrExtras = { ok: false, error: code, message, ...extras };
  return NextResponse.json(body, { status });
}

export async function POST(req: Request) {
  let parsed: z.infer<typeof bodySchema>;
  try {
    parsed = bodySchema.parse(await req.json());
  } catch {
    return err("INVALID_URL", "Missing or invalid url field.");
  }

  const videoId = extractVideoId(parsed.url);
  if (!videoId) {
    return err("INVALID_URL", "That doesn't look like a valid YouTube URL.");
  }

  let transcript;
  try {
    transcript = await fetchTranscript(videoId);
  } catch (e) {
    if (e instanceof TranscriptUnavailableError) {
      return err(
        "TRANSCRIPT_NOT_AVAILABLE",
        "We couldn't find a transcript for this video.",
        404
      );
    }
    return err("UNKNOWN", "Failed to fetch transcript.", 500);
  }

  // Usage enforcement (only when authenticated).
  const user = await getCurrentUser();
  if (user) {
    if (!user.emailVerifiedAt) {
      return err(
        "EMAIL_NOT_VERIFIED",
        "Confirm your email before summarizing videos.",
        403
      );
    }
    const { allowed, snapshot } = await canSummarize(
      user.id,
      transcript.durationSeconds
    );
    if (!allowed) {
      return err(
        "RATE_LIMIT",
        "You've reached your plan's usage limit. Upgrade to summarize more.",
        402,
        {
          usage: {
            usedSeconds: snapshot.usedSeconds,
            allowanceSeconds: snapshot.plan.allowanceSeconds,
            plan: snapshot.plan.id,
          },
        }
      );
    }
  }

  const title = (await fetchVideoTitle(videoId)) ?? "Untitled video";

  let summary;
  try {
    summary = await generateSummary(transcript.text, title);
  } catch (e) {
    console.error("[summarize] AI failure", e);
    return err("AI_FAILURE", "The AI ran into a problem. Please try again.", 502);
  }

  const meta = {
    videoId,
    title,
    thumbnailUrl: thumbnailUrl(videoId),
    durationSeconds: transcript.durationSeconds,
  };

  // Persist usage + saved summary for authenticated users.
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
  return NextResponse.json(payload);
}
