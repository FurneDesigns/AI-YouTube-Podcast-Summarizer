/**
 * UsageBar
 *
 * Shows used / allowance with a gradient progress bar that turns acid
 * when approaching the limit.
 *
 * Inputs: usedSeconds, allowanceSeconds, scope ("monthly" | "total").
 * Outputs: <div>.
 */
import { formatDuration } from "@/lib/utils";

interface Props {
  usedSeconds: number;
  allowanceSeconds: number;
  scope: "monthly" | "total";
  compact?: boolean;
}

export function UsageBar({ usedSeconds, allowanceSeconds, scope, compact }: Props) {
  const pct = Math.min(100, Math.round((usedSeconds / allowanceSeconds) * 100));
  const danger = pct >= 90;
  const warn = pct >= 70;
  return (
    <div className={compact ? "" : "rounded-3xl border border-white/8 bg-white/[0.02] p-6"}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45">
          Usage · {scope}
        </span>
        <span className="ticker-num text-sm font-medium text-foreground/85">
          {formatDuration(usedSeconds)} / {formatDuration(allowanceSeconds)}
        </span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/8">
        <div
          className="h-full rounded-full transition-[width] duration-700 ease-out"
          style={{
            width: `${Math.max(2, pct)}%`,
            background: danger
              ? "linear-gradient(90deg, var(--brand-3), var(--brand-4))"
              : warn
                ? "linear-gradient(90deg, var(--brand-2), var(--brand-3))"
                : "linear-gradient(90deg, var(--brand-1), var(--brand-3))",
          }}
        />
      </div>
      <div className="mt-2 flex items-baseline justify-between text-[11px] text-foreground/45">
        <span>{pct}% used</span>
        <span>{formatDuration(Math.max(0, allowanceSeconds - usedSeconds))} left</span>
      </div>
    </div>
  );
}
