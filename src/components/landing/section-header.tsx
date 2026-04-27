/**
 * SectionHeader
 *
 * Reusable eyebrow + title + optional subtitle.
 *
 * Inputs: eyebrow, title, subtitle, align.
 * Outputs: <div>.
 */
"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Props {
  number?: string;
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "center" | "left";
}

export function SectionHeader({
  number,
  eyebrow,
  title,
  subtitle,
  align = "left",
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left"
      )}
    >
      <span className="eyebrow">
        {number && <span className="text-foreground/60">{number}</span>}
        {eyebrow}
      </span>
      <h2 className="mt-4 text-balance text-4xl tracking-tight md:text-5xl lg:text-[56px] lg:leading-[1.05] font-medium">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/65 md:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
