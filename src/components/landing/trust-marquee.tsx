/**
 * Trust marquee
 *
 * Infinite horizontal scroll of brand-style wordmarks. Pure CSS animation
 * via the `.marquee` utility. Two duplicated tracks for seamless loop.
 *
 * Inputs: none.
 * Outputs: <section>.
 *
 * Dependencies: i18n.
 */
"use client";

import { t } from "@/lib/i18n/dictionary";

const ITEMS = [
  "Notion",
  "Vercel",
  "Stripe",
  "Loom",
  "Linear",
  "Figma",
  "Raycast",
  "Anthropic",
  "Supabase",
  "Arc",
];

export function TrustMarquee() {
  return (
    <section className="relative py-10">
      <p className="mx-auto mb-6 max-w-7xl px-4 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/40">
        ◦ {t("marquee.label")}
      </p>
      <div className="marquee-mask overflow-hidden">
        <div className="marquee">
          {[...ITEMS, ...ITEMS].map((label, i) => (
            <span
              key={i}
              className="display whitespace-nowrap text-3xl tracking-tight text-foreground/35 md:text-5xl"
              aria-hidden={i >= ITEMS.length}
            >
              {label}{" "}
              <span className="text-foreground/15">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
