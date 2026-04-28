/**
 * HubSpec — home-only signature section.
 *
 * Three meters that move together. Tier state is shared across all
 * three cards: clicking the Free / Starter / Pro / Business dot on
 * ANY card snaps all three at once. Auto-cycles every 2.6 s when
 * idle; locks on first interaction.
 *
 * Inputs: none.
 * Outputs: <section>.
 *
 * Dependencies: framer-motion, lucide-react, ui section header, i18n.
 */
"use client";

import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Film, Type, Images, type LucideIcon } from "lucide-react";
import { SectionHeader } from "./section-header";
import { useT } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

interface MeterDef {
  k: string;
  icon: LucideIcon;
  ladder: readonly string[];
}

const TIERS = ["Free", "Starter", "Pro", "Business"] as const;

const METERS: readonly MeterDef[] = [
  {
    k: "spec.meter.video",
    icon: Film,
    ladder: ["2h", "10h", "30h", "100h"],
  },
  {
    k: "spec.meter.tokens",
    icon: Type,
    ladder: ["50k", "500k", "2M", "8M"],
  },
  {
    k: "spec.meter.images",
    icon: Images,
    ladder: ["5", "50", "200", "800"],
  },
];

function MeterCard({
  meter,
  tier,
  onPick,
}: {
  meter: MeterDef;
  tier: number;
  onPick: (next: number) => void;
}) {
  const t = useT();
  const Icon = meter.icon;

  // Measure the track width so we can translateX in pixels — keeps
  // the dot's slide on the compositor thread (transform is GPU-
  // composited; `left:%` would force layout each frame).
  const trackRef = useRef<HTMLDivElement>(null);
  const [trackW, setTrackW] = useState(0);
  useLayoutEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const measure = () => setTrackW(el.getBoundingClientRect().width);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <article className="rounded-3xl border border-white/8 bg-white/[0.02] p-7">
      {/* Header — icon + label */}
      <header className="flex items-center gap-3">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-foreground/85">
          <Icon className="h-4 w-4" />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55">
          {t(`${meter.k}.label`)}
        </span>
      </header>

      {/* Big number — flips between ladder values. */}
      <div className="mt-8 flex items-baseline gap-3">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={tier}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="ticker-num text-5xl font-medium tracking-tight md:text-6xl"
          >
            <span className="gradient-text-static">{meter.ladder[tier]}</span>
          </motion.span>
        </AnimatePresence>
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
          {t(`${meter.k}.unit`)}
        </span>
      </div>

      {/* 4-stop track — clickable dots, glow dot slides between them. */}
      <div ref={trackRef} className="relative mt-7 h-3">
        {/* Track line */}
        <div className="absolute inset-x-1 top-1/2 h-px -translate-y-1/2 bg-white/10" />
        {/* Stop buttons (4) */}
        <div className="absolute inset-0 flex justify-between">
          {TIERS.map((tn, i) => (
            <button
              key={tn}
              type="button"
              onClick={() => onPick(i)}
              aria-label={tn}
              className="group/stop relative grid h-3 w-3 shrink-0 place-items-center"
            >
              <span
                className={cn(
                  "block h-2 w-2 rounded-full transition-all duration-300",
                  i <= tier
                    ? "bg-[var(--acid)]"
                    : "bg-white/20 group-hover/stop:bg-white/40"
                )}
              />
              {/* Hover ring */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-[-6px] rounded-full border border-transparent transition-colors group-hover/stop:border-white/20"
              />
            </button>
          ))}
        </div>
        {/* Sliding glow dot — translateX in pixels, GPU-composited. */}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-0 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-[var(--acid)] will-change-transform"
          style={{
            boxShadow: "0 0 14px var(--acid), 0 0 4px var(--acid)",
            marginLeft: -7, // half the dot's 14px width — centres on stop
          }}
          animate={{ x: (tier / 3) * trackW }}
          transition={{ type: "spring", stiffness: 90, damping: 18 }}
        />
      </div>

      {/* Tier names under the stops — same 4-column flex so labels
          align under their dots. The active tier is highlighted in
          acid. Each label is also clickable. */}
      <div className="mt-3 flex justify-between font-mono text-[9px] uppercase tracking-[0.18em]">
        {TIERS.map((tn, i) => (
          <button
            key={tn}
            type="button"
            onClick={() => onPick(i)}
            className={cn(
              "transition-colors",
              i === tier
                ? "text-[var(--acid)]"
                : "text-foreground/40 hover:text-foreground/75"
            )}
          >
            {tn}
          </button>
        ))}
      </div>

      <p className="mt-7 text-sm leading-relaxed text-foreground/65">
        {t(`${meter.k}.copy`)}
      </p>

      <p className="mt-5 border-t border-white/8 pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/45">
        {t(`${meter.k}.tools`)}
      </p>
    </article>
  );
}

export function HubSpec() {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const reduce = useReducedMotion();

  const [tier, setTier] = useState(0);
  // `pausedUntil` is a timestamp (ms) until which the auto-cycle is
  // paused after a manual pick. Lets the visitor read at the chosen
  // plan, then the demo resumes from that tier instead of stalling
  // forever.
  const [pausedUntil, setPausedUntil] = useState(0);

  // One shared cycle drives all three cards together.
  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setTier(2);
      return;
    }
    const id = window.setInterval(() => {
      if (Date.now() < pausedUntil) return;
      setTier((prev) => (prev + 1) % 4);
    }, 2600);
    return () => window.clearInterval(id);
  }, [inView, reduce, pausedUntil]);

  function pick(next: number) {
    setTier(next);
    // Hold this tier for ~5s so the user can read, then keep rolling.
    setPausedUntil(Date.now() + 5000);
  }

  const isPausedNow = pausedUntil > Date.now();

  return (
    <section id="spec" className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          number={t("section.spec.number")}
          eyebrow={t("section.spec.eyebrow")}
          title={
            <>
              {t("section.spec.title.a")}{" "}
              <span className="display italic text-foreground/95">
                {t("section.spec.title.b")}
              </span>{" "}
              {t("section.spec.title.c")}
            </>
          }
          subtitle={t("section.spec.subtitle")}
        />

        {/* Caption — explains the demo + current state. */}
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/40">
          ◦{" "}
          {isPausedNow
            ? "Held · click any tier to compare, resumes in a few seconds"
            : "Auto-cycling plans · click any dot to hold"}
        </p>

        <div ref={ref} className="mt-6 grid gap-3 md:grid-cols-3">
          {METERS.map((m) => (
            <MeterCard key={m.k} meter={m} tier={tier} onPick={pick} />
          ))}
        </div>

        <p className="mt-8 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
          ◦ {t("section.spec.note")}
        </p>
      </div>
    </section>
  );
}
