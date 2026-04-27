/**
 * Pricing page (/pricing)
 *
 * Editorial pricing layout matching the site-wide max-w-6xl rhythm:
 *   PageHero → trust strip → PricingGrid (with monthly/yearly toggle)
 *   → comparison table → billing FAQ → enterprise CTA.
 *
 * Inputs: none.
 * Outputs: <main>.
 *
 * Dependencies: page primitives, pricing grid, ui primitives, i18n.
 */
import type { Metadata } from "next";
import Link from "next/link";
import {
  Check,
  Minus,
  ShieldCheck,
  RefreshCcw,
  Lock,
  Receipt,
  ArrowRight,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import { PageShell } from "@/components/page/shell";
import { PageHero } from "@/components/page/page-hero";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getServerT } from "@/lib/i18n/server";
import { PricingGrid } from "./pricing-grid";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple plans for the AI YouTube & Podcast Summarizer. Start free, upgrade when you need more hours. Free, Starter (€9), Pro (€19), Business (€49).",
  alternates: { canonical: "/pricing" },
};

const TRUST = [
  { icon: RefreshCcw, key: "pricing.trust.cancel" },
  { icon: ShieldCheck, key: "pricing.trust.refund" },
  { icon: Lock, key: "pricing.trust.secure" },
  { icon: Receipt, key: "pricing.trust.vat" },
] as const;

/** Feature comparison rows. Cell values may be:
 *   - boolean → renders ✓ / —
 *   - string  → translation key resolved at render time
 *  Order matches plans: free, starter, pro, business.
 */
type Cell = boolean | string;
const COMPARE_ROWS: { labelKey: string; cols: Cell[] }[] = [
  {
    labelKey: "pricing.compare.row.hours",
    cols: [
      "pricing.compare.value.hours.free",
      "pricing.compare.value.hours.starter",
      "pricing.compare.value.hours.pro",
      "pricing.compare.value.hours.business",
    ],
  },
  { labelKey: "pricing.compare.row.short", cols: [true, true, true, true] },
  { labelKey: "pricing.compare.row.detailed", cols: [false, true, true, true] },
  { labelKey: "pricing.compare.row.chapters", cols: [false, true, true, true] },
  {
    labelKey: "pricing.compare.row.takeaways",
    cols: [
      "pricing.compare.value.takeaways.basic",
      "pricing.compare.value.takeaways.detailed",
      "pricing.compare.value.takeaways.advanced",
      "pricing.compare.value.takeaways.advanced",
    ],
  },
  { labelKey: "pricing.compare.row.quotes", cols: [false, false, true, true] },
  { labelKey: "pricing.compare.row.actions", cols: [false, false, true, true] },
  { labelKey: "pricing.compare.row.faq", cols: [false, false, true, true] },
  { labelKey: "pricing.compare.row.export", cols: [false, true, true, true] },
  {
    labelKey: "pricing.compare.row.history",
    cols: [
      "pricing.compare.value.history.limited",
      "pricing.compare.value.history.full",
      "pricing.compare.value.history.full",
      "pricing.compare.value.history.full",
    ],
  },
  { labelKey: "pricing.compare.row.priority", cols: [false, false, false, true] },
  {
    labelKey: "pricing.compare.row.support",
    cols: [
      "pricing.compare.value.support.community",
      "pricing.compare.value.support.standard",
      "pricing.compare.value.support.priority",
      "pricing.compare.value.support.dedicated",
    ],
  },
];

const PLAN_HEAD_KEYS: ["pricing.free.name", "pricing.starter.name", "pricing.pro.name", "pricing.business.name"] = [
  "pricing.free.name",
  "pricing.starter.name",
  "pricing.pro.name",
  "pricing.business.name",
];

const FAQS = [
  ["pricing.faq.q1", "pricing.faq.a1"],
  ["pricing.faq.q2", "pricing.faq.a2"],
  ["pricing.faq.q3", "pricing.faq.a3"],
  ["pricing.faq.q4", "pricing.faq.a4"],
] as const;

export default async function PricingPage() {
  const t = await getServerT();
  return (
    <PageShell>
      <PageHero
        number="P · 02"
        eyebrow={t("pricing.eyebrow")}
        title={
          <>
            {t("pricing.hero.title.a")}{" "}
            <span className="display italic text-foreground/95">
              {t("pricing.hero.title.b")}
            </span>{" "}
            {t("pricing.hero.title.c")}
          </>
        }
        subtitle={t("pricing.hero.subtitle")}
      />

      {/* Trust strip */}
      <section className="px-4 pb-12">
        <div className="mx-auto max-w-6xl">
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02] md:grid-cols-4">
            {TRUST.map(({ icon: Icon, key }) => (
              <li
                key={key}
                className="flex items-center gap-3 bg-[var(--ink-0)]/40 px-5 py-4"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-foreground/85">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-sm text-foreground/75">{t(key)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tiers */}
      <PricingGrid />

      {/* Comparison table */}
      <section className="px-4 pb-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              P · 03 — {t("pricing.compare.title")}
            </span>
            <span className="h-px flex-1 bg-white/8" />
          </div>
          <h2 className="mt-5 text-balance text-3xl tracking-tight md:text-5xl">
            {t("pricing.compare.title.a")}{" "}
            <span className="display italic text-foreground/95">
              {t("pricing.compare.title.b")}
            </span>
          </h2>
          <p className="mt-3 max-w-2xl text-foreground/65">
            {t("pricing.compare.subtitle")}
          </p>

          {/* Desktop: classic 4-column table */}
          <div className="mt-10 hidden overflow-x-auto rounded-3xl border border-white/8 bg-white/[0.02] md:block">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/8 text-foreground/55">
                  <th className="py-4 pl-6 pr-4 font-mono text-[10px] uppercase tracking-[0.18em]">
                    {t("pricing.compare.feature")}
                  </th>
                  {PLAN_HEAD_KEYS.map((h, i) => (
                    <th
                      key={h}
                      className={
                        "py-4 px-4 text-center font-mono text-[10px] uppercase tracking-[0.18em] " +
                        (i === 2 ? "text-[var(--acid)]" : "text-foreground/55")
                      }
                    >
                      {t(h)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row, ri) => (
                  <tr
                    key={row.labelKey}
                    className={
                      "border-b border-white/5 last:border-b-0 " +
                      (ri % 2 === 1 ? "bg-white/[0.015]" : "")
                    }
                  >
                    <td className="py-4 pl-6 pr-4 text-foreground/85">
                      {t(row.labelKey)}
                    </td>
                    {row.cols.map((cell, ci) => (
                      <td
                        key={ci}
                        className={
                          "py-4 px-4 text-center " +
                          (ci === 2
                            ? "bg-[linear-gradient(180deg,rgba(214,255,55,0.06),transparent)]"
                            : "")
                        }
                      >
                        <Cell
                          value={typeof cell === "string" ? t(cell) : cell}
                          highlight={ci === 2}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile: one accordion-style card per plan */}
          <div className="mt-8 space-y-3 md:hidden">
            {PLAN_HEAD_KEYS.map((planKey, planIdx) => {
              const isPro = planIdx === 2;
              return (
                <details
                  key={planKey}
                  open={isPro}
                  className={
                    "group overflow-hidden rounded-3xl border bg-white/[0.02] " +
                    (isPro ? "border-[var(--acid)]/35" : "border-white/8")
                  }
                >
                  <summary
                    className={
                      "flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 " +
                      (isPro ? "bg-[linear-gradient(180deg,rgba(214,255,55,0.08),transparent)]" : "")
                    }
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/45">
                        0{planIdx + 1}
                      </span>
                      <span
                        className={
                          "text-base font-medium tracking-tight " +
                          (isPro ? "text-[var(--acid)]" : "text-foreground")
                        }
                      >
                        {t(planKey)}
                      </span>
                      {isPro && (
                        <span className="rounded-full border border-[var(--acid)]/40 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--acid)]">
                          {t("pricing.pro.badge")}
                        </span>
                      )}
                    </span>
                    <span
                      aria-hidden
                      className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45 transition-transform group-open:rotate-180"
                    >
                      ▾
                    </span>
                  </summary>
                  <ul className="divide-y divide-white/5 px-2 pb-2">
                    {COMPARE_ROWS.map((row) => {
                      const cell = row.cols[planIdx];
                      return (
                        <li
                          key={row.labelKey}
                          className="flex items-baseline justify-between gap-4 px-3 py-3"
                        >
                          <span className="text-sm text-foreground/75">
                            {t(row.labelKey)}
                          </span>
                          <span className="text-right">
                            <Cell
                              value={typeof cell === "string" ? t(cell) : cell}
                              highlight={isPro}
                            />
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </details>
              );
            })}
          </div>
        </div>
      </section>

      {/* Billing FAQ */}
      <section className="px-4 pb-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              P · 04 — FAQ
            </span>
            <h2 className="mt-5 text-balance text-3xl tracking-tight md:text-4xl">
              {t("pricing.faq.title")}
              <span className="display italic text-foreground/95">.</span>
            </h2>
            <p className="mt-3 max-w-md text-foreground/65">
              {t("pricing.faq.aside.lead")}
            </p>
            <Link
              href="/contact"
              className="group mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-foreground/85 transition-colors hover:border-[var(--acid)]/40 hover:bg-white/[0.05] hover:text-foreground"
            >
              {t("pricing.faq.aside.cta")}
              <ArrowRight className="h-3.5 w-3.5 text-[var(--acid)] transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="rounded-3xl border border-white/8 bg-white/[0.02]">
            {FAQS.map(([qk, ak], i) => (
              <details
                key={qk}
                className="group border-b border-white/5 px-6 py-5 last:border-b-0"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/40">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base font-medium text-foreground md:text-lg">
                      {t(qk)}
                    </span>
                  </span>
                  <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-foreground/45 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 pl-12 text-sm leading-relaxed text-foreground/65 md:text-base">
                  {t(ak)}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise CTA */}
      <section className="px-4 pb-24">
        <div className="mx-auto max-w-6xl rounded-[36px] border border-white/8 bg-white/[0.02] p-8 md:p-14">
          <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
            <div>
              <Badge variant="brand" className="mb-4">
                <Sparkles className="h-3 w-3" />
                {t("pricing.enterprise.badge")}
              </Badge>
              <h2 className="text-balance text-3xl tracking-tight md:text-5xl">
                {t("pricing.enterprise.title.a")}{" "}
                <span className="display italic">
                  {t("pricing.enterprise.title.b")}
                </span>
                {t("pricing.enterprise.title.c")}
              </h2>
              <p className="mt-3 max-w-xl text-foreground/65">
                {t("pricing.enterprise.body")}
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 md:items-end">
              <Link href="/contact">
                <Button variant="acid" size="lg">
                  {t("pricing.enterprise.cta")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/40">
                {t("pricing.enterprise.note")}
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Cell({
  value,
  highlight,
}: {
  value: boolean | string;
  highlight?: boolean;
}) {
  if (value === true) {
    return (
      <Check
        className={
          "mx-auto h-4 w-4 " +
          (highlight ? "text-[var(--acid)]" : "text-foreground/85")
        }
      />
    );
  }
  if (value === false) {
    return <Minus className="mx-auto h-4 w-4 text-foreground/25" />;
  }
  return (
    <span
      className={
        "text-xs font-medium " +
        (highlight ? "text-[var(--acid)]" : "text-foreground/75")
      }
    >
      {value}
    </span>
  );
}
