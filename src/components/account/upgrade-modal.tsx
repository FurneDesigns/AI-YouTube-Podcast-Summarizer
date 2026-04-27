/**
 * UpgradeModal
 *
 * Shown when the API responds with RATE_LIMIT. Displays the user's
 * current usage and routes them to /pricing.
 *
 * Inputs: open, onClose, usage = { usedSeconds, allowanceSeconds, plan }.
 * Outputs: <div role="dialog">.
 *
 * Dependencies: framer-motion, lucide-react, ui Button, lib utils.
 */
"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Sparkles, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UsageBar } from "./usage-bar";
import { useT } from "@/lib/i18n/provider";

interface Props {
  open: boolean;
  onClose: () => void;
  usage?: { usedSeconds: number; allowanceSeconds: number; plan: string };
}

export function UpgradeModal({ open, onClose, usage }: Props) {
  const t = useT();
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
              <Zap className="h-3 w-3" />
              {t("upgrade.badge")}
            </span>

            <h2 className="mt-4 text-balance text-3xl tracking-tight">
              {t("upgrade.title.a")}{" "}
              <span className="display italic text-foreground/95">
                {t("upgrade.title.b")}
              </span>
              .
            </h2>
            <p className="mt-2 text-foreground/65">
              {t("upgrade.body.prefix")} {usage?.plan ?? "free"}
              {t("upgrade.body.suffix")}
            </p>

            {usage && (
              <div className="mt-5">
                <UsageBar
                  usedSeconds={usage.usedSeconds}
                  allowanceSeconds={usage.allowanceSeconds}
                  scope="total"
                  compact
                />
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="text-sm text-foreground/65 hover:text-foreground"
              >
                {t("upgrade.cta.later")}
              </button>
              <Link href="/pricing">
                <Button variant="acid" size="md">
                  <Sparkles className="h-4 w-4" />
                  {t("upgrade.cta.see")}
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
