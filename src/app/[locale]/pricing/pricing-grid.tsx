/**
 * PricingGrid (client)
 *
 * Interactive 4-tier grid with a Monthly / Yearly toggle. Highlighted
 * Pro tier glows. Used inside the /pricing page.
 *
 * Inputs: none.
 * Outputs: full-width grid section.
 *
 * Dependencies: framer-motion, lucide-react, ui primitives, i18n.
 */
"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Check, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useT } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

type TierId = "free" | "starter" | "pro" | "business";

interface Tier {
  id: TierId;
  monthly: number; // EUR
  hoursKey: string;
  features: string[];
  highlight?: boolean;
  /** "checkout" → POST /api/stripe/checkout. URL → external link. */
  cta: "checkout" | "/" | "/contact";
}

const TIERS: Tier[] = [
  {
    id: "free",
    monthly: 0,
    hoursKey: "pricing.feature.hours.free",
    features: ["pricing.feature.basic", "pricing.feature.history"],
    cta: "/",
  },
  {
    id: "starter",
    monthly: 9,
    hoursKey: "pricing.feature.hours.starter",
    features: [
      "pricing.feature.detailed",
      "pricing.feature.chapters",
      "pricing.feature.export",
      "pricing.feature.history_full",
    ],
    cta: "checkout",
  },
  {
    id: "pro",
    monthly: 19,
    highlight: true,
    hoursKey: "pricing.feature.hours.pro",
    features: [
      "pricing.feature.advanced",
      "pricing.feature.quotes",
      "pricing.feature.actions",
      "pricing.feature.faq",
      "pricing.feature.export",
    ],
    cta: "checkout",
  },
  {
    id: "business",
    monthly: 49,
    hoursKey: "pricing.feature.hours.business",
    features: [
      "pricing.feature.full",
      "pricing.feature.priority",
      "pricing.feature.actions",
      "pricing.feature.faq",
      "pricing.feature.export",
    ],
    cta: "checkout",
  },
];

export function PricingGrid() {
  const t = useT();
  const router = useRouter();
  const [yearly, setYearly] = useState(false);
  const [pendingTier, setPendingTier] = useState<TierId | null>(null);
  const [, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const startCheckout = (tier: TierId) => {
    if (tier === "free") {
      router.push("/sign-up");
      return;
    }
    setError(null);
    setPendingTier(tier);
    startTransition(async () => {
      try {
        const res = await fetch("/api/stripe/checkout", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ plan: tier }),
        });
        const json = (await res.json()) as { url?: string; error?: string; message?: string };
        if (res.status === 401) {
          // Send unauthenticated users to sign in, then return.
          router.push(`/sign-in?next=${encodeURIComponent("/pricing")}`);
          return;
        }
        if (res.status === 403 && json.error === "EMAIL_NOT_VERIFIED") {
          setError("Confirm your email first to upgrade.");
          return;
        }
        if (!json.url) {
          setError(json.message ?? "Couldn't start checkout. Please try again.");
          return;
        }
        window.location.href = json.url;
      } catch {
        setError("Couldn't reach Stripe. Please try again.");
      } finally {
        setPendingTier(null);
      }
    });
  };

  return (
    <section className="px-4 pb-16">
      <div className="mx-auto max-w-6xl">
        {/* Toggle */}
        <div className="mb-10 flex justify-center">
          <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
            <ToggleBtn active={!yearly} onClick={() => setYearly(false)}>
              {t("pricing.toggle.monthly")}
            </ToggleBtn>
            <ToggleBtn active={yearly} onClick={() => setYearly(true)}>
              {t("pricing.toggle.yearly")}
              <span
                className={cn(
                  "ml-2 rounded-full px-2 py-0.5 text-[10px] font-mono uppercase tracking-[0.14em] transition-colors",
                  yearly
                    ? "bg-[var(--ink-0)] text-[var(--acid)]"
                    : "bg-[var(--acid)]/15 text-[var(--acid)]"
                )}
              >
                {t("pricing.toggle.save")}
              </span>
            </ToggleBtn>
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-100">
            {error}
          </div>
        )}

        {/* Grid */}
        <div className="grid gap-3 lg:grid-cols-4">
          {TIERS.map((tier, i) => {
            const monthly = yearly
              ? Math.round(tier.monthly * 12 * 0.8) / 12
              : tier.monthly;
            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className={cn(
                  "spotlight relative flex flex-col rounded-3xl border bg-white/[0.025] p-7 transition-all",
                  tier.highlight
                    ? "border-[var(--acid)]/30 lg:-my-2 lg:scale-[1.03] glow-brand"
                    : "border-white/8 hover:border-white/20"
                )}
                data-spotlight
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

                <div>
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-lg font-medium tracking-tight">
                      {t(`pricing.${tier.id}.name`)}
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/40">
                      0{TIERS.indexOf(tier) + 1}
                    </span>
                  </div>

                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span
                      className={cn(
                        "ticker-num text-5xl font-medium tracking-tight",
                        tier.highlight && "gradient-text-static"
                      )}
                    >
                      €{Math.round(monthly)}
                    </span>
                    <span className="text-sm text-foreground/55">
                      {tier.id === "free"
                        ? t(`pricing.${tier.id}.period`)
                        : `/${t("pricing.toggle.monthly").toLowerCase()}`}
                    </span>
                  </div>
                  {yearly && tier.monthly > 0 && (
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/40">
                      billed yearly · €{tier.monthly * 12 * 0.8 | 0}/year
                    </p>
                  )}
                </div>

                <div className="my-6 h-px bg-white/8" />

                <ul className="space-y-2.5 text-sm">
                  <li className="flex items-start gap-2.5 font-medium">
                    <Check className="mt-0.5 h-4 w-4 text-[var(--acid)]" />
                    {t(tier.hoursKey)}
                  </li>
                  {tier.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 text-foreground/75"
                    >
                      <Check className="mt-0.5 h-4 w-4 text-[var(--acid)]/70" />
                      {t(f)}
                    </li>
                  ))}
                </ul>

                {tier.cta === "checkout" ? (
                  <Button
                    className="mt-7 w-full"
                    variant={tier.highlight ? "acid" : "secondary"}
                    size="md"
                    onClick={() => startCheckout(tier.id)}
                    disabled={pendingTier !== null}
                  >
                    {pendingTier === tier.id ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Redirecting…
                      </>
                    ) : (
                      t(`pricing.${tier.id}.cta`)
                    )}
                  </Button>
                ) : (
                  <Link href={tier.cta} className="mt-7">
                    <Button
                      className="w-full"
                      variant={tier.highlight ? "acid" : "secondary"}
                      size="md"
                    >
                      {t(`pricing.${tier.id}.cta`)}
                    </Button>
                  </Link>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ToggleBtn({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      type="button"
      className={cn(
        "relative inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
        active ? "text-white" : "text-foreground/60 hover:text-foreground"
      )}
    >
      {active && (
        <motion.span
          layoutId="pricing-toggle"
          transition={{ type: "spring", stiffness: 400, damping: 32 }}
          className="absolute inset-0 -z-10 rounded-full bg-[linear-gradient(110deg,var(--brand-1),var(--brand-3))]"
        />
      )}
      {children}
    </button>
  );
}
