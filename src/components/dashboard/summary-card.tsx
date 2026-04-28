/**
 * SummaryCard (client)
 *
 * Collapsed-by-default saved-summary card. Shows the same editorial
 * layout as the live SummaryView header (thumbnail · AI badge · title ·
 * lead · topics). Click anywhere outside the action menu to expand the
 * card inline into the full SummaryView (tabs + content).
 *
 * Inputs: summary, project (resolved), projects, on*-handlers.
 * Outputs: <article>.
 *
 * Dependencies: framer-motion, lucide-react, ui Badge, SummaryView,
 *               CardActions.
 */
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ExternalLink, Sparkles, Tags } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SummaryView } from "@/components/summarizer/summary-view";
import { CardActions } from "./card-actions";
import { formatDuration } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { useLocale, useT } from "@/lib/i18n/provider";
import type { Project, SavedSummary } from "@/types/account";
import type { SummarizeSuccess } from "@/types/summary";

interface Props {
  summary: SavedSummary;
  project?: Project;
  projects: Project[];
  expanded: boolean;
  onToggle: () => void;
  onAssign: (projectId: string | null) => Promise<void>;
  onArchive: (next: boolean) => Promise<void>;
  onDelete: () => Promise<void>;
}

export function SummaryCard({
  summary,
  project,
  projects,
  expanded,
  onToggle,
  onAssign,
  onArchive,
  onDelete,
}: Props) {
  const t = useT();
  const locale = useLocale();
  const [opening, setOpening] = useState(false);

  const summarizeSuccess: SummarizeSuccess = {
    ok: true,
    meta: summary.meta,
    summary: summary.summary,
    transcript: summary.transcript,
  };

  function handleCardClick(e: React.MouseEvent) {
    // Ignore if the click landed on an interactive element inside.
    const target = e.target as HTMLElement;
    if (target.closest("a, button, [role='menu']")) return;
    setOpening(true);
    onToggle();
    setTimeout(() => setOpening(false), 250);
  }

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-3xl border bg-white/[0.025] transition-colors",
        expanded
          ? "border-white/20 lg:col-span-2 xl:col-span-3"
          : "border-white/8 hover:border-white/20",
        summary.archived && "opacity-70"
      )}
    >
      {/* Project color stripe */}
      {project && (
        <span
          aria-hidden
          className="absolute left-0 top-0 h-full w-1"
          style={{ background: project.color }}
        />
      )}

      {/* Clickable card body */}
      <div
        role="button"
        tabIndex={0}
        aria-expanded={expanded}
        onClick={handleCardClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggle();
          }
        }}
        className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--acid)]/60"
      >
        {/* Thumbnail */}
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={summary.meta.thumbnailUrl}
            alt={summary.meta.title}
            className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-[var(--ink-0)]/85 via-transparent to-transparent" />
          {summary.meta.durationSeconds ? (
            <span className="absolute bottom-2 left-2 rounded-md bg-black/70 px-2 py-0.5 text-[11px] font-mono text-white">
              {formatDuration(summary.meta.durationSeconds)}
            </span>
          ) : null}
          <div className="absolute right-2 top-2 flex items-center gap-2">
            <a
              href={`https://www.youtube.com/watch?v=${summary.meta.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/15 bg-[var(--ink-0)]/70 px-3 text-[11px] text-foreground/85 backdrop-blur-md transition-colors hover:border-white/30 hover:text-foreground"
            >
              <ExternalLink className="h-3 w-3" />
              YouTube
            </a>
            <CardActions
              summary={summary}
              projects={projects}
              onAssign={onAssign}
              onArchive={onArchive}
              onDelete={onDelete}
            />
          </div>
          {summary.archived && (
            <span className="absolute bottom-2 right-2 rounded-full border border-white/15 bg-[var(--ink-0)]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/65 backdrop-blur-md">
              {t("dashboard.summary.archived")}
            </span>
          )}
        </div>

        {/* Body */}
        <div className="p-5 md:p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-foreground/55">
            <Badge variant="brand">
              <Sparkles className="h-3 w-3" />
              {t("summary.ai_badge")}
            </Badge>
            {project && (
              <span
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em]"
                style={{ color: project.color, borderColor: `${project.color}55` }}
              >
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ background: project.color }}
                />
                {project.name}
              </span>
            )}
            <span
              className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/40"
              suppressHydrationWarning
            >
              {new Date(summary.createdAt).toLocaleDateString(locale, {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
            <span className="ml-auto inline-flex items-center text-foreground/40">
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform",
                  expanded && "rotate-180"
                )}
              />
            </span>
          </div>

          <p className="mt-2 truncate text-xs text-foreground/55">
            {summary.meta.title}
          </p>

          <h3 className="mt-1 line-clamp-2 text-xl tracking-tight md:text-2xl">
            <span className="display italic text-foreground/95">
              {summary.summary.title}
            </span>
          </h3>

          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-foreground/70 md:text-base">
            {summary.summary.shortSummary}
          </p>

          {summary.summary.topics.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {summary.summary.topics.slice(0, 6).map((topic) => (
                <Badge key={topic} variant="soft">
                  <Tags className="h-3 w-3" />
                  {topic}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Expanded body */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="expanded"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/8 bg-black/15"
          >
            <div className="p-1 md:p-2">
              <SummaryView data={summarizeSuccess} embedded />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle attention pulse when opening */}
      {opening && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-3xl ring-2 ring-[var(--acid)]/40 transition-opacity duration-300"
        />
      )}
    </article>
  );
}
