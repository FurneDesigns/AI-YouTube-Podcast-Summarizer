/**
 * DownloadMenu (client) — two-step scope/format picker
 *
 * Step 1: pick a scope.
 *   - "Everything" → the full editorial bundle.
 *   - "Just [current tab]" → only that section's content.
 *
 * Step 2: pick a format. Format options vary by scope:
 *   - Everything   → MD · TXT · JSON · HTML
 *   - Section      → MD · TXT
 *   - Subtitles    → SRT · VTT · TXT
 *
 * Triggers a real file download via a temporary <a download> link.
 *
 * Inputs: bundle pieces + the active tab id/label.
 * Outputs: <div>.
 *
 * Dependencies: framer-motion, lucide-react, ui Button,
 *               lib/export/formats, lib/export/subtitles.
 */
"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ChevronDown, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n/provider";
import {
  exportSection,
  exportSummary,
  type ExportArtifact,
  type ExportFormat,
  type SectionId,
} from "@/lib/export/formats";
import {
  exportSubtitles,
  type SubtitleFormat,
} from "@/lib/export/subtitles";
import type {
  StructuredSummary,
  TimelineEntry,
  TranscriptSegment,
  VideoMeta,
} from "@/types/summary";

type Scope = "all" | "current";

interface Props {
  summary: StructuredSummary;
  meta: VideoMeta;
  transcript: string;
  segments?: TranscriptSegment[] | null;
  /** AI summary timeline. Used as a fallback when `segments` is empty
   *  so subtitle exports still produce per-cue files (approximate). */
  timeline?: TimelineEntry[] | null;
  /** Filename slug, without extension. */
  slug: string;
  /** Active tab id — drives the "Just [tab]" option. */
  currentTabId: SectionId;
  /** Localized tab label, shown verbatim in the menu. */
  currentTabLabel: string;
}

/* ---------- Format options per scope ---------- */

interface FormatOption {
  id: string;
  ext: string;
  labelKey: string;
  hintKey: string;
}

const ALL_FORMATS: FormatOption[] = [
  { id: "markdown", ext: ".md",   labelKey: "download.option.markdown.label", hintKey: "download.option.markdown.hint" },
  { id: "text",     ext: ".txt",  labelKey: "download.option.text.label",     hintKey: "download.option.text.hint" },
  { id: "json",     ext: ".json", labelKey: "download.option.json.label",     hintKey: "download.option.json.hint" },
  { id: "html",     ext: ".html", labelKey: "download.option.html.label",     hintKey: "download.option.html.hint" },
];

const SECTION_FORMATS: FormatOption[] = [
  { id: "markdown", ext: ".md",  labelKey: "download.option.markdown.label", hintKey: "download.option.markdown.hint" },
  { id: "text",     ext: ".txt", labelKey: "download.option.text.label",     hintKey: "download.option.text.hint" },
];

const SUBTITLE_FORMATS: FormatOption[] = [
  { id: "srt", ext: ".srt", labelKey: "subtitles.option.srt.label", hintKey: "subtitles.option.srt.hint" },
  { id: "vtt", ext: ".vtt", labelKey: "subtitles.option.vtt.label", hintKey: "subtitles.option.vtt.hint" },
  { id: "txt", ext: ".txt", labelKey: "subtitles.option.txt.label", hintKey: "subtitles.option.txt.hint" },
];

export function DownloadMenu({
  summary,
  meta,
  transcript,
  segments,
  timeline,
  slug,
  currentTabId,
  currentTabLabel,
}: Props) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [scope, setScope] = useState<Scope | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) {
        setOpen(false);
        setScope(null);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (scope) setScope(null);
        else setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [scope]);

  // Pick which format set + filename suffix to use given the chosen scope.
  const isSubtitlesScope = scope === "current" && currentTabId === "subtitles";
  const formats: FormatOption[] = !scope
    ? []
    : scope === "all"
      ? ALL_FORMATS
      : isSubtitlesScope
        ? SUBTITLE_FORMATS
        : SECTION_FORMATS;

  function buildArtifact(formatId: string): ExportArtifact {
    if (scope === "all") {
      return exportSummary(formatId as ExportFormat, {
        summary,
        meta,
        transcript,
      });
    }
    if (isSubtitlesScope) {
      return exportSubtitles(formatId as SubtitleFormat, {
        segments,
        timeline,
        transcript,
        durationSeconds: meta.durationSeconds,
      });
    }
    return exportSection(
      currentTabId,
      formatId === "markdown" ? "markdown" : "text",
      { summary, meta, transcript }
    );
  }

  function downloadAs(formatId: string) {
    const artifact = buildArtifact(formatId);
    const blob = new Blob([artifact.content], { type: artifact.mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const fileSuffix =
      scope === "all" ? slug : `${slug}-${currentTabId}`;
    a.download = `${fileSuffix}.${artifact.extension}`;
    a.click();
    URL.revokeObjectURL(url);
    setOpen(false);
    setScope(null);
  }

  return (
    <div ref={ref} className="relative inline-flex">
      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          setOpen((v) => !v);
          setScope(null);
        }}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t("download.aria")}
        className="px-3 md:px-4"
      >
        <Download className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">{t("download.label")}</span>
        <ChevronDown
          className={
            "h-3.5 w-3.5 text-foreground/55 transition-transform " +
            (open ? "rotate-180" : "")
          }
        />
      </Button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full z-50 mt-2 w-80 origin-top-right overflow-hidden rounded-2xl border border-white/10 bg-[var(--ink-1)]/95 backdrop-blur-xl shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)]"
          >
            {/* Step 1: scope picker */}
            {!scope && (
              <>
                <div className="border-b border-white/8 px-4 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                    {t("download.scope.label")}
                  </p>
                </div>
                <ul>
                  <li>
                    <button
                      type="button"
                      onClick={() => setScope("all")}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-white/5"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--acid)]/35 bg-[var(--acid)]/10 text-[var(--acid)]">
                        <Download className="h-4 w-4" />
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="block text-sm font-medium text-foreground">
                          {t("download.scope.all")}
                        </span>
                        <span className="block truncate text-[11px] text-foreground/50">
                          {t("download.scope.all.hint")}
                        </span>
                      </span>
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setScope("current")}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-white/5"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                        <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-foreground/85">
                          {currentTabLabel.slice(0, 3)}
                        </span>
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="block text-sm font-medium text-foreground">
                          {t("download.scope.current.prefix")}{" "}
                          <span className="text-[var(--acid)]">
                            {currentTabLabel}
                          </span>
                        </span>
                        <span className="block truncate text-[11px] text-foreground/50">
                          {t("download.scope.current.hint")}
                        </span>
                      </span>
                    </button>
                  </li>
                </ul>
              </>
            )}

            {/* Step 2: format picker */}
            {scope && (
              <>
                <div className="flex items-center gap-2 border-b border-white/8 px-3 py-3">
                  <button
                    type="button"
                    onClick={() => setScope(null)}
                    aria-label={t("action.back") || "Back"}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-foreground/55 hover:bg-white/5 hover:text-foreground"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                      {t("download.menu_label")}
                    </p>
                    <p className="truncate text-[11px] text-foreground/65">
                      {scope === "all"
                        ? t("download.scope.all")
                        : `${t("download.scope.current.prefix")} ${currentTabLabel}`}
                    </p>
                  </div>
                </div>
                <ul>
                  {formats.map((opt) => (
                    <li key={opt.id}>
                      <button
                        type="button"
                        onClick={() => downloadAs(opt.id)}
                        className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-white/5"
                      >
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                          <span className="font-mono text-[10px] tracking-[0.06em] text-foreground/85">
                            {opt.ext}
                          </span>
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-sm font-medium text-foreground">
                            {t(opt.labelKey)}
                          </span>
                          <span className="block truncate text-[11px] text-foreground/50">
                            {t(opt.hintKey)}
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
