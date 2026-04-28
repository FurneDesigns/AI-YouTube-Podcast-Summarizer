/**
 * Home / landing page strings — hero, samples, stats band, every section
 * on the marketing page (compression viz, how it works, features, use
 * cases, testimonials, faq).
 */
export const home: Record<string, string> = {
  /* Hero */
  "hero.eyebrow": "Powered by frontier AI",
  "hero.title.line1": "Turn hours of video",
  "hero.title.line2": "into minutes of insight",
  "hero.title.line2.a": "into",
  "hero.title.line2.b": "minutes",
  "hero.title.line2.c": "of",
  "hero.title.line2.d": "insight.",
  "hero.subtitle":
    "Paste any YouTube URL — podcast, interview, tutorial, or talk — and get a structured summary, key takeaways, chapters, quotes and action items in seconds.",
  "hero.cta.start": "Paste a URL to begin",
  "hero.input.placeholder": "Paste a YouTube URL…",
  "hero.input.cta": "Summarize",
  "hero.trust": "Used by curious minds at Notion, Vercel, Stripe, Loom and more.",

  /* Sample chips */
  "samples.try": "Try a sample",
  "samples.podcast.label": "Podcast",
  "samples.podcast.title": "Best Life Advice",
  "samples.tutorial.label": "Tutorial",
  "samples.tutorial.title": "Build with Next.js",
  "samples.interview.label": "Interview",
  "samples.interview.title": "Steve Jobs · 1995",

  /* Hero stats band */
  "stats.in.label": "Hours of audio",
  "stats.in.value": "12,840",
  "stats.summaries.label": "Summaries shipped",
  "stats.summaries.value": "94,217",
  "stats.languages.label": "Languages",
  "stats.languages.value": "23",
  "stats.rating.label": "Avg rating",
  "stats.rating.value": "4.9",

  /* Hub spec — home-only signature section. Sells the multi-tool hub
   * (three meters · ten tools · twelve languages) — distinct from
   * CompressionViz, which lives on the YouTube tool page. */
  "section.spec.eyebrow": "How the hub works",
  "section.spec.number": "01",
  "section.spec.title.a": "One workspace.",
  "section.spec.title.b": "Three meters.",
  "section.spec.title.c": "No bucket wars.",
  "section.spec.subtitle":
    "Most AI bundles cram every tool into a single credits pool — so a podcast eats your essay budget. Hubly splits usage across three orthogonal meters: video minutes, text tokens, generated images. Pick a plan once; every tool draws from the right meter.",
  "section.spec.note": "One subscription. Three meters. Ten tools. Twelve languages.",

  "spec.meter.video.label": "Video meter",
  "spec.meter.video.unit": "minutes",
  "spec.meter.video.tools": "YouTube · podcasts · transcripts",
  "spec.meter.video.copy": "Burns proportionally to source duration. A 30-min interview costs the same as a 30-min lecture — runtime is the only knob.",

  "spec.meter.tokens.label": "Text meter",
  "spec.meter.tokens.unit": "tokens",
  "spec.meter.tokens.tools": "PDF · notes · outlines · research · writing",
  "spec.meter.tokens.copy": "Counts input + output tokens. A 4-page brief and a 40-page deck pull from the same bucket — proportional to the words actually moved.",

  "spec.meter.images.label": "Media meter",
  "spec.meter.images.unit": "images",
  "spec.meter.images.tools": "Generation · editing · upscaling",
  "spec.meter.images.copy": "Counts each generated asset. Iterate freely until you ship the keeper — no per-prompt surcharge once you're inside the plan.",

  "spec.tools.label": "Tools live or shipping",
  "spec.langs.label": "Output languages on day one",
  "spec.langs.value": "12",
  "spec.tools.value": "10",
  "spec.plans.label": "Plans, all on every tool",
  "spec.plans.value": "4",

  "spec.cycle.auto": "Auto-cycling plans · click any dot to hold",
  "spec.cycle.held":
    "Held · click any tier to compare, resumes in a few seconds",

  /* Compression visualization */
  "section.compression.eyebrow": "Compression",
  "section.compression.number": "01",
  "section.compression.title.a": "From",
  "section.compression.title.b": "two hours",
  "section.compression.title.c": "to a coffee break.",
  "section.compression.subtitle":
    "Long-form audio is rich — but slow. Hubly turns dense transcripts into structured insight you can actually skim.",
  "section.compression.in.label": "Input",
  "section.compression.out.label": "Output",
  "section.compression.in.value": "2h 14m",
  "section.compression.out.value": "47s read",
  "section.compression.note": "Lossless on insight, ruthless on filler.",
  "compression.chapters.intro": "Intro",
  "compression.chapters.framework": "Framework",
  "compression.chapters.case_study": "Case study",
  "compression.chapters.qa": "Q&A",
  "compression.chapters.closing": "Closing",
  "compression.input.note1": "raw transcript · 22,418 words",
  "compression.input.note2": "noise · filler · repetition",
  "compression.connector.compress": "compress",
  "compression.connector.ratio": "ratio · 168×",

  /* Live preview card on the hero */
  "preview.live_label": "Live preview · 02:14:08",
  "preview.status_ready": "ready",
  "preview.title.a": "How frameworks",
  "preview.title.b": "eat productivity",
  "preview.subtitle.a": "The guest argues that",
  "preview.subtitle.b": "learning velocity",
  "preview.subtitle.c":
    "beats output velocity — and shares the four-step loop they use with new hires.",
  "preview.chapters.intro": "Introduction",
  "preview.chapters.framework": "The framework",
  "preview.chapters.case_study": "Case study: scaling",
  "preview.chapters.closing": "Closing thoughts",
  "preview.topics.product": "Product",
  "preview.topics.strategy": "Strategy",
  "preview.topics.ai": "AI",
  "preview.topics.iteration": "Iteration",
  "preview.topics.frameworks": "Frameworks",
  "preview.badge_ai_native": "AI-native",
  "preview.footer": "Generated in 4.2s · 12 chapters · 8 takeaways",

  /* Hero stats band (full-width row under the hero) */
  "stats_band.in.tag": "Input",
  "stats_band.in.value": "2h 14m",
  "stats_band.in.label": "average podcast length",
  "stats_band.out.tag": "Output",
  "stats_band.out.value": "47s",
  "stats_band.out.label": "to read full summary",
  "stats_band.detected.tag": "Detected",
  "stats_band.detected.value": "12",
  "stats_band.detected.label": "chapters · 8 takeaways",

  /* CTA banner above the footer */
  "cta.eyebrow": "Ready · let’s compress",
  "cta.title.a": "Stop watching.",
  "cta.title.b": "Start",
  "cta.title.c": "knowing.",
  "cta.body":
    "Drop a YouTube URL. Get a structured, multilingual summary in seconds. Free for the first two hours — no credit card.",
  "cta.button": "Start free",
  "cta.button_logged": "Open dashboard",

  /* Usage strip on the home page */
  "usage_strip.signed_in_as": "Signed in as",

  /* How it works */
  "section.how.eyebrow": "How it works",
  "section.how.title": "From URL to insight in three steps",
  "section.how.title.prefix": "From URL to insight in",
  "section.how.title.accent": "three",
  "section.how.title.suffix": "steps",
  "section.how.s1.badge": "01 — Input",
  "section.how.s2.badge": "02 — Process",
  "section.how.s3.badge": "03 — Output",
  "section.how.s1.title": "Paste a link",
  "section.how.s1.body":
    "Drop any YouTube URL. We validate it, fetch metadata and prepare the transcript.",
  "section.how.s2.title": "AI processes the content",
  "section.how.s2.body":
    "Long transcripts are chunked, summarized progressively and merged into structured output.",
  "section.how.s3.title": "Read, copy, share",
  "section.how.s3.body":
    "Get a rich summary with chapters, quotes and action items. Export as Markdown.",

  /* Use cases */
  "section.usecases.eyebrow": "Use cases",
  "section.usecases.title": "Built for long-form content",
  "section.usecases.title.prefix": "Built for",
  "section.usecases.title.accent": "long-form",
  "section.usecases.title.suffix": "content",
  "section.usecases.podcasts.title": "Podcasts",
  "section.usecases.podcasts.body":
    "Catch up on 3-hour interviews in five minutes — without losing the nuance.",
  "section.usecases.tutorials.title": "Tutorials",
  "section.usecases.tutorials.body":
    "Extract step-by-step instructions, code references and chapter timestamps.",
  "section.usecases.interviews.title": "Interviews",
  "section.usecases.interviews.body":
    "Surface the strongest quotes and key arguments from each speaker.",
  "section.usecases.talks.title": "Talks & courses",
  "section.usecases.talks.body":
    "Turn lectures into study notes, FAQs and action items you can act on.",

  /* Features */
  "section.features.eyebrow": "Features",
  "section.features.title": "Everything you need to learn faster",
  "section.features.title.prefix": "Everything you need to",
  "section.features.title.accent": "learn faster.",
  "section.features.f1.title": "Structured JSON output",
  "section.features.f1.body":
    "Reliable schema with chapters, quotes, action items and FAQs.",
  "section.features.f2.title": "Smart chunking",
  "section.features.f2.body":
    "Handles 2-hour videos by summarizing progressively, then merging.",
  "section.features.f3.title": "Multilingual",
  "section.features.f3.body":
    "Built i18n-first. Summaries in your reader’s language.",
  "section.features.f4.title": "SEO & AI-ready",
  "section.features.f4.body":
    "Schema.org, sitemap, llms.txt — discoverable by humans and agents.",
  "section.features.f5.title": "Lightning fast",
  "section.features.f5.body":
    "Streamed responses, edge-friendly routes, no blocking UI.",
  "section.features.f6.title": "Privacy-aware",
  "section.features.f6.body":
    "We don’t store transcripts unless you explicitly save them.",

  /* FAQ */
  "section.faq.eyebrow": "FAQ",
  "section.faq.title": "Questions, answered",
  "section.faq.title.prefix": "Questions,",
  "section.faq.title.accent": "answered.",
  "section.faq.subtitle": "Short, direct, no marketing fluff.",
  "section.faq.q1": "Which videos are supported?",
  "section.faq.a1":
    "Any public YouTube video with captions available — auto-generated or human-made — including podcasts, interviews, tutorials and talks.",
  "section.faq.q2": "How long can the videos be?",
  "section.faq.a2":
    "We routinely handle 2-hour podcasts. Free tier covers up to 2 hours total; paid plans cover up to 100 hours per month.",
  "section.faq.q3": "Is my data stored?",
  "section.faq.a3":
    "Transcripts are processed in memory. We only persist summaries you explicitly save to your account.",
  "section.faq.q4": "Can I export the summary?",
  "section.faq.a4":
    "Yes — copy as Markdown or download the .md file. PDF and Notion export are on the roadmap.",
  "section.faq.q5": "What languages are supported?",
  "section.faq.a5":
    "The interface is available in English and Spanish. Summaries can be generated in the original language of the video.",

  /* Testimonials */
  "section.testimonials.eyebrow": "Notes from users",
  "section.testimonials.number": "04",
  "section.testimonials.title": "Built for people who actually press play.",
  "section.testimonials.title.prefix": "Built for people who",
  "section.testimonials.title.accent": "actually press play.",
  "t1.quote":
    "I cancelled three productivity apps. This is the only one I open every morning.",
  "t1.author": "Maya R.",
  "t1.role": "Product, Linear",
  "t2.quote":
    "Finally a summarizer that respects the source material. Quotes are real, takeaways aren’t fluffy.",
  "t2.author": "Daniel V.",
  "t2.role": "Researcher",
  "t3.quote":
    "Two-hour Lex episode → twelve chapters in 4 seconds. My commute is 200% more useful now.",
  "t3.author": "Nadia K.",
  "t3.role": "Eng. Manager, Stripe",
};
