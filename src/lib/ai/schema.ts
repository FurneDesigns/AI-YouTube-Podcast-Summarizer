/**
 * Zod schemas for AI output
 *
 * Validates structured summary returned by the model before serving.
 *
 * Input: parsed JSON.
 * Output: typed StructuredSummary.
 *
 * Dependencies: zod.
 */
import { z } from "zod";

export const chapterSchema = z.object({
  title: z.string().min(1),
  timestamp: z.string().default("00:00"),
  summary: z.string().default(""),
});

export const quoteSchema = z.object({
  text: z.string().min(1),
  speaker: z.string().optional(),
  timestamp: z.string().optional(),
});

export const faqSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});

export const summarySchema = z.object({
  title: z.string().min(1),
  shortSummary: z.string().min(1),
  detailedSummary: z.string().min(1),
  keyTakeaways: z.array(z.string()).default([]),
  chapters: z.array(chapterSchema).default([]),
  importantQuotes: z.array(quoteSchema).default([]),
  actionItems: z.array(z.string()).default([]),
  topics: z.array(z.string()).default([]),
  faq: z.array(faqSchema).default([]),
});

export type ParsedSummary = z.infer<typeof summarySchema>;
