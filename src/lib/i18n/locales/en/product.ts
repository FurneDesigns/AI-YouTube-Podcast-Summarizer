/**
 * Product page (/product) strings.
 */
export const product: Record<string, string> = {
  /* Hero */
  "product.eyebrow": "Product",
  "product.number": "P · 01",
  "product.title.a": "How",
  "product.title.b": "Hubly",
  "product.title.c": "turns video into",
  "product.title.d": "structured insight.",
  "product.subtitle":
    "Six steps from URL to JSON. Each step is fast, validated and replaceable. Here’s the full picture.",

  /* Pipeline (P · 01 cards) */
  "product.pipeline.s1.title": "URL → videoId",
  "product.pipeline.s1.body":
    "We accept any YouTube URL form (watch, youtu.be, shorts, embed) and extract the videoId in milliseconds.",
  "product.pipeline.s2.title": "Transcript fetch",
  "product.pipeline.s2.body":
    "If captions are available we pull them directly. No transcript? We surface a clear error so you’re never left guessing.",
  "product.pipeline.s3.title": "Smart chunking",
  "product.pipeline.s3.body":
    "Long transcripts are split at sentence boundaries into ~12k-character chunks so we stay well within the model’s context.",
  "product.pipeline.s4.title": "Partial summaries",
  "product.pipeline.s4.body":
    "Each chunk gets a dense factual digest that preserves names, numbers, frameworks and arguments — no fluff.",
  "product.pipeline.s5.title": "Final merge",
  "product.pipeline.s5.body":
    "Digests are merged in a single JSON-mode call into a structured response — title, summary, chapters, quotes, action items, FAQ.",
  "product.pipeline.s6.title": "Validation",
  "product.pipeline.s6.body":
    "Every response is validated against a Zod schema before reaching the UI. No malformed AI output ever leaks through.",

  /* Output anatomy (P · 02) */
  "product.anatomy.eyebrow": "P · 02 — Output anatomy",
  "product.anatomy.title.a": "One",
  "product.anatomy.title.b": "predictable",
  "product.anatomy.title.c": "JSON shape.",

  "product.schema.title.hint": "Punchy title for the video",
  "product.schema.shortSummary.hint": "Two-to-three sentence elevator pitch",
  "product.schema.detailedSummary.hint": "200–400 word rich summary",
  "product.schema.keyTakeaways.hint": "Five-to-eight strong takeaways",
  "product.schema.chapters.hint": "Title, timestamp, summary",
  "product.schema.importantQuotes.hint": "Text + speaker + timestamp",
  "product.schema.actionItems.hint": "Concrete things to act on",
  "product.schema.topics.hint": "Single-phrase tags",
  "product.schema.faq.hint": "Q&A pairs grounded in the source",

  /* Features bento (P · 03) */
  "product.features.eyebrow": "P · 03 — Built for ergonomics",
  "product.features.title.a": "Small things that",
  "product.features.title.b": "add up",
  "product.features.title.c": ".",

  /* CTA strip */
  "product.cta.badge": "Ready in seconds",
  "product.cta.title.a": "Try it on a podcast you’ve been",
  "product.cta.title.b": "postponing.",
  "product.cta.body": "Free for the first two hours of video. No card needed.",
  "product.cta.button": "Try free",

  /* Signed-in shortcut on /ai-tools/youtube-video-summarizer.
   * Replaces the URL-paste hero for authenticated users — they get
   * the full workspace at /dashboard?tool=youtube-video-summarizer
   * (history, projects, save, translate). */
  "yt.signedin.eyebrow": "You're signed in",
  "yt.signedin.title.a": "Your workspace is",
  "yt.signedin.title.b": "ready",
  "yt.signedin.title.c": ".",
  "yt.signedin.subtitle":
    "Skip the demo input. Open the YouTube tool inside your dashboard to summarise, translate, save to a project and browse your history — all from one place.",
  "yt.signedin.cta": "Open the YouTube tool",
  "yt.signedin.hint": "Includes saved history · projects · translations",
};
