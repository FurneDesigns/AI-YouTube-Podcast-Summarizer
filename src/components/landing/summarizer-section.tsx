/**
 * SummarizerSection
 *
 * Full-width focused band that hosts the primary URL input and (optionally)
 * the sample chips. Used both on the home page (with samples + narrow
 * column) and on the dashboard (full width, no samples).
 *
 * Inputs:
 *  - showSamples?: boolean — toggle the "Try a sample" chip row (default true)
 *  - widthClass?: string   — Tailwind max-width on the inner column
 *                           (default "max-w-3xl")
 *
 * Outputs: <section>.
 *
 * Dependencies: framer-motion, summarizer, sample chips.
 */
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Summarizer } from "@/components/summarizer/summarizer";
import { SampleChips } from "./sample-chips";
import { cn } from "@/lib/utils";

interface Props {
  showSamples?: boolean;
  widthClass?: string;
}

export function SummarizerSection({
  showSamples = true,
  widthClass = "max-w-3xl",
}: Props) {
  const [seedUrl, setSeedUrl] = useState("");
  return (
    <section className="relative px-4 pt-2 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={cn("mx-auto w-full", widthClass)}
      >
        <Summarizer url={seedUrl} onUrlChange={setSeedUrl} />
        {showSamples && (
          <div className="mt-5">
            <SampleChips onPick={(url) => setSeedUrl(url)} />
          </div>
        )}
      </motion.div>
    </section>
  );
}
