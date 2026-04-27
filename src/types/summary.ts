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

export interface VideoMeta {
  videoId: string;
  title: string;
  thumbnailUrl: string;
  channel?: string;
  durationSeconds?: number;
}

export interface StructuredSummary {
  title: string;
  shortSummary: string;
  detailedSummary: string;
  keyTakeaways: string[];
  chapters: Chapter[];
  importantQuotes: Quote[];
  actionItems: string[];
  topics: string[];
  faq: FaqEntry[];
}

export interface SummarizeSuccess {
  ok: true;
  meta: VideoMeta;
  summary: StructuredSummary;
  transcript: string;
  language?: string;
}

export type SummarizeErrorCode =
  | "INVALID_URL"
  | "TRANSCRIPT_NOT_AVAILABLE"
  | "AI_FAILURE"
  | "RATE_LIMIT"
  | "EMAIL_NOT_VERIFIED"
  | "UNKNOWN";

export interface SummarizeError {
  ok: false;
  error: SummarizeErrorCode;
  message: string;
}

export type SummarizeResponse = SummarizeSuccess | SummarizeError;
