/**
 * Hero — editorial bento layout
 *
 * Left column (~3/5): kicker eyebrow, large mixed-style headline (sans + serif
 * italic with paper-color highlight rectangle behind a key word), subtitle,
 * URL input form, sample chips, and a key-stat row.
 *
 * Right column (~2/5): live preview card with animated waveform.
 *
 * Inputs: none.
 * Outputs: <section>.
 *
 * Dependencies: framer-motion, ui primitives, summarizer, sample chips,
 *               preview card.
 */
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Summarizer } from "@/components/summarizer/summarizer";
import { SampleChips } from "./sample-chips";
import { PreviewCard } from "./preview-card";
import { t } from "@/lib/i18n/dictionary";

export function Hero() {
  const [seedUrl, setSeedUrl] = useState("");

  return (
    <section className="relative isolate px-4 pt-6 pb-12 md:pt-10 md:pb-20">
      <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
        {/* Left column */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="eyebrow"
          >
            <span className="text-foreground/65">00 — Compression</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] border border-white/10 px-2 py-0.5 text-foreground/70 normal-case tracking-normal">
              <Sparkles className="h-3 w-3 text-[var(--acid)]" />
              {t("hero.eyebrow")}
            </span>
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 text-balance text-[44px] leading-[1.02] tracking-tight md:text-[64px] lg:text-[76px] font-medium"
          >
            <span className="block">{t("hero.title.line1")}</span>
            <span className="mt-1 block">
              <span className="display italic text-foreground/90">into</span>{" "}
              <span className="mark">
                <span>minutes</span>
              </span>{" "}
              <span className="display italic text-foreground/90">of</span>{" "}
              <span className="gradient-text-static">insight.</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-foreground/65 md:text-lg"
          >
            {t("hero.subtitle")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-8 max-w-2xl"
          >
            <Summarizer url={seedUrl} onUrlChange={setSeedUrl} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-5 max-w-2xl"
          >
            <SampleChips onPick={(url) => setSeedUrl(url)} />
          </motion.div>

          {/* Key stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-10 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02]"
          >
            {[
              ["2h 14m", "average podcast"],
              ["47s", "to read summary"],
              ["12", "chapters detected"],
            ].map(([num, label]) => (
              <div key={label} className="bg-[var(--ink-0)]/40 p-4">
                <div className="ticker-num text-2xl font-medium md:text-3xl">
                  <span className="gradient-text-static">{num}</span>
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/45">
                  {label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right column — preview card */}
        <div className="relative">
          <PreviewCard />
        </div>
      </div>
    </section>
  );
}
