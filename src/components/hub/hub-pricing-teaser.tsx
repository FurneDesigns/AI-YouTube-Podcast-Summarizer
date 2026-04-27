/**
 * HubPricingTeaser — compressed 4-tier preview for the home.
 *
 * Lightweight echo of /pricing — no toggles, no comparison table,
 * just a clean strip with the headline quota per plan and a CTA.
 * Drives traffic to /pricing for the full breakdown.
 *
 * Inputs: none.
 * Outputs: <section>.
 *
 * Dependencies: framer-motion, lucide-react, locale-link, useT.
 */
"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

interface TeaserTier {
  id: "free" | "starter" | "pro" | "business";
  monthly: number;
  hours: number;
  highlight?: boolean;
}

const TIERS: TeaserTier[] = [
  { id: "free", monthly: 0, hours: 2 },
  { id: "starter", monthly: 9, hours: 10 },
  { id: "pro", monthly: 19, hours: 30, highlight: true },
  { id: "business", monthly: 49, hours: 100 },
];

export function HubPricingTeaser() {
  const t = useT();
  return (
    <section className="px-4 pb-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
            {t("home.price.eyebrow")}
          </span>
          <span className="h-px flex-1 bg-white/8" />
        </div>
        <div className="mt-5 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-balance text-3xl tracking-tight md:text-5xl">
              {t("home.price.title.a")}{" "}
              <span className="display italic text-foreground/95">
                {t("home.price.title.b")}
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-foreground/65">
              {t("home.price.subtitle")}
            </p>
          </div>
          <Link href="/pricing">
            <Button variant="ghost" size="md">
              {t("home.price.cta_full")}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-4">
          {TIERS.map((tier, i) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className={cn(
                "relative flex flex-col rounded-3xl border bg-white/[0.025] p-5",
                tier.highlight
                  ? "border-[var(--acid)]/35 lg:-my-1 lg:scale-[1.02] glow-brand"
                  : "border-white/8"
              )}
            >
              {tier.highlight && (
                <Badge
                  variant="brand"
                  className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap"
                >
                  <Sparkles className="h-3 w-3" />
                  {t("pricing.pro.badge")}
                </Badge>
              )}
              <div className="flex items-baseline justify-between">
                <h3 className="text-base font-medium tracking-tight">
                  {t(`pricing.${tier.id}.name`)}
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/40">
                  0{i + 1}
                </span>
              </div>
              <p className="mt-4 flex items-baseline gap-1">
                <span className={cn(
                  "ticker-num text-3xl font-medium tracking-tight",
                  tier.highlight && "gradient-text-static"
                )}>
                  €{tier.monthly}
                </span>
                <span className="text-xs text-foreground/55">
                  {tier.id === "free"
                    ? t("home.price.forever")
                    : `/${t("pricing.toggle.monthly").toLowerCase()}`}
                </span>
              </p>
              <p className="mt-3 text-sm text-foreground/75">
                <span className="ticker-num font-medium tabular-nums">
                  {tier.hours}h
                </span>{" "}
                {tier.id === "free"
                  ? t("home.price.scope.total")
                  : t("home.price.scope.monthly")}
              </p>
              <p className="mt-1 text-[11px] text-foreground/45">
                {t("home.price.fineprint")}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
