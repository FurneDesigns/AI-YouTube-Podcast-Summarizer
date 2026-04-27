/**
 * UsageBar (client) — live-updating allowance bar
 *
 * On first viewport hit, ticks the displayed value from 0 to the
 * server-rendered `usedSeconds` over ~1.4s (intro animation).
 *
 * While a summary is being processed, listens to the `scripty:usage`
 * event bus and ANIMATES UPWARD in real time so the user actually sees
 * the minutes climbing while the AI works:
 *   - "start"  → climb toward base + estimatedSeconds over ~15s
 *   - "finish" → glide to base + actualSeconds (the real video length)
 *   - "cancel" → glide back to base
 *
 * After "finish" the parent triggers `router.refresh()` and the new
 * `usedSeconds` prop comes back from the server — the bar then
 * smoothly lands on the canonical value.
 *
 * Inputs: usedSeconds, allowanceSeconds, scope, compact, animate.
 * Outputs: <div>.
 *
 * Dependencies: lib/utils, framer-motion (useInView), events/usage.
 */
"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { formatDuration } from "@/lib/utils";
import { onUsage } from "@/lib/events/usage";

interface Props {
  usedSeconds: number;
  allowanceSeconds: number;
  scope: "monthly" | "total";
  compact?: boolean;
  /** Skip the count-up animation (e.g. inside an upgrade modal). */
  animate?: boolean;
}

const LIVE_CLIMB_DURATION_MS = 15_000;

export function UsageBar({
  usedSeconds,
  allowanceSeconds,
  scope,
  compact,
  animate = true,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  /* Displayed value (rendered) + matching ref for use inside RAF closures
   * so the latest value is always visible to long-running animations. */
  const [displayed, setDisplayed] = useState(animate ? 0 : usedSeconds);
  const displayedRef = useRef(displayed);
  useEffect(() => {
    displayedRef.current = displayed;
  }, [displayed]);

  /** Authoritative server value — the floor that "live climb" builds on. */
  const baseRef = useRef(usedSeconds);
  /** Mode: idle = no live climb; live = currently accruing during summary. */
  const modeRef = useRef<"idle" | "live">("idle");
  /** RAF handle so we can cancel from anywhere. */
  const rafRef = useRef<number>(0);

  /** Animate the displayed value to `to` over `durationMs` (cubic ease-out).
   *  All setDisplayed calls happen inside requestAnimationFrame
   *  callbacks — never synchronously inside an effect body. */
  function animateTo(to: number, durationMs: number) {
    cancelAnimationFrame(rafRef.current);
    const from = displayedRef.current;
    if (durationMs <= 0 || Math.abs(to - from) < 0.5) {
      rafRef.current = requestAnimationFrame(() => setDisplayed(to));
      return;
    }
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplayed(from + (to - from) * eased);
      if (p < 1) rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
  }

  /* Intro tick — first time we scroll into view OR whenever the server
   * value changes (e.g. after a router.refresh post-summary).
   * `animateTo` writes via rAF (not synchronously in this effect body)
   * so it satisfies react-hooks/set-state-in-effect. */
  useEffect(() => {
    baseRef.current = usedSeconds;
    if (!animate) {
      animateTo(usedSeconds, 0);
      return;
    }
    if (inView && modeRef.current === "idle") {
      animateTo(usedSeconds, 1400);
    }
  }, [animate, inView, usedSeconds]);

  /* Live event listener — bound once. */
  useEffect(() => {
    const off = onUsage((evt) => {
      if (evt.type === "start") {
        modeRef.current = "live";
        cancelAnimationFrame(rafRef.current);
        const from = displayedRef.current;
        const target = Math.min(
          allowanceSeconds,
          baseRef.current + evt.estimatedSeconds
        );
        const startTs = performance.now();
        const ratePerMs = (target - from) / LIVE_CLIMB_DURATION_MS;
        const tick = (now: number) => {
          if (modeRef.current !== "live") return;
          const elapsed = now - startTs;
          const next = Math.min(target, from + elapsed * ratePerMs);
          setDisplayed(next);
          if (next < target) rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
      } else if (evt.type === "finish") {
        modeRef.current = "idle";
        animateTo(
          Math.min(allowanceSeconds, baseRef.current + evt.actualSeconds),
          900
        );
      } else if (evt.type === "cancel") {
        modeRef.current = "idle";
        animateTo(baseRef.current, 600);
      }
    });
    return () => {
      off();
      cancelAnimationFrame(rafRef.current);
    };
  }, [allowanceSeconds]);

  const value = displayed;
  const pct = Math.min(100, (value / allowanceSeconds) * 100);
  const danger = pct >= 90;
  const warn = pct >= 70;
  const remaining = Math.max(0, allowanceSeconds - value);

  return (
    <div
      ref={ref}
      className={
        compact ? "" : "rounded-3xl border border-white/8 bg-white/[0.02] p-6"
      }
    >
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45">
          Usage · {scope}
        </span>
        <span className="ticker-num text-sm font-medium tabular-nums text-foreground/85">
          {formatDuration(value)} / {formatDuration(allowanceSeconds)}
        </span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/8">
        <div
          className="h-full rounded-full transition-[background] duration-500"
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
        <span>{formatDuration(remaining)} left</span>
      </div>
    </div>
  );
}
