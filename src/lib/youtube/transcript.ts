/**
 * Transcript fetching
 *
 * Wraps the youtube-transcript library and returns plain text + duration.
 *
 * Input: videoId.
 * Output: { text, durationSeconds } or throws TranscriptUnavailableError.
 */
import { YoutubeTranscript } from "youtube-transcript";

export class TranscriptUnavailableError extends Error {
  constructor(message = "Transcript not available") {
    super(message);
    this.name = "TranscriptUnavailableError";
  }
}

export interface TranscriptResult {
  text: string;
  segments: { text: string; offset: number; duration: number }[];
  durationSeconds: number;
}

export async function fetchTranscript(videoId: string): Promise<TranscriptResult> {
  let raw: Awaited<ReturnType<typeof YoutubeTranscript.fetchTranscript>>;
  try {
    raw = await YoutubeTranscript.fetchTranscript(videoId);
  } catch (err) {
    throw new TranscriptUnavailableError(
      err instanceof Error ? err.message : "Failed to fetch transcript"
    );
  }
  if (!raw || raw.length === 0) {
    throw new TranscriptUnavailableError();
  }

  const segments = raw.map((s) => ({
    text: s.text,
    offset: typeof s.offset === "number" ? s.offset / 1000 : 0,
    duration: typeof s.duration === "number" ? s.duration / 1000 : 0,
  }));

  const last = segments[segments.length - 1];
  const durationSeconds = Math.round(last.offset + last.duration);
  const text = segments
    .map((s) => s.text)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

  return { text, segments, durationSeconds };
}

export async function fetchVideoTitle(videoId: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`,
      { next: { revalidate: 86400 } }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { title?: string };
    return data.title ?? null;
  } catch {
    return null;
  }
}
