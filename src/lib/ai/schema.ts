/**
 * Zod schemas for AI output
 *
 * Validates structured summary returned by the model before serving.
 * New fields (professionalSummary, timeline, keyConcepts, definitions,
 * conclusions, keywords) carry sensible defaults so older saved
 * summaries continue to load without migration.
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

export const timelineSchema = z.object({
  timestamp: z.string().min(1),
  event: z.string().min(1),
  details: z.string().default(""),
});

export const keyConceptSchema = z.object({
  topic: z.string().min(1),
  points: z.array(z.string()).default([]),
});

export const definitionSchema = z.object({
  term: z.string().min(1),
  definition: z.string().min(1),
});

export const summarySchema = z.object({
  title: z.string().min(1),
  language: z.string().min(2).max(8).default("en"),
  shortSummary: z.string().min(1),
  detailedSummary: z.string().default(""),
  professionalSummary: z.string().default(""),
  keyTakeaways: z.array(z.string()).default([]),
  chapters: z.array(chapterSchema).default([]),
  importantQuotes: z.array(quoteSchema).default([]),
  actionItems: z.array(z.string()).default([]),
  topics: z.array(z.string()).default([]),
  faq: z.array(faqSchema).default([]),
  timeline: z.array(timelineSchema).default([]),
  keyConcepts: z.array(keyConceptSchema).default([]),
  definitions: z.array(definitionSchema).default([]),
  conclusions: z.array(z.string()).default([]),
  keywords: z.array(z.string()).default([]),
});

export type ParsedSummary = z.infer<typeof summarySchema>;
