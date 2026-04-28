/**
 * VerifiedModal (client)
 *
 * Auto-opens on the dashboard when ?verified=1 is present (set after a
 * successful email confirmation redirect). Celebrates the unlock and
 * removes the query param on dismissal.
 *
 * Inputs: name.
 * Outputs: <div role="dialog">.
 *
 * Dependencies: framer-motion, lucide-react, ui Button.
 */
"use client";

import { useEffect, useState } from "react";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n/provider";

export function VerifiedModal({ name }: { name: string }) {
  const t = useT();
  const router = useRouter();
  const params = useSearchParams();
  const fromQuery = params.get("verified") === "1";
  const [open, setOpen] = useState(fromQuery);

  useEffect(() => {
    if (fromQuery && !open) {
      const sp = new URLSearchParams(params.toString());
      sp.delete("verified");
      const qs = sp.toString();
      router.replace(`/dashboard${qs ? `?${qs}` : ""}`);
    }
  }, [fromQuery, open, params, router]);

  const firstName = name.split(" ")[0] || "there";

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
          onClick={() => setOpen(false)}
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
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[var(--acid)]/35 bg-[var(--ink-1)] p-7 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
          >
            <button
              onClick={() => setOpen(false)}
              aria-label={t("action.close")}
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-foreground/55 hover:bg-white/5 hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>

            <span
              aria-hidden
              className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[radial-gradient(closest-side,rgba(214,255,55,0.25),transparent_70%)] blur-2xl"
            />

            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--acid)]/15 text-[var(--acid)]">
              <CheckCircle2 className="h-6 w-6" />
            </span>

            <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[var(--acid)]/15 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--acid)]">
              <Sparkles className="h-3 w-3" />
              {t("verified.badge")}
            </span>

            <h2 className="mt-3 text-balance text-3xl tracking-tight md:text-4xl">
              {t("verified.title.a")}{" "}
              <span className="display italic text-foreground/95">
                {t("verified.title.b")}
              </span>
              .
            </h2>

            <p className="mt-3 text-foreground/70">
              {t("verified.body.prefix")} {firstName}
              {t("verified.body.suffix")}
            </p>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
              <Button variant="ghost" size="md" onClick={() => setOpen(false)}>
                {t("verified.cta.stay")}
              </Button>
              <Link href="/" onClick={() => setOpen(false)}>
                <Button variant="acid" size="md">
                  <Sparkles className="h-4 w-4" />
                  {t("verified.cta.try")}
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
