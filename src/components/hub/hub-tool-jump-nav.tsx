/**
 * HubToolJumpNav — sticky category chips for /ai-tools.
 *
 * Three chips, one per meter category (video / text / create).
 * Clicking one scrolls to the matching section in the index, which
 * lists the tools that fall under that category. Scroll-spy keeps
 * the active chip in sync as the user scrolls down the page.
 *
 * Inputs: none.
 * Outputs: <nav>.
 *
 * Dependencies: tools registry, useT.
 */
"use client";

import { useEffect, useState } from "react";
import { Clapperboard, Type, Wand2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { TOOLS, type ToolMeter } from "@/lib/tools/registry";
import { useT } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

interface CategoryChip {
  /** DOM id used for #anchor scroll. */
  id: string;
  meter: ToolMeter;
  labelKey: string;
  icon: LucideIcon;
}

const CATEGORIES: CategoryChip[] = [
  {
    id: "video-audio",
    meter: "videoMinutes",
    labelKey: "tools_index.meters.video.label",
    icon: Clapperboard,
  },
  {
    id: "text-knowledge",
    meter: "textTokens",
    labelKey: "tools_index.meters.text.label",
    icon: Type,
  },
  {
    id: "create",
    meter: "mediaImages",
    labelKey: "tools_index.meters.media.label",
    icon: Wand2,
  },
];

export function HubToolJumpNav() {
  const t = useT();
  const [activeId, setActiveId] = useState<string | null>(null);

  // Scroll-spy across the 3 category sections — highlights the chip
  // closest to the viewport top.
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        let closest: { id: string; dist: number } | null = null;
        for (const cat of CATEGORIES) {
          const el = document.getElementById(cat.id);
          if (!el) continue;
          const top = el.getBoundingClientRect().top - 140;
          if (top <= 0 && (closest === null || top > -closest.dist)) {
            closest = { id: cat.id, dist: -top };
          }
        }
        setActiveId(closest?.id ?? null);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <nav
      aria-label={t("tools_index.jump.label")}
      className="relative z-10 mb-12 px-4"
    >
      <div className="mx-auto max-w-6xl">
        <div className="rounded-3xl border border-white/8 bg-[var(--ink-0)]/70 p-2 backdrop-blur-xl backdrop-saturate-150 md:p-1.5">
          {/* Mobile: stacked label + wrapping chip grid so nothing
              clips. md+: single inline row matching the original
              catalog-strip look. */}
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-1">
            <span className="px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45 md:py-1.5">
              {t("tools_index.jump.label")}
            </span>
            <ul className="flex flex-wrap gap-1.5 md:flex-nowrap md:gap-1">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const isActive = activeId === cat.id;
                const count = TOOLS.filter(
                  (tool) => tool.meter === cat.meter
                ).length;
                return (
                  <li key={cat.id} className="min-w-0">
                    <a
                      href={`#${cat.id}`}
                      className={cn(
                        "group inline-flex items-center gap-2 rounded-2xl border px-3 py-1.5 text-xs transition-colors",
                        isActive
                          ? "border-[var(--acid)]/40 bg-[var(--acid)]/12 text-foreground"
                          : "border-white/8 bg-white/[0.02] text-foreground/65 hover:border-white/20 hover:text-foreground"
                      )}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{t(cat.labelKey)}</span>
                      <span
                        className={cn(
                          "inline-flex h-4 min-w-[18px] shrink-0 items-center justify-center rounded-full px-1 font-mono text-[10px] tabular-nums",
                          isActive
                            ? "bg-[var(--acid)]/25 text-[var(--acid)]"
                            : "bg-white/[0.08] text-foreground/55"
                        )}
                      >
                        {count}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}
