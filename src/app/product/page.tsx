/**
 * Product page (/product)
 *
 * Deeper dive into what Scripty does: pipeline overview, output anatomy,
 * supported content types, and a CTA back to the home summarizer.
 *
 * Inputs: none.
 * Outputs: <main>.
 *
 * Dependencies: page primitives, ui, framer-motion, lucide-react.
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

export const metadata: Metadata = {
  title: "Product",
  description:
    "How Scripty turns long-form YouTube content into structured, multilingual insight — chunking pipeline, output schema, and the features that make it fast.",
  alternates: { canonical: "/product" },
};

const PIPELINE = [
  {
    n: "01",
    title: "URL → videoId",
    body: "We accept any YouTube URL form (watch, youtu.be, shorts, embed) and extract the videoId in milliseconds.",
  },
  {
    n: "02",
    title: "Transcript fetch",
    body: "If captions are available we pull them directly. No transcript? We surface a clear error so you’re never left guessing.",
  },
  {
    n: "03",
    title: "Smart chunking",
    body: "Long transcripts are split at sentence boundaries into ~12k-character chunks so we stay well within the model’s context.",
  },
  {
    n: "04",
    title: "Partial summaries",
    body: "Each chunk gets a dense factual digest that preserves names, numbers, frameworks and arguments — no fluff.",
  },
  {
    n: "05",
    title: "Final merge",
    body: "Digests are merged in a single JSON-mode call into a structured response — title, summary, chapters, quotes, action items, FAQ.",
  },
  {
    n: "06",
    title: "Validation",
    body: "Every response is validated against a Zod schema before reaching the UI. No malformed AI output ever leaks through.",
  },
];

const FEATURES = [
  { icon: Braces, title: "Structured JSON output", body: "Reliable schema with chapters, quotes, action items and FAQs." },
  { icon: Layers, title: "Smart chunking", body: "Handles 2-hour videos by summarizing progressively, then merging." },
  { icon: Globe, title: "Multilingual", body: "Built i18n-first. Summaries in your reader’s language." },
  { icon: Search, title: "SEO & AI-ready", body: "Schema.org, sitemap, llms.txt — discoverable by humans and agents." },
  { icon: Zap, title: "Lightning fast", body: "Streamed responses, edge-friendly routes, no blocking UI." },
  { icon: ShieldCheck, title: "Privacy-aware", body: "We don’t store transcripts unless you explicitly save them." },
];

const SCHEMA_KEYS = [
  ["title", "Punchy title for the video"],
  ["shortSummary", "Two-to-three sentence elevator pitch"],
  ["detailedSummary", "200–400 word rich summary"],
  ["keyTakeaways", "Five-to-eight strong takeaways"],
  ["chapters", "Title, timestamp, summary"],
  ["importantQuotes", "Text + speaker + timestamp"],
  ["actionItems", "Concrete things to act on"],
  ["topics", "Single-phrase tags"],
  ["faq", "Q&A pairs grounded in the source"],
] as const;

export default function ProductPage() {
  return (
    <PageShell>
      <PageHero
        number="P · 01"
        eyebrow="Product"
        title={
          <>
            How <span className="display italic text-foreground/95">Scripty</span>{" "}
            turns video into{" "}
            <span className="gradient-text-static">structured insight.</span>
          </>
        }
        subtitle="Six steps from URL to JSON. Each step is fast, validated and replaceable. Here’s the full picture."
      />

      {/* Pipeline grid */}
      <section className="px-4 pb-20">
        <div className="mx-auto grid max-w-7xl gap-3 md:grid-cols-2 lg:grid-cols-3">
          {PIPELINE.map((step) => (
            <div
              key={step.n}
              className="spotlight relative rounded-3xl border border-white/8 bg-white/[0.025] p-6"
              data-spotlight
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                {step.n}
              </span>
              <h2 className="mt-3 text-xl tracking-tight">{step.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                {step.body}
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
              P · 02 — Output anatomy
            </span>
            <span className="h-px flex-1 bg-white/8" />
          </div>
          <h2 className="mt-5 text-balance text-3xl tracking-tight md:text-5xl">
            One <span className="display italic text-foreground/95">predictable</span>{" "}
            JSON shape.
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
              {SCHEMA_KEYS.map(([key, hint]) => (
                <li key={key} className="flex items-baseline justify-between gap-6 px-5 py-4">
                  <code className="font-mono text-sm text-[var(--lavender)]">
                    {key}
                  </code>
                  <span className="text-right text-sm text-foreground/65">
                    {hint}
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
              P · 03 — Built for ergonomics
            </span>
            <span className="h-px flex-1 bg-white/8" />
          </div>
          <h2 className="mt-5 text-balance text-3xl tracking-tight md:text-5xl">
            Small things that{" "}
            <span className="display italic text-foreground/95">add up</span>.
          </h2>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="spotlight relative rounded-3xl border border-white/8 bg-white/[0.025] p-6"
                  data-spotlight
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-foreground/85">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-4 text-lg tracking-tight md:text-xl">
                    {f.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/65">
                    {f.body}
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
              Ready in seconds
            </Badge>
            <h2 className="mt-4 text-balance text-3xl tracking-tight md:text-4xl">
              Try it on a podcast you’ve been{" "}
              <span className="display italic">postponing.</span>
            </h2>
            <p className="mt-3 text-foreground/65">
              Free for the first two hours of video. No card needed.
            </p>
          </div>
          <Link href="/" className="shrink-0">
            <Button variant="acid" size="lg">
              Try free
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
