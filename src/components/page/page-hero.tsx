/**
 * PageHero
 *
 * Editorial title block reused across secondary pages.
 *
 * Inputs: number, eyebrow, title (ReactNode), subtitle (string), updated.
 * Outputs: <header>.
 *
 * Dependencies: framer-motion.
 */
"use client";

import { motion } from "framer-motion";
import { useT } from "@/lib/i18n/provider";

interface Props {
  number?: string;
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  updated?: string;
}

export function PageHero({ number, eyebrow, title, subtitle, updated }: Props) {
  const t = useT();
  return (
    <header className="relative px-4 pt-8 pb-12 md:pt-16 md:pb-20">
      <div className="mx-auto max-w-7xl">
        <motion.span
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="eyebrow"
        >
          {number && <span className="text-foreground/65">{number}</span>}
          <span>{eyebrow}</span>
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="mt-5 text-balance text-[40px] leading-[1.04] tracking-tight md:text-[64px] lg:text-[72px] font-medium"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/65 md:text-lg"
          >
            {subtitle}
          </motion.p>
        )}

        {updated && (
          <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/40">
            ◦ {t("legal.last_updated")} {updated}
          </p>
        )}
      </div>
    </header>
  );
}
