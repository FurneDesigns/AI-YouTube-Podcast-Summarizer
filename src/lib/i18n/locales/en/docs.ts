/**
 * Docs page (/docs) strings.
 */
export const docs: Record<string, string> = {
  /* Hero */
  "docs.eyebrow": "Docs",
  "docs.number": "D · 01",
  "docs.title.a": "Build with",
  "docs.title.b": "Scripty",
  "docs.title.c": ".",
  "docs.subtitle":
    "One endpoint, one schema, no surprises. Everything you need to call the API or expose your own integration.",

  /* Sidebar */
  "docs.toc.heading": "On this page",
  "docs.toc.quickstart": "Quick start",
  "docs.toc.endpoint": "REST endpoint",
  "docs.toc.schema": "Output schema",
  "docs.toc.errors": "Error codes",
  "docs.toc.discovery": "AI discovery files",
  "docs.toc.limits": "Limits",

  "docs.try.title": "Try it live",
  "docs.try.body": "Drop a YouTube URL on the home page — no key needed.",
  "docs.try.cta": "Open summarizer",

  /* Section: Quick start */
  "docs.quickstart.title": "Quick start",
  "docs.quickstart.body.a": "The fastest way to get a structured summary is to",
  "docs.quickstart.body.link": "paste a URL on the home page",
  "docs.quickstart.body.b":
    ". If you’d rather call the API directly, send a",
  "docs.quickstart.body.c": "to",
  "docs.quickstart.body.d":
    "with a JSON body containing the YouTube URL.",

  /* Section: REST endpoint */
  "docs.endpoint.title": "REST endpoint",
  "docs.endpoint.body":
    "One endpoint covers the full pipeline (URL parsing, transcript fetch, chunking, AI summarization, validation).",
  "docs.endpoint.row.method": "Method",
  "docs.endpoint.row.path": "Path",
  "docs.endpoint.row.body_field": "Body",
  "docs.endpoint.row.response": "Response",
  "docs.endpoint.row.runtime": "Runtime",
  "docs.endpoint.row.maxduration": "Max duration",

  /* Section: Output schema */
  "docs.schema.title": "Output schema",
  "docs.schema.body":
    "On success the server returns a `SummarizeSuccess` payload validated against a Zod schema. The summary follows the same shape every time:",

  /* Section: Error codes */
  "docs.errors.title": "Error codes",
  "docs.errors.body":
    "Errors are always returned as JSON with an explicit `error` code and a human-readable message:",
  "docs.errors.row.invalid_url": "URL didn’t parse to a YouTube videoId",
  "docs.errors.row.no_transcript": "Captions are missing or disabled",
  "docs.errors.row.ai_failure": "Model call failed mid-pipeline",
  "docs.errors.row.rate_limit": "User exceeded their plan’s usage",
  "docs.errors.row.unknown": "Unexpected — please open a ticket",

  /* Section: Discovery */
  "docs.discovery.title": "AI discovery files",
  "docs.discovery.body":
    "Scripty exposes machine-readable manifests so other AI agents can discover the service. They live at the project root:",
  "docs.discovery.row.llms": "Plain-text capability description",
  "docs.discovery.row.profile": "Structured capability descriptor",
  "docs.discovery.row.knowledge": "How the pipeline works internally",
  "docs.discovery.row.services": "Public services + pricing tiers",

  /* Section: Limits */
  "docs.limits.title": "Limits",
  "docs.limits.l1": "Free: 2 hours total of video duration.",
  "docs.limits.l2": "Starter: 10 hours / month.",
  "docs.limits.l3": "Pro: 30 hours / month.",
  "docs.limits.l4": "Business: 100 hours / month.",
  "docs.limits.body.a": "Usage checks run",
  "docs.limits.body.b": "before",
  "docs.limits.body.c":
    "the AI call so you’re never charged for a request you couldn’t complete.",
};
