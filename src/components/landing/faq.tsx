/**
 * FAQ — editorial accordion
 *
 * Numbered accordion rows on a dotted-divider list. SEO-relevant — also
 * rendered as FAQPage schema in the page <head>.
 *
 * Inputs: none.
 * Outputs: <section id="faq">.
 *
 * Dependencies: framer-motion, ui section header, i18n.
 */
"use client";

import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "./section-header";
import { useT } from "@/lib/i18n/provider";
import { FAQ_KEYS } from "@/lib/landing/faq-keys";

export function Faq() {
  const t = useT();
  return (
    <section id="faq" className="relative px-4 py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeader
          number="06"
          eyebrow={t("section.faq.eyebrow")}
          title={
            <>
              {t("section.faq.title.prefix")}{" "}
              <span className="display italic text-foreground/95">
                {t("section.faq.title.accent")}
              </span>
            </>
          }
          subtitle={t("section.faq.subtitle")}
          align="left"
        />
        <div className="rounded-3xl border border-white/8 bg-white/[0.02]">
          {FAQ_KEYS.map(([qk, ak], i) => (
            <motion.details
              key={qk}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="group border-b border-white/5 px-6 py-5 last:border-b-0"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base font-medium text-foreground md:text-lg">
                    {t(qk)}
                  </span>
                </span>
                <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-foreground/45 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 pl-12 text-sm leading-relaxed text-foreground/65 md:text-base">
                {t(ak)}
              </p>
            </motion.details>
          ))}
        </div>
      </div>
    </section>
  );
}
