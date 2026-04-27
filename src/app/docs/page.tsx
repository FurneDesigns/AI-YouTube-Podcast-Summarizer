/**
 * Docs page (/docs)
 *
 * Two-column docs layout: sticky TOC on the left, prose on the right.
 * Covers quick start, the REST endpoint, error codes, the JSON schema,
 * and the AI-discoverability files exposed at /llms.txt etc.
 *
 * Inputs: none.
 * Outputs: <main>.
 *
 * Dependencies: page primitives, lucide-react.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileJson, BookOpen, Boxes, Bug, Globe2, Zap } from "lucide-react";
import { PageShell } from "@/components/page/shell";
import { PageHero } from "@/components/page/page-hero";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Docs",
  description:
    "Documentation for the Scripty AI YouTube & Podcast Summarizer — REST API, output schema, error codes, and machine-readable discovery files.",
  alternates: { canonical: "/docs" },
};

const TOC = [
  { id: "quickstart", label: "Quick start", icon: Zap },
  { id: "endpoint", label: "REST endpoint", icon: BookOpen },
  { id: "schema", label: "Output schema", icon: FileJson },
  { id: "errors", label: "Error codes", icon: Bug },
  { id: "discovery", label: "AI discovery files", icon: Globe2 },
  { id: "limits", label: "Limits", icon: Boxes },
] as const;

export default function DocsPage() {
  return (
    <PageShell>
      <PageHero
        number="D · 01"
        eyebrow="Docs"
        title={
          <>
            Build with{" "}
            <span className="display italic text-foreground/95">Scripty</span>.
          </>
        }
        subtitle="One endpoint, one schema, no surprises. Everything you need to call the API or expose your own integration."
      />

      <section className="px-4 pb-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[260px_1fr]">
          {/* Sticky TOC */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              On this page
            </p>
            <ul className="mt-4 space-y-1">
              {TOC.map((t, i) => {
                const Icon = t.icon;
                return (
                  <li key={t.id}>
                    <Link
                      href={`#${t.id}`}
                      className="group flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-foreground/65 transition-colors hover:bg-white/5 hover:text-foreground"
                    >
                      <span className="font-mono text-[10px] tracking-[0.16em] text-foreground/35">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <Icon className="h-3.5 w-3.5 text-foreground/45 group-hover:text-[var(--acid)]" />
                      {t.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8 rounded-2xl border border-white/8 bg-white/[0.02] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                Try it live
              </p>
              <p className="mt-2 text-sm text-foreground/70">
                Drop a YouTube URL on the home page — no key needed.
              </p>
              <Link href="/" className="mt-3 inline-block">
                <Button variant="acid" size="sm">
                  Open summarizer
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </aside>

          {/* Body */}
          <div className="min-w-0">
            <Section id="quickstart" number="01" title="Quick start">
              <p>
                The fastest way to get a structured summary is to{" "}
                <Link href="/" className="underline decoration-[var(--acid)]/60 underline-offset-4 hover:decoration-[var(--acid)]">
                  paste a URL on the home page
                </Link>
                . If you’d rather call the API directly, send a{" "}
                <Code>POST</Code> to <Code>/api/summarize</Code> with a JSON body
                containing the YouTube URL.
              </p>
              <CodeBlock
                lang="bash"
                code={`curl -X POST https://scripty.app/api/summarize \\
  -H 'content-type: application/json' \\
  -d '{ "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ" }'`}
              />
            </Section>

            <Section id="endpoint" number="02" title="REST endpoint">
              <p>
                One endpoint covers the full pipeline (URL parsing, transcript
                fetch, chunking, AI summarization, validation).
              </p>
              <KeyValueTable
                rows={[
                  ["Method", "POST"],
                  ["Path", "/api/summarize"],
                  ["Body", `{ "url": string }`],
                  ["Response", "SummarizeResponse"],
                  ["Runtime", "Node.js"],
                  ["Max duration", "60s"],
                ]}
              />
            </Section>

            <Section id="schema" number="03" title="Output schema">
              <p>
                On success the server returns a <Code>SummarizeSuccess</Code>{" "}
                payload validated against a Zod schema. The summary follows
                the same shape every time:
              </p>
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

            <Section id="errors" number="04" title="Error codes">
              <p>
                Errors are always returned as JSON with an explicit
                <Code>error</Code> code and a human-readable message:
              </p>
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
                  ["INVALID_URL", "URL didn’t parse to a YouTube videoId"],
                  ["TRANSCRIPT_NOT_AVAILABLE", "Captions are missing or disabled"],
                  ["AI_FAILURE", "Model call failed mid-pipeline"],
                  ["RATE_LIMIT", "User exceeded their plan’s usage"],
                  ["UNKNOWN", "Unexpected — please open a ticket"],
                ]}
              />
            </Section>

            <Section id="discovery" number="05" title="AI discovery files">
              <p>
                Scripty exposes machine-readable manifests so other AI agents
                can discover the service. They live at the project root:
              </p>
              <KeyValueTable
                rows={[
                  ["/llms.txt", "Plain-text capability description"],
                  ["/ai-profile.json", "Structured capability descriptor"],
                  ["/knowledge.json", "How the pipeline works internally"],
                  ["/services.json", "Public services + pricing tiers"],
                ]}
              />
            </Section>

            <Section id="limits" number="06" title="Limits">
              <ul>
                <li>Free: 2 hours total of video duration.</li>
                <li>Starter: 10 hours / month.</li>
                <li>Pro: 30 hours / month.</li>
                <li>Business: 100 hours / month.</li>
              </ul>
              <p>
                Usage checks run <strong>before</strong> the AI call so you’re
                never charged for a request you couldn’t complete.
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
