/**
 * POST /api/translate
 *
 * Translates a structured summary AND its transcript into a target
 * language using OpenAI. Long transcripts are translated in chunks
 * (sentence-bounded, ~6k char each) and reassembled.
 *
 * When `summaryId` is supplied AND the user owns that saved summary,
 * the translation is persisted to the `summaries.translations` jsonb
 * column so re-opening the summary later doesn't re-pay the cost.
 *
 * Input body:
 *   { summary, transcript, language, summaryId? }
 * Output:
 *   { ok: true, summary, transcript, language } | { ok: false, error }
 *
 * Dependencies: openai, lib/ai/schema, lib/db/store, lib/auth.
 */
import OpenAI from "openai";
import { z } from "zod";
import { summarySchema } from "@/lib/ai/schema";
import { findSummaryById, setSummaryTranslation } from "@/lib/db/store";
import { getCurrentUser } from "@/lib/auth/current-user";

export const runtime = "nodejs";
// 300s — Vercel Pro max. Translating a long-form summary can run
// multiple chunked OpenAI calls.
export const maxDuration = 300;

const SUPPORTED = [
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "pt", name: "Portuguese" },
  { code: "nl", name: "Dutch" },
  { code: "ja", name: "Japanese" },
  { code: "zh", name: "Chinese (Simplified)" },
  { code: "ko", name: "Korean" },
  { code: "ar", name: "Arabic" },
  { code: "ru", name: "Russian" },
] as const;

const TRANSCRIPT_CHUNK_CHARS = 6_000;

const bodySchema = z.object({
  summary: z.unknown(),
  transcript: z.string().default(""),
  language: z.string().min(2).max(8),
  summaryId: z.string().optional(),
});

function getClient(): OpenAI | null {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;
  return new OpenAI({ apiKey: key });
}

function languageName(code: string): string {
  return SUPPORTED.find((l) => l.code === code)?.name ?? code;
}

function err(error: string, status = 400, message?: string) {
  return Response.json({ ok: false, error, message }, { status });
}

const SUMMARY_SYSTEM_PROMPT = (language: string) =>
  `You are a professional translator. Translate every prose value of the JSON object below into ${language}.

Rules:
- Preserve the JSON STRUCTURE exactly: same keys, same array lengths, same field types.
- Translate the natural-language prose only — DO NOT translate timestamps (e.g. "00:03 - 00:09"), URL slugs, or proper nouns / brand names that wouldn't normally be translated (Hubly, Reddit, YouTube, model names, etc).
- Keep keywords and topics in idiomatic ${language}.
- Acronyms in "definitions" stay as their original term; only translate the "definition" field.
- Set the JSON's "language" field to the ISO 639-1 code that matches ${language}.
- Output ONLY the translated JSON object. No markdown fences, no commentary.`;

const TRANSCRIPT_SYSTEM_PROMPT = (language: string) =>
  `You are a professional translator. Translate the following transcript chunk into ${language}.

Rules:
- Preserve paragraph breaks and the natural flow of speech.
- Do NOT add commentary, headers or summaries — only the translated text.
- Proper nouns / brand names that wouldn't normally be translated stay as-is.
- Output ONLY the translated text. No markdown fences.`;

/** Sentence-bounded chunking so chunks never split mid-sentence. */
function chunkText(text: string, max = TRANSCRIPT_CHUNK_CHARS): string[] {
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

async function translateSummaryJson(
  client: OpenAI,
  summary: unknown,
  languageDisplayName: string,
  model: string
) {
  const res = await client.chat.completions.create({
    model,
    temperature: 0.2,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: SUMMARY_SYSTEM_PROMPT(languageDisplayName) },
      { role: "user", content: JSON.stringify(summary) },
    ],
  });
  const raw = res.choices[0]?.message?.content ?? "{}";
  return JSON.parse(raw);
}

async function translateTranscript(
  client: OpenAI,
  transcript: string,
  languageDisplayName: string,
  model: string
): Promise<string> {
  if (!transcript.trim()) return "";
  const chunks = chunkText(transcript);
  // Chunks are translated in parallel — keeps total latency close to
  // a single chunk's. OpenAI rate limits handle the burst gracefully
  // for the chunk counts we expect (typically 1-6).
  const translated = await Promise.all(
    chunks.map(async (chunk) => {
      const res = await client.chat.completions.create({
        model,
        temperature: 0.2,
        messages: [
          {
            role: "system",
            content: TRANSCRIPT_SYSTEM_PROMPT(languageDisplayName),
          },
          { role: "user", content: chunk },
        ],
      });
      return res.choices[0]?.message?.content?.trim() ?? "";
    })
  );
  return translated.join("\n\n");
}

export async function POST(req: Request) {
  let parsed: z.infer<typeof bodySchema>;
  try {
    parsed = bodySchema.parse(await req.json());
  } catch {
    return err("INVALID_BODY", 400, "Missing or invalid body fields.");
  }

  const inputSafe = summarySchema.safeParse(parsed.summary);
  if (!inputSafe.success) {
    return err("INVALID_SUMMARY", 400, "Summary failed validation.");
  }

  const client = getClient();
  if (!client) {
    return err("AI_NOT_CONFIGURED", 503, "OPENAI_API_KEY is not set.");
  }

  // Fast path: if a saved summary already has this translation cached,
  // return it without calling OpenAI.
  if (parsed.summaryId) {
    try {
      const user = await getCurrentUser();
      if (user) {
        const saved = await findSummaryById(parsed.summaryId);
        if (saved && saved.userId === user.id) {
          const cached = saved.translations?.[parsed.language];
          if (cached) {
            return Response.json({
              ok: true,
              summary: cached.summary,
              transcript: cached.transcript,
              language: parsed.language,
              cached: true,
            });
          }
        }
      }
    } catch (e) {
      console.warn("[translate] cache lookup failed (non-fatal)", e);
    }
  }

  const targetName = languageName(parsed.language);
  const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

  try {
    const [summaryJson, transcriptText] = await Promise.all([
      translateSummaryJson(client, parsed.summary, targetName, model),
      translateTranscript(client, parsed.transcript, targetName, model),
    ]);
    const validated = summarySchema.safeParse(summaryJson);
    if (!validated.success) {
      console.error(
        "[translate] schema validation failed",
        validated.error.issues
      );
      return err(
        "AI_BAD_OUTPUT",
        502,
        "Translation didn't match the expected shape."
      );
    }

    // Persist when authenticated + the summary belongs to the user.
    if (parsed.summaryId) {
      try {
        const user = await getCurrentUser();
        if (user) {
          const saved = await findSummaryById(parsed.summaryId);
          if (saved && saved.userId === user.id) {
            await setSummaryTranslation(
              parsed.summaryId,
              user.id,
              parsed.language,
              { summary: validated.data, transcript: transcriptText }
            );
          }
        }
      } catch (e) {
        console.warn(
          "[translate] persistence failed (returning translation anyway)",
          e
        );
      }
    }

    return Response.json({
      ok: true,
      summary: validated.data,
      transcript: transcriptText,
      language: parsed.language,
      cached: false,
    });
  } catch (e) {
    console.error("[translate] failed", e);
    return err(
      "AI_FAILURE",
      502,
      e instanceof Error ? e.message : "Unexpected translation error."
    );
  }
}

/** GET surfaces the supported language list so the client picker
 *  doesn't have to hardcode it. */
export function GET() {
  return Response.json({ languages: SUPPORTED });
}
