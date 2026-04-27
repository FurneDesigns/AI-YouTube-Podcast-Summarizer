/**
 * HubCategories (client) — tools grouped by category.
 *
 * Sorts the registry into three editorial buckets: Video & Audio,
 * Text & Knowledge, Creation. Each bucket gets a heading + intro and
 * the tools within it as a horizontal mini-grid. SEO-friendly: every
 * bucket is its own h2 and every tool is its own h3.
 *
 * Inputs: none.
 * Outputs: <section>.
 *
 * Dependencies: framer-motion, lucide-react, registry, locale-link, useT.
 */
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check, Clock3 } from "lucide-react";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { TOOLS, type Tool } from "@/lib/tools/registry";
import { useT } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

interface CategoryGroup {
  id: string;
  labelKey: string;
  taglineKey: string;
  meterFilter: Tool["meter"][];
  /** Optional override for tools that share a meter but belong in a
   *  different visual bucket (e.g. AI writing belongs in "Creation"
   *  even though it counts against text tokens). */
  slugOverride?: string[];
}

const GROUPS: CategoryGroup[] = [
  {
    id: "video",
    labelKey: "home.cat.video.label",
    taglineKey: "home.cat.video.tagline",
    meterFilter: ["videoMinutes"],
  },
  {
    id: "text",
    labelKey: "home.cat.text.label",
    taglineKey: "home.cat.text.tagline",
    meterFilter: ["textTokens"],
    slugOverride: [
      "text-summarizer",
      "pdf-summarizer",
      "ai-notes-generator",
      "key-points-extractor",
      "research-summary-tool",
    ],
  },
  {
    id: "create",
    labelKey: "home.cat.create.label",
    taglineKey: "home.cat.create.tagline",
    meterFilter: ["mediaImages", "textTokens"],
    slugOverride: [
      "content-outline-generator",
      "ai-writing-assistant",
      "ai-media-generator",
    ],
  },
];

export function HubCategories() {
  const t = useT();

  return (
    <section className="px-4 pb-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
            {t("home.cat.eyebrow")}
          </span>
          <span className="h-px flex-1 bg-white/8" />
        </div>
        <h2 className="mt-5 text-balance text-3xl tracking-tight md:text-5xl">
          {t("home.cat.title.a")}{" "}
          <span className="display italic text-foreground/95">
            {t("home.cat.title.b")}
          </span>
        </h2>
        <p className="mt-3 max-w-2xl text-foreground/65">
          {t("home.cat.subtitle")}
        </p>

        <div className="mt-10 space-y-12">
          {GROUPS.map((group) => {
            const tools = group.slugOverride
              ? group.slugOverride
                  .map((s) => TOOLS.find((tt) => tt.slug === s))
                  .filter((x): x is Tool => Boolean(x))
              : TOOLS.filter((tt) => group.meterFilter.includes(tt.meter));

            return (
              <div key={group.id}>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="text-balance text-2xl tracking-tight md:text-3xl">
                    <span className="display italic text-foreground/95">
                      {t(group.labelKey)}
                    </span>
                  </h3>
                  <p className="text-foreground/60">
                    {t(group.taglineKey)}
                  </p>
                </div>
                <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {tools.map((tool, i) => {
                    const Icon = tool.icon;
                    const isLive = tool.status === "live";
                    return (
                      <motion.div
                        key={tool.id}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.35, delay: (i % 3) * 0.05 }}
                        className="group"
                        data-spotlight
                      >
                        <Link
                          href={`/ai-tools/${tool.slug}`}
                          className="spotlight relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/8 bg-white/[0.025] p-5 transition-colors hover:border-white/20"
                        >
                          <span
                            aria-hidden
                            className={cn(
                              "pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-50 blur-2xl",
                              "bg-gradient-to-br",
                              tool.accent
                            )}
                          />
                          <div className="flex items-start justify-between gap-3">
                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                              <Icon className="h-4 w-4" />
                            </span>
                            <span
                              className={cn(
                                "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em]",
                                isLive
                                  ? "border-[var(--acid)]/35 bg-[var(--acid)]/10 text-[var(--acid)]"
                                  : "border-amber-300/30 bg-amber-300/10 text-amber-200"
                              )}
                            >
                              {isLive ? (
                                <>
                                  <Check className="h-3 w-3" />
                                  {t("tool.status.live")}
                                </>
                              ) : (
                                <>
                                  <Clock3 className="h-3 w-3" />
                                  {t("tool.status.stub")}
                                </>
                              )}
                            </span>
                          </div>
                          <h4 className="mt-4 text-lg tracking-tight">
                            {t(tool.nameKey)}
                          </h4>
                          <p className="mt-1 text-sm text-foreground/65">
                            {t(tool.taglineKey)}
                          </p>
                          <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/55 group-hover:text-[var(--acid)]">
                            {t("home.cat.cta")}
                            <ArrowUpRight className="h-3 w-3" />
                          </span>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
