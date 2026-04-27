/**
 * Transcript fetching
 *
 * YouTube aggressively blocks datacenter IPs, so the standard
 * `youtube-transcript` scraper that works on a laptop fails reliably
 * on Vercel/Lambda/etc. We try two strategies in order:
 *
 *   1. `youtube-transcript` — fastest, fewest dependencies. Works
 *      anywhere YouTube returns the watch page normally.
 *   2. `youtubei.js` — talks to YouTube's internal InnerTube API,
 *      which behaves much better from cloud IPs and gives us captions
 *      via the official-shaped path.
 *
 * If both fail we throw `TranscriptUnavailableError`. A diagnostic
 * `[transcript] …` log line is emitted on every failure so the cause
 * is visible in production logs even though the user only sees the
 * "couldn't find a transcript" message.
 *
 * Inputs: videoId.
 * Outputs: { text, segments, durationSeconds }.
 *
 * Dependencies: youtube-transcript, youtubei.js.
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
  // ----- Strategy 1: youtube-transcript -----
  try {
    const raw = await YoutubeTranscript.fetchTranscript(videoId);
    if (raw && raw.length > 0) {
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
      if (text) return { text, segments, durationSeconds };
    }
    console.warn("[transcript] youtube-transcript returned empty result", {
      videoId,
    });
  } catch (err) {
    console.warn("[transcript] youtube-transcript failed", {
      videoId,
      message: err instanceof Error ? err.message : String(err),
    });
  }

  // ----- Strategy 2: youtubei.js (InnerTube) -----
  try {
    const fromInnertube = await fetchViaInnertube(videoId);
    if (fromInnertube) return fromInnertube;
  } catch (err) {
    console.error("[transcript] youtubei.js failed", {
      videoId,
      message: err instanceof Error ? err.message : String(err),
    });
  }

  throw new TranscriptUnavailableError(
    `No transcript available for ${videoId} (both fetchers failed).`
  );
}

/**
 * youtubei.js fallback. Loads the InnerTube client lazily so we don't
 * pay its (~hundreds of KB) cost on routes that never hit it.
 */
async function fetchViaInnertube(videoId: string): Promise<TranscriptResult | null> {
  // Dynamic import keeps the youtubei.js bundle out of the cold-start
  // path for unrelated routes.
  const { Innertube } = await import("youtubei.js");
  const yt = await Innertube.create({
    // Default 'WEB' client; works server-side without auth.
    retrieve_player: false,
    generate_session_locally: true,
  });
  const info = await yt.getInfo(videoId);
  // getTranscript() throws when captions are disabled.
  let transcriptInfo: Awaited<ReturnType<typeof info.getTranscript>>;
  try {
    transcriptInfo = await info.getTranscript();
  } catch (err) {
    console.warn("[transcript] getTranscript() rejected", {
      videoId,
      message: err instanceof Error ? err.message : String(err),
    });
    return null;
  }

  // Initial segments live a few levels deep; runtime types from the
  // library are dynamic (the InnerTube schema isn't fully strict).
  const initialSegments =
    (transcriptInfo as unknown as {
      transcript?: {
        content?: {
          body?: {
            initial_segments?: Array<{
              start_ms: string | number;
              end_ms: string | number;
              snippet?: { text?: string } | null;
            }>;
          };
        };
      };
    }).transcript?.content?.body?.initial_segments ?? [];

  if (initialSegments.length === 0) return null;

  const segments = initialSegments.map((s) => {
    const startMs = Number(s.start_ms ?? 0);
    const endMs = Number(s.end_ms ?? 0);
    return {
      text: s.snippet?.text ?? "",
      offset: startMs / 1000,
      duration: Math.max(0, (endMs - startMs) / 1000),
    };
  });

  const last = segments[segments.length - 1];
  const durationSeconds = Math.round(last.offset + last.duration);
  const text = segments
    .map((s) => s.text)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

  if (!text) return null;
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
