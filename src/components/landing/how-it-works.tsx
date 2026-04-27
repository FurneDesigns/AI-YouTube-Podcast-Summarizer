/**
 * "How it works" — vertical stepper with glowing trail
 *
 * Three steps connected by a vertical SVG path that draws as it scrolls
 * into view. Each step is a numbered milestone card on alternating sides,
 * with an icon disc and a short caption.
 *
 * Inputs: none.
 * Outputs: <section>.
 *
 * Dependencies: framer-motion, lucide-react, ui section header, i18n.
 */
"use client";

import { motion } from "framer-motion";
import { Link as LinkIcon, Brain, FileText } from "lucide-react";
import { SectionHeader } from "./section-header";
import { useT } from "@/lib/i18n/provider";

const STEPS = [
  {
    icon: LinkIcon,
    titleKey: "section.how.s1.title",
    bodyKey: "section.how.s1.body",
    badgeKey: "section.how.s1.badge",
    accent: "from-indigo-400 to-violet-500",
  },
  {
    icon: Brain,
    titleKey: "section.how.s2.title",
    bodyKey: "section.how.s2.body",
    badgeKey: "section.how.s2.badge",
    accent: "from-fuchsia-500 to-rose-500",
  },
  {
    icon: FileText,
    titleKey: "section.how.s3.title",
    bodyKey: "section.how.s3.body",
    badgeKey: "section.how.s3.badge",
    accent: "from-cyan-400 to-indigo-500",
  },
] as const;

export function HowItWorks() {
  const t = useT();
  return (
    <section className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          number="02"
          eyebrow={t("section.how.eyebrow")}
          title={
            <>
              {t("section.how.title.prefix")}{" "}
              <span className="display italic text-foreground/95">
                {t("section.how.title.accent")}
              </span>{" "}
              {t("section.how.title.suffix")}
            </>
          }
        />

        <div className="relative mt-16">
          {/* Center trail line (visible on lg+) */}
          <span
            aria-hidden
            className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 lg:block"
            style={{
              background:
                "linear-gradient(to bottom, transparent, rgba(255,255,255,0.18) 12%, rgba(255,255,255,0.18) 88%, transparent)",
            }}
          />

          <ol className="space-y-12 lg:space-y-24">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              const onLeft = i % 2 === 0;
              return (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.55, delay: i * 0.05 }}
                  className="relative grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:items-center"
                >
                  {/* Left side */}
                  <div className={onLeft ? "lg:text-right" : "hidden lg:block"}>
                    {onLeft && <StepCard step={step} />}
                  </div>

                  {/* Center node */}
                  <div className="flex items-center justify-center lg:px-2">
                    <div className="relative">
                      <span
                        className={`inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br ${step.accent} text-white shadow-[0_10px_30px_-8px_rgba(168,85,247,0.55)]`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="absolute -inset-2 -z-10 rounded-full bg-[var(--acid)] opacity-25 blur-xl" />
                      <span className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full border border-white/20 bg-[var(--ink-0)] font-mono text-[10px] text-foreground/80">
                        {i + 1}
                      </span>
                    </div>
                  </div>

                  {/* Right side */}
                  <div className={!onLeft ? "lg:text-left" : "hidden lg:block"}>
                    {!onLeft && <StepCard step={step} />}
                  </div>

                  {/* Mobile body (always shown on small screens) */}
                  <div className="lg:hidden">
                    <StepCard step={step} />
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

function StepCard({
  step,
}: {
  step: { titleKey: string; bodyKey: string; badgeKey: string };
}) {
  const t = useT();
  return (
    <div className="inline-block max-w-md text-left">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45">
        {t(step.badgeKey)}
      </span>
      <h3 className="mt-3 text-2xl tracking-tight md:text-3xl">
        {t(step.titleKey)}
      </h3>
      <p className="mt-2 text-foreground/65 leading-relaxed">
        {t(step.bodyKey)}
      </p>
    </div>
  );
}
