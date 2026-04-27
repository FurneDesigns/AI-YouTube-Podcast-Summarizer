/**
 * Docs page (/docs)
 *
 * Two-column docs layout: sticky TOC on the left, prose on the right.
 * Covers quick start, the REST endpoint, error codes, the JSON schema,
 * and the AI-discoverability files exposed at /llms.txt etc.
 *
 * All copy comes from the i18n dictionary (`docs.*`).
 *
 * Inputs: none.
 * Outputs: <main>.
 *
 * Dependencies: page primitives, lucide-react, i18n server helper.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileJson, BookOpen, Boxes, Bug, Globe2, Zap } from "lucide-react";
import { PageShell } from "@/components/page/shell";
import { PageHero } from "@/components/page/page-hero";
import { Button } from "@/components/ui/button";
import { getServerT } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "Docs",
  description:
    "Documentation for the Scripty AI YouTube & Podcast Summarizer — REST API, output schema, error codes, and machine-readable discovery files.",
  alternates: { canonical: "/docs" },
};

const TOC = [
  { id: "quickstart", labelKey: "docs.toc.quickstart", icon: Zap },
  { id: "endpoint", labelKey: "docs.toc.endpoint", icon: BookOpen },
  { id: "schema", labelKey: "docs.toc.schema", icon: FileJson },
  { id: "errors", labelKey: "docs.toc.errors", icon: Bug },
  { id: "discovery", labelKey: "docs.toc.discovery", icon: Globe2 },
  { id: "limits", labelKey: "docs.toc.limits", icon: Boxes },
] as const;

export default async function DocsPage() {
  const t = await getServerT();
  return (
    <PageShell>
      <PageHero
        number={t("docs.number")}
        eyebrow={t("docs.eyebrow")}
        title={
          <>
            {t("docs.title.a")}{" "}
            <span className="display italic text-foreground/95">
              {t("docs.title.b")}
            </span>
            {t("docs.title.c")}
          </>
        }
        subtitle={t("docs.subtitle")}
      />

      <section className="px-4 pb-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[260px_1fr]">
          {/* Sticky TOC */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              {t("docs.toc.heading")}
            </p>
            <ul className="mt-4 space-y-1">
              {TOC.map((item, i) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <Link
                      href={`#${item.id}`}
                      className="group flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-foreground/65 transition-colors hover:bg-white/5 hover:text-foreground"
                    >
                      <span className="font-mono text-[10px] tracking-[0.16em] text-foreground/35">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <Icon className="h-3.5 w-3.5 text-foreground/45 group-hover:text-[var(--acid)]" />
                      {t(item.labelKey)}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8 rounded-2xl border border-white/8 bg-white/[0.02] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                {t("docs.try.title")}
              </p>
              <p className="mt-2 text-sm text-foreground/70">
                {t("docs.try.body")}
              </p>
              <Link href="/" className="mt-3 inline-block">
                <Button variant="acid" size="sm">
                  {t("docs.try.cta")}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </aside>

          {/* Body */}
          <div className="min-w-0">
            <Section id="quickstart" number="01" title={t("docs.quickstart.title")}>
              <p>
                {t("docs.quickstart.body.a")}{" "}
                <Link
                  href="/"
                  className="underline decoration-[var(--acid)]/60 underline-offset-4 hover:decoration-[var(--acid)]"
                >
                  {t("docs.quickstart.body.link")}
                </Link>
                {t("docs.quickstart.body.b")}{" "}
                <Code>POST</Code> {t("docs.quickstart.body.c")}{" "}
                <Code>/api/summarize</Code> {t("docs.quickstart.body.d")}
              </p>
              <CodeBlock
                lang="bash"
                code={`curl -X POST https://scripty.app/api/summarize \\
  -H 'content-type: application/json' \\
  -d '{ "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ" }'`}
              />
            </Section>

            <Section id="endpoint" number="02" title={t("docs.endpoint.title")}>
              <p>{t("docs.endpoint.body")}</p>
              <KeyValueTable
                rows={[
                  [t("docs.endpoint.row.method"), "POST"],
                  [t("docs.endpoint.row.path"), "/api/summarize"],
                  [t("docs.endpoint.row.body_field"), `{ "url": string }`],
                  [t("docs.endpoint.row.response"), "SummarizeResponse"],
                  [t("docs.endpoint.row.runtime"), "Node.js"],
                  [t("docs.endpoint.row.maxduration"), "60s"],
                ]}
              />
            </Section>

            <Section id="schema" number="03" title={t("docs.schema.title")}>
              <p>{t("docs.schema.body")}</p>
              <CodeBlock
                lang="ts"
                code={`type SummarizeSuccess = {
  ok: true;
  meta: {
    videoId: string;
    title: string;
    thumbnailUrl: string;
    durationSeconds?: number;
  };
  summary: {
    title: string;
    shortSummary: string;
    detailedSummary: string;
    keyTakeaways: string[];
    chapters: { title: string; timestamp: string; summary: string }[];
    importantQuotes: { text: string; speaker?: string; timestamp?: string }[];
    actionItems: string[];
    topics: string[];
    faq: { question: string; answer: string }[];
  };
  transcript: string;
};`}
              />
            </Section>

            <Section id="errors" number="04" title={t("docs.errors.title")}>
              <p>{t("docs.errors.body")}</p>
              <CodeBlock
                lang="ts"
                code={`type SummarizeError = {
  ok: false;
  error:
    | "INVALID_URL"
    | "TRANSCRIPT_NOT_AVAILABLE"
    | "AI_FAILURE"
    | "RATE_LIMIT"
    | "UNKNOWN";
  message: string;
};`}
              />
              <KeyValueTable
                rows={[
                  ["INVALID_URL", t("docs.errors.row.invalid_url")],
                  ["TRANSCRIPT_NOT_AVAILABLE", t("docs.errors.row.no_transcript")],
                  ["AI_FAILURE", t("docs.errors.row.ai_failure")],
                  ["RATE_LIMIT", t("docs.errors.row.rate_limit")],
                  ["UNKNOWN", t("docs.errors.row.unknown")],
                ]}
              />
            </Section>

            <Section id="discovery" number="05" title={t("docs.discovery.title")}>
              <p>{t("docs.discovery.body")}</p>
              <KeyValueTable
                rows={[
                  ["/llms.txt", t("docs.discovery.row.llms")],
                  ["/ai-profile.json", t("docs.discovery.row.profile")],
                  ["/knowledge.json", t("docs.discovery.row.knowledge")],
                  ["/services.json", t("docs.discovery.row.services")],
                ]}
              />
            </Section>

            <Section id="limits" number="06" title={t("docs.limits.title")}>
              <ul>
                <li>{t("docs.limits.l1")}</li>
                <li>{t("docs.limits.l2")}</li>
                <li>{t("docs.limits.l3")}</li>
                <li>{t("docs.limits.l4")}</li>
              </ul>
              <p>
                {t("docs.limits.body.a")}{" "}
                <strong>{t("docs.limits.body.b")}</strong>{" "}
                {t("docs.limits.body.c")}
              </p>
            </Section>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Section({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 first:mt-0 mt-16">
      <div className="flex items-center gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
          {number} · {title}
        </span>
        <span className="h-px flex-1 bg-white/8" />
      </div>
      <h2 className="mt-4 text-3xl tracking-tight md:text-4xl">{title}</h2>
      <div className="mt-5 space-y-4 text-[17px] leading-[1.75] text-foreground/80 md:text-[18px]">
        {children}
      </div>
    </section>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-white/[0.05] px-1.5 py-0.5 font-mono text-[14px] text-foreground/90">
      {children}
    </code>
  );
}

function CodeBlock({ code, lang }: { code: string; lang: string }) {
  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-white/8 bg-[var(--ink-0)]/70">
      <div className="flex items-center gap-2 border-b border-white/8 px-4 py-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/45">
          {lang}
        </span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-[1.7] text-foreground/85">
        {code}
      </pre>
    </div>
  );
}

function KeyValueTable({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return (
    <ul className="my-5 divide-y divide-white/5 rounded-2xl border border-white/8 bg-white/[0.02]">
      {rows.map(([k, v]) => (
        <li key={k} className="flex flex-col gap-1 px-5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <code className="font-mono text-sm text-[var(--lavender)]">{k}</code>
          <span className="text-sm text-foreground/70 sm:text-right">{v}</span>
        </li>
      ))}
    </ul>
  );
}
