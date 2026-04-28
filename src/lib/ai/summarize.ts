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

/** Format `seconds` as `HH:MM:SS` (or `MM:SS` for sub-hour). Used to
 *  hand the model an explicit upper-bound timestamp so it can't
 *  hallucinate beyond the actual video length. */
function formatHms(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n: number) => n.toString().padStart(2, "0");
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
}

/** Pick reasonable counts for `timeline` and `chapters` given the
 *  video's duration. A 1-minute clip simply doesn't have 12 distinct
 *  highlights — the schema-default "5-12" range pushed the model to
 *  fabricate timestamps to fill it. We scale the floor and ceiling
 *  with duration. */
function densityForDuration(seconds: number): {
  timelineMin: number;
  timelineMax: number;
  chaptersMin: number;
  chaptersMax: number;
} {
  if (seconds < 120) {
    return { timelineMin: 2, timelineMax: 4, chaptersMin: 1, chaptersMax: 3 };
  }
  if (seconds < 600) {
    return { timelineMin: 3, timelineMax: 6, chaptersMin: 2, chaptersMax: 5 };
  }
  if (seconds < 1800) {
    return { timelineMin: 4, timelineMax: 8, chaptersMin: 3, chaptersMax: 6 };
  }
  if (seconds < 3600) {
    return { timelineMin: 5, timelineMax: 10, chaptersMin: 4, chaptersMax: 8 };
  }
  return { timelineMin: 6, timelineMax: 12, chaptersMin: 4, chaptersMax: 10 };
}

const FINAL_SYSTEM_PROMPT_BASE = `You are an expert editor who turns long-form video transcripts (podcasts, interviews, tutorials, talks, lectures) into a polished, structured editorial report.

Always respond with VALID JSON matching this exact schema:
{
  "title": string,                              // catchy title for the video
  "language": string,                           // ISO 639-1 code of the SOURCE transcript language ("en", "es", "fr"…). Detect from the transcript itself.
  "shortSummary": string,                       // 2-3 sentence elevator pitch (for cards / OG)
  "detailedSummary": string,                    // 200-400 word narrative summary (legacy field)
  "professionalSummary": string,                // 100-150 word editorial intro paragraph that opens the report. Identify the show / hosts / format and the central theme. Confident, neutral, no fluff.
  "keyTakeaways": string[],                     // 5-8 strong, concrete takeaways
  "timeline": [                                 // 5-12 time-stamped highlights (table rows)
    { "timestamp": "MM:SS" or "MM:SS - MM:SS" or "HH:MM:SS", "event": string, "details": string }
  ],
  "keyConcepts": [                              // 3-8 grouped insights — each topic has 2-6 sub-bullets
    { "topic": string, "points": string[] }
  ],
  "definitions": [                              // 0-8 acronyms / domain-specific terms used in the source
    { "term": string, "definition": string }
  ],
  "conclusions": string[],                      // 3-7 punchy closing reflections / lessons
  "keywords": string[],                         // 6-15 single-word or short keyword tags
  "chapters": [                                 // 4-10 chapters (kept for the legacy chapters tab)
    { "title": string, "timestamp": "HH:MM" or "MM:SS", "summary": string }
  ],
  "importantQuotes": [                          // 3-6 standout quotes
    { "text": string, "speaker"?: string, "timestamp"?: string }
  ],
  "actionItems": string[],                      // 3-7 concrete things the viewer can do (empty if pure entertainment)
  "topics": string[],                           // 4-8 single-phrase topic tags
  "faq": [                                      // 3-6 Q&A pairs grounded in the content
    { "question": string, "answer": string }
  ]
}

Rules:
- Be concrete. Avoid generic phrases like "discusses many things".
- Preserve insights, frameworks, numbers and names.
- Do NOT invent facts not present in the source. If the source has no acronyms, return an empty "definitions" array.
- The "timeline" is the spine of the report — it should read like a faithful chronological log of what was discussed.
- "keyConcepts" groups bullets under thematic headings; do not repeat the same point in multiple groups.
- Output ONLY the JSON object, no markdown fences, no commentary.`;

/** Build the final prompt with a hard language lock so the model can't
 *  drift to an unrelated language (we've seen GPT-4o-mini sometimes
 *  output Arabic/Chinese for English transcripts when the lock was
 *  only "same language as the source"). The `durationSeconds` lock
 *  prevents another failure mode: the model padding `timeline` and
 *  `chapters` with fabricated timestamps beyond the actual video
 *  length to meet the schema's count target. */
function finalSystemPrompt(
  languageCode: string,
  languageName: string,
  durationSeconds: number | null
): string {
  let durationBlock = "";
  if (durationSeconds && durationSeconds > 0) {
    const { timelineMin, timelineMax, chaptersMin, chaptersMax } =
      densityForDuration(durationSeconds);
    const upper = formatHms(durationSeconds);
    durationBlock = `

VIDEO DURATION — HARD LIMIT
The source video is exactly ${Math.floor(durationSeconds)} seconds long (final timestamp ${upper}).
Every "timestamp" you emit (in timeline[], chapters[], importantQuotes[].timestamp) MUST be ≤ ${upper}.
Do NOT invent moments after ${upper}. If the transcript ends earlier than expected, stop the timeline/chapters at the real ending — do not pad.
Aim for ${timelineMin}–${timelineMax} timeline entries and ${chaptersMin}–${chaptersMax} chapters appropriate to the duration; if the video genuinely doesn't have enough distinct moments, return fewer rather than fabricating.`;
  }

  return `${FINAL_SYSTEM_PROMPT_BASE}

OUTPUT LANGUAGE — NON-NEGOTIABLE
The transcript language has been detected as "${languageName}" (ISO: ${languageCode}).
Every prose value in the JSON (title, shortSummary, detailedSummary, professionalSummary, keyTakeaways[], timeline[].event/details, keyConcepts[].topic/points[], definitions[].definition, conclusions[], faq[].question/answer, importantQuotes[].text, actionItems[], topics[], keywords[]) MUST be written in ${languageName}.
Do NOT translate the source. Do NOT switch to any other language. Set the JSON's "language" field to exactly "${languageCode}".
If the transcript fragments look mixed, default to ${languageName}.${durationBlock}`;
}

function partialSystemPrompt(languageCode: string, languageName: string): string {
  return `You are condensing one section of a long video transcript. Produce a dense factual digest that preserves names, numbers, frameworks, and key arguments. Keep it under 350 words. No preamble, no markdown.

OUTPUT LANGUAGE: write your entire digest in ${languageName} (ISO: ${languageCode}). Do NOT translate. Do NOT switch languages.`;
}

/** Best-effort source-language detection.
 *
 *  Step 1: cheap Unicode-script sniff for non-Latin scripts (Arabic,
 *  Chinese, Japanese, Korean, Cyrillic, Hebrew, Devanagari) — those
 *  are unambiguous from character counts alone.
 *
 *  Step 2: if the sample is mostly Latin script, ask the model for
 *  the ISO 639-1 code. ~50 input tokens, ~3 output tokens — basically
 *  free.
 *
 *  Returns a 2-letter ISO 639-1 code, defaulting to "en". */
async function detectLanguage(
  client: OpenAI | null,
  transcript: string
): Promise<string> {
  const sample = transcript.slice(0, 1500);
  const sniff = sniffScript(sample);
  if (sniff) return sniff;

  if (!client) return "en";
  try {
    const res = await client.chat.completions.create({
      model: MODEL,
      temperature: 0,
      max_tokens: 4,
      messages: [
        {
          role: "system",
          content:
            'Reply with ONLY the ISO 639-1 code (two lowercase letters) for the dominant language of the user text. Examples: "en", "es", "fr", "pt", "de", "it", "nl", "ru", "ar", "ja", "zh", "ko". No punctuation, no quotes, no explanation.',
        },
        { role: "user", content: sample.slice(0, 600) },
      ],
    });
    const raw = res.choices[0]?.message?.content ?? "en";
    const code = raw.trim().toLowerCase().match(/[a-z]{2}/)?.[0] ?? "en";
    return code;
  } catch {
    return "en";
  }
}

/** Pure character-count heuristic. Returns a code only when one of
 *  the major non-Latin scripts dominates the sample. */
function sniffScript(text: string): string | null {
  const counts: Record<string, number> = {};
  for (const ch of text) {
    const cp = ch.codePointAt(0) ?? 0;
    if (cp >= 0x0600 && cp <= 0x06ff) counts.ar = (counts.ar ?? 0) + 1;
    else if (cp >= 0x0590 && cp <= 0x05ff)
      counts.he = (counts.he ?? 0) + 1;
    else if (cp >= 0x0400 && cp <= 0x04ff)
      counts.ru = (counts.ru ?? 0) + 1;
    else if (cp >= 0x4e00 && cp <= 0x9fff)
      counts.zh = (counts.zh ?? 0) + 1;
    else if (
      (cp >= 0x3040 && cp <= 0x309f) ||
      (cp >= 0x30a0 && cp <= 0x30ff)
    )
      counts.ja = (counts.ja ?? 0) + 1;
    else if (cp >= 0xac00 && cp <= 0xd7af)
      counts.ko = (counts.ko ?? 0) + 1;
    else if (cp >= 0x0900 && cp <= 0x097f)
      counts.hi = (counts.hi ?? 0) + 1;
  }
  const total = text.length || 1;
  for (const [code, n] of Object.entries(counts)) {
    if (n / total > 0.15) return code;
  }
  return null;
}

const LANG_NAMES: Record<string, string> = {
  en: "English",
  es: "Spanish",
  fr: "French",
  de: "German",
  it: "Italian",
  pt: "Portuguese",
  nl: "Dutch",
  ru: "Russian",
  ar: "Arabic",
  ja: "Japanese",
  zh: "Chinese",
  ko: "Korean",
  hi: "Hindi",
  he: "Hebrew",
  pl: "Polish",
  tr: "Turkish",
  sv: "Swedish",
  no: "Norwegian",
  da: "Danish",
  fi: "Finnish",
  el: "Greek",
  cs: "Czech",
  ro: "Romanian",
  hu: "Hungarian",
  uk: "Ukrainian",
  vi: "Vietnamese",
  id: "Indonesian",
  th: "Thai",
};

function languageName(code: string): string {
  return LANG_NAMES[code] ?? code.toUpperCase();
}

/* ---------- Transcript formatter ----------
 *
 * YouTube auto-captions arrive as one lowercase, mostly unpunctuated
 * blob — readable by an algorithm, painful to read as a human.
 * `formatTranscript()` runs the raw text through the model with a
 * STRICTLY-PRESERVING prompt: no words added, removed, paraphrased
 * or translated — only capitalisation, punctuation, paragraphing,
 * and "[Music]" / "[Applause]" tag removal. Long inputs are chunked
 * and processed in parallel. The function is total: any failure
 * (network, parse, missing API key) returns null and the caller
 * shows the raw transcript instead of failing the whole request.
 */
const FORMAT_SYSTEM_PROMPT = `You are a transcript formatter. Given an unstructured, lowercase, lightly-punctuated YouTube transcript, return the SAME text with:
- Proper capitalization for proper nouns, brand names (TypeScript, JavaScript, GitHub, IDE, AI…) and the start of every sentence.
- Sentence-ending punctuation (period, question mark, exclamation) where natural.
- Commas, dashes and quotes where they aid readability.
- Paragraph breaks (a blank line) every 3–6 sentences at natural topic shifts.
- Removal of bracketed audio annotations: "[Music]", "[Applause]", "[Laughter]", "[Crosstalk]" etc.

HARD RULES — NON-NEGOTIABLE
- Preserve every word verbatim and in the same order. Do NOT rewrite, summarise, paraphrase, condense, expand, translate or "improve" the wording.
- Do NOT invent content the user didn't say.
- Do NOT add headings, lists, markdown, code fences or commentary.
- Output ONLY the formatted transcript text.`;

async function formatChunk(client: OpenAI, chunk: string): Promise<string> {
  const res = await client.chat.completions.create({
    model: MODEL,
    temperature: 0.1, // minimal interpretation — we're not creative here
    messages: [
      { role: "system", content: FORMAT_SYSTEM_PROMPT },
      { role: "user", content: chunk },
    ],
  });
  return res.choices[0]?.message?.content?.trim() ?? chunk;
}

export async function formatTranscript(
  transcript: string
): Promise<string | null> {
  const client = getClient();
  if (!client) return null; // demo mode — caller keeps raw
  const trimmed = transcript.trim();
  if (!trimmed) return null;
  try {
    // Slightly smaller chunks than summarisation: formatter output is
    // ~the same length as input, so we cap input to leave model
    // headroom for the output tokens within a single completion.
    const chunks = chunkTranscript(trimmed, 10_000);
    const formatted = await Promise.all(
      chunks.map((c) => formatChunk(client, c))
    );
    const joined = formatted.map((p) => p.trim()).filter(Boolean).join("\n\n");
    return joined || null;
  } catch (err) {
    console.error("[ai] transcript format failed", err);
    return null; // caller falls back to raw — never fail the request
  }
}

async function summarizePartial(
  client: OpenAI,
  chunk: string,
  index: number,
  total: number,
  langCode: string,
  langName: string
): Promise<string> {
  const res = await client.chat.completions.create({
    model: MODEL,
    temperature: 0.3,
    messages: [
      { role: "system", content: partialSystemPrompt(langCode, langName) },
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
  combinedDigest: string,
  langCode: string,
  langName: string,
  durationSeconds: number | null
): Promise<StructuredSummary> {
  const res = await client.chat.completions.create({
    model: MODEL,
    temperature: 0.4,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: finalSystemPrompt(langCode, langName, durationSeconds),
      },
      {
        role: "user",
        content: `Video title: ${videoTitle}\n\nCombined section digests:\n\n${combinedDigest}`,
      },
    ],
  });
  const raw = res.choices[0]?.message?.content ?? "{}";
  const parsed = JSON.parse(raw);
  const validated = summarySchema.parse(parsed);
  // Authoritative override: trust our detection, not the model's guess.
  // Prevents a downstream "this video is in Arabic" mislabel even if
  // the model wrote half the strings in Arabic by accident.
  validated.language = langCode;
  // Belt-and-braces: even with the prompt lock, gpt-4o-mini occasionally
  // pads timeline/chapters past the real ending. Strip any entry whose
  // timestamp parses to a value beyond the video's actual length.
  if (durationSeconds && durationSeconds > 0) {
    const cap = durationSeconds + 5; // tiny tolerance for rounding
    validated.timeline = (validated.timeline ?? []).filter((t) =>
      timestampWithin(t.timestamp, cap)
    );
    validated.chapters = (validated.chapters ?? []).filter((c) =>
      timestampWithin(c.timestamp, cap)
    );
    validated.importantQuotes = (validated.importantQuotes ?? []).map((q) =>
      q.timestamp && !timestampWithin(q.timestamp, cap)
        ? { ...q, timestamp: undefined }
        : q
    );
  }
  return validated;
}

/** Parse a `MM:SS`, `HH:MM:SS` or `MM:SS - MM:SS` timestamp and check
 *  the *start* offset stays within `maxSeconds`. Tolerant of malformed
 *  input — when we can't parse it, we accept the entry rather than
 *  silently dropping content. */
function timestampWithin(raw: string, maxSeconds: number): boolean {
  const start = (raw.split(/\s*[-–]\s*/)[0] ?? "").trim();
  const parts = start.split(":").map((p) => Number.parseInt(p, 10));
  if (parts.some((n) => Number.isNaN(n))) return true;
  let seconds = 0;
  if (parts.length === 3) seconds = parts[0] * 3600 + parts[1] * 60 + parts[2];
  else if (parts.length === 2) seconds = parts[0] * 60 + parts[1];
  else if (parts.length === 1) seconds = parts[0];
  else return true;
  return seconds <= maxSeconds;
}

export async function generateSummary(
  transcript: string,
  videoTitle: string,
  durationSeconds?: number
): Promise<StructuredSummary> {
  const client = getClient();
  if (!client) return demoSummary(videoTitle, transcript);
  const duration = durationSeconds && durationSeconds > 0 ? durationSeconds : null;

  try {
    // Lock the output language up-front so chunk-level digests don't
    // drift into a different language than the final pass.
    const langCode = await detectLanguage(client, transcript);
    const langName = languageName(langCode);

    const chunks = chunkTranscript(transcript);
    if (chunks.length === 1) {
      return await summarizeFinal(
        client,
        videoTitle,
        chunks[0],
        langCode,
        langName,
        duration
      );
    }
    const partials = await Promise.all(
      chunks.map((c, i) =>
        summarizePartial(client, c, i, chunks.length, langCode, langName)
      )
    );
    const combined = partials
      .map((p, i) => `=== Section ${i + 1} ===\n${p}`)
      .join("\n\n");
    return await summarizeFinal(
      client,
      videoTitle,
      combined,
      langCode,
      langName,
      duration
    );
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
    language: "en",
    shortSummary:
      "This is a demo summary generated locally because no OPENAI_API_KEY is set. Add a key to .env.local to see real AI output. The content below is a structural placeholder reflecting the real schema.",
    detailedSummary:
      "Hubly would normally chunk the transcript, summarize each section, and merge the parts into a structured response covering the main arguments, frameworks, and standout moments. " +
      "In demo mode we surface the first portion of the transcript so the UI is fully populated and styled. Connect an OpenAI key to unlock production-quality summaries with real takeaways, chapters, quotes, and action items. " +
      "Sample of the transcript: " +
      sample +
      "…",
    professionalSummary:
      "Demo mode editorial introduction. With a real OPENAI_API_KEY this paragraph would frame the show, the hosts, the format and the central theme of the episode in a confident, neutral tone — the kind of intro a senior editor would write before the structured report.",
    keyTakeaways: [
      "Demo mode is active — set OPENAI_API_KEY to enable AI summarization.",
      "The structure below mirrors the real production schema.",
      "Chunking handles videos up to several hours long.",
      "Outputs are validated against a Zod schema before reaching the UI.",
      "All copy passes through i18n — no hardcoded strings in components.",
    ],
    timeline: [
      { timestamp: "00:00 - 00:05", event: "Cold open", details: "Hosts set the tone for the episode and tease what's coming." },
      { timestamp: "00:05 - 00:20", event: "Core thesis introduced", details: "The central argument is laid out plainly." },
      { timestamp: "00:20 - 00:45", event: "Framework explained", details: "A practical model is unpacked with examples." },
      { timestamp: "00:45 - 01:05", event: "Case studies", details: "Two concrete examples drive the point home." },
      { timestamp: "01:05 - 01:20", event: "Closing reflections", details: "Takeaways and a call to action." },
    ],
    keyConcepts: [
      {
        topic: "Editorial framing",
        points: [
          "Demo mode mirrors the production schema 1:1.",
          "All copy is i18n-bound — no hardcoded strings in components.",
        ],
      },
      {
        topic: "AI pipeline",
        points: [
          "Long transcripts are chunked at sentence boundaries.",
          "Each chunk is digested before the final structured pass.",
          "Output is validated with Zod before it reaches the UI.",
        ],
      },
    ],
    definitions: [
      { term: "OPENAI_API_KEY", definition: "Environment variable that unlocks real summarization." },
      { term: "i18n", definition: "Internationalization — the practice of decoupling display strings from code." },
    ],
    conclusions: [
      "Add OPENAI_API_KEY to .env.local to leave demo mode behind.",
      "The shape of the response is stable; only the content changes once a key is set.",
      "Saved summaries created in demo mode remain readable after switching to live AI.",
    ],
    keywords: ["AI", "summarization", "demo", "editorial", "i18n", "Hubly"],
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
