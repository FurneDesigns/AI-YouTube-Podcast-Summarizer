/**
 * Subtitle exporters
 *
 * Converts timestamped transcript segments into the most common
 * subtitle file formats:
 *
 *   - SRT (.srt)  — SubRip, supported by every video player ever made.
 *     Timecode format: HH:MM:SS,mmm.
 *   - VTT (.vtt)  — WebVTT, the modern web/HTML5 standard.
 *     Timecode format: HH:MM:SS.mmm.
 *   - TXT (.txt)  — plain text with [HH:MM:SS] prefixes per line.
 *     Useful when the player doesn't accept caption files.
 *
 * When no segments are available we fall back to a single-cue file
 * spanning the full duration, so the download always works (the user
 * just won't have per-line timing).
 *
 * Inputs: TranscriptSegment[] + plain transcript text + duration.
 * Outputs: { content, mime, extension }.
 */
import type {
  StructuredSummary,
  TranscriptSegment,
} from "@/types/summary";

export type SubtitleFormat = "srt" | "vtt" | "txt";

export interface SubtitleArtifact {
  content: string;
  mime: string;
  extension: string;
}

/** Where the cues we're rendering came from. Drives both the warning
 *  banner inside the Subtitles tab and the small note that exporters
 *  can prepend to the file. */
export type SubtitleSource = "captions" | "timeline" | "fallback";

interface ExportInput {
  segments?: TranscriptSegment[] | null;
  /** When `segments` is absent, we fall back to the AI timeline so
   *  the user still gets approximate subtitles. */
  timeline?: StructuredSummary["timeline"] | null;
  transcript: string;
  durationSeconds?: number;
}

export function exportSubtitles(
  fmt: SubtitleFormat,
  input: ExportInput
): SubtitleArtifact {
  const { cues, source } = buildCues(input);
  // When the cues come from the timeline we tag the file so a curious
  // user opening it in a player or a text editor sees the disclaimer.
  const banner =
    source === "timeline"
      ? "(Approximate timing — subtitles cover the full transcript with timestamps distributed proportionally across the video duration.)"
      : source === "fallback"
        ? "(No timed captions found — single-cue file generated from the transcript.)"
        : null;

  switch (fmt) {
    case "srt":
      return {
        content: toSrt(cues),
        mime: "application/x-subrip;charset=utf-8",
        extension: "srt",
      };
    case "vtt":
      return {
        content: toVtt(cues, banner),
        mime: "text/vtt;charset=utf-8",
        extension: "vtt",
      };
    case "txt":
      return {
        content: (banner ? `${banner}\n\n` : "") + toTxt(cues),
        mime: "text/plain;charset=utf-8",
        extension: "txt",
      };
  }
}

/** Public helper used by the Subtitles tab to mirror the same cue
 *  resolution as the exporters (so what you see is what you save). */
export function resolveSubtitleCues(input: ExportInput): {
  cues: { start: number; end: number; text: string }[];
  source: SubtitleSource;
} {
  return buildCues(input);
}

interface Cue {
  start: number; // seconds
  end: number;
  text: string;
}

/** Resolution order:
 *   1. Real timed segments from the transcript fetcher (frame-accurate).
 *   2. AI summary timeline (approximate — flagged as "timeline" source).
 *   3. Single-cue fallback covering the whole video.
 */
function buildCues({
  segments,
  timeline,
  transcript,
  durationSeconds,
}: ExportInput): { cues: Cue[]; source: SubtitleSource } {
  if (segments && segments.length > 0) {
    const cues = segments
      .filter((s) => s.text.trim().length > 0)
      .map((s) => ({
        start: Math.max(0, s.offset),
        end: Math.max(s.offset + 0.1, s.offset + (s.duration || 1)),
        text: s.text.trim(),
      }));
    if (cues.length > 0) return { cues, source: "captions" };
  }

  // No real captions, but we DO have a transcript: chunk the full
  // transcript into readable cues and distribute time proportionally
  // across the video duration. This guarantees full coverage — every
  // line of speech gets a subtitle, even if the timing is approximate.
  const transcriptCues = splitTranscriptIntoCues(transcript, durationSeconds);
  if (transcriptCues.length > 0) {
    return { cues: transcriptCues, source: "timeline" };
  }

  // Tertiary: fall back to the AI summary timeline (incomplete but
  // better than a single cue if the transcript is missing).
  if (timeline && timeline.length > 0) {
    const cues = timelineToCues(timeline, durationSeconds);
    if (cues.length > 0) return { cues, source: "timeline" };
  }

  // Last-resort: a single cue spanning the whole video.
  const end = durationSeconds && durationSeconds > 0 ? durationSeconds : 60;
  return {
    cues: [
      {
        start: 0,
        end,
        text: transcript.trim() || "(no transcript)",
      },
    ],
    source: "fallback",
  };
}

/** Chunk the full transcript into reasonable subtitle cues with
 *  proportionally-distributed approximate timestamps. Designed to
 *  produce complete subtitle coverage when timed captions aren't
 *  available — every line of speech is in the file, even if the
 *  exact timing is best-effort.
 *
 *  Heuristic:
 *   - Prefer sentence boundaries (.!?).
 *   - Group sentences into cues of ~12 words (sweet spot for SRT
 *     readability — 1-2 lines on screen).
 *   - Hard-cap at 18 words per cue: anything longer is split by
 *     word groups so subtitles don't blow past 2 lines.
 *   - Distribute the total `durationSeconds` across cues by word
 *     weight (more words → longer on-screen).
 *   - Robust to multi-hour transcripts: O(n) over words, no AI calls.
 */
function splitTranscriptIntoCues(
  text: string,
  durationSeconds?: number
): Cue[] {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return [];
  const total = durationSeconds && durationSeconds > 0 ? durationSeconds : null;

  const TARGET_WORDS = 12;
  const MAX_WORDS = 18;

  // Split on sentence punctuation followed by whitespace.
  const sentences = clean.split(/(?<=[.!?…])\s+/).filter(Boolean);
  const chunks: string[] = [];
  let buf: string[] = [];

  const flush = () => {
    if (buf.length === 0) return;
    chunks.push(buf.join(" "));
    buf = [];
  };

  for (const sentence of sentences) {
    const words = sentence.split(/\s+/).filter(Boolean);
    if (words.length === 0) continue;

    if (words.length > MAX_WORDS) {
      // Long sentence — break it into word-bound chunks so each cue
      // stays readable even mid-rant.
      flush();
      for (let i = 0; i < words.length; i += TARGET_WORDS) {
        chunks.push(words.slice(i, i + TARGET_WORDS).join(" "));
      }
      continue;
    }

    if (buf.length + words.length > MAX_WORDS) {
      flush();
      buf = words;
    } else {
      buf.push(...words);
    }

    if (buf.length >= TARGET_WORDS) flush();
  }
  flush();

  if (chunks.length === 0) return [];

  // Distribute time. When we have a real duration, weight each cue
  // by its word count. Otherwise assume ~2.6 words per second of
  // speech (typical podcast pace).
  const wordCounts = chunks.map(
    (c) => c.split(/\s+/).filter(Boolean).length
  );
  const totalWords = wordCounts.reduce((a, n) => a + n, 0);
  const duration = total ?? totalWords / 2.6;

  const cues: Cue[] = [];
  let cursor = 0;
  for (let i = 0; i < chunks.length; i++) {
    const portion = (wordCounts[i] / Math.max(1, totalWords)) * duration;
    const start = cursor;
    const end = Math.min(duration, cursor + portion);
    cues.push({
      start,
      end: Math.max(start + 0.5, end),
      text: chunks[i],
    });
    cursor = end;
  }
  return cues;
}

/** Parse a timestamp string like "00:03", "00:03 - 00:09" or
 *  "01:38 - 01:56". Returns seconds for both endpoints; `end` is
 *  null when the entry only specifies a single point in time. */
function parseTimestampRange(
  ts: string
): { start: number; end: number | null } {
  const cleaned = ts.replace(/\s+/g, " ").trim();
  const parts = cleaned.split(/\s*[-–—]\s*/);
  const start = parseTimestampToSeconds(parts[0] ?? "0");
  if (parts.length >= 2) {
    return { start, end: parseTimestampToSeconds(parts[1]) };
  }
  return { start, end: null };
}

function parseTimestampToSeconds(ts: string): number {
  const segs = ts.trim().split(":").map((p) => Number(p));
  if (segs.some(Number.isNaN)) return 0;
  if (segs.length === 3) return segs[0] * 3600 + segs[1] * 60 + segs[2];
  if (segs.length === 2) return segs[0] * 60 + segs[1];
  return segs[0] ?? 0;
}

function timelineToCues(
  timeline: NonNullable<ExportInput["timeline"]>,
  durationSeconds?: number
): Cue[] {
  // Sort by parsed start so out-of-order entries don't break the file.
  const parsed = timeline.map((row) => {
    const { start, end } = parseTimestampRange(row.timestamp);
    const text = row.details
      ? `${row.event} — ${row.details}`
      : row.event;
    return { start, end, text };
  });
  parsed.sort((a, b) => a.start - b.start);

  // Fill missing ends: a cue runs until the next cue starts (or the
  // video duration / start + 30s as a final guard).
  return parsed.map((c, i) => {
    const next = parsed[i + 1];
    const fallbackEnd =
      next?.start ?? durationSeconds ?? c.start + 30;
    return {
      start: c.start,
      end: c.end ?? Math.max(c.start + 1, fallbackEnd),
      text: c.text,
    };
  });
}

function pad(n: number, width = 2): string {
  return String(Math.floor(n)).padStart(width, "0");
}

function srtTimestamp(sec: number): string {
  const total = Math.max(0, sec);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = Math.floor(total % 60);
  const ms = Math.floor((total - Math.floor(total)) * 1000);
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(ms, 3)}`;
}

function vttTimestamp(sec: number): string {
  // Same digits as SRT but with a `.` instead of `,` for the ms.
  return srtTimestamp(sec).replace(",", ".");
}

function toSrt(cues: Cue[]): string {
  return cues
    .map((cue, i) => {
      const idx = i + 1;
      const time = `${srtTimestamp(cue.start)} --> ${srtTimestamp(cue.end)}`;
      return `${idx}\n${time}\n${cue.text}`;
    })
    .join("\n\n")
    .concat("\n");
}

function toVtt(cues: Cue[], banner?: string | null): string {
  const lines: string[] = ["WEBVTT", ""];
  if (banner) {
    // VTT comments must start with "NOTE" on their own line.
    lines.push("NOTE", banner, "");
  }
  cues.forEach((cue, i) => {
    lines.push(String(i + 1));
    lines.push(`${vttTimestamp(cue.start)} --> ${vttTimestamp(cue.end)}`);
    lines.push(cue.text);
    lines.push("");
  });
  return lines.join("\n");
}

function toTxt(cues: Cue[]): string {
  return cues
    .map((cue) => {
      const total = Math.max(0, cue.start);
      const h = Math.floor(total / 3600);
      const m = Math.floor((total % 3600) / 60);
      const s = Math.floor(total % 60);
      const stamp = h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
      return `[${stamp}] ${cue.text}`;
    })
    .join("\n");
}
