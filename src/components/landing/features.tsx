/**
 * Features — bento grid
 *
 * 1 large feature card (with mini diagram) + 5 smaller cards. Each card
 * gets a hover spotlight via the global CursorTracker.
 *
 * Inputs: none.
 * Outputs: <section id="features">.
 *
 * Dependencies: framer-motion, lucide-react, ui section header, i18n.
 */
"use client";

import { motion } from "framer-motion";
import {
  Braces,
  Layers,
  Globe,
  Search,
  Zap,
  ShieldCheck,
} from "lucide-react";
import { SectionHeader } from "./section-header";
import { useT } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

const SMALL = [
  { icon: Layers, titleKey: "section.features.f2.title", bodyKey: "section.features.f2.body" },
  { icon: Globe, titleKey: "section.features.f3.title", bodyKey: "section.features.f3.body" },
  { icon: Search, titleKey: "section.features.f4.title", bodyKey: "section.features.f4.body" },
  { icon: Zap, titleKey: "section.features.f5.title", bodyKey: "section.features.f5.body" },
  { icon: ShieldCheck, titleKey: "section.features.f6.title", bodyKey: "section.features.f6.body" },
] as const;

export function Features() {
  const t = useT();
  return (
    <section id="features" className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          number="03"
          eyebrow={t("section.features.eyebrow")}
          title={
            <>
              {t("section.features.title.prefix")}{" "}
              <span className="display italic text-foreground/95">
                {t("section.features.title.accent")}
              </span>
            </>
          }
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3 md:grid-rows-2 md:auto-rows-min">
          {/* Large hero card — JSON output. The min-h keeps the JSON
              preview readable; the rest of the bento sizes to content
              instead of getting padded out by a fixed row track. */}
          <FeatureCard
            className="md:col-span-2 md:row-span-2 md:min-h-[26rem]"
            spotlight
            big
          >
            <div className="flex h-full flex-col">
              <FeatureHeader
                icon={<Braces className="h-4 w-4" />}
                titleKey="section.features.f1.title"
                bodyKey="section.features.f1.body"
              />
              {/* Mini JSON preview */}
              <div className="mt-auto overflow-hidden rounded-2xl border border-white/10 bg-[var(--ink-0)]/70 backdrop-blur-md">
                <div className="flex items-center gap-2 border-b border-white/8 px-4 py-2">
                  <span className="h-2 w-2 rounded-full bg-rose-400/70" />
                  <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
                  <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.14em] text-foreground/45">
                    summary.json
                  </span>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-foreground/80">
{`{
  `}<span className="text-[var(--lavender)]">{`"title"`}</span>{`: `}<span className="text-[var(--acid)]">{`"How frameworks eat productivity"`}</span>{`,
  `}<span className="text-[var(--lavender)]">{`"chapters"`}</span>{`: [
    { `}<span className="text-[var(--lavender)]">{`"timestamp"`}</span>{`: `}<span className="text-[var(--acid)]">{`"00:00"`}</span>{`, `}<span className="text-[var(--lavender)]">{`"title"`}</span>{`: `}<span className="text-[var(--acid)]">{`"Intro"`}</span>{` },
    { `}<span className="text-[var(--lavender)]">{`"timestamp"`}</span>{`: `}<span className="text-[var(--acid)]">{`"08:42"`}</span>{`, `}<span className="text-[var(--lavender)]">{`"title"`}</span>{`: `}<span className="text-[var(--acid)]">{`"Framework"`}</span>{` }
  ],
  `}<span className="text-[var(--lavender)]">{`"keyTakeaways"`}</span>{`: [`}<span className="text-[var(--acid)]">{`"…"`}</span>{`],
  `}<span className="text-[var(--lavender)]">{`"importantQuotes"`}</span>{`: [`}<span className="text-[var(--acid)]">{`"…"`}</span>{`],
  `}<span className="text-[var(--lavender)]">{`"actionItems"`}</span>{`: [`}<span className="text-[var(--acid)]">{`"…"`}</span>{`]
}`}
                </pre>
              </div>
            </div>
          </FeatureCard>

          {SMALL.map((f, i) => {
            const Icon = f.icon;
            return (
              <FeatureCard key={i} spotlight>
                <FeatureHeader
                  icon={<Icon className="h-4 w-4" />}
                  titleKey={f.titleKey}
                  bodyKey={f.bodyKey}
                />
              </FeatureCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  className,
  big,
  spotlight,
  children,
}: {
  className?: string;
  big?: boolean;
  spotlight?: boolean;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45 }}
      data-spotlight={spotlight ? "" : undefined}
      className={cn(
        "spotlight relative overflow-hidden rounded-3xl border border-white/8 bg-white/[0.025] p-6 transition-colors hover:border-white/15",
        big && "p-7",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

function FeatureHeader({
  icon,
  titleKey,
  bodyKey,
}: {
  icon: React.ReactNode;
  titleKey: string;
  bodyKey: string;
}) {
  const t = useT();
  return (
    <div className="mb-5">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-foreground/85">
        {icon}
      </span>
      <h3 className="mt-4 text-lg tracking-tight md:text-xl">
        {t(titleKey)}
      </h3>
      <p className="mt-1 text-sm leading-relaxed text-foreground/65">
        {t(bodyKey)}
      </p>
    </div>
  );
}
