/**
 * AnonUpgradeModal
 *
 * Shown when /api/summarize rejects an anonymous visitor with either
 * ANON_QUOTA (already used the single free summary) or
 * ANON_DURATION_LIMIT (video over the 45-minute cap). Copy adapts to
 * the case; CTA leads to /sign-up.
 *
 * Inputs: open, onClose, kind, requestedSeconds?, limitSeconds.
 * Outputs: <div role="dialog">.
 *
 * Dependencies: framer-motion, lucide-react, ui Button, useT,
 *               formatDuration, LocaleLink.
 */
"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock, Sparkles, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { useT } from "@/lib/i18n/provider";
import { formatDuration } from "@/lib/utils";

interface Props {
  open: boolean;
  onClose: () => void;
  kind: "quota" | "duration";
  /** Length of the offending video. Only meaningful for "duration". */
  requestedSeconds?: number;
  /** The 45-min cap (in seconds) — passed through for display. */
  limitSeconds?: number;
}

export function AnonUpgradeModal({
  open,
  onClose,
  kind,
  requestedSeconds,
  limitSeconds,
}: Props) {
  const t = useT();
  const isDuration = kind === "duration";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[var(--ink-0)]/70 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 bg-[var(--ink-1)] p-7 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
          >
            <button
              onClick={onClose}
              aria-label={t("action.close")}
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-foreground/55 hover:bg-white/5 hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--acid)]/15 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--acid)]">
              {isDuration ? <Clock className="h-3 w-3" /> : <Zap className="h-3 w-3" />}
              {isDuration
                ? t("anon.badge.duration")
                : t("anon.badge.quota")}
            </span>

            <h2 className="mt-4 text-balance text-3xl tracking-tight">
              {isDuration
                ? t("anon.title.duration.a")
                : t("anon.title.quota.a")}{" "}
              <span className="display italic text-foreground/95">
                {isDuration
                  ? t("anon.title.duration.b")
                  : t("anon.title.quota.b")}
              </span>
              .
            </h2>

            <p className="mt-3 text-foreground/70">
              {isDuration ? (
                <>
                  {t("anon.body.duration.prefix")}{" "}
                  {requestedSeconds ? (
                    <strong className="text-foreground">
                      {formatDuration(requestedSeconds)}
                    </strong>
                  ) : null}{" "}
                  {t("anon.body.duration.middle")}{" "}
                  <strong className="text-foreground">
                    {formatDuration(limitSeconds ?? 45 * 60)}
                  </strong>
                  {t("anon.body.duration.suffix")}
                </>
              ) : (
                t("anon.body.quota")
              )}
            </p>

            {/* Free plan pitch */}
            <div className="mt-6 rounded-2xl border border-[var(--acid)]/25 bg-[linear-gradient(180deg,rgba(214,255,55,0.08),transparent)] p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--acid)]">
                {t("anon.free.eyebrow")}
              </p>
              <p className="mt-2 text-balance text-xl tracking-tight md:text-2xl">
                {t("anon.free.title.a")}{" "}
                <span className="display italic text-foreground/95">
                  {t("anon.free.title.b")}
                </span>
              </p>
              <ul className="mt-4 space-y-2 text-sm text-foreground/80">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[var(--acid)]" />
                  <span>{t("anon.free.bullet.hours")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[var(--acid)]" />
                  <span>{t("anon.free.bullet.history")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[var(--acid)]" />
                  <span>{t("anon.free.bullet.translate")}</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="text-sm text-foreground/65 hover:text-foreground"
              >
                {t("anon.cta.later")}
              </button>
              <Link href="/sign-up">
                <Button variant="acid" size="md">
                  <Sparkles className="h-4 w-4" />
                  {t("anon.cta.signup")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
