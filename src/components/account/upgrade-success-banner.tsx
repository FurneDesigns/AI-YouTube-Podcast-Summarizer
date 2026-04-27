/**
 * UpgradeSuccessBanner (client)
 *
 * Auto-shows on the dashboard when ?upgrade=success arrives back from
 * Stripe Checkout. Strips the query param on dismiss.
 *
 * Inputs: none (reads URL).
 * Outputs: <div> | null.
 *
 * Dependencies: framer-motion, lucide-react, next/navigation.
 */
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import { useT } from "@/lib/i18n/provider";

export function UpgradeSuccessBanner() {
  const t = useT();
  const router = useRouter();
  const params = useSearchParams();
  const success = params.get("upgrade") === "success";
  const planParam = params.get("plan");
  const [open, setOpen] = useState(success);

  useEffect(() => {
    if (success && !open) {
      const sp = new URLSearchParams(params.toString());
      sp.delete("upgrade");
      sp.delete("plan");
      const qs = sp.toString();
      router.replace(`/dashboard${qs ? `?${qs}` : ""}`);
    }
  }, [success, open, params, router]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mx-auto mb-6 flex max-w-7xl items-center gap-3 rounded-2xl border border-[var(--acid)]/30 bg-[linear-gradient(180deg,rgba(214,255,55,0.08),transparent)] p-4"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--acid)]/40 bg-[var(--acid)]/15 text-[var(--acid)]">
            <CheckCircle2 className="h-4 w-4" />
          </span>
          <div className="flex-1 min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45">
              {t("upgrade.success.title")}
            </p>
            <p className="mt-1 text-sm text-foreground/80">
              {planParam
                ? t("upgrade.success.body.with_plan").replace(
                    "{plan}",
                    `${planParam[0]?.toUpperCase()}${planParam.slice(1)}`
                  )
                : t("upgrade.success.body.generic")}
            </p>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label={t("action.dismiss")}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-foreground/55 hover:bg-white/5 hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
