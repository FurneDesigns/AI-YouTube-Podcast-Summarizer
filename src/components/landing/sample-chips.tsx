/**
 * SampleChips
 *
 * Three preset YouTube URLs the user can click to instantly try the tool
 * without finding a link. Big UX win — removes friction for first use.
 *
 * Inputs: onPick(url).
 * Outputs: row of clickable chips.
 *
 * Dependencies: lucide-react, i18n.
 */
"use client";

import { Headphones, GraduationCap, Mic } from "lucide-react";
import { useT } from "@/lib/i18n/provider";

const SAMPLES = [
  {
    icon: Headphones,
    labelKey: "samples.podcast.label",
    titleKey: "samples.podcast.title",
    url: "https://www.youtube.com/watch?v=7AGhrjoiBhc",
  },
  {
    icon: GraduationCap,
    labelKey: "samples.tutorial.label",
    titleKey: "samples.tutorial.title",
    url: "https://www.youtube.com/watch?v=zQnBQ4tB3ZA",
  },
  {
    icon: Mic,
    labelKey: "samples.interview.label",
    titleKey: "samples.interview.title",
    url: "https://www.youtube.com/watch?v=Unzc731iCUY",
  },
] as const;

export function SampleChips({ onPick }: { onPick: (url: string) => void }) {
  const t = useT();
  return (
    <div className="flex flex-wrap items-center gap-2 md:flex-nowrap md:gap-3">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/40 shrink-0">
        {t("samples.try")}
      </span>
      {SAMPLES.map((s) => {
        const Icon = s.icon;
        return (
          <button
            key={s.url}
            type="button"
            onClick={() => onPick(s.url)}
            className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-foreground/75 transition-colors hover:border-[var(--acid)]/40 hover:bg-white/5 hover:text-foreground"
          >
            <Icon className="h-3 w-3 text-foreground/50 group-hover:text-[var(--acid)]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground/40 group-hover:text-foreground/70">
              {t(s.labelKey)}
            </span>
            <span className="text-foreground/80">{t(s.titleKey)}</span>
          </button>
        );
      })}
    </div>
  );
}
