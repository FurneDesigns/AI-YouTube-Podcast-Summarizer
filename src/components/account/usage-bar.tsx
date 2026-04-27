/**
 * UsageBar (client) — live-updating allowance bar
 *
 * On first viewport hit, ticks the displayed value from 0 to the
 * server-rendered `usedSeconds` over ~1.4s (intro animation).
 *
 * Post-upgrade animation: when `prevAllowanceSeconds` is supplied
 * (set by the dashboard after Stripe Checkout success), the bar
 * starts at the OLD allowance (so it looks ~95% full) and animates
 * the allowance prev → new over ~1.8s. Used stays constant, so the
 * bar visibly shrinks and the "left" counter climbs upward —
 * exactly the visual the user gets when their plan grew.
 *
 * While a summary is being processed, listens to the `scripty:usage`
 * event bus and ANIMATES UPWARD in real time so the user actually sees
 * the minutes climbing while the AI works:
 *   - "start"     → climb toward base + estimatedSeconds at a slow,
 *                   asymptotic rate so it never overshoots typical videos
 *   - "calibrate" → as soon as the server tells us the real video
 *                   duration (after fetchTranscript), retarget the climb
 *                   so it lands precisely. Pacing matches the remaining
 *                   AI processing time so the bar reaches the actual
 *                   value right around the moment "finish" fires.
 *   - "finish"    → glide to base + actualSeconds (always upward when
 *                   calibrate fired in time, so no down-bounce)
 *   - "cancel"    → glide back to base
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
  /** When provided AND different from `allowanceSeconds`, the bar
   *  starts displaying that as the allowance and animates prev → new
   *  on first viewport hit. Used by the post-Stripe-upgrade landing
   *  to make the plan-grew visual obvious. */
  prevAllowanceSeconds?: number;
}

const LIVE_CLIMB_DURATION_MS = 15_000;
/** How long the calibrated glide takes to land on actualSeconds. */
const CALIBRATE_GLIDE_MS = 1_400;
/** Post-upgrade allowance prev → new transition. */
const ALLOWANCE_GROW_MS = 1_800;
/** Brief hold so the user sees the OLD bar before it grows. */
const ALLOWANCE_GROW_DELAY_MS = 350;

export function UsageBar({
  usedSeconds,
  allowanceSeconds,
  scope,
  compact,
  animate = true,
  prevAllowanceSeconds,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  // Computed once at render time — fine because both inputs are props.
  const isPostUpgrade =
    typeof prevAllowanceSeconds === "number" &&
    prevAllowanceSeconds !== allowanceSeconds;

  /* Displayed value (rendered) + matching ref for use inside RAF closures
   * so the latest value is always visible to long-running animations.
   * Lazy initializer avoids reading other state during render. */
  const [displayed, setDisplayed] = useState(() =>
    animate && !isPostUpgrade ? 0 : usedSeconds
  );
  const displayedRef = useRef(displayed);
  useEffect(() => {
    displayedRef.current = displayed;
  }, [displayed]);

  /* Displayed allowance — separate animation track so we can grow the
   * plan size (prev → new) independently of the used-seconds counter. */
  const [displayedAllowance, setDisplayedAllowance] = useState(() =>
    isPostUpgrade ? (prevAllowanceSeconds as number) : allowanceSeconds
  );
  const displayedAllowanceRef = useRef(displayedAllowance);
  useEffect(() => {
    displayedAllowanceRef.current = displayedAllowance;
  }, [displayedAllowance]);
  const allowanceRafRef = useRef<number>(0);
  /* Tracks whether the post-upgrade grow animation has already played.
   * Initialized to `isPostUpgrade` and flipped to `false` after the
   * animation completes so subsequent prop changes don't re-trigger. */
  const postUpgradeActiveRef = useRef(isPostUpgrade);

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

  /** Same easing engine, applied to the displayed allowance. */
  function animateAllowanceTo(to: number, durationMs: number) {
    cancelAnimationFrame(allowanceRafRef.current);
    const from = displayedAllowanceRef.current;
    if (durationMs <= 0 || Math.abs(to - from) < 0.5) {
      allowanceRafRef.current = requestAnimationFrame(() =>
        setDisplayedAllowance(to)
      );
      return;
    }
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplayedAllowance(from + (to - from) * eased);
      if (p < 1) allowanceRafRef.current = requestAnimationFrame(step);
    };
    allowanceRafRef.current = requestAnimationFrame(step);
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
    if (inView && modeRef.current === "idle" && !postUpgradeActiveRef.current) {
      animateTo(usedSeconds, 1400);
    }
  }, [animate, inView, usedSeconds]);

  /* Post-upgrade allowance grow: bar starts showing the OLD allowance
   * (so it looks ~95% full), holds briefly, then animates to the new
   * allowance — making the bar shrink and the "left" counter grow. */
  useEffect(() => {
    if (!postUpgradeActiveRef.current) {
      // Stay in sync with prop changes (e.g. webhook lands, plan changes).
      animateAllowanceTo(allowanceSeconds, 0);
      return;
    }
    if (!inView) return;
    const holdTimer = setTimeout(() => {
      animateAllowanceTo(allowanceSeconds, ALLOWANCE_GROW_MS);
    }, ALLOWANCE_GROW_DELAY_MS);
    // After the grow finishes, treat the bar as "settled" so future
    // prop changes update instantly (no animation re-trigger).
    const settleTimer = setTimeout(() => {
      postUpgradeActiveRef.current = false;
    }, ALLOWANCE_GROW_DELAY_MS + ALLOWANCE_GROW_MS + 50);
    return () => {
      clearTimeout(holdTimer);
      clearTimeout(settleTimer);
    };
  }, [inView, allowanceSeconds]);

  /* Live event listener — bound once. */
  useEffect(() => {
    const off = onUsage((evt) => {
      if (evt.type === "start") {
        // Asymptotic climb: approaches target without ever crossing it.
        // This keeps the bar visibly moving while we wait for the real
        // duration to arrive via "calibrate". The asymptote means even
        // if calibrate is late, we won't overshoot a short video by
        // much before correcting.
        modeRef.current = "live";
        cancelAnimationFrame(rafRef.current);
        const from = displayedRef.current;
        const target = Math.min(
          allowanceSeconds,
          baseRef.current + evt.estimatedSeconds
        );
        const startTs = performance.now();
        const tau = LIVE_CLIMB_DURATION_MS / 2; // exp time-constant
        const tick = (now: number) => {
          if (modeRef.current !== "live") return;
          const elapsed = now - startTs;
          // exponential approach: 63% at tau, 86% at 2·tau, 95% at 3·tau
          const k = 1 - Math.exp(-elapsed / tau);
          setDisplayed(from + (target - from) * k);
          rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
      } else if (evt.type === "calibrate") {
        // Server told us the real video length. Retarget the climb to
        // land exactly on base + actualSeconds. Smooth glide (no jump).
        modeRef.current = "idle";
        animateTo(
          Math.min(allowanceSeconds, baseRef.current + evt.actualSeconds),
          CALIBRATE_GLIDE_MS
        );
      } else if (evt.type === "finish") {
        // After calibrate, this is usually a no-op (target unchanged)
        // or a tiny correction. Without calibrate, this is the only
        // chance to land on the truth.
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
      cancelAnimationFrame(allowanceRafRef.current);
    };
  }, [allowanceSeconds]);

  const value = displayed;
  const allowance = displayedAllowance;
  const pct = Math.min(100, (value / Math.max(1, allowance)) * 100);
  const danger = pct >= 90;
  const warn = pct >= 70;
  const remaining = Math.max(0, allowance - value);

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
          {formatDuration(value)} / {formatDuration(allowance)}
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
