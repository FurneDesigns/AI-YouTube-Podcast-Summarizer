/**
 * LoadingStages
 *
 * Animated multi-stage indicator for the summarization flow.
 * Stages: analyzing → fetching → summarizing → finishing.
 *
 * Inputs: stage index.
 * Outputs: animated list of stages.
 *
 * Dependencies: framer-motion, lucide-react, i18n dictionary.
 */
"use client";

import { motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { useT } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

export type Stage = 0 | 1 | 2 | 3;

const STAGE_KEYS = [
  "loading.analyzing",
  "loading.fetching",
  "loading.summarizing",
  "loading.finishing",
] as const;

export function LoadingStages({ stage }: { stage: Stage }) {
  const t = useT();
  return (
    <div className="space-y-3" role="status" aria-live="polite">
      {STAGE_KEYS.map((key, i) => {
        const state =
          i < stage ? "done" : i === stage ? "active" : "idle";
        return (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={cn(
              "flex items-center gap-3 rounded-2xl px-4 py-3 border",
              state === "active"
                ? "border-white/20 bg-white/5"
                : state === "done"
                  ? "border-white/10 bg-white/[0.03]"
                  : "border-white/5 bg-transparent opacity-60"
            )}
          >
            <span
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-full border",
                state === "done" &&
                  "border-emerald-400/40 bg-emerald-400/15 text-emerald-300",
                state === "active" &&
                  "border-white/20 bg-[linear-gradient(110deg,var(--brand-1),var(--brand-3))] text-white",
                state === "idle" && "border-white/10 text-foreground/40"
              )}
            >
              {state === "done" ? (
                <Check className="h-3.5 w-3.5" />
              ) : state === "active" ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <span className="text-[11px] font-mono">{i + 1}</span>
              )}
            </span>
            <span
              className={cn(
                "text-sm",
                state === "active" ? "text-foreground" : "text-foreground/70"
              )}
            >
              {t(key)}
            </span>
            {state === "active" && (
              <span className="ml-auto h-1 w-24 overflow-hidden rounded-full bg-white/10">
                <span className="block h-full w-full origin-left bg-[linear-gradient(110deg,var(--brand-1),var(--brand-3))] animate-(--animate-bar)" />
              </span>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
