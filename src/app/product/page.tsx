/**
 * Product page (/product)
 *
 * Deeper dive into what Scripty does: pipeline overview, output anatomy,
 * supported content types, and a CTA back to the home summarizer.
 *
 * All copy is sourced from the i18n dictionary (`product.*` and shared
 * `section.features.*` namespaces).
 *
 * Inputs: none.
 * Outputs: <main>.
 *
 * Dependencies: page primitives, ui, lucide-react, i18n server helper.
 */
import type { Metadata } from "next";
import Link from "next/link";
import {
  Sparkles,
  Braces,
  Layers,
  Globe,
  Zap,
  ShieldCheck,
  Search,
  ArrowRight,
} from "lucide-react";
import { PageShell } from "@/components/page/shell";
import { PageHero } from "@/components/page/page-hero";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getServerT } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "Product",
  description:
    "How Scripty turns long-form YouTube content into structured, multilingual insight — chunking pipeline, output schema, and the features that make it fast.",
  alternates: { canonical: "/product" },
};

const PIPELINE_KEYS = [
  { n: "01", titleKey: "product.pipeline.s1.title", bodyKey: "product.pipeline.s1.body" },
  { n: "02", titleKey: "product.pipeline.s2.title", bodyKey: "product.pipeline.s2.body" },
  { n: "03", titleKey: "product.pipeline.s3.title", bodyKey: "product.pipeline.s3.body" },
  { n: "04", titleKey: "product.pipeline.s4.title", bodyKey: "product.pipeline.s4.body" },
  { n: "05", titleKey: "product.pipeline.s5.title", bodyKey: "product.pipeline.s5.body" },
  { n: "06", titleKey: "product.pipeline.s6.title", bodyKey: "product.pipeline.s6.body" },
];

const FEATURE_KEYS = [
  { icon: Braces, titleKey: "section.features.f1.title", bodyKey: "section.features.f1.body" },
  { icon: Layers, titleKey: "section.features.f2.title", bodyKey: "section.features.f2.body" },
  { icon: Globe, titleKey: "section.features.f3.title", bodyKey: "section.features.f3.body" },
  { icon: Search, titleKey: "section.features.f4.title", bodyKey: "section.features.f4.body" },
  { icon: Zap, titleKey: "section.features.f5.title", bodyKey: "section.features.f5.body" },
  { icon: ShieldCheck, titleKey: "section.features.f6.title", bodyKey: "section.features.f6.body" },
];

const SCHEMA_KEYS = [
  ["title", "product.schema.title.hint"],
  ["shortSummary", "product.schema.shortSummary.hint"],
  ["detailedSummary", "product.schema.detailedSummary.hint"],
  ["keyTakeaways", "product.schema.keyTakeaways.hint"],
  ["chapters", "product.schema.chapters.hint"],
  ["importantQuotes", "product.schema.importantQuotes.hint"],
  ["actionItems", "product.schema.actionItems.hint"],
  ["topics", "product.schema.topics.hint"],
  ["faq", "product.schema.faq.hint"],
] as const;

export default async function ProductPage() {
  const t = await getServerT();
  return (
    <PageShell>
      <PageHero
        number={t("product.number")}
        eyebrow={t("product.eyebrow")}
        title={
          <>
            {t("product.title.a")}{" "}
            <span className="display italic text-foreground/95">
              {t("product.title.b")}
            </span>{" "}
            {t("product.title.c")}{" "}
            <span className="gradient-text-static">
              {t("product.title.d")}
            </span>
          </>
        }
        subtitle={t("product.subtitle")}
      />

      {/* Pipeline grid */}
      <section className="px-4 pb-20">
        <div className="mx-auto grid max-w-7xl gap-3 md:grid-cols-2 lg:grid-cols-3">
          {PIPELINE_KEYS.map((step) => (
            <div
              key={step.n}
              className="spotlight relative rounded-3xl border border-white/8 bg-white/[0.025] p-6"
              data-spotlight
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                {step.n}
              </span>
              <h2 className="mt-3 text-xl tracking-tight">
                {t(step.titleKey)}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                {t(step.bodyKey)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Schema anatomy */}
      <section className="px-4 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              {t("product.anatomy.eyebrow")}
            </span>
            <span className="h-px flex-1 bg-white/8" />
          </div>
          <h2 className="mt-5 text-balance text-3xl tracking-tight md:text-5xl">
            {t("product.anatomy.title.a")}{" "}
            <span className="display italic text-foreground/95">
              {t("product.anatomy.title.b")}
            </span>{" "}
            {t("product.anatomy.title.c")}
          </h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
            <div className="overflow-hidden rounded-3xl border border-white/8 bg-[var(--ink-0)]/70 backdrop-blur-md">
              <div className="flex items-center gap-2 border-b border-white/8 px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-rose-400/70" />
                <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
                <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.14em] text-foreground/45">
                  schema.json
                </span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[12px] leading-[1.75] text-foreground/85">
{`{
  `}<span className="text-[var(--lavender)]">{`"title"`}</span>{`: string,
  `}<span className="text-[var(--lavender)]">{`"shortSummary"`}</span>{`: string,
  `}<span className="text-[var(--lavender)]">{`"detailedSummary"`}</span>{`: string,
  `}<span className="text-[var(--lavender)]">{`"keyTakeaways"`}</span>{`: string[],
  `}<span className="text-[var(--lavender)]">{`"chapters"`}</span>{`: [
    { `}<span className="text-[var(--lavender)]">{`"title"`}</span>{`,
      `}<span className="text-[var(--lavender)]">{`"timestamp"`}</span>{`,
      `}<span className="text-[var(--lavender)]">{`"summary"`}</span>{` }
  ],
  `}<span className="text-[var(--lavender)]">{`"importantQuotes"`}</span>{`: [
    { `}<span className="text-[var(--lavender)]">{`"text"`}</span>{`,
      `}<span className="text-[var(--lavender)]">{`"speaker"`}</span>{`?,
      `}<span className="text-[var(--lavender)]">{`"timestamp"`}</span>{`? }
  ],
  `}<span className="text-[var(--lavender)]">{`"actionItems"`}</span>{`: string[],
  `}<span className="text-[var(--lavender)]">{`"topics"`}</span>{`: string[],
  `}<span className="text-[var(--lavender)]">{`"faq"`}</span>{`: [
    { `}<span className="text-[var(--lavender)]">{`"question"`}</span>{`,
      `}<span className="text-[var(--lavender)]">{`"answer"`}</span>{` }
  ]
}`}
              </pre>
            </div>
            <ul className="divide-y divide-white/5 rounded-3xl border border-white/8 bg-white/[0.02]">
              {SCHEMA_KEYS.map(([key, hintKey]) => (
                <li
                  key={key}
                  className="flex items-baseline justify-between gap-6 px-5 py-4"
                >
                  <code className="font-mono text-sm text-[var(--lavender)]">
                    {key}
                  </code>
                  <span className="text-right text-sm text-foreground/65">
                    {t(hintKey)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Features bento */}
      <section className="px-4 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              {t("product.features.eyebrow")}
            </span>
            <span className="h-px flex-1 bg-white/8" />
          </div>
          <h2 className="mt-5 text-balance text-3xl tracking-tight md:text-5xl">
            {t("product.features.title.a")}{" "}
            <span className="display italic text-foreground/95">
              {t("product.features.title.b")}
            </span>
            {t("product.features.title.c")}
          </h2>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURE_KEYS.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={i}
                  className="spotlight relative rounded-3xl border border-white/8 bg-white/[0.025] p-6"
                  data-spotlight
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-foreground/85">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-4 text-lg tracking-tight md:text-xl">
                    {t(f.titleKey)}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/65">
                    {t(f.bodyKey)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="px-4 pb-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl border border-white/8 bg-white/[0.02] p-8 md:flex-row md:items-center md:p-12">
          <div className="max-w-xl">
            <Badge variant="brand">
              <Sparkles className="h-3 w-3" />
              {t("product.cta.badge")}
            </Badge>
            <h2 className="mt-4 text-balance text-3xl tracking-tight md:text-4xl">
              {t("product.cta.title.a")}{" "}
              <span className="display italic">
                {t("product.cta.title.b")}
              </span>
            </h2>
            <p className="mt-3 text-foreground/65">
              {t("product.cta.body")}
            </p>
          </div>
          <Link href="/" className="shrink-0">
            <Button variant="acid" size="lg">
              {t("product.cta.button")}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
