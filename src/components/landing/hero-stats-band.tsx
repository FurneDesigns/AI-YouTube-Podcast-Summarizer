/**
 * HeroStatsBand
 *
 * Full-width editorial strip placed directly under the hero. Three example
 * metrics (2h 14m → 47s → 12 chapters) framed as INPUT / OUTPUT / DETECTED
 * with thin vertical dividers and a subtle bottom rule.
 *
 * Inputs: none.
 * Outputs: <section>.
 *
 * Dependencies: framer-motion, i18n.
 */
"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useT } from "@/lib/i18n/provider";

const ITEMS = [
  { tagKey: "stats_band.in.tag", valueKey: "stats_band.in.value", labelKey: "stats_band.in.label" },
  { tagKey: "stats_band.out.tag", valueKey: "stats_band.out.value", labelKey: "stats_band.out.label" },
  { tagKey: "stats_band.detected.tag", valueKey: "stats_band.detected.value", labelKey: "stats_band.detected.label" },
];

export function HeroStatsBand() {
  const t = useT();
  return (
    <section className="relative px-4 pt-2 pb-10">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-7xl border-y border-white/8"
      >
        <div className="grid grid-cols-1 divide-y divide-white/8 md:grid-cols-3 md:divide-x md:divide-y-0">
          {ITEMS.map((item, i) => (
            <div
              key={item.tagKey}
              className="relative px-6 py-8 md:px-10 md:py-10"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45">
                0{i + 1} · {t(item.tagKey)}
              </span>
              <div className="ticker-num mt-3 text-5xl font-medium leading-none tracking-tight md:text-6xl">
                <span className="gradient-text-static">{t(item.valueKey)}</span>
              </div>
              <div className="mt-3 text-sm leading-snug text-foreground/55">
                {t(item.labelKey)}
              </div>
              {i < ITEMS.length - 1 && (
                <span
                  aria-hidden
                  className="absolute -right-4 top-1/2 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-[var(--ink-0)] text-foreground/45 md:inline-flex"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
