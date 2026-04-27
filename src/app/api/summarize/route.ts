/**
 * POST /api/summarize
 *
 * Accepts a YouTube URL, extracts the video id, fetches the transcript,
 * runs the AI summarization pipeline and returns a structured summary.
 *
 * Input body: { url: string }
 * Output: SummarizeResponse (success or structured error).
 *
 * Dependencies:
 * - lib/youtube/parse, lib/youtube/transcript
 * - lib/ai/summarize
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
import type { SummarizeError, SummarizeSuccess } from "@/types/summary";

export const runtime = "nodejs";
export const maxDuration = 60;

const bodySchema = z.object({ url: z.string().min(1) });

function err(
  code: SummarizeError["error"],
  message: string,
  status = 400
) {
  const body: SummarizeError = { ok: false, error: code, message };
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

  const title = (await fetchVideoTitle(videoId)) ?? "Untitled video";

  let summary;
  try {
    summary = await generateSummary(transcript.text, title);
  } catch (e) {
    console.error("[summarize] AI failure", e);
    return err("AI_FAILURE", "The AI ran into a problem. Please try again.", 502);
  }

  const payload: SummarizeSuccess = {
    ok: true,
    meta: {
      videoId,
      title,
      thumbnailUrl: thumbnailUrl(videoId),
      durationSeconds: transcript.durationSeconds,
    },
    summary,
    transcript: transcript.text,
  };
  return NextResponse.json(payload);
}
