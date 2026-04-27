/**
 * PricingGrid (client) — generalized across the 10-tool hub
 *
 * Single, unified pricing model: every tier ships with ALL 10 AI
 * tools. What scales between plans is the volume — measured in
 * minutes (video / audio tools) and tokens (text / AI tools), plus
 * images for the media generator.
 *
 * Layout:
 *   - 4-tier card grid (Free / Starter / Pro / Business) with the
 *     three category quotas per tier.
 *   - Below: a comparison table that lists every tool with its
 *     per-plan quota in the unit that fits the tool.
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
import {
  Check,
  Clapperboard,
  Image as ImageIcon,
  Loader2,
  Sparkles,
  Type,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useT } from "@/lib/i18n/provider";
import { TOOLS } from "@/lib/tools/registry";
import { cn } from "@/lib/utils";

type TierId = "free" | "starter" | "pro" | "business";

/** Quotas exposed in the pricing UI. Backend enforcement still lives
 *  in lib/auth/usage and only covers `videoMinutes` today (the live
 *  YouTube tool). Token / image quotas are pre-defined for the stub
 *  tools so the pricing page can already communicate the model. */
interface Quotas {
  /** Video + audio tools (YouTube summarizer, Transcript generator). */
  videoMinutes: number | "unlimited";
  /** All text / writing AI tools (text + pdf + notes + key points +
   *  outline + research + writing assistant). */
  textTokens: number | "unlimited";
  /** AI media generator: images per period. */
  mediaImages: number | "unlimited";
  /** "total" → lifetime cap (Free).
   *  "monthly" → per-billing-period reset (Starter / Pro / Business). */
  scope: "total" | "monthly";
}

interface Tier {
  id: TierId;
  monthly: number; // EUR
  highlight?: boolean;
  cta: "checkout" | "/" | "/contact";
  quotas: Quotas;
}

const TIERS: Tier[] = [
  {
    id: "free",
    monthly: 0,
    cta: "/",
    quotas: {
      videoMinutes: 120, // 2 h lifetime
      textTokens: 50_000,
      mediaImages: 10,
      scope: "total",
    },
  },
  {
    id: "starter",
    monthly: 9,
    cta: "checkout",
    quotas: {
      videoMinutes: 600, // 10 h / mo
      textTokens: 500_000,
      mediaImages: 50,
      scope: "monthly",
    },
  },
  {
    id: "pro",
    monthly: 19,
    highlight: true,
    cta: "checkout",
    quotas: {
      videoMinutes: 1800, // 30 h / mo
      textTokens: 2_000_000,
      mediaImages: 200,
      scope: "monthly",
    },
  },
  {
    id: "business",
    monthly: 49,
    cta: "checkout",
    quotas: {
      videoMinutes: 6000, // 100 h / mo
      textTokens: 8_000_000,
      mediaImages: 800,
      scope: "monthly",
    },
  },
];

/** Per-tool quota mapping. Each tool draws from one of three meters
 *  so quotas stay legible (3 numbers per plan instead of 10). The
 *  pricing comparison table renders this as: tool row × plan column. */
type Meter = "videoMinutes" | "textTokens" | "mediaImages";

const TOOL_METER: Record<string, Meter> = {
  "youtube-video-summarizer": "videoMinutes",
  "transcript-generator": "videoMinutes",
  "text-summarizer": "textTokens",
  "pdf-summarizer": "textTokens",
  "ai-notes-generator": "textTokens",
  "key-points-extractor": "textTokens",
  "content-outline-generator": "textTokens",
  "research-summary-tool": "textTokens",
  "ai-writing-assistant": "textTokens",
  "ai-media-generator": "mediaImages",
};

function formatMinutes(value: number | "unlimited"): string {
  if (value === "unlimited") return "∞";
  if (value >= 60) {
    const h = value / 60;
    return Number.isInteger(h) ? `${h} h` : `${h.toFixed(1)} h`;
  }
  return `${value} min`;
}

function formatTokens(value: number | "unlimited"): string {
  if (value === "unlimited") return "∞";
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(value % 1_000_000 === 0 ? 0 : 1)}M`;
  if (value >= 1_000) return `${Math.round(value / 1_000)}k`;
  return String(value);
}

function formatImages(value: number | "unlimited"): string {
  if (value === "unlimited") return "∞";
  return String(value);
}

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
        const json = (await res.json()) as {
          url?: string;
          error?: string;
          message?: string;
        };
        if (res.status === 401) {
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

  const periodLabel = (tier: Tier) =>
    tier.quotas.scope === "total"
      ? t("pricing.scope.total")
      : t("pricing.scope.monthly");

  return (
    <section className="px-4 pb-16">
      <div className="mx-auto max-w-6xl">
        {/* "All tools, every plan" rail */}
        <div className="mb-10 flex flex-col items-center gap-4">
          <Badge variant="soft" className="border-[var(--acid)]/35 bg-[var(--acid)]/10 text-[var(--acid)]">
            <Sparkles className="h-3 w-3" />
            {t("pricing.all_tools.badge")}
          </Badge>
          <p className="max-w-2xl text-center text-foreground/70">
            {t("pricing.all_tools.body")}
          </p>

          {/* Toggle */}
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

        {/* Tier cards */}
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

                {/* Always-on banner: every tool in every plan */}
                <p className="mb-5 flex items-center gap-2 text-sm font-medium">
                  <Check className="h-4 w-4 text-[var(--acid)]" />
                  {t("pricing.feature.all_tools")}
                </p>

                <ul className="space-y-3 text-sm">
                  <QuotaLine
                    icon={<Clapperboard className="h-4 w-4" />}
                    labelKey="pricing.meter.video"
                    value={formatMinutes(tier.quotas.videoMinutes)}
                    period={periodLabel(tier)}
                  />
                  <QuotaLine
                    icon={<Type className="h-4 w-4" />}
                    labelKey="pricing.meter.text"
                    value={`${formatTokens(tier.quotas.textTokens)} ${t(
                      "pricing.meter.text.unit"
                    )}`}
                    period={periodLabel(tier)}
                  />
                  <QuotaLine
                    icon={<ImageIcon className="h-4 w-4" />}
                    labelKey="pricing.meter.media"
                    value={`${formatImages(tier.quotas.mediaImages)} ${t(
                      "pricing.meter.media.unit"
                    )}`}
                    period={periodLabel(tier)}
                  />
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

        {/* Detailed per-tool comparison table */}
        <div className="mt-16">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              {t("pricing.compare.label")}
            </span>
            <span className="h-px flex-1 bg-white/8" />
          </div>
          <h3 className="mt-4 text-balance text-2xl tracking-tight md:text-3xl">
            {t("pricing.compare.title.a")}{" "}
            <span className="display italic text-foreground/95">
              {t("pricing.compare.title.b")}
            </span>
          </h3>

          {/* Desktop / tablet: wide 5-column table. */}
          <div className="mt-6 hidden overflow-x-auto rounded-3xl border border-white/8 md:block">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-white/[0.03]">
                <tr className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/55">
                  <th className="px-4 py-3 md:w-72">
                    {t("pricing.compare.col.tool")}
                  </th>
                  {TIERS.map((tier) => (
                    <th key={tier.id} className="px-4 py-3 text-center">
                      {t(`pricing.${tier.id}.name`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TOOLS.map((tool) => {
                  const meter = TOOL_METER[tool.slug] ?? "textTokens";
                  const Icon = tool.icon;
                  return (
                    <tr
                      key={tool.id}
                      className="border-t border-white/5 transition-colors hover:bg-white/[0.02]"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-foreground/75">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="font-medium text-foreground">
                              {t(tool.nameKey)}
                            </p>
                            <p className="truncate text-[11px] text-foreground/55">
                              {meter === "videoMinutes"
                                ? t("pricing.meter.video")
                                : meter === "mediaImages"
                                  ? t("pricing.meter.media")
                                  : t("pricing.meter.text")}
                            </p>
                          </div>
                        </div>
                      </td>
                      {TIERS.map((tier) => {
                        const value = tier.quotas[meter];
                        const display =
                          meter === "videoMinutes"
                            ? formatMinutes(value)
                            : meter === "mediaImages"
                              ? `${formatImages(value)} ${t(
                                  "pricing.meter.media.unit"
                                )}`
                              : `${formatTokens(value)} ${t(
                                  "pricing.meter.text.unit"
                                )}`;
                        return (
                          <td
                            key={tier.id}
                            className={cn(
                              "px-4 py-3 text-center text-foreground/85 tabular-nums",
                              tier.highlight && "font-medium"
                            )}
                          >
                            {display}
                            <span className="ml-1 text-[10px] uppercase tracking-[0.16em] text-foreground/45">
                              /{tier.quotas.scope === "total" ? t("pricing.scope.total.short") : t("pricing.scope.monthly.short")}
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile: per-tool card with the 4 quotas stacked inside.
              No horizontal scroll, full-width cards, the Pro plan
              row gets the acid highlight to mirror the grid above. */}
          <ul className="mt-6 space-y-3 md:hidden">
            {TOOLS.map((tool) => {
              const meter = TOOL_METER[tool.slug] ?? "textTokens";
              const Icon = tool.icon;
              return (
                <li
                  key={tool.id}
                  className="overflow-hidden rounded-2xl border border-white/8 bg-white/[0.025]"
                >
                  <div className="flex items-center gap-3 border-b border-white/8 bg-white/[0.02] px-4 py-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-foreground/85">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">
                        {t(tool.nameKey)}
                      </p>
                      <p className="truncate text-[11px] text-foreground/55">
                        {meter === "videoMinutes"
                          ? t("pricing.meter.video")
                          : meter === "mediaImages"
                            ? t("pricing.meter.media")
                            : t("pricing.meter.text")}
                      </p>
                    </div>
                  </div>
                  <ul className="divide-y divide-white/5">
                    {TIERS.map((tier) => {
                      const value = tier.quotas[meter];
                      const display =
                        meter === "videoMinutes"
                          ? formatMinutes(value)
                          : meter === "mediaImages"
                            ? `${formatImages(value)} ${t(
                                "pricing.meter.media.unit"
                              )}`
                            : `${formatTokens(value)} ${t(
                                "pricing.meter.text.unit"
                              )}`;
                      return (
                        <li
                          key={tier.id}
                          className={cn(
                            "flex items-center justify-between gap-3 px-4 py-2.5 text-sm",
                            tier.highlight && "bg-[var(--acid)]/5"
                          )}
                        >
                          <span
                            className={cn(
                              "font-mono text-[10px] uppercase tracking-[0.18em]",
                              tier.highlight
                                ? "text-[var(--acid)]"
                                : "text-foreground/55"
                            )}
                          >
                            {t(`pricing.${tier.id}.name`)}
                          </span>
                          <span
                            className={cn(
                              "tabular-nums text-foreground/85",
                              tier.highlight && "font-medium text-foreground"
                            )}
                          >
                            {display}
                            <span className="ml-1 text-[10px] uppercase tracking-[0.16em] text-foreground/45">
                              /
                              {tier.quotas.scope === "total"
                                ? t("pricing.scope.total.short")
                                : t("pricing.scope.monthly.short")}
                            </span>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              );
            })}
          </ul>

          <p className="mt-4 text-center text-[12px] text-foreground/55">
            {t("pricing.compare.footnote")}
          </p>
        </div>
      </div>
    </section>
  );
}

function QuotaLine({
  icon,
  labelKey,
  value,
  period,
}: {
  icon: React.ReactNode;
  labelKey: string;
  value: string;
  period: string;
}) {
  const t = useT();
  return (
    <li className="flex items-center gap-3">
      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-foreground/85">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-medium text-foreground">
          <span className="ticker-num tabular-nums">{value}</span>
          <span className="ml-1.5 text-[11px] uppercase tracking-[0.16em] text-foreground/45">
            {period}
          </span>
        </span>
        <span className="block text-[11px] text-foreground/55">
          {t(labelKey)}
        </span>
      </span>
    </li>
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
