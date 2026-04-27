/**
 * DownloadMenu (client)
 *
 * Split-style download control: clicking the main label downloads the
 * default format (markdown); clicking the chevron opens a popover with
 * the four supported formats. Triggers a real file download via a
 * temporary <a download> link.
 *
 * Inputs: bundle = { summary, meta, transcript }, slugify(title).
 * Outputs: <div>.
 *
 * Dependencies: framer-motion, lucide-react, ui Button, lib/export/formats.
 */
"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  exportSummary,
  type ExportFormat,
} from "@/lib/export/formats";
import type { StructuredSummary, VideoMeta } from "@/types/summary";

interface Props {
  summary: StructuredSummary;
  meta: VideoMeta;
  transcript: string;
  /** Filename slug, without extension. */
  slug: string;
}

const OPTIONS: { id: ExportFormat; label: string; ext: string; hint: string }[] = [
  { id: "markdown", label: "Markdown",   ext: ".md",   hint: "Editorial · Notion · Obsidian" },
  { id: "text",     label: "Plain text", ext: ".txt",  hint: "Universal · email-friendly" },
  { id: "json",     label: "JSON",       ext: ".json", hint: "Structured · for APIs / scripts" },
  { id: "html",     label: "HTML",       ext: ".html", hint: "Standalone styled page" },
];

export function DownloadMenu({ summary, meta, transcript, slug }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  function downloadAs(fmt: ExportFormat) {
    const artifact = exportSummary(fmt, { summary, meta, transcript });
    const blob = new Blob([artifact.content], { type: artifact.mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slug}.${artifact.extension}`;
    a.click();
    URL.revokeObjectURL(url);
    setOpen(false);
  }

  return (
    <div ref={ref} className="relative inline-flex">
      {/* Single button that opens the format menu — looks like an
          outlined chip so it's unambiguously interactive. */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Download summary"
        className="px-3 md:px-4"
      >
        <Download className="h-3.5 w-3.5" />
        <span>Download</span>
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
            className="absolute right-0 top-full z-50 mt-2 w-72 origin-top-right overflow-hidden rounded-2xl border border-white/10 bg-[var(--ink-1)]/95 backdrop-blur-xl shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)]"
          >
            <div className="border-b border-white/8 px-4 py-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                Download as
              </p>
            </div>
            <ul>
              {OPTIONS.map((opt) => (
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
                        {opt.label}
                      </span>
                      <span className="block truncate text-[11px] text-foreground/50">
                        {opt.hint}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
