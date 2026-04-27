/**
 * Compression visualization (signature section)
 *
 * Visual metaphor for the product. A wide row of input bars (representing
 * raw audio) animates and "compresses" into a small set of output bars
 * (representing structured insight). Drives home the value prop.
 *
 * Inputs: none.
 * Outputs: <section>.
 *
 * Dependencies: framer-motion, ui section header, i18n.
 */
"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "./section-header";
import { useT } from "@/lib/i18n/provider";

const INPUT_BARS = Array.from({ length: 64 }, (_, i) => {
  // Pseudo-random heights derived from index for stable hydration.
  // Rounded to integers so the server-rendered `style="height: …px"`
  // matches what React computes on the client.
  const v = Math.sin(i * 1.7) * 30 + Math.cos(i * 0.9) * 18;
  return Math.max(8, Math.min(60, Math.round(30 + v)));
});

const OUTPUT_BARS = [
  { h: 56, labelKey: "compression.chapters.intro" },
  { h: 72, labelKey: "compression.chapters.framework" },
  { h: 48, labelKey: "compression.chapters.case_study" },
  { h: 64, labelKey: "compression.chapters.qa" },
  { h: 40, labelKey: "compression.chapters.closing" },
] as const;

export function CompressionViz() {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <section id="how" className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          number="01"
          eyebrow={t("section.compression.eyebrow")}
          title={
            <>
              {t("section.compression.title.a")}{" "}
              <span className="display italic text-foreground/95">
                {t("section.compression.title.b")}
              </span>{" "}
              {t("section.compression.title.c")}
            </>
          }
          subtitle={t("section.compression.subtitle")}
        />

        <div
          ref={ref}
          className="mt-12 overflow-hidden rounded-3xl border border-white/8 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-4 sm:p-6 md:p-10"
        >
          <div className="grid items-center gap-6 md:gap-8 lg:grid-cols-[1.3fr_auto_1fr]">
            {/* INPUT */}
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-3">
                <span className="eyebrow">
                  <span>{t("section.compression.in.label")}</span>
                </span>
                <span className="ticker-num text-2xl font-medium text-foreground/85 sm:text-3xl md:text-4xl">
                  {t("section.compression.in.value")}
                </span>
              </div>
              <div className="mt-4 flex h-20 items-end gap-[2px] overflow-hidden rounded-2xl border border-white/8 bg-[var(--ink-1)] p-2 sm:h-24 sm:gap-[3px] sm:p-3">
                {INPUT_BARS.map((h, i) => (
                  <motion.span
                    key={i}
                    initial={{ scaleY: 0.2, opacity: 0.4 }}
                    animate={
                      inView
                        ? {
                            scaleY: [0.2, 1, h / 60],
                            opacity: [0.4, 1, 0.85],
                          }
                        : {}
                    }
                    transition={{
                      duration: 1.4,
                      delay: i * 0.012,
                      ease: "easeOut",
                    }}
                    style={{
                      height: `${h}px`,
                      backgroundImage:
                        "linear-gradient(180deg, rgba(99,102,241,0.95), rgba(236,72,153,0.85))",
                      transformOrigin: "bottom",
                      borderRadius: "2px",
                      flex: "1 1 0",
                      minWidth: 0,
                    }}
                  />
                ))}
              </div>
              <div className="mt-3 flex flex-col gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/40 sm:flex-row sm:items-center sm:justify-between">
                <span>{t("compression.input.note1")}</span>
                <span>{t("compression.input.note2")}</span>
              </div>
            </div>

            {/* CONNECTOR */}
            <div className="hidden flex-col items-center gap-3 lg:flex">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/40">
                {t("compression.connector.compress")}
              </span>
              <motion.span
                initial={{ scale: 0.6, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : {}}
                transition={{ delay: 1.5, type: "spring", stiffness: 280 }}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--acid)] text-[color:var(--ink-0)] glow-acid"
              >
                <ArrowRight className="h-5 w-5" />
              </motion.span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/40">
                {t("compression.connector.ratio")}
              </span>
            </div>
            <div className="my-2 flex items-center gap-3 lg:hidden">
              <span className="h-px flex-1 bg-white/8" />
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--acid)] text-[color:var(--ink-0)] glow-acid">
                <ArrowRight className="h-4 w-4 rotate-90" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/40">
                {t("compression.connector.ratio")}
              </span>
              <span className="h-px flex-1 bg-white/8" />
            </div>

            {/* OUTPUT */}
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-3">
                <span className="eyebrow">
                  <span>{t("section.compression.out.label")}</span>
                </span>
                <span className="ticker-num text-2xl font-medium sm:text-3xl md:text-4xl">
                  <span className="gradient-text-static">
                    {t("section.compression.out.value")}
                  </span>
                </span>
              </div>

              <div className="mt-4 flex h-20 items-end gap-1.5 overflow-hidden rounded-2xl border border-[var(--acid)]/25 bg-[linear-gradient(180deg,rgba(214,255,55,0.08),transparent)] p-2 sm:h-24 sm:gap-3 sm:p-3">
                {OUTPUT_BARS.map((b, i) => (
                  <motion.div
                    key={b.labelKey}
                    initial={{ scaleY: 0, opacity: 0 }}
                    animate={inView ? { scaleY: 1, opacity: 1 } : {}}
                    transition={{
                      delay: 1.2 + i * 0.08,
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ transformOrigin: "bottom" }}
                    className="relative flex min-w-0 flex-1 flex-col items-center"
                  >
                    <span
                      className="w-full rounded-md"
                      style={
                        i === 1
                          ? {
                              height: `${b.h}px`,
                              backgroundColor: "var(--acid)",
                            }
                          : {
                              height: `${b.h}px`,
                              backgroundImage:
                                "linear-gradient(180deg, var(--brand-2), var(--brand-3))",
                            }
                      }
                    />
                  </motion.div>
                ))}
              </div>

              <div className="mt-3 grid grid-cols-5 gap-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-foreground/50 sm:gap-3 sm:text-[10px] sm:tracking-[0.14em]">
                {OUTPUT_BARS.map((b) => (
                  <span key={b.labelKey} className="truncate text-center">
                    {t(b.labelKey)}
                  </span>
                ))}
              </div>
              <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/45 sm:text-right">
                {t("section.compression.note")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
