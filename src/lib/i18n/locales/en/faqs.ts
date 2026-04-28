/**
 * /faqs page strings — comprehensive AI-tool-hub FAQ.
 *
 * Organized into six categories so the page reads as a knowledge base
 * rather than a scattered Q&A: General, Tools, Pricing & billing,
 * Account & data, Languages & translation, Tech & limits. Used both
 * for the visible accordion AND the FAQPage JSON-LD.
 */
export const faqs: Record<string, string> = {
  /* Hero */
  "faqs.eyebrow": "Frequently asked questions",
  "faqs.number": "F · 01",
  "faqs.title.a": "Every question,",
  "faqs.title.b": "answered",
  "faqs.title.c": ".",
  "faqs.subtitle":
    "What Hubly does, what it costs, what happens to your data and how the AI hub fits into your workflow. Short, direct, no marketing fluff.",
  "faqs.search.placeholder": "Search the FAQ…",
  "faqs.search.hint": "Press · to focus",
  "faqs.empty": "No questions match that search yet — try fewer words.",

  /* Category labels (also used by the side jump-nav) */
  "faqs.cat.general": "General",
  "faqs.cat.tools": "Tools & features",
  "faqs.cat.pricing": "Pricing & billing",
  "faqs.cat.account": "Account & data",
  "faqs.cat.languages": "Languages & translation",
  "faqs.cat.limits": "Limits & performance",

  /* General */
  "faqs.general.q1": "What is Hubly?",
  "faqs.general.a1":
    "Hubly is an editorial-first AI tool hub. One workspace, one plan and a growing collection of AI tools to summarize videos and podcasts, transcribe audio, generate notes, outlines, key points, research summaries, write drafts and create images.",
  "faqs.general.q2": "Who is it for?",
  "faqs.general.a2":
    "Curious people who consume long-form content and want it structured: makers, researchers, students, product managers, podcasters and writers. If you spend hours watching videos, reading PDFs or taking notes, Hubly compresses that work into minutes.",
  "faqs.general.q3": "Do I need to install anything?",
  "faqs.general.a3":
    "No. Hubly runs in the browser — no extension, no desktop app, no API key. Open a tool, paste your input, get a structured output.",
  "faqs.general.q4": "Is there a free tier?",
  "faqs.general.a4":
    "Yes. Anonymous visitors get one free 45-minute video to try the YouTube summarizer without signing up. Free accounts add a 2-hour lifetime cap of video minutes plus tokens and images for the rest of the toolkit.",
  "faqs.general.q5": "Why is it called Hubly?",
  "faqs.general.a5":
    "Because it's a hub — every AI tool you'd otherwise scatter across five tabs lives here, on the same plan, in the same workspace, with the same usage history.",

  /* Tools & features */
  "faqs.tools.q1": "Which tools are live today?",
  "faqs.tools.a1":
    "The YouTube Video Summarizer is fully live — paste any public YouTube URL and get a structured editorial summary with chapters, quotes, key concepts, action items, FAQ, definitions, conclusions and keywords. Translate to 12+ languages and export SRT/VTT/TXT subtitles.",
  "faqs.tools.q2": "What about the other tools?",
  "faqs.tools.a2":
    "Transcript generator, text and PDF summarizers, AI notes, key points extractor, content outline generator, research summary tool, AI writing assistant and AI media generator are progressively shipping. Each tool has a landing page with a waitlist signup.",
  "faqs.tools.q3": "What does the YouTube summary include?",
  "faqs.tools.a3":
    "Short and detailed summaries, key takeaways, chapters with timestamps, important quotes (with speaker when detected), action items, topics, FAQ, a chronological timeline, key concepts, definitions, conclusions and keywords.",
  "faqs.tools.q4": "Can I save my summaries?",
  "faqs.tools.a4":
    "Yes — saved summaries live in your dashboard with their full segmented transcript and any translations you generate. New summaries appear in your history without a page refresh.",
  "faqs.tools.q5": "Can I export the summary?",
  "faqs.tools.a5":
    "Yes. Copy any individual section as Markdown, download the full document, or export the transcript as SRT, VTT or TXT subtitles. PDF and Notion export are on the roadmap.",
  "faqs.tools.q6": "Does Hubly support podcasts?",
  "faqs.tools.a6":
    "Any podcast hosted on YouTube works today. The standalone Transcript Generator (coming soon) will accept direct audio uploads.",

  /* Pricing & billing */
  "faqs.pricing.q1": "How does pricing work?",
  "faqs.pricing.a1":
    "Every plan includes every tool. What scales is the volume — measured by three meters: video minutes (video + audio tools), tokens (text + knowledge tools) and images (the media generator).",
  "faqs.pricing.q2": "What do plans cost?",
  "faqs.pricing.a2":
    "Free €0 with a 2-hour lifetime cap. Starter €9/month with 10 video hours plus tokens and images. Pro €19/month with 30 hours — the recommended plan. Business €49/month with 100 hours.",
  "faqs.pricing.q3": "Can I cancel any time?",
  "faqs.pricing.a3":
    "Yes — cancel from the dashboard's Manage plan button. You keep access until the end of the current billing period; we don't retain anything when you leave.",
  "faqs.pricing.q4": "Is there a refund policy?",
  "faqs.pricing.a4":
    "If something is broken or you couldn't use what you paid for, write to hello@hubly.app within 14 days and we'll refund you. We'd rather refund a good-faith customer than argue.",
  "faqs.pricing.q5": "Are taxes included?",
  "faqs.pricing.a5":
    "Stripe handles taxes. EU customers see the right VAT for their country at checkout; non-EU customers see the listed price.",
  "faqs.pricing.q6": "Do you offer team or business pricing?",
  "faqs.pricing.a6":
    "The Business plan covers most teams. For larger volumes, custom integrations or invoiced billing, write to hello@hubly.app.",

  /* Account & data */
  "faqs.account.q1": "Do I need an account to try Hubly?",
  "faqs.account.a1":
    "No. The first video (up to 45 minutes) is free without an account. Sign up to save summaries, translate them and use the rest of the toolkit.",
  "faqs.account.q2": "How do I sign up?",
  "faqs.account.a2":
    "Email and a password — no SSO, no third-party tracking. Confirm via the magic link we send and you're in.",
  "faqs.account.q3": "Where is my data stored?",
  "faqs.account.a3":
    "Transcripts are processed in memory by default — we don't keep them. When you choose to save a summary, we persist the structured output, the segmented transcript and any translations you generate, in a Postgres database hosted in the EU.",
  "faqs.account.q4": "Can I delete my account?",
  "faqs.account.a4":
    "Yes — from the dashboard or by emailing hello@hubly.app. Deleting your account removes every saved summary, transcript, translation and billing record we hold for you.",
  "faqs.account.q5": "Do you train AI models on my content?",
  "faqs.account.a5":
    "No. We don't train any models on user inputs or saved summaries. AI calls are stateless — they go to the model and come back.",

  /* Languages & translation */
  "faqs.lang.q1": "What UI languages are supported?",
  "faqs.lang.a1":
    "English and Spanish today. The interface lives under /en and /es with proper hreflang so Google indexes each language at a distinct URL.",
  "faqs.lang.q2": "Which languages can I translate summaries into?",
  "faqs.lang.a2":
    "Twelve and counting: English, Spanish, French, German, Italian, Portuguese, Japanese, Korean, Chinese, Russian, Arabic and Hindi. Translation is on demand from any saved summary.",
  "faqs.lang.q3": "Is the translation accurate?",
  "faqs.lang.a3":
    "We translate the structured output and the full transcript with a frontier AI model. Quality is professional-grade for major languages; for niche pairs a human review may still help.",
  "faqs.lang.q4": "Do translations cost extra?",
  "faqs.lang.a4":
    "No — translations come out of the same plan. Each translated language is cached on the saved summary so you don't pay (in tokens) for the same language twice.",

  /* Limits & performance */
  "faqs.limits.q1": "Which videos are supported?",
  "faqs.limits.a1":
    "Any public YouTube video — watch, youtu.be, shorts and embed forms. Captions help (auto-generated work too), but if they're disabled we transcribe the audio with Whisper.",
  "faqs.limits.q2": "How long can videos be?",
  "faqs.limits.a2":
    "We routinely process 2-hour podcasts. Long videos are chunked, summarized progressively and merged. Practical cap is your plan's monthly minutes.",
  "faqs.limits.q3": "Why can't I summarize this video?",
  "faqs.limits.a3":
    "The most common reasons are: a typo in the URL, a private/age-restricted video, captions disabled by the uploader, or a temporary AI hiccup. Try again — if it keeps failing, write to us.",
  "faqs.limits.q4": "How fast is it?",
  "faqs.limits.a4":
    "Most 2-hour podcasts are done in under a minute. Responses stream as they're generated so you start reading immediately.",
  "faqs.limits.q5": "What happens when I hit my plan's limit?",
  "faqs.limits.a5":
    "Usage is checked before any AI call, so you're never charged for a request you couldn't complete. We'll prompt you to upgrade or wait for the next billing reset.",
  "faqs.limits.q6": "Is Hubly available worldwide?",
  "faqs.limits.a6": "Yes — anywhere you can reach hubly.app, you can use it.",

  /* CTA at the bottom */
  "faqs.cta.eyebrow": "Still curious",
  "faqs.cta.title.a": "Didn't find your",
  "faqs.cta.title.b": "answer?",
  "faqs.cta.body":
    "We answer every email within a working day. Tell us what you're trying to do and we'll help.",
  "faqs.cta.contact": "Contact us",
  "faqs.cta.docs": "Read the guide",
};
