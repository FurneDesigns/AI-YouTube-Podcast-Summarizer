/**
 * HubFaq — accordion-style FAQ for the home page.
 *
 * Five hub-level questions answering the conversion blockers most
 * visitors land with: what's actually included, free tier limits,
 * privacy, languages, what counts toward what meter.
 *
 * Inputs: none.
 * Outputs: <section> + JSON-LD FAQPage.
 *
 * Dependencies: useT.
 */
"use client";

import { ChevronDown } from "lucide-react";
import { useT } from "@/lib/i18n/provider";

const QA = [
  ["home.faq.q1", "home.faq.a1"],
  ["home.faq.q2", "home.faq.a2"],
  ["home.faq.q3", "home.faq.a3"],
  ["home.faq.q4", "home.faq.a4"],
  ["home.faq.q5", "home.faq.a5"],
] as const;

export function HubFaq() {
  const t = useT();
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: QA.map(([q, a]) => ({
      "@type": "Question",
      name: t(q),
      acceptedAnswer: { "@type": "Answer", text: t(a) },
    })),
  };

  return (
    <section className="px-4 pb-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
            {t("home.faq.eyebrow")}
          </span>
          <span className="h-px flex-1 bg-white/8" />
        </div>
        <h2 className="mt-5 text-balance text-3xl tracking-tight md:text-5xl">
          {t("home.faq.title.a")}{" "}
          <span className="display italic text-foreground/95">
            {t("home.faq.title.b")}
          </span>
        </h2>

        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {QA.map(([q, a]) => (
            <details
              key={q}
              className="group rounded-3xl border border-white/8 bg-white/[0.025] p-5 transition-colors hover:border-white/20"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-3">
                <span className="text-balance text-base font-medium text-foreground md:text-lg">
                  {t(q)}
                </span>
                <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-foreground/45 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-foreground/65 md:text-base">
                {t(a)}
              </p>
            </details>
          ))}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
    </section>
  );
}
