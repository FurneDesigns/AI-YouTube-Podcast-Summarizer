/**
 * AI Tool registry
 *
 * Single source of truth for the 10 tools that make up the Hubly
 * hub. Used by:
 *   - The sidebar (icons + labels)
 *   - The home tool grid
 *   - Each /ai-tools/{slug} landing page (metadata + copy)
 *   - The dashboard tool-switching dropdown
 *
 * Only `youtube-video-summarizer` is `live`. The rest are `stub`
 * landings with a "coming soon" label and a waitlist CTA.
 *
 * Inputs: none.
 * Outputs: typed Tool[] and helpers.
 */
import type { LucideIcon } from "lucide-react";
import {
  Film,
  FileText,
  FileType2,
  Captions,
  StickyNote,
  ListChecks,
  ListTree,
  BookOpenText,
  Wand2,
  PenLine,
} from "lucide-react";

export type ToolStatus = "live" | "stub";

/** Which usage meter the tool counts against. Drives the dashboard
 *  plan card so it shows minutes for video tools, tokens for text,
 *  images for media — instead of always hours. */
export type ToolMeter = "videoMinutes" | "textTokens" | "mediaImages";

export interface Tool {
  id: string;
  /** Path segment under /ai-tools. */
  slug: string;
  /** i18n key for the display name (`tools.{id}.name`). */
  nameKey: string;
  /** i18n key for the short tagline shown on cards / sidebar tooltips. */
  taglineKey: string;
  /** i18n key for the longer paragraph used on the landing hero. */
  descriptionKey: string;
  icon: LucideIcon;
  /** Tailwind color class for accents (gradient stops, badge tints). */
  accent: string;
  status: ToolStatus;
  /** Which plan-quota meter this tool consumes from. */
  meter: ToolMeter;
}

export const TOOLS: Tool[] = [
  {
    id: "youtube-video-summarizer",
    slug: "youtube-video-summarizer",
    nameKey: "tools.youtube.name",
    taglineKey: "tools.youtube.tagline",
    descriptionKey: "tools.youtube.description",
    icon: Film,
    accent: "from-rose-400/40 via-orange-300/30 to-amber-200/30",
    status: "live",
    meter: "videoMinutes",
  },
  {
    id: "text-summarizer",
    slug: "text-summarizer",
    nameKey: "tools.text.name",
    taglineKey: "tools.text.tagline",
    descriptionKey: "tools.text.description",
    icon: FileText,
    accent: "from-sky-400/40 via-cyan-300/30 to-teal-200/30",
    status: "stub",
    meter: "textTokens",
  },
  {
    id: "pdf-summarizer",
    slug: "pdf-summarizer",
    nameKey: "tools.pdf.name",
    taglineKey: "tools.pdf.tagline",
    descriptionKey: "tools.pdf.description",
    icon: FileType2,
    accent: "from-fuchsia-400/40 via-pink-300/30 to-rose-200/30",
    status: "stub",
    meter: "textTokens",
  },
  {
    id: "transcript-generator",
    slug: "transcript-generator",
    nameKey: "tools.transcript.name",
    taglineKey: "tools.transcript.tagline",
    descriptionKey: "tools.transcript.description",
    icon: Captions,
    accent: "from-violet-400/40 via-purple-300/30 to-indigo-200/30",
    status: "stub",
    meter: "videoMinutes",
  },
  {
    id: "ai-notes-generator",
    slug: "ai-notes-generator",
    nameKey: "tools.notes.name",
    taglineKey: "tools.notes.tagline",
    descriptionKey: "tools.notes.description",
    icon: StickyNote,
    accent: "from-yellow-400/40 via-amber-300/30 to-orange-200/30",
    status: "stub",
    meter: "textTokens",
  },
  {
    id: "key-points-extractor",
    slug: "key-points-extractor",
    nameKey: "tools.keypoints.name",
    taglineKey: "tools.keypoints.tagline",
    descriptionKey: "tools.keypoints.description",
    icon: ListChecks,
    accent: "from-emerald-400/40 via-green-300/30 to-lime-200/30",
    status: "stub",
    meter: "textTokens",
  },
  {
    id: "content-outline-generator",
    slug: "content-outline-generator",
    nameKey: "tools.outline.name",
    taglineKey: "tools.outline.tagline",
    descriptionKey: "tools.outline.description",
    icon: ListTree,
    accent: "from-blue-400/40 via-indigo-300/30 to-violet-200/30",
    status: "stub",
    meter: "textTokens",
  },
  {
    id: "research-summary-tool",
    slug: "research-summary-tool",
    nameKey: "tools.research.name",
    taglineKey: "tools.research.tagline",
    descriptionKey: "tools.research.description",
    icon: BookOpenText,
    accent: "from-slate-300/40 via-zinc-200/30 to-stone-200/30",
    status: "stub",
    meter: "textTokens",
  },
  {
    id: "ai-media-generator",
    slug: "ai-media-generator",
    nameKey: "tools.media.name",
    taglineKey: "tools.media.tagline",
    descriptionKey: "tools.media.description",
    icon: Wand2,
    accent: "from-pink-400/40 via-fuchsia-300/30 to-purple-200/30",
    status: "stub",
    meter: "mediaImages",
  },
  {
    id: "ai-writing-assistant",
    slug: "ai-writing-assistant",
    nameKey: "tools.writing.name",
    taglineKey: "tools.writing.tagline",
    descriptionKey: "tools.writing.description",
    icon: PenLine,
    accent: "from-teal-400/40 via-emerald-300/30 to-green-200/30",
    status: "stub",
    meter: "textTokens",
  },
];

export const TOOLS_BY_SLUG: Record<string, Tool> = Object.fromEntries(
  TOOLS.map((t) => [t.slug, t])
);

export function getToolBySlug(slug: string): Tool | undefined {
  return TOOLS_BY_SLUG[slug];
}
