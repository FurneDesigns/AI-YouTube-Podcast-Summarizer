/**
 * Pricing page (/pricing)
 *
 * 4 tiers (Free, Starter, Pro, Business) with feature comparison.
 *
 * Inputs: none.
 * Outputs: <main>.
 *
 * Dependencies: ui primitives, landing nav/footer, i18n.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { Nav } from "@/components/landing/nav";
import { Footer } from "@/components/landing/footer";
import { SectionHeader } from "@/components/landing/section-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { t } from "@/lib/i18n/dictionary";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple plans for the AI YouTube & Podcast Summarizer. Start free, upgrade when you need more hours. Free, Starter (€9), Pro (€19), Business (€49).",
  alternates: { canonical: "/pricing" },
};

interface Tier {
  id: "free" | "starter" | "pro" | "business";
  hoursKey: string;
  features: string[];
  highlight?: boolean;
}

const TIERS: Tier[] = [
  {
    id: "free",
    hoursKey: "pricing.feature.hours.free",
    features: ["pricing.feature.basic", "pricing.feature.history"],
  },
  {
    id: "starter",
    hoursKey: "pricing.feature.hours.starter",
    features: [
      "pricing.feature.detailed",
      "pricing.feature.chapters",
      "pricing.feature.export",
      "pricing.feature.history_full",
    ],
  },
  {
    id: "pro",
    highlight: true,
    hoursKey: "pricing.feature.hours.pro",
    features: [
      "pricing.feature.advanced",
      "pricing.feature.quotes",
      "pricing.feature.actions",
      "pricing.feature.faq",
      "pricing.feature.export",
    ],
  },
  {
    id: "business",
    hoursKey: "pricing.feature.hours.business",
    features: [
      "pricing.feature.full",
      "pricing.feature.priority",
      "pricing.feature.actions",
      "pricing.feature.faq",
      "pricing.feature.export",
    ],
  },
];

export default function PricingPage() {
  return (
    <main id="top" className="relative">
      <Nav />
      <section className="px-4 pt-12 md:pt-20">
        <SectionHeader
          eyebrow={t("pricing.eyebrow")}
          title={t("pricing.title")}
          subtitle={t("pricing.subtitle")}
        />
      </section>

      <section className="px-4 py-12 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-4">
          {TIERS.map((tier) => (
            <Card
              key={tier.id}
              gradient={tier.highlight}
              className={cn(
                "relative flex flex-col p-7 transition-all",
                tier.highlight
                  ? "lg:-my-2 lg:scale-[1.03] glow-brand"
                  : "hover:border-white/20"
              )}
            >
              {tier.highlight && (
                <Badge variant="brand" className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Sparkles className="h-3 w-3" />
                  {t("pricing.pro.badge")}
                </Badge>
              )}
              <div>
                <h3 className="text-lg font-semibold tracking-tight">
                  {t(`pricing.${tier.id}.name`)}
                </h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span
                    className={cn(
                      "text-5xl font-semibold tracking-tight",
                      tier.highlight && "gradient-text-static"
                    )}
                  >
                    {t(`pricing.${tier.id}.price`)}
                  </span>
                  <span className="text-sm text-foreground/60">
                    {t(`pricing.${tier.id}.period`)}
                  </span>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5 text-sm">
                <li className="flex items-start gap-2.5 font-medium">
                  <Check className="mt-0.5 h-4 w-4 text-fuchsia-300" />
                  {t(tier.hoursKey)}
                </li>
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-foreground/75">
                    <Check className="mt-0.5 h-4 w-4 text-fuchsia-300/80" />
                    {t(f)}
                  </li>
                ))}
              </ul>

              <Link href="/" className="mt-7">
                <Button
                  className="w-full"
                  variant={tier.highlight ? "primary" : "secondary"}
                  size="md"
                >
                  {t(`pricing.${tier.id}.cta`)}
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
