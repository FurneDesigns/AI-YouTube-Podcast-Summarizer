/**
 * Summary contract types
 *
 * Shape of structured AI output and API responses.
 *
 * Inputs: none (type-only).
 * Outputs: types used by API + UI.
 */

export interface Chapter {
  title: string;
  timestamp: string;
  summary: string;
}

export interface Quote {
  text: string;
  speaker?: string;
  timestamp?: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

/** A timestamped chunk of speech from the transcript fetcher.
 *  Used to render subtitle exports (SRT, VTT) and to power any
 *  future timestamp-aware UI (clickable timeline, etc). */
export interface TranscriptSegment {
  text: string;
  /** Seconds into the video where this segment starts. */
  offset: number;
  /** Length of this segment in seconds. */
  duration: number;
}

/** A single row of the "Timeline of highlights" table. */
export interface TimelineEntry {
  /** Approximate time stamp or range, e.g. "00:03 - 00:09" or "12:30". */
  timestamp: string;
  /** Short headline of what happens at that point in the video. */
  event: string;
  /** One-sentence elaboration with the relevant details. */
  details: string;
}

/** A topic with a nested list of bullet-point insights underneath. */
export interface KeyConcept {
  topic: string;
  points: string[];
}

/** Term/acronym → definition row. */
export interface Definition {
  term: string;
  definition: string;
}

export interface VideoMeta {
  videoId: string;
  title: string;
  thumbnailUrl: string;
  channel?: string;
  durationSeconds?: number;
}

/**
 * Fill in default values for the newer optional fields so summaries
 * persisted before the editorial-format upgrade don't crash the UI
 * or the export pipeline. Idempotent — already-normalized objects
 * pass through untouched.
 */
export function normalizeSummary(s: StructuredSummary): StructuredSummary {
  return {
    ...s,
    language: s.language ?? "en",
    professionalSummary: s.professionalSummary ?? "",
    detailedSummary: s.detailedSummary ?? "",
    keyTakeaways: s.keyTakeaways ?? [],
    chapters: s.chapters ?? [],
    importantQuotes: s.importantQuotes ?? [],
    actionItems: s.actionItems ?? [],
    topics: s.topics ?? [],
    faq: s.faq ?? [],
    timeline: s.timeline ?? [],
    keyConcepts: s.keyConcepts ?? [],
    definitions: s.definitions ?? [],
    conclusions: s.conclusions ?? [],
    keywords: s.keywords ?? [],
  };
}

export interface StructuredSummary {
  title: string;
  /** ISO 639-1 code of the source language detected by the AI
   *  (e.g. "en", "es"). Used by the translate UI to hide the source
   *  language from the target picker. Defaults to "en" on legacy rows. */
  language: string;
  /** 2-3 sentence elevator pitch (used in cards / OG previews). */
  shortSummary: string;
  /** Legacy long-form summary — kept for backwards compat. */
  detailedSummary: string;
  /** Editorial paragraph (~120 words) opening the structured report. */
  professionalSummary: string;
  keyTakeaways: string[];
  chapters: Chapter[];
  importantQuotes: Quote[];
  actionItems: string[];
  topics: string[];
  faq: FaqEntry[];
  /** Time-stamped sequence of events. Replaces "chapters" in the rich
   *  Summary tab. 5-12 entries depending on video length. */
  timeline: TimelineEntry[];
  /** Grouped key points: each has a topic with 2-6 sub-bullets. */
  keyConcepts: KeyConcept[];
  /** Definitions of acronyms / domain-specific terms surfaced in the
   *  source. Empty array is fine when the topic doesn't warrant any. */
  definitions: Definition[];
  /** Closing reflections / lessons. 3-7 punchy sentences. */
  conclusions: string[];
  /** Comma-separated keyword cloud at the end of the report. */
  keywords: string[];
}

/**
 * One cached translation: structured summary + transcript prose.
 * Keyed by ISO 639-1 language code in `Translations`.
 */
export interface SummaryTranslation {
  summary: StructuredSummary;
  transcript: string;
}

export type Translations = Record<string, SummaryTranslation>;

export interface SummarizeSuccess {
  ok: true;
  meta: VideoMeta;
  summary: StructuredSummary;
  transcript: string;
  /** Timestamped speech chunks from the transcript fetcher. Drives
   *  the Subtitles download (SRT / VTT / TXT). Optional — older
   *  saved summaries may not have them stored. */
  segments?: TranscriptSegment[];
  /** Persisted translations cache — present on saved summaries pulled
   *  from history. New summaries start with an empty record. */
  translations?: Translations;
  /** Echoed StructuredSummary.language so the client doesn't have to
   *  reach into summary just to find the source. */
  language?: string;
  /** DB id when the summary was saved. Allows the translate flow to
   *  persist new translations back to the saved row. */
  id?: string;
}

export type SummarizeErrorCode =
  | "INVALID_URL"
  | "TRANSCRIPT_NOT_AVAILABLE"
  | "AI_FAILURE"
  | "RATE_LIMIT"
  | "EMAIL_NOT_VERIFIED"
  /** Anonymous user already used their single free summary. */
  | "ANON_QUOTA"
  /** Anonymous user submitted a video over the 45-min cap. */
  | "ANON_DURATION_LIMIT"
  | "UNKNOWN";

export interface SummarizeError {
  ok: false;
  error: SummarizeErrorCode;
  message: string;
}

export type SummarizeResponse = SummarizeSuccess | SummarizeError;
