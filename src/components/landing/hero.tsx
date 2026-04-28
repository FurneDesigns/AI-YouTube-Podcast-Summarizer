/**
 * Hero — editorial bento layout
 *
 * Left column: kicker eyebrow, large mixed-style headline (sans + serif italic
 * with paper-color highlight rectangle behind a key word), subtitle.
 *
 * Right column: live preview card with animated waveform.
 *
 * The URL input + sample chips live in a separate full-width section below
 * the hero (`SummarizerSection`).
 *
 * Inputs: none.
 * Outputs: <section>.
 *
 * Dependencies: framer-motion, lucide-react, preview card, i18n.
 */
"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import { PreviewCard } from "./preview-card";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n/provider";

interface Props {
  /** When true, the "Paste a URL to begin" CTA is hidden — the page
   *  swaps the demo input for a workspace shortcut, so this button
   *  would scroll to nothing. Pass from the parent server component
   *  based on `getCurrentUser()`. */
  signedIn?: boolean;
}

export function Hero({ signedIn = false }: Props = {}) {
  const t = useT();
  return (
    <section className="relative isolate px-4 pt-6 pb-10 md:pt-10 md:pb-16">
      <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
        {/* Left column */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="eyebrow"
          >
            <span className="text-foreground/65">00 — Compression</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] border border-white/10 px-2 py-0.5 text-foreground/70 normal-case tracking-normal">
              <Sparkles className="h-3 w-3 text-[var(--acid)]" />
              {t("hero.eyebrow")}
            </span>
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 text-balance text-[44px] leading-[1.02] tracking-tight md:text-[64px] lg:text-[76px] font-medium"
          >
            <span className="block">{t("hero.title.line1")}</span>
            <span className="mt-1 block">
              <span className="display italic text-foreground/90">
                {t("hero.title.line2.a")}
              </span>{" "}
              <span className="mark">
                <span>{t("hero.title.line2.b")}</span>
              </span>{" "}
              <span className="display italic text-foreground/90">
                {t("hero.title.line2.c")}
              </span>{" "}
              <span className="gradient-text-static">
                {t("hero.title.line2.d")}
              </span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-foreground/65 md:text-lg"
          >
            {t("hero.subtitle")}
          </motion.p>

          {/* CTA → scrolls to the URL input section. The
              StartAttention wrapper picks up the #start anchor click
              and triggers the gradient-border attention animation.
              Hidden for signed-in visitors — they get a dedicated
              dashboard CTA in the section below instead of the
              demo URL input. */}
          {!signedIn && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-6"
            >
              <a href="#start">
                <Button variant="acid" size="lg">
                  <Sparkles className="h-4 w-4" />
                  {t("hero.cta.start")}
                  <ArrowDown className="h-4 w-4" />
                </Button>
              </a>
            </motion.div>
          )}
        </div>

        {/* Right column — preview card */}
        <div className="relative">
          <PreviewCard />
        </div>
      </div>
    </section>
  );
}
