/**
 * Testimonials — editorial pull-quote layout
 *
 * Three quote cards in an asymmetric grid. Big serif quotation mark accent,
 * mono attribution, mouse-tracking spotlight per card.
 *
 * Inputs: none.
 * Outputs: <section>.
 *
 * Dependencies: framer-motion, ui section header, i18n.
 */
"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./section-header";
import { useT } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

const QUOTES = [
  {
    qKey: "t1.quote",
    aKey: "t1.author",
    rKey: "t1.role",
    accent: "var(--acid)",
    span: "md:col-span-3",
  },
  {
    qKey: "t2.quote",
    aKey: "t2.author",
    rKey: "t2.role",
    accent: "var(--brand-3)",
    span: "md:col-span-2",
  },
  {
    qKey: "t3.quote",
    aKey: "t3.author",
    rKey: "t3.role",
    accent: "var(--brand-1)",
    span: "md:col-span-3",
  },
] as const;

export function Testimonials() {
  const t = useT();
  return (
    <section className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          number="04"
          eyebrow={t("section.testimonials.eyebrow")}
          title={
            <>
              {t("section.testimonials.title.prefix")}{" "}
              <span className="display italic text-foreground/95">
                {t("section.testimonials.title.accent")}
              </span>
            </>
          }
        />

        <div className="mt-12 grid gap-4 md:grid-cols-5">
          {QUOTES.map((q, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={cn(
                "spotlight group relative rounded-3xl border border-white/8 bg-white/[0.025] p-6 md:p-8",
                q.span
              )}
              data-spotlight
            >
              <span
                aria-hidden
                className="display absolute -left-1 -top-4 select-none text-[120px] leading-none italic"
                style={{ color: q.accent, opacity: 0.18 }}
              >
                “
              </span>
              <blockquote className="relative text-balance text-lg leading-relaxed text-foreground/90 md:text-xl">
                {t(q.qKey)}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium text-[color:var(--ink-0)]"
                  style={{ background: q.accent }}
                >
                  {t(q.aKey).slice(0, 1)}
                </span>
                <span>
                  <span className="block text-sm font-medium text-foreground">
                    {t(q.aKey)}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/45">
                    {t(q.rKey)}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
