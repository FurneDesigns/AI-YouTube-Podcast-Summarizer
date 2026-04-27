/**
 * SummaryView
 *
 * Renders a structured summary with tabs (Summary, Takeaways, Chapters,
 * Transcript, Quotes, Action items, FAQ) plus copy / download / regenerate
 * actions.
 *
 * Inputs: SummarizeSuccess payload, onRegenerate, onReset.
 * Outputs: rendered summary card.
 *
 * Dependencies: framer-motion, lucide-react, ui primitives, markdown exporter.
 */
"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  ClipboardCopy,
  ExternalLink,
  ListChecks,
  ListOrdered,
  MessageSquareQuote,
  RefreshCcw,
  Sparkles,
  Tags,
  HelpCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, type TabItem } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { DownloadMenu } from "./download-menu";
import { useT } from "@/lib/i18n/provider";
import { exportSummary } from "@/lib/export/formats";
import {
  formatDuration,
  splitIntoParagraphs,
  estimateReadingTimeSeconds,
  wordCount,
} from "@/lib/utils";
import type { SummarizeSuccess } from "@/types/summary";

interface Props {
  data: SummarizeSuccess;
  /** Hide the entire card surrounding chrome (header, toolbar, padding).
   *  Used when embedding inside a saved-summary accordion that already
   *  has its own header.
   */
  embedded?: boolean;
  /** Enable click-to-expand UX. Header is always shown; toolbar + body
   *  collapse when `collapsed` is true. Used by the dashboard history. */
  collapsible?: boolean;
  collapsed?: boolean;
  onToggleCollapsed?: () => void;
  onRegenerate?: () => void;
  onReset?: () => void;
  loading?: boolean;
}

type TabId =
  | "summary"
  | "takeaways"
  | "chapters"
  | "quotes"
  | "actions"
  | "faq"
  | "transcript";

export function SummaryView({
  data,
  embedded = false,
  collapsible = false,
  collapsed = false,
  onToggleCollapsed,
  onRegenerate,
  onReset,
  loading,
}: Props) {
  const t = useT();
  const { summary, meta, transcript } = data;
  const isCollapsed = collapsible && collapsed;
  const [tab, setTab] = useState<TabId>("summary");
  const [copied, setCopied] = useState(false);

  const tabs: TabItem[] = useMemo(
    () => [
      { id: "summary", label: t("tabs.summary"), icon: <Sparkles className="h-3.5 w-3.5" /> },
      { id: "takeaways", label: t("tabs.takeaways"), icon: <ListChecks className="h-3.5 w-3.5" />, count: summary.keyTakeaways.length },
      { id: "chapters", label: t("tabs.chapters"), icon: <ListOrdered className="h-3.5 w-3.5" />, count: summary.chapters.length },
      { id: "quotes", label: t("tabs.quotes"), icon: <MessageSquareQuote className="h-3.5 w-3.5" />, count: summary.importantQuotes.length },
      { id: "actions", label: t("tabs.actions"), icon: <ListChecks className="h-3.5 w-3.5" />, count: summary.actionItems.length },
      { id: "faq", label: t("tabs.faq"), icon: <HelpCircle className="h-3.5 w-3.5" />, count: summary.faq.length },
      { id: "transcript", label: t("tabs.transcript"), icon: <BookOpen className="h-3.5 w-3.5" /> },
    ],
    [summary, t]
  );

  const markdown = useMemo(
    () => exportSummary("markdown", { summary, meta, transcript }).content,
    [summary, meta, transcript]
  );
  const slug = useMemo(() => slugify(summary.title || "summary"), [summary.title]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked — silently ignore */
    }
  }

  return (
    <Card
      gradient={!embedded}
      className={
        embedded
          ? "relative overflow-hidden border-0 bg-transparent p-0 [&]:border-transparent"
          : "relative overflow-hidden p-0"
      }
    >
      {!embedded && collapsible && (
        <button
          type="button"
          aria-expanded={!isCollapsed}
          aria-label={isCollapsed ? t("summary.action.view_full") : t("summary.action.hide")}
          onClick={(e) => {
            e.stopPropagation();
            onToggleCollapsed?.();
          }}
          className="absolute right-4 top-4 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[var(--ink-0)]/75 px-3.5 py-1.5 text-xs font-medium text-foreground/85 shadow-[0_4px_18px_-6px_rgba(0,0,0,0.5)] backdrop-blur-md transition-colors hover:border-[var(--acid)]/40 hover:bg-[var(--ink-0)]/90 hover:text-foreground"
        >
          {isCollapsed ? (
            <>
              <ChevronDown className="h-3.5 w-3.5" />
              {t("summary.action.view_full")}
            </>
          ) : (
            <>
              <ChevronUp className="h-3.5 w-3.5" />
              {t("summary.action.hide")}
            </>
          )}
        </button>
      )}

      {!embedded && (
      <>
      {/* Header — clickable region when collapsible */}
      <div
        role={collapsible ? "button" : undefined}
        tabIndex={collapsible ? 0 : undefined}
        aria-expanded={collapsible ? !isCollapsed : undefined}
        onClick={
          collapsible
            ? (e) => {
                if ((e.target as HTMLElement).closest("a, button, [role='menu']")) return;
                onToggleCollapsed?.();
              }
            : undefined
        }
        onKeyDown={
          collapsible
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onToggleCollapsed?.();
                }
              }
            : undefined
        }
        className={
          "flex flex-col gap-5 p-6 md:flex-row md:items-center md:gap-6 md:p-8" +
          (collapsible
            ? " cursor-pointer transition-colors hover:bg-white/[0.015]"
            : "")
        }
      >
        <a
          href={`https://www.youtube.com/watch?v=${meta.videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative shrink-0 overflow-hidden rounded-2xl ring-1 ring-white/10"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={meta.thumbnailUrl}
            alt={meta.title}
            className="aspect-video w-full md:w-64 object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          {meta.durationSeconds ? (
            <span className="absolute bottom-2 right-2 rounded-md bg-black/70 px-2 py-0.5 text-[11px] font-mono text-white">
              {formatDuration(meta.durationSeconds)}
            </span>
          ) : null}
          <span className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition group-hover:opacity-100">
            <ExternalLink className="h-3.5 w-3.5" />
          </span>
        </a>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 text-xs text-foreground/60">
            <Badge variant="brand">
              <Sparkles className="h-3 w-3" />
              {t("summary.ai_badge")}
            </Badge>
            <span className="truncate">{meta.title}</span>
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
            <span className="gradient-text-static">{summary.title}</span>
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-foreground/70 md:text-base">
            {summary.shortSummary}
          </p>
          {summary.topics.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {summary.topics.slice(0, 8).map((topic) => (
                <Badge key={topic} variant="soft">
                  <Tags className="h-3 w-3" />
                  {topic}
                </Badge>
              ))}
            </div>
          )}
        </div>

      </div>
      </>
      )}

      {/* Toolbar + body collapse together when in collapsible/collapsed mode. */}
      <AnimatePresence initial={false}>
        {!isCollapsed && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >

      {/* Toolbar */}
      <div className="flex flex-col gap-3 border-y border-white/5 bg-black/20 px-4 py-3 md:flex-row md:flex-wrap md:items-center md:gap-2 md:px-6">
        <Tabs items={tabs} value={tab} onChange={(v) => setTab(v as TabId)} />
        <div className="flex flex-wrap items-center justify-end gap-2 md:ml-auto md:justify-start">
          <Button
            variant="ghost"
            size="sm"
            onClick={copy}
            aria-label={t("action.copy")}
            className="px-2.5 md:px-4"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t("action.copied")}</span>
              </>
            ) : (
              <>
                <ClipboardCopy className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t("action.copy")}</span>
              </>
            )}
          </Button>
          <DownloadMenu
            summary={summary}
            meta={meta}
            transcript={transcript}
            slug={slug}
          />
          {onRegenerate && (
            <Button
              variant="outline"
              size="sm"
              onClick={onRegenerate}
              disabled={loading}
              aria-label={t("action.regenerate")}
              className="px-2.5 md:px-4"
            >
              <RefreshCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t("action.regenerate")}</span>
            </Button>
          )}
          {onReset && (
            <Button
              variant="primary"
              size="sm"
              onClick={onReset}
              className="ml-auto md:ml-0"
            >
              {t("action.new")}
            </Button>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="p-6 md:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="prose-invert"
          >
            {tab === "summary" && (
              <SummaryProse
                lead={summary.shortSummary}
                detailed={summary.detailedSummary}
              />
            )}

            {tab === "takeaways" && (
              <ul className="space-y-3">
                {summary.keyTakeaways.map((k, i) => (
                  <li
                    key={i}
                    className="flex gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-4"
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(110deg,var(--brand-1),var(--brand-3))] text-[11px] font-semibold text-white">
                      {i + 1}
                    </span>
                    <span className="text-foreground/85">{k}</span>
                  </li>
                ))}
              </ul>
            )}

            {tab === "chapters" && (
              <ol className="space-y-2">
                {summary.chapters.map((c, i) => (
                  <li
                    key={i}
                    className="flex gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4 transition-colors hover:border-white/15"
                  >
                    <span className="font-mono text-xs text-foreground/60 pt-0.5 w-14 shrink-0">
                      {c.timestamp}
                    </span>
                    <div>
                      <div className="font-medium">{c.title}</div>
                      {c.summary && (
                        <p className="mt-1 text-sm text-foreground/70">{c.summary}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            )}

            {tab === "quotes" && (
              <ul className="space-y-4">
                {summary.importantQuotes.map((q, i) => (
                  <li
                    key={i}
                    className="relative rounded-2xl border border-white/5 bg-white/[0.03] p-5 pl-12"
                  >
                    <MessageSquareQuote className="absolute left-4 top-4 h-5 w-5 text-foreground/40" />
                    <p className="text-foreground/90 italic">“{q.text}”</p>
                    {(q.speaker || q.timestamp) && (
                      <p className="mt-2 text-xs text-foreground/50">
                        {q.speaker}
                        {q.speaker && q.timestamp ? " · " : ""}
                        {q.timestamp}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}

            {tab === "actions" && (
              <ul className="space-y-2">
                {summary.actionItems.map((a, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-4"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-md border border-white/15 bg-white/5">
                      <Check className="h-3 w-3 text-foreground/60" />
                    </span>
                    <span className="text-foreground/85">{a}</span>
                  </li>
                ))}
              </ul>
            )}

            {tab === "faq" && (
              <div className="space-y-3">
                {summary.faq.map((f, i) => (
                  <details
                    key={i}
                    className="group rounded-2xl border border-white/5 bg-white/[0.03] p-4 open:border-white/15"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-medium">
                      <span>{f.question}</span>
                      <span className="text-foreground/40 group-open:rotate-180 transition-transform">
                        ▾
                      </span>
                    </summary>
                    <p className="mt-2 text-sm text-foreground/75">{f.answer}</p>
                  </details>
                ))}
              </div>
            )}

            {tab === "transcript" && <TranscriptProse text={transcript} />}
          </motion.div>
        </AnimatePresence>
      </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "summary";
}

/* ============================================================
 * Reading-friendly Summary prose
 * ============================================================
 * Lead paragraph (display serif, italic, larger) + detailed body
 * split into paragraphs, with a drop-cap on the first paragraph,
 * a measure-constrained column and a left-side numbered rail.
 */
function SummaryProse({
  lead,
  detailed,
}: {
  lead: string;
  detailed: string;
}) {
  const t = useT();
  const paragraphs = useMemo(() => splitIntoParagraphs(detailed, 3), [detailed]);
  const seconds = useMemo(
    () => estimateReadingTimeSeconds(`${lead} ${detailed}`),
    [lead, detailed]
  );
  const words = useMemo(() => wordCount(`${lead} ${detailed}`), [lead, detailed]);

  return (
    <article className="w-full">
      {/* Meta strip */}
      <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45">
        <span>≈ {Math.max(1, Math.round(seconds / 60))} {t("summary.meta.minutes")}</span>
        <span aria-hidden>·</span>
        <span>{words.toLocaleString()} {t("summary.meta.words")}</span>
        <span aria-hidden>·</span>
        <span>{t("summary.meta.generated")}</span>
      </div>

      {/* Lead */}
      <p className="display text-balance text-[22px] leading-[1.45] text-foreground/95 md:text-[26px] md:leading-[1.4]">
        <span className="not-italic text-foreground/45 mr-1">“</span>
        {lead}
        <span className="not-italic text-foreground/45 ml-0.5">”</span>
      </p>

      <div className="my-7 flex items-center gap-4">
        <span className="h-px flex-1 bg-white/8" />
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/40">
          {t("summary.detailed_label")}
        </span>
        <span className="h-px flex-1 bg-white/8" />
      </div>

      {/* Body */}
      <div className="space-y-5 text-[17px] leading-[1.75] text-foreground/85 md:text-[18px]">
        {paragraphs.map((p, i) => (
          <p
            key={i}
            className="relative pl-9 first:first-letter:float-left first:first-letter:mr-2 first:first-letter:font-medium first:first-letter:text-[56px] first:first-letter:leading-[0.85] first:first-letter:bg-[linear-gradient(135deg,var(--brand-1),var(--brand-3))] first:first-letter:bg-clip-text first:first-letter:text-transparent"
          >
            <span
              aria-hidden
              className="absolute left-0 top-1.5 select-none font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/30"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            {p}
          </p>
        ))}
      </div>
    </article>
  );
}

/* ============================================================
 * Reading-friendly Transcript prose
 * ============================================================
 * Splits the raw transcript into ~4-sentence paragraphs and
 * renders them in a constrained measure with index markers,
 * a sticky meta bar, and soft fade masks at the scroll edges.
 */
function TranscriptProse({ text }: { text: string }) {
  const t = useT();
  const paragraphs = useMemo(() => splitIntoParagraphs(text, 4), [text]);
  const words = useMemo(() => wordCount(text), [text]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* clipboard blocked */
    }
  }

  return (
    <div className="w-full">
      <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45">
        <span>{paragraphs.length} {t("summary.transcript.paragraphs")}</span>
        <span aria-hidden>·</span>
        <span>{words.toLocaleString()} {t("summary.transcript.words")}</span>
        <button
          onClick={copy}
          className="ml-auto rounded-full border border-white/10 bg-white/5 px-3 py-1 normal-case tracking-normal text-foreground/70 hover:text-foreground hover:border-white/20"
        >
          {t("summary.transcript.copy")}
        </button>
      </div>

      <div
        className="relative max-h-[62vh] overflow-y-auto rounded-2xl border border-white/8 bg-[var(--ink-0)]/60 p-6 md:p-8"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0, black 24px, black calc(100% - 24px), transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0, black 24px, black calc(100% - 24px), transparent 100%)",
        }}
      >
        <div className="space-y-5 text-[15px] leading-[1.85] text-foreground/80 md:text-[16px]">
          {paragraphs.map((p, i) => (
            <p key={i} className="relative pl-10">
              <span
                aria-hidden
                className="absolute left-0 top-1 select-none font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/30"
              >
                ¶ {String(i + 1).padStart(2, "0")}
              </span>
              {p}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
