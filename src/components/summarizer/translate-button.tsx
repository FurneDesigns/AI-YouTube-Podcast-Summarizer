/**
 * TranslateButton (client)
 *
 * Dropdown next to the Summary toolbar. POSTs the structured summary
 * AND its transcript to /api/translate; surfaces the result. Calls
 * `onTranslated(language, payload | null)` so the parent can swap
 * what's displayed. Passing `null` means "show the original".
 *
 * Affordances:
 *   - Hides the source language from the picker (auto-detected by AI).
 *   - Shows a check next to languages that are already cached in
 *     `cachedLanguages` so the user knows which ones won't re-cost.
 *   - On confirmed cache hit the API replies instantly, no spinner.
 *
 * Inputs:
 *   - summary, transcript, sourceLanguage, currentLanguage
 *   - cachedLanguages (set of ISO codes already translated)
 *   - summaryId (when set, server persists the translation)
 *   - onTranslated(language, { summary, transcript } | null)
 *
 * Outputs: <div>.
 *
 * Dependencies: framer-motion, lucide-react, ui Button, useT.
 */
"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, History, Languages, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";
import type { StructuredSummary } from "@/types/summary";

const LANG_CODES = [
  "en",
  "es",
  "fr",
  "de",
  "it",
  "pt",
  "nl",
  "ja",
  "zh",
  "ko",
  "ar",
  "ru",
] as const;

type LangCode = (typeof LANG_CODES)[number];

interface TranslatedPayload {
  summary: StructuredSummary;
  transcript: string;
}

interface Props {
  summary: StructuredSummary;
  transcript: string;
  /** ISO 639-1 code of the source. Filtered out of the target picker. */
  sourceLanguage: string;
  /** null when the original is showing. */
  currentLanguage: LangCode | null;
  /** Languages already cached server-side or in this session. */
  cachedLanguages?: Set<string>;
  /** When set the API persists translations under this saved summary. */
  summaryId?: string;
  onTranslated: (
    language: LangCode | null,
    translated: TranslatedPayload | null
  ) => void;
}

export function TranslateButton({
  summary,
  transcript,
  sourceLanguage,
  currentLanguage,
  cachedLanguages,
  summaryId,
  onTranslated,
}: Props) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const [pendingLang, setPendingLang] = useState<LangCode | null>(null);
  const [error, setError] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pick = (next: LangCode | null) => {
    setOpen(false);
    setError(null);
    if (next === null) {
      onTranslated(null, null);
      return;
    }
    if (next === currentLanguage) return;
    setPendingLang(next);
    startTransition(async () => {
      try {
        const res = await fetch("/api/translate", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            summary,
            transcript,
            language: next,
            summaryId,
          }),
        });
        const json = (await res.json()) as
          | {
              ok: true;
              summary: StructuredSummary;
              transcript: string;
              language: string;
              cached?: boolean;
            }
          | { ok: false; error: string; message?: string };
        if (!res.ok || !("ok" in json) || !json.ok) {
          setError(t("summary.translate.error"));
          return;
        }
        onTranslated(next, {
          summary: json.summary,
          transcript: json.transcript,
        });
      } catch {
        setError(t("summary.translate.error"));
      } finally {
        setPendingLang(null);
      }
    });
  };

  // Hide the source language from the target list — translating to
  // your own language is a no-op.
  const targets = LANG_CODES.filter((c) => c !== sourceLanguage);
  const cached = cachedLanguages ?? new Set<string>();

  return (
    <div ref={ref} className="relative">
      <Button
        type="button"
        variant="secondary"
        size="sm"
        onClick={() => setOpen((v) => !v)}
        disabled={pending}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        {pending ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <Languages className="h-3.5 w-3.5" />
        )}
        <span className="hidden sm:inline">
          {pending
            ? t("summary.translate.translating")
            : currentLanguage
              ? `${t(`summary.translate.lang.${currentLanguage}`)} ◦ ${t(
                  "summary.translate.button"
                )}`
              : t("summary.translate.button")}
        </span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform",
            open && "rotate-180"
          )}
        />
      </Button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full z-40 mt-2 w-60 origin-top-right overflow-hidden rounded-2xl border border-white/10 bg-[var(--ink-1)]/95 backdrop-blur-xl shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)]"
          >
            <p className="border-b border-white/8 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              {t("summary.translate.menu_label")}
            </p>
            <ul className="max-h-72 overflow-y-auto py-1">
              {currentLanguage && (
                <li>
                  <button
                    type="button"
                    onClick={() => pick(null)}
                    className="flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-foreground/85 hover:bg-white/5"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/50 w-7">
                      ↺
                    </span>
                    <span className="flex-1">
                      {t("summary.translate.original")}
                    </span>
                  </button>
                </li>
              )}
              {targets.map((code) => {
                const isCached = cached.has(code);
                const isCurrent = currentLanguage === code;
                return (
                  <li key={code}>
                    <button
                      type="button"
                      onClick={() => pick(code)}
                      disabled={pendingLang !== null}
                      className="flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-foreground/85 transition-colors hover:bg-white/5 disabled:opacity-50"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/55 w-7">
                        {code.toUpperCase()}
                      </span>
                      <span className="flex-1">
                        {t(`summary.translate.lang.${code}`)}
                      </span>
                      {pendingLang === code ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--acid)]" />
                      ) : isCurrent ? (
                        <Check className="h-3.5 w-3.5 text-[var(--acid)]" />
                      ) : isCached ? (
                        <span
                          title={t("summary.translate.cached_hint")}
                          className="inline-flex items-center text-[var(--acid)]/85"
                        >
                          <History className="h-3.5 w-3.5" />
                        </span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <p className="mt-1 text-[11px] text-rose-300">{error}</p>
      )}
    </div>
  );
}

export type { LangCode };
