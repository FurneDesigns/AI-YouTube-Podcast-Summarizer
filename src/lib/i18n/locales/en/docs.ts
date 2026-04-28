/**
 * Docs page (/docs) strings — user guide (non-technical).
 *
 * Walks a regular user through Hubly: paste a URL → read the summary →
 * translate → export subtitles → save → manage their plan. No API, no
 * code, no schemas.
 */
export const docs: Record<string, string> = {
  /* Hero */
  "docs.eyebrow": "User guide",
  "docs.number": "G · 01",
  "docs.title.a": "How to use",
  "docs.title.b": "Hubly",
  "docs.title.c": ".",
  "docs.subtitle":
    "A friendly walkthrough — from your first summary to translating, exporting subtitles and managing your plan. No coding, no setup.",

  /* Sidebar */
  "docs.toc.heading": "In this guide",
  "docs.toc.welcome": "What is Hubly",
  "docs.toc.tools": "The toolkit",
  "docs.toc.youtube_group": "YouTube Video Summarizer",
  "docs.toc.firstrun": "Your first summary",
  "docs.toc.reading": "Reading the summary",
  "docs.toc.translate": "Translate it",
  "docs.toc.subtitles": "Export subtitles",
  "docs.toc.tips": "Tips & troubleshooting",
  "docs.toc.save": "Save & organize",
  "docs.toc.plans": "Plans & limits",
  "docs.toc.upcoming": "Coming soon",

  "docs.try.title": "Skip the reading",
  "docs.try.body":
    "Create your free account and you'll see what this guide is talking about in seconds.",
  "docs.try.cta": "Start free",
  "docs.try.cta_logged": "Open dashboard",

  /* Section: Welcome */
  "docs.welcome.title": "What is Hubly",
  "docs.welcome.intro":
    "Hubly is an AI workspace that turns long-form content into something you can actually skim. The flagship tool is the YouTube Video Summarizer — paste a podcast, interview, tutorial or talk and get a structured editorial summary in seconds.",
  "docs.welcome.toolkit":
    "It's part of a growing toolkit sharing the same hub: transcript generation, text and PDF summarizers, notes, key points, content outlines, research summaries, an AI writing assistant, an AI media generator and more. Every plan includes every tool.",
  "docs.welcome.point1": "No installs, no extensions, no API keys.",
  "docs.welcome.point2":
    "Works on any public YouTube video — podcasts, courses, talks, interviews, tutorials.",
  "docs.welcome.point3":
    "Output is editorial, not a wall of text: chapters, quotes, key concepts, action items, FAQ.",

  /* Section: Toolkit */
  "docs.tools.title": "The toolkit",
  "docs.tools.intro":
    "Hubly is a growing hub of AI tools sharing one workspace, one plan and one set of usage meters. Today the YouTube Video Summarizer is fully live; the rest are landing pages with a waitlist and ship progressively. Everything you save in any tool shows up in the same dashboard.",
  "docs.tools.badge.live": "Live",
  "docs.tools.badge.soon": "Soon",
  "docs.tools.cta.open": "Open",
  "docs.tools.cta.landing": "View landing",
  "docs.tools.live.heading": "Live now",
  "docs.tools.youtube.title": "YouTube Video Summarizer",
  "docs.tools.youtube.body":
    "The flagship tool. Paste any public YouTube URL and get a structured editorial summary with chapters, quotes, key concepts, action items, FAQ, definitions, conclusions and keywords. Translate to 12+ languages and export SRT/VTT/TXT subtitles.",
  "docs.tools.upcoming.heading": "Coming soon",
  "docs.tools.transcript.title": "Transcript Generator",
  "docs.tools.transcript.body":
    "Accurate, speaker-labelled transcripts from any video or audio source — uses your video-minute meter, same as the YouTube tool.",
  "docs.tools.text.title": "Text Summarizer",
  "docs.tools.text.body":
    "Compress articles, blog posts and long-form text into a structured summary with the same editorial sections as the YouTube tool.",
  "docs.tools.pdf.title": "PDF Summarizer",
  "docs.tools.pdf.body":
    "Drop a PDF — research paper, ebook, report — and get chapters, key concepts and action items you can actually skim.",
  "docs.tools.notes.title": "AI Notes Generator",
  "docs.tools.notes.body":
    "Turn any source (video, PDF or text) into Cornell-style or outline-style study notes ready to paste into Notion, Obsidian or anywhere else.",
  "docs.tools.keypoints.title": "Key Points Extractor",
  "docs.tools.keypoints.body":
    "Pull the strongest takeaways and arguments from any content. Best when you only need the highlights, not the full summary.",
  "docs.tools.outline.title": "Content Outline Generator",
  "docs.tools.outline.body":
    "Hierarchical outlines for articles, videos, courses and presentations. Use it to plan content before you write a single word.",
  "docs.tools.research.title": "Research Summary Tool",
  "docs.tools.research.body":
    "Academic-friendly summaries: methodology, findings, limitations, citations. Built for papers, theses and literature reviews.",
  "docs.tools.writing.title": "AI Writing Assistant",
  "docs.tools.writing.body":
    "Drafts, rewrites, tone shifts, structure edits — a writing co-pilot tuned for the editorial output style of the rest of the hub.",
  "docs.tools.media.title": "AI Media Generator",
  "docs.tools.media.body":
    "Generate images and visual assets from prompts. The only tool on the images meter — the others all draw from minutes or tokens.",
  "docs.tools.signup":
    "Want to be notified when one of these goes live? Each tool's page has a waitlist field — drop your email and we'll write to you when it ships.",

  /* Section: First run */
  "docs.firstrun.title": "Your first summary",
  "docs.firstrun.intro":
    "Three steps. You don't even need an account for the first one.",
  "docs.firstrun.s1.title": "1. Paste a YouTube URL",
  "docs.firstrun.s1.body":
    "On the home page or the YouTube tool page, drop any public YouTube link — watch, youtu.be, shorts or embed format. Hubly accepts them all.",
  "docs.firstrun.s2.title": "2. Wait a few seconds",
  "docs.firstrun.s2.body":
    "We pull the transcript, split long content into chunks, summarize them progressively and merge everything into one structured document. Most 2-hour podcasts are done in under a minute.",
  "docs.firstrun.s3.title": "3. Read, translate, export, save",
  "docs.firstrun.s3.body":
    "The result lands in a clean editorial layout with chapters and quotes. From there you can translate it, export subtitles or save it to your dashboard for later.",
  "docs.firstrun.note":
    "Anonymous visitors get one free 45-minute video to try it. After that you'll be asked to sign up — free accounts get 2 hours total, paid plans get more.",

  /* Section: Reading the summary */
  "docs.reading.title": "Reading the summary",
  "docs.reading.intro":
    "Every summary follows the same editorial structure. You can scroll the whole document or jump straight to the section you care about.",
  "docs.reading.short.title": "Short summary",
  "docs.reading.short.body":
    "The 1-paragraph version. The fastest way to know whether the rest is worth reading.",
  "docs.reading.detailed.title": "Detailed summary",
  "docs.reading.detailed.body":
    "A multi-paragraph version that preserves names, numbers and arguments — what you'd hand to a colleague who can't watch the video.",
  "docs.reading.takeaways.title": "Key takeaways",
  "docs.reading.takeaways.body":
    "5–10 bullets with the strongest points. Use these as the TL;DR.",
  "docs.reading.chapters.title": "Chapters",
  "docs.reading.chapters.body":
    "Each chapter has a timestamp, a short title and its own summary. Click a timestamp to jump to that moment.",
  "docs.reading.quotes.title": "Important quotes",
  "docs.reading.quotes.body":
    "Real quotes pulled from the transcript with the speaker (when we can detect it) and a timestamp.",
  "docs.reading.actions.title": "Action items",
  "docs.reading.actions.body":
    "Things you can actually do based on the content — practical, short, scannable.",
  "docs.reading.concepts.title": "Key concepts & definitions",
  "docs.reading.concepts.body":
    "The technical or recurring terms the speakers use, with a one-line definition each. Great for tutorials and research talks.",
  "docs.reading.timeline.title": "Timeline",
  "docs.reading.timeline.body":
    "A chronological table of the most relevant moments — useful for long interviews where chapters aren't enough.",
  "docs.reading.faq.title": "FAQ",
  "docs.reading.faq.body":
    "Frequently-asked questions auto-generated from the content. The answers are grounded in the transcript, not invented.",
  "docs.reading.copy":
    "Each section has a copy button so you can grab just the part you need — no need to copy the whole document.",

  /* Section: Translate */
  "docs.translate.title": "Translate it",
  "docs.translate.intro":
    "Hubly can translate the whole summary AND the full transcript into 12+ languages on demand.",
  "docs.translate.how":
    "Open a summary, click the Translate button and pick a language. We translate everything — short and detailed summaries, chapters, quotes, action items, key concepts, FAQ and the transcript itself — and store the result on your saved summary so you don't pay twice for the same language.",
  "docs.translate.langs":
    "Supported: English, Spanish, French, German, Italian, Portuguese, Japanese, Korean, Chinese, Russian, Arabic, Hindi.",
  "docs.translate.tip":
    "Translations are cached. The first request takes a few seconds; switching back to a previously translated language is instant.",

  /* Section: Subtitles */
  "docs.subtitles.title": "Export subtitles",
  "docs.subtitles.intro":
    "Need subtitles for a video you're editing or republishing? Hubly exports the full transcript as SRT, VTT or plain TXT.",
  "docs.subtitles.formats.title": "Three formats",
  "docs.subtitles.formats.srt":
    "SRT — the universal subtitle format, works in Premiere, DaVinci, Final Cut, CapCut and almost every player.",
  "docs.subtitles.formats.vtt":
    "VTT — the web standard, used by HTML5 <track> tags and YouTube.",
  "docs.subtitles.formats.txt":
    "TXT — plain text, no timestamps, perfect for blog posts or AI prompts.",
  "docs.subtitles.coverage":
    "Subtitles cover the entire transcript regardless of length. When fine-grained timing isn't available, Hubly distributes timestamps across short cues so the subtitle file always lines up across the whole video.",
  "docs.subtitles.translated":
    "Already translated the summary? You can export subtitles in the translated language too.",

  /* Section: Save */
  "docs.save.title": "Save & organize",
  "docs.save.intro":
    "Once you create an account (free), every summary you save shows up in your dashboard.",
  "docs.save.dashboard":
    "The dashboard is a tool directory: pick a tool from the sidebar to filter, or stay on the hub view to see your latest activity across all tools. Each tool has its own usage meter so you always know how much you have left.",
  "docs.save.history":
    "New summaries appear in your history without a page refresh — just press Summarize and watch the list grow.",
  "docs.save.privacy":
    "Hubly only stores summaries you explicitly save. Transcripts are processed in memory by default. When you save, we keep the summary, the segmented transcript and any translations you generate.",

  /* Section: Plans */
  "docs.plans.title": "Plans & limits",
  "docs.plans.intro":
    "One simple model: every plan ships with every tool in the hub. What scales is the volume — measured in three meters.",
  "docs.plans.meters.title": "The three meters",
  "docs.plans.meters.video":
    "Minutes — for video and audio tools (YouTube summarizer, transcript generator).",
  "docs.plans.meters.text":
    "Tokens — for every text and knowledge tool (text & PDF summarizer, notes, key points, outlines, research, writing assistant).",
  "docs.plans.meters.images":
    "Images — for the AI media generator.",
  "docs.plans.tiers.title": "The tiers",
  "docs.plans.tiers.anon":
    "Anonymous — 1 video, 45 minutes total. Try before you sign up.",
  "docs.plans.tiers.free":
    "Free — 2 hours of video, 50k tokens, 10 images. Lifetime cap.",
  "docs.plans.tiers.starter":
    "Starter (€9/mo) — 10 hours of video, 500k tokens, 50 images.",
  "docs.plans.tiers.pro":
    "Pro (€19/mo) — 30 hours of video, 2M tokens, 200 images. The recommended plan.",
  "docs.plans.tiers.business":
    "Business (€49/mo) — 100 hours of video, 8M tokens, 800 images.",
  "docs.plans.upgrade":
    "Upgrade or downgrade any time from the dashboard's Manage plan button. Stripe handles billing — same card, taxes included, cancel any time.",

  /* Section: Coming soon (roadmap-style preview) */
  "docs.upcoming.title": "Coming soon",
  "docs.upcoming.intro":
    "The rest of the toolkit is progressively shipping. Until each one is live, its page in the catalog acts as a waitlist landing — same editorial style, with an email form so you'll be the first to know when it lands.",
  "docs.upcoming.flow.title": "How they'll work",
  "docs.upcoming.flow.body":
    "Every upcoming tool follows the same pattern as the YouTube summarizer: drop your input (link, text or file), watch the AI process it, read a structured editorial output, translate or export, save to your dashboard. The behaviour you learn on the YouTube tool transfers to every new release.",
  "docs.upcoming.meters.title": "Which meter each tool uses",
  "docs.upcoming.meters.body":
    "Video and audio tools draw from your minutes; text and knowledge tools draw from your tokens; the AI media generator draws from your image quota. The dashboard plan card shows the meter for whichever tool is open.",
  "docs.upcoming.notify":
    "Subscribe on any tool's landing page or upgrade to a paid plan now — paid users get early access when each new tool goes live.",

  /* Section: Tips */
  "docs.tips.title": "Tips & troubleshooting",
  "docs.tips.captions.title": "Make sure the video has captions",
  "docs.tips.captions.body":
    "Hubly works best with videos that have captions — auto-generated YouTube captions count. If a video has captions disabled by the uploader, we'll fall back to transcribing the audio, which takes longer.",
  "docs.tips.long.title": "For very long videos",
  "docs.tips.long.body":
    "Anything from 2-hour podcasts to 4-hour conferences works. Long videos are chunked, summarized progressively and merged — so you don't lose nuance, only filler.",
  "docs.tips.private.title": "Private or age-restricted videos",
  "docs.tips.private.body":
    "Hubly only handles public videos. Unlisted videos with the link work; private and age-restricted ones don't.",
  "docs.tips.errors.title": "If something fails",
  "docs.tips.errors.body":
    "The most common reasons are: a typo in the URL, captions disabled, an extremely long video that hits your plan's limit, or a temporary AI hiccup. Try again — and if it keeps failing, write to us at hello@hubly.app.",
  "docs.tips.contact.a": "Still stuck?",
  "docs.tips.contact.link": "Get in touch",
  "docs.tips.contact.b":
    "— we answer every message within a working day.",
};
