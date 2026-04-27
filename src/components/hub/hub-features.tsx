/**
 * HubFeatures (client) — value-prop bento for the home page.
 *
 * Editorial 6-card bento that calls out why the hub matters:
 * one plan, editorial-first design, multilingual, cached
 * translations, exportable everywhere, fast pipeline. Each card has
 * an icon + title + body. The big spanning card hosts the headline
 * value prop.
 *
 * Inputs: none.
 * Outputs: <section>.
 *
 * Dependencies: framer-motion, lucide-react, useT.
 */
"use client";

import { motion } from "framer-motion";
import {
  Boxes,
  Languages,
  PencilRuler,
  Rocket,
  Save,
  Share2,
} from "lucide-react";
import { useT } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

interface FeatureCard {
  id: string;
  icon: typeof Boxes;
  titleKey: string;
  bodyKey: string;
  span?: "wide";
}

const CARDS: FeatureCard[] = [
  {
    id: "one-plan",
    icon: Boxes,
    titleKey: "home.feat.plan.title",
    bodyKey: "home.feat.plan.body",
    span: "wide",
  },
  {
    id: "editorial",
    icon: PencilRuler,
    titleKey: "home.feat.editorial.title",
    bodyKey: "home.feat.editorial.body",
  },
  {
    id: "multilingual",
    icon: Languages,
    titleKey: "home.feat.lang.title",
    bodyKey: "home.feat.lang.body",
  },
  {
    id: "cached",
    icon: Save,
    titleKey: "home.feat.cache.title",
    bodyKey: "home.feat.cache.body",
  },
  {
    id: "export",
    icon: Share2,
    titleKey: "home.feat.export.title",
    bodyKey: "home.feat.export.body",
  },
  {
    id: "fast",
    icon: Rocket,
    titleKey: "home.feat.fast.title",
    bodyKey: "home.feat.fast.body",
  },
];

export function HubFeatures() {
  const t = useT();
  return (
    <section className="px-4 pb-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
            {t("home.feat.eyebrow")}
          </span>
          <span className="h-px flex-1 bg-white/8" />
        </div>
        <h2 className="mt-5 text-balance text-3xl tracking-tight md:text-5xl">
          {t("home.feat.title.a")}{" "}
          <span className="display italic text-foreground/95">
            {t("home.feat.title.b")}
          </span>
        </h2>
        <p className="mt-3 max-w-2xl text-foreground/65">
          {t("home.feat.subtitle")}
        </p>

        <div className="mt-10 grid gap-3 md:grid-cols-3 md:auto-rows-[minmax(180px,auto)]">
          {CARDS.map((card, i) => {
            const Icon = card.icon;
            const isWide = card.span === "wide";
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: (i % 6) * 0.04 }}
                className={cn(
                  "spotlight group relative flex flex-col overflow-hidden rounded-3xl border border-white/8 bg-white/[0.025] p-6 transition-colors hover:border-white/20",
                  isWide && "md:col-span-2 md:row-span-2 md:p-8"
                )}
                data-spotlight
              >
                {isWide && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -left-12 -top-12 h-56 w-56 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(214,255,55,0.18),transparent_70%)] blur-2xl"
                  />
                )}
                <span
                  className={cn(
                    "inline-flex shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]",
                    isWide ? "h-14 w-14" : "h-11 w-11"
                  )}
                >
                  <Icon
                    className={cn(
                      isWide ? "h-6 w-6 text-[var(--acid)]" : "h-5 w-5 text-foreground/85"
                    )}
                  />
                </span>
                <h3
                  className={cn(
                    "mt-5 text-balance tracking-tight",
                    isWide ? "text-2xl md:text-3xl" : "text-lg md:text-xl"
                  )}
                >
                  {t(card.titleKey)}
                </h3>
                <p
                  className={cn(
                    "mt-2 text-foreground/70",
                    isWide ? "max-w-md md:text-lg" : "text-sm"
                  )}
                >
                  {t(card.bodyKey)}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
