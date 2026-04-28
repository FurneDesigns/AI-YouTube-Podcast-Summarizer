/**
 * /faqs — Frequently Asked Questions
 *
 * Comprehensive Q&A grouped by six categories (General / Tools /
 * Pricing / Account / Languages / Limits). Designed to satisfy two
 * audiences:
 *   1. Humans skimming for an answer — sticky category nav, accordions,
 *      a contact CTA at the bottom.
 *   2. Search engines — full FAQPage JSON-LD with every Q&A, plus
 *      WebPage/Breadcrumbs and rich metadata.
 *
 * Inputs: none.
 * Outputs: <main>.
 *
 * Dependencies: page primitives, locale-link, server i18n.
 */
import type { Metadata } from "next";
import { ArrowRight, ChevronDown, MessageCircle } from "lucide-react";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { PageShell } from "@/components/page/shell";
import { PageHero } from "@/components/page/page-hero";
import { Button } from "@/components/ui/button";
import { getServerT } from "@/lib/i18n/server";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hubly.app";

import { isLocale, type Locale } from "@/lib/i18n/locales";
import { getSeoCopy } from "@/lib/seo/strings";
import { alternatesFor, publicUrl } from "@/lib/seo/urls";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "en";
  const c = getSeoCopy(locale);
  return {
    title: c.faqs.title,
    description: c.faqs.description,
    keywords: [
      "Hubly FAQ",
      "AI tools FAQ",
      "AI hub questions",
      "YouTube summarizer FAQ",
      "podcast summarizer questions",
      "AI summarizer pricing",
      "Hubly refund",
      "Hubly languages",
      "AI tools privacy",
      "Hubly account",
    ],
    alternates: alternatesFor("/faqs", locale),
    openGraph: {
      type: "website",
      title: c.faqs.ogTitle,
      description: c.faqs.ogDescription,
      url: publicUrl("/faqs", locale),
      images: [{ url: `${SITE_URL}/logo.png`, width: 1252, height: 1104 }],
    },
    twitter: {
      card: "summary_large_image",
      title: c.faqs.ogTitle,
      description: c.faqs.ogDescription,
      images: [`${SITE_URL}/logo.png`],
    },
    robots: { index: true, follow: true },
  };
}

/* Question registry. Each entry is `[questionKey, answerKey]`; the
 * page renders them in this order under the category they belong to. */
const CATEGORIES: {
  id: string;
  labelKey: string;
  qa: readonly (readonly [string, string])[];
}[] = [
  {
    id: "general",
    labelKey: "faqs.cat.general",
    qa: [
      ["faqs.general.q1", "faqs.general.a1"],
      ["faqs.general.q2", "faqs.general.a2"],
      ["faqs.general.q3", "faqs.general.a3"],
      ["faqs.general.q4", "faqs.general.a4"],
      ["faqs.general.q5", "faqs.general.a5"],
    ],
  },
  {
    id: "tools",
    labelKey: "faqs.cat.tools",
    qa: [
      ["faqs.tools.q1", "faqs.tools.a1"],
      ["faqs.tools.q2", "faqs.tools.a2"],
      ["faqs.tools.q3", "faqs.tools.a3"],
      ["faqs.tools.q4", "faqs.tools.a4"],
      ["faqs.tools.q5", "faqs.tools.a5"],
      ["faqs.tools.q6", "faqs.tools.a6"],
    ],
  },
  {
    id: "pricing",
    labelKey: "faqs.cat.pricing",
    qa: [
      ["faqs.pricing.q1", "faqs.pricing.a1"],
      ["faqs.pricing.q2", "faqs.pricing.a2"],
      ["faqs.pricing.q3", "faqs.pricing.a3"],
      ["faqs.pricing.q4", "faqs.pricing.a4"],
      ["faqs.pricing.q5", "faqs.pricing.a5"],
      ["faqs.pricing.q6", "faqs.pricing.a6"],
    ],
  },
  {
    id: "account",
    labelKey: "faqs.cat.account",
    qa: [
      ["faqs.account.q1", "faqs.account.a1"],
      ["faqs.account.q2", "faqs.account.a2"],
      ["faqs.account.q3", "faqs.account.a3"],
      ["faqs.account.q4", "faqs.account.a4"],
      ["faqs.account.q5", "faqs.account.a5"],
    ],
  },
  {
    id: "languages",
    labelKey: "faqs.cat.languages",
    qa: [
      ["faqs.lang.q1", "faqs.lang.a1"],
      ["faqs.lang.q2", "faqs.lang.a2"],
      ["faqs.lang.q3", "faqs.lang.a3"],
      ["faqs.lang.q4", "faqs.lang.a4"],
    ],
  },
  {
    id: "limits",
    labelKey: "faqs.cat.limits",
    qa: [
      ["faqs.limits.q1", "faqs.limits.a1"],
      ["faqs.limits.q2", "faqs.limits.a2"],
      ["faqs.limits.q3", "faqs.limits.a3"],
      ["faqs.limits.q4", "faqs.limits.a4"],
      ["faqs.limits.q5", "faqs.limits.a5"],
      ["faqs.limits.q6", "faqs.limits.a6"],
    ],
  },
];

export default async function FaqsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "en";
  const c = getSeoCopy(locale);
  const t = await getServerT();

  /* Flatten all Q&As into the FAQPage schema for rich results. */
  const allQa = CATEGORIES.flatMap((cat) => cat.qa);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allQa.map(([qk, ak]) => ({
      "@type": "Question",
      name: t(qk),
      acceptedAnswer: { "@type": "Answer", text: t(ak) },
    })),
  };
  const breadcrumbsLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Hubly", item: publicUrl("/", locale) },
      {
        "@type": "ListItem",
        position: 2,
        name: c.faqs.pageName,
        item: publicUrl("/faqs", locale),
      },
    ],
  };
  const webPageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: c.faqs.pageName,
    url: publicUrl("/faqs", locale),
    inLanguage: locale,
    isPartOf: { "@type": "WebSite", name: "Hubly", url: SITE_URL },
    description: c.faqs.ogDescription,
    mainEntity: faqLd,
  };

  return (
    <PageShell>
      <PageHero
        number={t("faqs.number")}
        eyebrow={t("faqs.eyebrow")}
        title={
          <>
            {t("faqs.title.a")}{" "}
            <span className="display italic text-foreground/95">
              {t("faqs.title.b")}
            </span>
            {t("faqs.title.c")}
          </>
        }
        subtitle={t("faqs.subtitle")}
      />

      <section className="px-4 pb-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[260px_1fr]">
          {/* Sticky category nav */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              {t("faqs.cat.general")} · {t("faqs.cat.tools")}
            </p>
            <ul className="mt-4 space-y-1">
              {CATEGORIES.map((cat, i) => (
                <li key={cat.id}>
                  <Link
                    href={`/faqs#${cat.id}`}
                    className="group flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-foreground/65 transition-colors hover:bg-white/5 hover:text-foreground"
                  >
                    <span className="font-mono text-[10px] tracking-[0.16em] text-foreground/35">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {t(cat.labelKey)}
                    <span className="ml-auto font-mono text-[10px] tabular-nums text-foreground/30">
                      {String(cat.qa.length).padStart(2, "0")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>

          {/* Body — grouped accordions */}
          <div className="min-w-0 space-y-12">
            {CATEGORIES.map((cat, i) => (
              <section key={cat.id} id={cat.id} className="scroll-mt-28">
                <header className="flex items-baseline gap-3 border-b border-white/10 pb-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-balance text-2xl tracking-tight md:text-3xl">
                    <span className="display italic text-foreground/95">
                      {t(cat.labelKey)}
                    </span>
                  </h2>
                </header>
                <ul className="mt-4 grid gap-3">
                  {cat.qa.map(([qk, ak]) => (
                    <li key={qk}>
                      <details className="group rounded-3xl border border-white/8 bg-white/[0.025] p-5 transition-colors hover:border-white/20">
                        <summary className="flex cursor-pointer list-none items-start justify-between gap-3">
                          <span className="text-balance text-base font-medium text-foreground md:text-lg">
                            {t(qk)}
                          </span>
                          <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-foreground/45 transition-transform group-open:rotate-180" />
                        </summary>
                        <p className="mt-3 text-sm leading-relaxed text-foreground/70 md:text-base">
                          {t(ak)}
                        </p>
                      </details>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA — points to /contact and /docs */}
      <section className="px-4 pb-24">
        <div className="mx-auto max-w-6xl rounded-[36px] border border-[var(--acid)]/25 bg-[linear-gradient(180deg,rgba(214,255,55,0.08),transparent_70%)] p-8 md:p-12">
          <div className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--acid)]">
                {t("faqs.cta.eyebrow")}
              </p>
              <h2 className="mt-3 text-balance text-3xl tracking-tight md:text-5xl">
                {t("faqs.cta.title.a")}{" "}
                <span className="display italic text-foreground/95">
                  {t("faqs.cta.title.b")}
                </span>
              </h2>
              <p className="mt-3 max-w-xl text-foreground/70">
                {t("faqs.cta.body")}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-3">
              <Link href="/contact">
                <Button variant="acid" size="lg">
                  <MessageCircle className="h-4 w-4" />
                  {t("faqs.cta.contact")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/docs">
                <Button variant="ghost" size="lg">
                  {t("faqs.cta.docs")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
    </PageShell>
  );
}
