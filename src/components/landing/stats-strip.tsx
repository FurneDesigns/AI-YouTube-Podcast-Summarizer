/**
 * Stats strip
 *
 * 4 large animated counters in a row beneath the hero. Numbers tick up
 * once when scrolled into view.
 *
 * Inputs: none.
 * Outputs: <section>.
 *
 * Dependencies: framer-motion, i18n.
 */
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useT } from "@/lib/i18n/provider";

interface StatDef {
  valueKey: string;
  labelKey: string;
  suffix?: string;
}

const STATS: readonly StatDef[] = [
  { valueKey: "stats.in.value", labelKey: "stats.in.label", suffix: "+" },
  { valueKey: "stats.summaries.value", labelKey: "stats.summaries.label" },
  { valueKey: "stats.languages.value", labelKey: "stats.languages.label" },
  { valueKey: "stats.rating.value", labelKey: "stats.rating.label", suffix: "/5" },
];

function useTickValue(target: number, active: boolean, durationMs = 1100) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, target, durationMs]);
  return val;
}

function format(value: number, raw: string) {
  if (raw.includes(",")) {
    return Math.round(value).toLocaleString("en-US");
  }
  if (raw.includes(".")) {
    return value.toFixed(1);
  }
  return Math.round(value).toString();
}

function Stat({
  valueKey,
  labelKey,
  suffix,
  active,
}: StatDef & { active: boolean }) {
  const t = useT();
  const raw = t(valueKey);
  const target = parseFloat(raw.replace(/[,]/g, ""));
  const v = useTickValue(target, active);
  return (
    <div className="relative px-6 py-7 md:py-9">
      <div className="ticker-num text-4xl font-medium tracking-tight md:text-5xl">
        <span className="gradient-text-static">{format(v, raw)}</span>
        {suffix && <span className="text-foreground/55">{suffix}</span>}
      </div>
      <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45">
        {t(labelKey)}
      </div>
    </div>
  );
}

export function StatsStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  return (
    <section className="relative px-4 py-12">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mx-auto grid max-w-7xl grid-cols-2 overflow-hidden rounded-3xl border border-white/8 bg-white/[0.02] md:grid-cols-4"
      >
        {STATS.map((s, i) => (
          <div
            key={s.valueKey}
            className={
              "relative " +
              (i !== 0 ? "border-l border-white/5" : "") +
              (i >= 2 ? " border-t border-white/5 md:border-t-0" : "")
            }
          >
            <Stat {...s} active={inView} />
          </div>
        ))}
      </motion.div>
    </section>
  );
}
