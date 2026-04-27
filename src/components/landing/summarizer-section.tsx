/**
 * SummarizerSection
 *
 * Full-width focused band that hosts the primary URL input and the sample
 * chips. Sits directly under the hero so the action is unmissable.
 *
 * Inputs: none.
 * Outputs: <section>.
 *
 * Dependencies: framer-motion, summarizer, sample chips, i18n.
 */
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Summarizer } from "@/components/summarizer/summarizer";
import { SampleChips } from "./sample-chips";

export function SummarizerSection() {
  const [seedUrl, setSeedUrl] = useState("");
  return (
    <section className="relative px-4 pt-2 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto w-full max-w-3xl"
      >
        <Summarizer url={seedUrl} onUrlChange={setSeedUrl} />
        <div className="mt-5">
          <SampleChips onPick={(url) => setSeedUrl(url)} />
        </div>
      </motion.div>
    </section>
  );
}
