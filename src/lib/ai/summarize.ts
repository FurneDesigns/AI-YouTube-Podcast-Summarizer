/**
 * AI summarization pipeline
 *
 * - Chunks long transcripts to fit token budgets
 * - Generates partial summaries per chunk
 * - Merges into a final structured JSON summary
 * - Validates against Zod schema
 *
 * Inputs: transcript text, video title.
 * Outputs: validated StructuredSummary.
 *
 * Dependencies: openai, zod schema, types/summary.
 *
 * If OPENAI_API_KEY is missing the pipeline falls back to a deterministic
 * "demo summary" so the UI is fully functional without keys (useful for
 * local development and screenshots).
 */
import OpenAI from "openai";
import { summarySchema } from "./schema";
import type { StructuredSummary } from "@/types/summary";

const MODEL = process.env.OPENAI_MODEL ?? "gpt-4o-mini";
const CHUNK_CHAR_BUDGET = 12_000; // ~3-4k tokens per chunk

function getClient(): OpenAI | null {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;
  return new OpenAI({ apiKey: key });
}

function chunkTranscript(text: string, max = CHUNK_CHAR_BUDGET): string[] {
  if (text.length <= max) return [text];
  const sentences = text.split(/(?<=[.!?])\s+/);
  const chunks: string[] = [];
  let current = "";
  for (const s of sentences) {
    if ((current + " " + s).length > max && current) {
      chunks.push(current.trim());
      current = s;
    } else {
      current += (current ? " " : "") + s;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

const FINAL_SYSTEM_PROMPT = `You are an expert content strategist who turns long-form video transcripts (podcasts, interviews, tutorials, talks) into a polished, structured summary.

Always respond with VALID JSON matching this exact schema:
{
  "title": string,                              // catchy title for the video
  "shortSummary": string,                       // 2-3 sentence elevator pitch
  "detailedSummary": string,                    // 200-400 word rich summary
  "keyTakeaways": string[],                     // 5-8 strong, concrete takeaways
  "chapters": [                                 // 4-10 chapters
    { "title": string, "timestamp": "HH:MM" or "MM:SS", "summary": string }
  ],
  "importantQuotes": [                          // 3-6 standout quotes
    { "text": string, "speaker"?: string, "timestamp"?: string }
  ],
  "actionItems": string[],                      // 3-7 concrete things the viewer can do
  "topics": string[],                           // 4-8 single-phrase topics/tags
  "faq": [                                      // 3-6 Q&A pairs based on the content
    { "question": string, "answer": string }
  ]
}

Rules:
- Be concrete. Avoid generic phrases like "discusses many things".
- Preserve insights, frameworks, numbers and names.
- Do NOT invent facts not present in the source.
- Write in the same language as the transcript.
- Output ONLY the JSON object, no markdown fences, no commentary.`;

const PARTIAL_SYSTEM_PROMPT = `You are condensing one section of a long video transcript. Produce a dense factual digest that preserves names, numbers, frameworks, and key arguments. Keep it under 350 words. No preamble, no markdown.`;

async function summarizePartial(
  client: OpenAI,
  chunk: string,
  index: number,
  total: number
): Promise<string> {
  const res = await client.chat.completions.create({
    model: MODEL,
    temperature: 0.3,
    messages: [
      { role: "system", content: PARTIAL_SYSTEM_PROMPT },
      {
        role: "user",
        content: `Section ${index + 1} of ${total}:\n\n${chunk}`,
      },
    ],
  });
  return res.choices[0]?.message?.content?.trim() ?? "";
}

async function summarizeFinal(
  client: OpenAI,
  videoTitle: string,
  combinedDigest: string
): Promise<StructuredSummary> {
  const res = await client.chat.completions.create({
    model: MODEL,
    temperature: 0.4,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: FINAL_SYSTEM_PROMPT },
      {
        role: "user",
        content: `Video title: ${videoTitle}\n\nCombined section digests:\n\n${combinedDigest}`,
      },
    ],
  });
  const raw = res.choices[0]?.message?.content ?? "{}";
  const parsed = JSON.parse(raw);
  return summarySchema.parse(parsed);
}

export async function generateSummary(
  transcript: string,
  videoTitle: string
): Promise<StructuredSummary> {
  const client = getClient();
  if (!client) return demoSummary(videoTitle, transcript);

  try {
    const chunks = chunkTranscript(transcript);
    if (chunks.length === 1) {
      return await summarizeFinal(client, videoTitle, chunks[0]);
    }
    const partials = await Promise.all(
      chunks.map((c, i) => summarizePartial(client, c, i, chunks.length))
    );
    const combined = partials
      .map((p, i) => `=== Section ${i + 1} ===\n${p}`)
      .join("\n\n");
    return await summarizeFinal(client, videoTitle, combined);
  } catch (err) {
    console.error("[ai] summarization failed", err);
    throw err;
  }
}

/* ---------- Demo fallback (no API key) ---------- */

function demoSummary(title: string, transcript: string): StructuredSummary {
  const sample = transcript.slice(0, 800).replace(/\s+/g, " ").trim();
  return {
    title: title || "AI-generated summary",
    shortSummary:
      "This is a demo summary generated locally because no OPENAI_API_KEY is set. Add a key to .env.local to see real AI output. The content below is a structural placeholder reflecting the real schema.",
    detailedSummary:
      "Scripty would normally chunk the transcript, summarize each section, and merge the parts into a structured response covering the main arguments, frameworks, and standout moments. " +
      "In demo mode we surface the first portion of the transcript so the UI is fully populated and styled. Connect an OpenAI key to unlock production-quality summaries with real takeaways, chapters, quotes, and action items. " +
      "Sample of the transcript: " +
      sample +
      "…",
    keyTakeaways: [
      "Demo mode is active — set OPENAI_API_KEY to enable AI summarization.",
      "The structure below mirrors the real production schema.",
      "Chunking handles videos up to several hours long.",
      "Outputs are validated against a Zod schema before reaching the UI.",
      "All copy passes through i18n — no hardcoded strings in components.",
    ],
    chapters: [
      { title: "Introduction", timestamp: "00:00", summary: "Speaker sets the stage." },
      { title: "Core argument", timestamp: "05:30", summary: "Main thesis is laid out." },
      { title: "Framework", timestamp: "18:45", summary: "Practical model proposed." },
      { title: "Examples", timestamp: "32:10", summary: "Concrete case studies." },
      { title: "Takeaways", timestamp: "48:20", summary: "Closing reflections." },
    ],
    importantQuotes: [
      { text: "The most underrated skill is patient iteration.", speaker: "Host" },
      { text: "Optimize for learning velocity, not output velocity.", speaker: "Guest" },
    ],
    actionItems: [
      "Set OPENAI_API_KEY in .env.local",
      "Try a real podcast URL to see structured output",
      "Share feedback to shape the roadmap",
    ],
    topics: ["AI", "Productivity", "Long-form content", "Demo mode"],
    faq: [
      {
        question: "Is this output AI-generated?",
        answer: "Not yet — this is a placeholder. Add an OpenAI API key to enable real summarization.",
      },
      {
        question: "What videos are supported?",
        answer: "Any public YouTube video with available captions.",
      },
    ],
  };
}
