/**
 * HubHowItWorks — 3-step storyline for the home.
 *
 * Pure server component (no interactivity needed). Numbered cards
 * walk the visitor through "Pick a tool → Drop your input → Ship
 * the output", which covers every tool in the hub at once.
 *
 * Inputs: none.
 * Outputs: <section>.
 *
 * Dependencies: useT (via a tiny client wrapper).
 */
"use client";

import { motion } from "framer-motion";
import { Sparkles, Upload, ArrowDownToLine } from "lucide-react";
import { useT } from "@/lib/i18n/provider";

const STEPS = [
  {
    id: 1,
    icon: Sparkles,
    titleKey: "home.how.step1.title",
    bodyKey: "home.how.step1.body",
  },
  {
    id: 2,
    icon: Upload,
    titleKey: "home.how.step2.title",
    bodyKey: "home.how.step2.body",
  },
  {
    id: 3,
    icon: ArrowDownToLine,
    titleKey: "home.how.step3.title",
    bodyKey: "home.how.step3.body",
  },
];

export function HubHowItWorks() {
  const t = useT();
  return (
    <section className="px-4 pb-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
            {t("home.how.eyebrow")}
          </span>
          <span className="h-px flex-1 bg-white/8" />
        </div>
        <h2 className="mt-5 text-balance text-3xl tracking-tight md:text-5xl">
          {t("home.how.title.a")}{" "}
          <span className="display italic text-foreground/95">
            {t("home.how.title.b")}
          </span>
        </h2>
        <p className="mt-3 max-w-2xl text-foreground/65">
          {t("home.how.subtitle")}
        </p>

        <ol className="mt-10 grid gap-3 md:grid-cols-3">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.li
                key={step.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/8 bg-white/[0.025] p-7"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(214,255,55,0.15),transparent_70%)] blur-2xl"
                />
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/40">
                    {`0${step.id}`}
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-[var(--acid)]">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="mt-6 text-balance text-2xl tracking-tight">
                  {t(step.titleKey)}
                </h3>
                <p className="mt-2 text-sm text-foreground/65 md:text-base">
                  {t(step.bodyKey)}
                </p>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
