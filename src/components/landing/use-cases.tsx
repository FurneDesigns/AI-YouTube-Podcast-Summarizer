/**
 * Use cases — editorial cards with hover lift + accent bar
 *
 * 4 categories with mini-illustrations (animated gradient orbs + icon),
 * pseudo "tag chips" giving a glimpse of the kind of insight extracted.
 *
 * Inputs: none.
 * Outputs: <section>.
 *
 * Dependencies: framer-motion, lucide-react, ui section header, i18n.
 */
"use client";

import { motion } from "framer-motion";
import {
  Headphones,
  GraduationCap,
  Mic,
  Presentation,
} from "lucide-react";
import { SectionHeader } from "./section-header";
import { useT } from "@/lib/i18n/provider";

const CASES = [
  {
    icon: Headphones,
    titleKey: "section.usecases.podcasts.title",
    bodyKey: "section.usecases.podcasts.body",
    accent: "linear-gradient(135deg, #ec4899, #fb7185)",
    chips: ["3h ↘ 5min", "Quotes", "Chapters"],
  },
  {
    icon: GraduationCap,
    titleKey: "section.usecases.tutorials.title",
    bodyKey: "section.usecases.tutorials.body",
    accent: "linear-gradient(135deg, #22d3ee, #6366f1)",
    chips: ["Steps", "Code refs", "Timestamps"],
  },
  {
    icon: Mic,
    titleKey: "section.usecases.interviews.title",
    bodyKey: "section.usecases.interviews.body",
    accent: "linear-gradient(135deg, #fbbf24, #ec4899)",
    chips: ["Quotes", "Speakers", "Themes"],
  },
  {
    icon: Presentation,
    titleKey: "section.usecases.talks.title",
    bodyKey: "section.usecases.talks.body",
    accent: "linear-gradient(135deg, #a855f7, #6366f1)",
    chips: ["Notes", "FAQ", "Action items"],
  },
] as const;

export function UseCases() {
  const t = useT();
  return (
    <section className="relative px-4 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          number="05"
          eyebrow={t("section.usecases.eyebrow")}
          title={
            <>
              {t("section.usecases.title.prefix")}{" "}
              <span className="display italic text-foreground/95">
                {t("section.usecases.title.accent")}
              </span>
              {t("section.usecases.title.suffix")
                ? " " + t("section.usecases.title.suffix")
                : ""}
            </>
          }
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CASES.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="spotlight group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/8 bg-white/[0.025] p-5 transition-transform hover:-translate-y-0.5"
                data-spotlight
              >
                <div className="relative mb-5 h-32 overflow-hidden rounded-2xl border border-white/5 bg-[var(--ink-1)]">
                  <span
                    aria-hidden
                    className="absolute -right-12 -top-12 h-44 w-44 rounded-full opacity-70 blur-2xl"
                    style={{ background: c.accent }}
                  />
                  <span className="absolute inset-0 noise" />
                  <span
                    className="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl text-white"
                    style={{ background: c.accent }}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="absolute right-3 bottom-3 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/55">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="text-lg tracking-tight md:text-xl">
                  {t(c.titleKey)}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-foreground/65">
                  {t(c.bodyKey)}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {c.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-foreground/55"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
