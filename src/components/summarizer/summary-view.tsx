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
  ClipboardCopy,
  Download,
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
import { t } from "@/lib/i18n/dictionary";
import { summaryToMarkdown } from "@/lib/export/markdown";
import { formatDuration } from "@/lib/utils";
import type { SummarizeSuccess } from "@/types/summary";

interface Props {
  data: SummarizeSuccess;
  onRegenerate: () => void;
  onReset: () => void;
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

export function SummaryView({ data, onRegenerate, onReset, loading }: Props) {
  const { summary, meta, transcript } = data;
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
    [summary]
  );

  const markdown = useMemo(
    () => summaryToMarkdown(summary, meta),
    [summary, meta]
  );

  async function copy() {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked — silently ignore */
    }
  }

  function download() {
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slugify(summary.title || "summary")}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Card gradient className="relative overflow-hidden p-0">
      {/* Header */}
      <div className="flex flex-col gap-5 p-6 md:flex-row md:items-center md:gap-6 md:p-8">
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
              AI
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

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 border-y border-white/5 bg-black/20 px-4 py-3 md:px-6">
        <Tabs items={tabs} value={tab} onChange={(v) => setTab(v as TabId)} />
        <div className="ml-auto flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={copy}>
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" /> {t("action.copied")}
              </>
            ) : (
              <>
                <ClipboardCopy className="h-3.5 w-3.5" /> {t("action.copy")}
              </>
            )}
          </Button>
          <Button variant="ghost" size="sm" onClick={download}>
            <Download className="h-3.5 w-3.5" /> {t("action.download")}
          </Button>
          <Button variant="outline" size="sm" onClick={onRegenerate} disabled={loading}>
            <RefreshCcw className="h-3.5 w-3.5" /> {t("action.regenerate")}
          </Button>
          <Button variant="primary" size="sm" onClick={onReset}>
            {t("action.new")}
          </Button>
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
              <p className="text-base leading-relaxed text-foreground/85 whitespace-pre-line">
                {summary.detailedSummary}
              </p>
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

            {tab === "transcript" && (
              <div className="max-h-[60vh] overflow-y-auto rounded-2xl border border-white/5 bg-black/20 p-5 text-sm leading-relaxed text-foreground/75 whitespace-pre-wrap">
                {transcript}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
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
