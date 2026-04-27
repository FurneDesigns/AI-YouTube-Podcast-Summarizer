/**
 * Utility helpers shared across the UI layer.
 *
 * - cn(): merge Tailwind class strings while resolving conflicts.
 *
 * Dependencies: clsx, tailwind-merge.
 */
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  return `${m}:${String(s).padStart(2, "0")}`;
}

/**
 * Split a long string into reading-friendly paragraphs.
 *
 * - Honours pre-existing double-newline breaks if present.
 * - Otherwise groups sentences (split on `.!?`) into chunks of `sentencesPer`.
 *
 * Used by the Summary and Transcript tabs to make walls of text readable.
 */
export function splitIntoParagraphs(text: string, sentencesPer = 3): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  if (/\n\s*\n/.test(trimmed)) {
    return trimmed
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);
  }
  const sentences = trimmed
    .split(/(?<=[.!?])\s+(?=[A-Z“"¿¡])/u)
    .map((s) => s.trim())
    .filter(Boolean);
  if (sentences.length <= sentencesPer) return [trimmed];

  const paragraphs: string[] = [];
  for (let i = 0; i < sentences.length; i += sentencesPer) {
    paragraphs.push(sentences.slice(i, i + sentencesPer).join(" "));
  }
  return paragraphs;
}

export function estimateReadingTimeSeconds(
  text: string,
  wordsPerMinute = 230
): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (!words) return 0;
  return Math.max(15, Math.round((words / wordsPerMinute) * 60));
}

export function wordCount(text: string | null | undefined): number {
  if (!text) return 0;
  return text.trim().split(/\s+/).filter(Boolean).length;
}
