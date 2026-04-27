/**
 * PreviewCard
 *
 * The "live demo" card on the right side of the hero. Shows a mocked,
 * gently-animating summary so users see the output style before submitting.
 * Animated waveform header reinforces the audio/video theme.
 *
 * Inputs: none.
 * Outputs: glass card.
 *
 * Dependencies: framer-motion, lucide-react.
 */
"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

const BAR_HEIGHTS = [22, 36, 18, 44, 30, 52, 28, 40, 24, 48, 32, 20, 38, 26, 34, 46, 22, 30];

const CHAPTERS = [
  { t: "00:00", label: "Introduction", w: "75%" },
  { t: "08:42", label: "The framework", w: "92%" },
  { t: "21:15", label: "Case study: scaling", w: "60%" },
  { t: "34:50", label: "Closing thoughts", w: "82%" },
];

const TOPICS = ["Product", "Strategy", "AI", "Iteration", "Frameworks"];

export function PreviewCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative"
    >
      <div className="glass-strong gradient-border spotlight relative rounded-3xl p-5" data-spotlight>
        {/* Header waveform */}
        <div className="flex items-center gap-3 border-b border-white/5 pb-4">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--brand-1),var(--brand-3))] text-white">
            <Sparkles className="h-3 w-3" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/50">
            Live preview · 02:14:08
          </span>
          <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-emerald-400/10 px-2 py-0.5 text-[10px] font-mono uppercase tracking-[0.14em] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            ready
          </span>
        </div>

        {/* Waveform */}
        <div className="flex items-end gap-1 h-16 mt-4">
          {BAR_HEIGHTS.map((h, i) => (
            <span
              key={i}
              className="wave-bar idle"
              style={{
                height: `${h}px`,
                animationDelay: `${(i % 6) * 0.12}s`,
                opacity: 0.55 + (h / 100),
              }}
            />
          ))}
        </div>

        {/* Title + short summary */}
        <h3 className="mt-5 text-xl tracking-tight">
          <span className="display italic text-foreground/95">How frameworks</span>{" "}
          <span className="text-foreground">eat productivity</span>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground/70">
          The guest argues that <span className="text-foreground">learning velocity</span>{" "}
          beats output velocity — and shares the four-step loop they use with new hires.
        </p>

        {/* Chapter rows with progress bars */}
        <div className="mt-5 space-y-2">
          {CHAPTERS.map((c, i) => (
            <motion.div
              key={c.t}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.08 }}
              className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2"
            >
              <span className="font-mono text-[10px] text-foreground/45 w-12 shrink-0">
                {c.t}
              </span>
              <span className="text-sm text-foreground/85 truncate">{c.label}</span>
              <span className="ml-auto h-1 w-16 overflow-hidden rounded-full bg-white/5">
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: c.w }}
                  transition={{ delay: 0.7 + i * 0.08, duration: 0.6 }}
                  className="block h-full bg-[linear-gradient(90deg,var(--brand-1),var(--brand-3))]"
                />
              </span>
            </motion.div>
          ))}
        </div>

        {/* Topics */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {TOPICS.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-foreground/65"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center gap-2 border-t border-white/5 pt-4 text-[11px] text-foreground/50">
          <Check className="h-3 w-3 text-[var(--acid)]" />
          <span>Generated in 4.2s · 12 chapters · 8 takeaways</span>
        </div>

        {/* Floating accent badge */}
        <span className="absolute -right-3 -top-3 hidden md:inline-flex rotate-[8deg] items-center gap-1.5 rounded-full bg-[var(--acid)] px-3 py-1 text-[11px] font-medium text-[color:var(--ink-0)] shadow-[0_8px_30px_-6px_rgba(214,255,55,0.5)]">
          <Sparkles className="h-3 w-3" />
          AI-native
        </span>
      </div>
    </motion.div>
  );
}
