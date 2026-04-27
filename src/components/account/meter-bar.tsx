/**
 * MeterBar — generic single-meter usage bar.
 *
 * Lightweight sibling of <UsageBar>. UsageBar carries the live-tick
 * machinery for the YouTube summarizer; MeterBar is a static display
 * for the other meters (tokens, images) where there is no streaming
 * usage to animate yet. Same visual language: pill bg, gradient fill,
 * percent + remaining.
 *
 * Inputs: kind, used, allowance, scope.
 * Outputs: <div>.
 *
 * Dependencies: useT, formatDuration, cn.
 */
"use client";

import { cn, formatDuration } from "@/lib/utils";
import { useT } from "@/lib/i18n/provider";

export type MeterKind = "videoMinutes" | "textTokens" | "mediaImages";

interface Props {
  kind: MeterKind;
  used: number;
  allowance: number;
  scope: "monthly" | "total";
  compact?: boolean;
}

function formatTokens(value: number): string {
  if (value >= 1_000_000)
    return `${(value / 1_000_000).toFixed(value % 1_000_000 === 0 ? 0 : 1)}M`;
  if (value >= 1_000) return `${Math.round(value / 1_000)}k`;
  return String(value);
}

function formatValue(kind: MeterKind, value: number): string {
  if (kind === "videoMinutes") return formatDuration(value);
  if (kind === "textTokens") return formatTokens(value);
  return String(value);
}

function labelKey(kind: MeterKind): string {
  if (kind === "videoMinutes") return "meter.label.video";
  if (kind === "textTokens") return "meter.label.tokens";
  return "meter.label.images";
}

function unitKey(kind: MeterKind): string {
  if (kind === "videoMinutes") return "meter.unit.video";
  if (kind === "textTokens") return "meter.unit.tokens";
  return "meter.unit.images";
}

export function MeterBar({ kind, used, allowance, scope, compact }: Props) {
  const t = useT();
  const pct = Math.min(100, (used / Math.max(1, allowance)) * 100);
  const danger = pct >= 90;
  const warn = pct >= 70;
  const remaining = Math.max(0, allowance - used);

  return (
    <div
      className={
        compact ? "" : "rounded-3xl border border-white/8 bg-white/[0.02] p-6"
      }
    >
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45">
          {t(labelKey(kind))} · {scope === "total" ? t("meter.scope.total") : t("meter.scope.monthly")}
        </span>
        <span className="ticker-num text-sm font-medium tabular-nums text-foreground/85">
          {formatValue(kind, used)} / {formatValue(kind, allowance)}{" "}
          <span className="text-[10px] uppercase tracking-[0.16em] text-foreground/45">
            {t(unitKey(kind))}
          </span>
        </span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/8">
        <div
          className={cn(
            "h-full rounded-full transition-[background] duration-500"
          )}
          style={{
            width: `${Math.max(2, pct)}%`,
            backgroundImage: danger
              ? "linear-gradient(90deg, var(--brand-3), var(--brand-4))"
              : warn
                ? "linear-gradient(90deg, var(--brand-2), var(--brand-3))"
                : "linear-gradient(90deg, var(--brand-1), var(--brand-3))",
          }}
        />
      </div>
      <div className="mt-2 flex items-baseline justify-between text-[11px] tabular-nums text-foreground/45">
        <span>{Math.round(pct)}% used</span>
        <span>
          {formatValue(kind, remaining)} {t("meter.left")}
        </span>
      </div>
    </div>
  );
}
