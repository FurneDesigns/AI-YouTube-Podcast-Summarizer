/**
 * HubHeroVisual (client) — animated tool cluster on the home hero.
 *
 * Floating grid of every tool's icon tile with a subtle bobbing
 * animation, plus an "AI" pulse halo behind the centerpiece tool
 * (the live YouTube summarizer). Built to live in the right side
 * of the hero block on md+, hidden on mobile to keep that LCP fast.
 *
 * Inputs: none.
 * Outputs: <div>.
 *
 * Dependencies: framer-motion, lucide-react, tools registry.
 */
"use client";

import { motion } from "framer-motion";
import { TOOLS } from "@/lib/tools/registry";
import { cn } from "@/lib/utils";

export function HubHeroVisual() {
  // Take the first 9 tools so the cluster lays out as a clean 3×3.
  const grid = TOOLS.slice(0, 9);
  return (
    <div className="relative hidden h-[420px] w-full md:block">
      {/* Soft global aura behind the cluster */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[42px] bg-[radial-gradient(circle_at_50%_50%,rgba(214,255,55,0.15),transparent_60%)] blur-2xl"
      />
      {/* Bordered grid card */}
      <div className="relative grid h-full grid-cols-3 grid-rows-3 gap-3 rounded-[36px] border border-white/8 bg-white/[0.025] p-5 backdrop-blur-sm">
        {grid.map((tool, i) => {
          const Icon = tool.icon;
          const isCenter = i === 4;
          const isLive = tool.status === "live";
          return (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, isCenter ? -3 : i % 2 === 0 ? -6 : -4, 0],
              }}
              transition={{
                opacity: { duration: 0.4, delay: i * 0.04 },
                scale: { duration: 0.4, delay: i * 0.04 },
                y: {
                  repeat: Infinity,
                  repeatType: "mirror",
                  duration: 3 + (i % 4) * 0.4,
                  ease: "easeInOut",
                  delay: (i % 5) * 0.2,
                },
              }}
              className={cn(
                "relative flex items-center justify-center rounded-2xl border transition-colors",
                isCenter
                  ? "border-[var(--acid)]/45 bg-[var(--acid)]/8"
                  : "border-white/8 bg-white/[0.03] hover:border-white/20"
              )}
            >
              {/* Accent gradient blob behind each icon */}
              <span
                aria-hidden
                className={cn(
                  "pointer-events-none absolute inset-2 rounded-xl opacity-60 blur-xl",
                  "bg-gradient-to-br",
                  tool.accent
                )}
              />
              {isCenter && (
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 animate-ping rounded-2xl border-2 border-[var(--acid)]/40 [animation-duration:3s]"
                />
              )}
              <Icon
                className={cn(
                  "relative h-7 w-7",
                  isLive ? "text-[var(--acid)]" : "text-foreground/85"
                )}
              />
              {!isLive && (
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-amber-300/85" />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
