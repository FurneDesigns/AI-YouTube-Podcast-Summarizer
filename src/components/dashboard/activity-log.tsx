/**
 * ActivityLog — minimal editorial timeline for the dashboard hub.
 *
 * Replaces the heavy <SummariesSection> on /dashboard (hub mode).
 * One row per saved summary, time-ordered most-recent-first, with a
 * thin connecting rail and editorial-style metadata. Click a row to
 * jump into that tool with the summary context.
 *
 * Inputs: summaries array.
 * Outputs: <section>.
 *
 * Dependencies: lucide-react, tools registry, locale-link, useT.
 */
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { TOOLS_BY_SLUG } from "@/lib/tools/registry";
import { useT } from "@/lib/i18n/provider";
import { formatDuration } from "@/lib/utils";
import type { SavedSummary } from "@/types/account";

interface Props {
  summaries: SavedSummary[];
  /** Cap on rows rendered. Defaults to 12 — beyond that the user
   *  should switch to the per-tool view to see everything. */
  limit?: number;
}

/** "2d ago", "3h ago", "Just now" — short, locale-agnostic.
 *  `now` is passed in (rather than read from Date.now()) so the same
 *  render is reproducible on server and client — avoids a hydration
 *  mismatch when the SSR clock and the hydration clock disagree. */
function relativeTime(epoch: number, now: number | null): string {
  if (now == null) return "—";
  const diff = Math.max(0, now - epoch);
  const mins = Math.floor(diff / 60_000);
  if (mins < 1) return "now";
  if (mins < 60) return `${mins}m`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo`;
  return `${Math.floor(months / 12)}y`;
}

export function ActivityLog({ summaries, limit = 12 }: Props) {
  const t = useT();
  // `now` is null on the first (SSR-matching) render and gets a real
  // value once mounted on the client. Until then the UI shows a stable
  // placeholder so server and client agree.
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(id);
  }, []);
  const rows = [...summaries]
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, limit);

  if (rows.length === 0) {
    return (
      <div className="mt-6 rounded-3xl border border-dashed border-white/10 bg-white/[0.015] p-8 text-center">
        <Sparkles className="mx-auto h-5 w-5 text-foreground/35" />
        <p className="mt-3 text-foreground/65">
          {t("dashboard.activity.empty")}
        </p>
      </div>
    );
  }

  return (
    <ol className="relative mt-6 ml-3 border-l border-white/8">
      {rows.map((s, i) => {
        // Best-guess: every saved summary today comes from YouTube.
        // Future tools will write their own slug into VideoMeta.
        const tool = TOOLS_BY_SLUG["youtube-video-summarizer"];
        const Icon = tool?.icon;
        return (
          <motion.li
            key={s.id}
            initial={{ opacity: 0, x: -6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.25, delay: Math.min(i, 10) * 0.03 }}
            className="group relative pl-6"
          >
            {/* Dot on the rail */}
            <span
              aria-hidden
              className="absolute -left-[5px] top-3 h-2.5 w-2.5 rounded-full border border-[var(--acid)]/45 bg-[var(--ink-1)] transition-colors group-hover:bg-[var(--acid)]"
            />

            <Link
              href={`/dashboard?tool=youtube-video-summarizer`}
              className="flex flex-col gap-2 py-3 pr-3 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:gap-4"
            >
              {/* Tool tile */}
              {Icon && (
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-foreground/75">
                  <Icon className="h-4 w-4" />
                </span>
              )}

              {/* Title + meta */}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-foreground">
                  <span className="text-foreground/55">
                    {t("dashboard.activity.action.summarized")}
                  </span>{" "}
                  <span className="font-medium">
                    {s.summary.title || s.meta.title || "—"}
                  </span>
                </p>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/45">
                  {tool && <span>{t(tool.nameKey)}</span>}
                  {s.meta.durationSeconds ? (
                    <>
                      <span aria-hidden>·</span>
                      <span>{formatDuration(s.meta.durationSeconds)}</span>
                    </>
                  ) : null}
                  {s.summary.language && (
                    <>
                      <span aria-hidden>·</span>
                      <span>{(s.summary.language ?? "").toUpperCase()}</span>
                    </>
                  )}
                </p>
              </div>

              {/* Right side: relative time + arrow */}
              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45">
                  {relativeTime(s.createdAt, now)}
                </span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-foreground/45 transition-all group-hover:border-[var(--acid)]/40 group-hover:text-[var(--acid)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </motion.li>
        );
      })}
    </ol>
  );
}
