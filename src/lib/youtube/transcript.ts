/**
 * Transcript fetching
 *
 * YouTube aggressively blocks datacenter IPs, so any scraper that
 * works on a laptop will fail reliably on Vercel/Lambda/etc. We try
 * strategies in order, cheapest first:
 *
 *   1. `youtube-transcript` — scrapes the watch page. Fastest when
 *      it works (i.e. on residential IPs / locally). Free.
 *   2. `youtubei.js` getTranscript — talks to YouTube's internal
 *      InnerTube API. More resilient than scraping the page. Free.
 *   3. OpenAI Whisper (if OPENAI_API_KEY is set) — download the
 *      audio via youtubei.js and transcribe it. Works on videos
 *      with captions disabled when the deployment IP isn't already
 *      blocked from youtubei.js downloads. Costs ~$0.006/min and is
 *      subject to Whisper's 25 MB upload limit (~50 min of Opus).
 *   4. Supadata API (if SUPADATA_API_KEY is set) — managed third
 *      party service that returns transcripts from a residential IP
 *      pool. Reliable last-resort when everything direct is blocked.
 *      Costs against your Supadata quota.
 *
 * If all fail we throw `TranscriptUnavailableError`. A diagnostic
 * `[transcript] …` log line is emitted on every failure so the cause
 * is visible in production logs even though the user only sees the
 * "couldn't find a transcript" message.
 *
 * Inputs: videoId.
 * Outputs: { text, segments, durationSeconds }.
 *
 * Dependencies: youtube-transcript, youtubei.js, optional Supadata API,
 *               optional OpenAI Whisper.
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

/** Hard ceiling on each individual fetcher. Keeps a single hang from
 *  burning the whole maxDuration budget. */
const FETCHER_TIMEOUT_MS = 25_000;

function withTimeout<T>(p: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(
      () => reject(new Error(`${label} timed out after ${ms}ms`)),
      ms
    );
    p.then(
      (v) => {
        clearTimeout(timer);
        resolve(v);
      },
      (e) => {
        clearTimeout(timer);
        reject(e);
      }
    );
  });
}

/** Wrap a strategy so a `null` (empty result) is treated as a rejection
 *  for `Promise.any`, which only waits for the first non-empty success. */
async function nonEmpty(
  fn: () => Promise<TranscriptResult | null>,
  label: string
): Promise<TranscriptResult> {
  const r = await fn();
  if (!r) throw new Error(`${label} returned empty`);
  return r;
}

export async function fetchTranscript(videoId: string): Promise<TranscriptResult> {
  // ----- Strategies 1 & 2 in parallel -----
  // Both are direct YouTube paths and behave independently — youtube-transcript
  // scrapes the watch page, youtubei.js hits the InnerTube API. Racing them
  // shaves the cold path latency: we used to wait for #1 to fail (~1-2s) before
  // even starting #2. Promise.any resolves with the first non-empty result and
  // only rejects if BOTH fail.
  try {
    return await Promise.any([
      withTimeout(
        nonEmpty(() => fetchViaYoutubeTranscript(videoId), "youtube-transcript"),
        FETCHER_TIMEOUT_MS,
        "youtube-transcript"
      ),
      withTimeout(
        nonEmpty(() => fetchViaInnertube(videoId), "youtubei.js"),
        FETCHER_TIMEOUT_MS,
        "youtubei.js"
      ),
    ]);
  } catch (err) {
    // AggregateError when both rejected — log each cause for diagnostics.
    if (err instanceof AggregateError) {
      for (const cause of err.errors) {
        console.warn("[transcript] direct fetcher failed", {
          videoId,
          message: cause instanceof Error ? cause.message : String(cause),
        });
      }
    } else {
      console.warn("[transcript] direct fetchers failed", {
        videoId,
        message: err instanceof Error ? err.message : String(err),
      });
    }
  }

  // ----- Strategy 3: OpenAI Whisper (audio transcription) -----
  // Tried before Supadata because we already pay for OpenAI; Whisper
  // costs scale linearly per minute, but it's cheaper than burning
  // through a finite Supadata quota when the audio download works.
  if (process.env.OPENAI_API_KEY) {
    try {
      const fromWhisper = await withTimeout(
        fetchViaWhisper(videoId),
        FETCHER_TIMEOUT_MS * 4, // audio download + transcription is the slow path
        "whisper"
      );
      if (fromWhisper) return fromWhisper;
      console.warn("[transcript] whisper returned empty result", { videoId });
    } catch (err) {
      console.error("[transcript] whisper failed", {
        videoId,
        message: err instanceof Error ? err.message : String(err),
      });
    }
  }

  // ----- Strategy 4: Supadata API (last resort, when configured) -----
  // Reliable from cloud IPs even when YouTube blocks the deployment
  // entirely. Counts against the Supadata quota, so we only reach
  // this when every direct path failed.
  if (process.env.SUPADATA_API_KEY) {
    try {
      const fromSupadata = await withTimeout(
        fetchViaSupadata(videoId),
        FETCHER_TIMEOUT_MS,
        "supadata"
      );
      if (fromSupadata) return fromSupadata;
      console.warn("[transcript] supadata returned empty result", { videoId });
    } catch (err) {
      console.warn("[transcript] supadata failed", {
        videoId,
        message: err instanceof Error ? err.message : String(err),
      });
    }
  }

  throw new TranscriptUnavailableError(
    `No transcript available for ${videoId} (all fetchers failed).`
  );
}

/** Strategy 1 — youtube-transcript scrape. Refactored out so it can race
 *  against the InnerTube path with `Promise.any`. */
async function fetchViaYoutubeTranscript(
  videoId: string
): Promise<TranscriptResult | null> {
  const raw = await YoutubeTranscript.fetchTranscript(videoId);
  if (!raw || raw.length === 0) return null;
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
  if (!text) return null;
  return { text, segments, durationSeconds };
}

/**
 * Supadata API fetcher. Supadata is a third-party service that
 * proxies YouTube transcript requests through residential IPs, so
 * it works from Vercel/Lambda where direct scraping is blocked.
 *
 * Sign up at https://supadata.ai and set SUPADATA_API_KEY.
 * Free tier covers ~100 requests/month at time of writing.
 */
async function fetchViaSupadata(videoId: string): Promise<TranscriptResult | null> {
  const url = `https://api.supadata.ai/v1/youtube/transcript?videoId=${encodeURIComponent(videoId)}`;
  // AbortSignal.timeout cancels the underlying TCP connection too,
  // not just the JS promise — important so a stuck Supadata response
  // doesn't keep a Vercel socket open until maxDuration.
  const res = await fetch(url, {
    headers: {
      "x-api-key": process.env.SUPADATA_API_KEY!,
      Accept: "application/json",
    },
    cache: "no-store",
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`supadata HTTP ${res.status}: ${body.slice(0, 200)}`);
  }
  const data = (await res.json()) as {
    content?: Array<{
      text?: string;
      offset?: number; // ms
      duration?: number; // ms
    }>;
    lang?: string;
  };

  const raw = data.content ?? [];
  if (raw.length === 0) return null;

  const segments = raw.map((s) => {
    const offsetMs = typeof s.offset === "number" ? s.offset : 0;
    const durationMs = typeof s.duration === "number" ? s.duration : 0;
    return {
      text: s.text ?? "",
      offset: offsetMs / 1000,
      duration: durationMs / 1000,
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

/**
 * youtubei.js fallback. Loads the InnerTube client lazily so we don't
 * pay its (~hundreds of KB) cost on routes that never hit it.
 */
async function fetchViaInnertube(videoId: string): Promise<TranscriptResult | null> {
  // Dynamic import keeps the youtubei.js bundle out of the cold-start
  // path for unrelated routes.
  const { Innertube, Log } = await import("youtubei.js");
  // Silence the library's own [YOUTUBEJS][Text] noise. It logs
  // warnings whenever a YouTube text block has style/attachment
  // metadata it can't perfectly align (channel names with "and",
  // bidi text, etc.) — the parsed string is recovered fine, the
  // warning has no diagnostic value to us, and it pollutes prod
  // logs. Keep ERROR so genuine library failures still surface.
  try {
    Log.setLevel(Log.Level.ERROR);
  } catch {
    /* setLevel signature drift across versions — non-fatal. */
  }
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

/**
 * Whisper fallback. Streams the lowest-bitrate audio track of the
 * video via youtubei.js (which negotiates a googlevideo.com URL),
 * then sends it to OpenAI's audio.transcriptions endpoint.
 *
 * Whisper enforces a 25 MB file limit. We cap at ~24 MB and fail
 * fast if the audio is bigger — for very long podcasts the user
 * should configure SUPADATA_API_KEY (text-based, no length limit).
 */
async function fetchViaWhisper(videoId: string): Promise<TranscriptResult | null> {
  const { Innertube, Log } = await import("youtubei.js");
  // Same noise-silencing as the Innertube path above.
  try {
    Log.setLevel(Log.Level.ERROR);
  } catch {
    /* setLevel signature drift across versions — non-fatal. */
  }
  // download() needs the player to decipher signed URLs, so this
  // instance can't reuse the lightweight one above.
  const yt = await Innertube.create({ generate_session_locally: true });

  // YouTube's WEB client triggers "login required" / "age-restricted"
  // on Vercel IPs. The TV / mobile clients fall under different
  // bot-detection rules and almost always work without auth. We try
  // them in order of best audio-bitrate trade-off.
  const CLIENTS = [
    "IOS",
    "MWEB",
    "WEB_EMBEDDED",
    "TV_EMBEDDED",
    "ANDROID",
    "WEB",
  ] as const;
  let stream: ReadableStream<Uint8Array> | undefined;
  let lastErr: unknown;
  for (const client of CLIENTS) {
    try {
      stream = (await yt.download(videoId, {
        type: "audio",
        quality: "bestefficiency",
        format: "any",
        client,
      })) as ReadableStream<Uint8Array>;
      break;
    } catch (err) {
      lastErr = err;
      console.warn("[transcript] whisper download client failed", {
        videoId,
        client,
        message: err instanceof Error ? err.message : String(err),
      });
    }
  }
  if (!stream) {
    throw lastErr instanceof Error
      ? lastErr
      : new Error(`whisper download failed: ${String(lastErr)}`);
  }

  const MAX_BYTES = 24 * 1024 * 1024; // Whisper hard limit is 25 MB.
  const chunks: Uint8Array[] = [];
  let total = 0;
  for await (const chunk of stream as unknown as AsyncIterable<Uint8Array>) {
    total += chunk.byteLength;
    if (total > MAX_BYTES) {
      throw new Error(
        `audio exceeds Whisper's 25 MB limit (~${Math.round(total / 1e6)} MB). Configure SUPADATA_API_KEY for long videos.`
      );
    }
    chunks.push(chunk);
  }
  const audio = Buffer.concat(chunks);

  const form = new FormData();
  form.set(
    "file",
    new Blob([audio], { type: "audio/webm" }),
    `${videoId}.webm`
  );
  form.set("model", "whisper-1");
  form.set("response_format", "verbose_json");
  form.set("timestamp_granularities[]", "segment");

  const res = await fetch("https://api.openai.com/v1/audio/transcriptions", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY!}` },
    body: form,
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`whisper HTTP ${res.status}: ${body.slice(0, 200)}`);
  }
  const data = (await res.json()) as {
    text?: string;
    duration?: number;
    segments?: Array<{ text?: string; start?: number; end?: number }>;
  };

  const text = (data.text ?? "").replace(/\s+/g, " ").trim();
  if (!text) return null;

  const segments = (data.segments ?? []).map((s) => ({
    text: (s.text ?? "").trim(),
    offset: typeof s.start === "number" ? s.start : 0,
    duration:
      typeof s.start === "number" && typeof s.end === "number"
        ? Math.max(0, s.end - s.start)
        : 0,
  }));
  const durationSeconds =
    typeof data.duration === "number"
      ? Math.round(data.duration)
      : segments.length > 0
        ? Math.round(
            segments[segments.length - 1].offset +
              segments[segments.length - 1].duration
          )
        : 0;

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
