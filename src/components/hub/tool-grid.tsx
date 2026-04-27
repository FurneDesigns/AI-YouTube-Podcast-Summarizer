/**
 * ToolGrid (client) — animated grid of all 10 AI tools.
 *
 * Cards reveal on scroll with staggered Framer Motion entrance, wear
 * the spotlight cursor effect, glow with each tool's accent gradient
 * on hover, and link to the tool's landing page.
 *
 * Inputs: none.
 * Outputs: <section>.
 *
 * Dependencies: framer-motion, lucide-react, locale-link, tools registry.
 */
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check, Clock3 } from "lucide-react";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { TOOLS } from "@/lib/tools/registry";
import { useT } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

export function ToolGrid() {
  const t = useT();
  return (
    <section className="px-4 pb-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
            {t("hub.tools_label")}
          </span>
          <span className="h-px flex-1 bg-white/8" />
          <span className="ticker-num font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
            {t("hub.tools_count")}
          </span>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((tool, i) => {
            const Icon = tool.icon;
            const isLive = tool.status === "live";
            return (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: (i % 6) * 0.05 }}
                className="group"
                data-spotlight
              >
                <Link
                  href={`/ai-tools/${tool.slug}`}
                  className={cn(
                    "spotlight relative overflow-hidden flex h-full flex-col rounded-3xl border border-white/8 bg-white/[0.025] p-6 transition-colors hover:border-white/20"
                  )}
                >
                  {/* Subtle accent gradient pinned to the top-right corner */}
                  <span
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-50 blur-2xl transition-opacity group-hover:opacity-90",
                      "bg-gradient-to-br",
                      tool.accent
                    )}
                  />

                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={cn(
                        "inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-foreground/85 transition-transform group-hover:-rotate-3 group-hover:scale-105"
                      )}
                    >
                      <Icon className="h-5 w-5" />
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

                  <h3 className="mt-5 text-balance text-xl tracking-tight md:text-2xl">
                    {t(tool.nameKey)}
                  </h3>
                  <p className="mt-2 text-sm text-foreground/65">
                    {t(tool.taglineKey)}
                  </p>

                  <div className="mt-auto flex items-center justify-between pt-6">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45">
                      /ai-tools/{tool.slug}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-foreground/55 transition-all group-hover:border-[var(--acid)]/40 group-hover:text-[var(--acid)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
