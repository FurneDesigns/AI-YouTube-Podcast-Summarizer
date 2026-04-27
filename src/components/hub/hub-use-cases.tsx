/**
 * HubUseCases — 4-persona band on the home.
 *
 * Quick "who this is for" feel: each card has a persona label, a
 * one-line value prop, and a sample workflow. Conversion-leaning.
 *
 * Inputs: none.
 * Outputs: <section>.
 *
 * Dependencies: framer-motion, lucide-react, useT.
 */
"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Mic2, PenLine } from "lucide-react";
import { useT } from "@/lib/i18n/provider";

const PERSONAS = [
  {
    id: "creators",
    icon: Mic2,
    accent: "from-rose-400/35 via-orange-300/30 to-amber-200/30",
    titleKey: "home.use.creators.title",
    bodyKey: "home.use.creators.body",
    flowKey: "home.use.creators.flow",
  },
  {
    id: "researchers",
    icon: GraduationCap,
    accent: "from-sky-400/35 via-cyan-300/30 to-teal-200/30",
    titleKey: "home.use.researchers.title",
    bodyKey: "home.use.researchers.body",
    flowKey: "home.use.researchers.flow",
  },
  {
    id: "teams",
    icon: Briefcase,
    accent: "from-violet-400/35 via-purple-300/30 to-indigo-200/30",
    titleKey: "home.use.teams.title",
    bodyKey: "home.use.teams.body",
    flowKey: "home.use.teams.flow",
  },
  {
    id: "writers",
    icon: PenLine,
    accent: "from-emerald-400/35 via-green-300/30 to-lime-200/30",
    titleKey: "home.use.writers.title",
    bodyKey: "home.use.writers.body",
    flowKey: "home.use.writers.flow",
  },
];

export function HubUseCases() {
  const t = useT();
  return (
    <section className="px-4 pb-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
            {t("home.use.eyebrow")}
          </span>
          <span className="h-px flex-1 bg-white/8" />
        </div>
        <h2 className="mt-5 text-balance text-3xl tracking-tight md:text-5xl">
          {t("home.use.title.a")}{" "}
          <span className="display italic text-foreground/95">
            {t("home.use.title.b")}
          </span>
        </h2>

        <div className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {PERSONAS.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="spotlight relative overflow-hidden rounded-3xl border border-white/8 bg-white/[0.025] p-6"
                data-spotlight
              >
                <span
                  aria-hidden
                  className={
                    "pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-50 blur-2xl bg-gradient-to-br " +
                    p.accent
                  }
                />
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="mt-5 text-lg tracking-tight md:text-xl">
                  {t(p.titleKey)}
                </h3>
                <p className="mt-2 text-sm text-foreground/65">
                  {t(p.bodyKey)}
                </p>
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-foreground/55">
                  {t(p.flowKey)}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
