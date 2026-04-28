/**
 * Pricing page (/pricing)
 *
 * Editorial pricing layout matching the site-wide max-w-6xl rhythm:
 *   PageHero → trust strip → PricingGrid (with monthly/yearly toggle)
 *   → comparison table → billing FAQ → enterprise CTA.
 *
 * Structured data: Product (the Hubly hub), OfferCatalog (the 4 tiers
 * as Offers) and FAQPage (the 4 billing questions). Plans here mirror
 * `pricing-grid.tsx` — keep the two in sync if prices change.
 *
 * Inputs: none.
 * Outputs: <main>.
 *
 * Dependencies: page primitives, pricing grid, ui primitives, i18n.
 */
import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  RefreshCcw,
  Lock,
  Receipt,
  ArrowRight,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import { PageShell } from "@/components/page/shell";
import { PageHero } from "@/components/page/page-hero";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getServerT } from "@/lib/i18n/server";
import { PricingGrid } from "./pricing-grid";

import { isLocale, type Locale } from "@/lib/i18n/locales";
import { getSeoCopy } from "@/lib/seo/strings";
import {
  alternatesFor,
  publicUrl,
  OG_IMAGE,
  TWITTER_IMAGE,
} from "@/lib/seo/urls";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "en";
  const c = getSeoCopy(locale);
  return {
    title: c.pricing.title,
    description: c.pricing.description,
    alternates: alternatesFor("/pricing", locale),
    openGraph: {
      title: c.pricing.title,
      description: c.pricing.description,
      url: publicUrl("/pricing", locale),
      images: [{ ...OG_IMAGE, alt: c.pricing.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: c.pricing.title,
      description: c.pricing.description,
      images: [...TWITTER_IMAGE],
    },
  };
}

/** Plan offers — kept in sync with TIERS in pricing-grid.tsx. Used to
 *  build the OfferCatalog JSON-LD. */
const PLAN_OFFERS: { id: string; name: string; price: number; description: string }[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    description:
      "Try every Hubly AI tool with a 2-hour lifetime cap on video minutes.",
  },
  {
    id: "starter",
    name: "Starter",
    price: 9,
    description:
      "10 hours of video, 500k tokens and 50 images per month for solo makers.",
  },
  {
    id: "pro",
    name: "Pro",
    price: 19,
    description:
      "30 hours of video, 2M tokens and 200 images per month — the recommended plan.",
  },
  {
    id: "business",
    name: "Business",
    price: 49,
    description:
      "100 hours of video, 8M tokens and 800 images per month for teams.",
  },
];

const TRUST = [
  { icon: RefreshCcw, key: "pricing.trust.cancel" },
  { icon: ShieldCheck, key: "pricing.trust.refund" },
  { icon: Lock, key: "pricing.trust.secure" },
  { icon: Receipt, key: "pricing.trust.vat" },
] as const;

const FAQS = [
  ["pricing.faq.q1", "pricing.faq.a1"],
  ["pricing.faq.q2", "pricing.faq.a2"],
  ["pricing.faq.q3", "pricing.faq.a3"],
  ["pricing.faq.q4", "pricing.faq.a4"],
] as const;

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "en";
  const c = getSeoCopy(locale);
  const t = await getServerT();

  /* Localized offer descriptions for the JSON-LD. */
  const localizedOffers = PLAN_OFFERS.map((p) => ({
    ...p,
    description:
      c.pricing.offers[p.id as keyof typeof c.pricing.offers] ?? p.description,
  }));

  /* Schema.org */
  const offerCatalogLd = {
    "@type": "OfferCatalog",
    name: c.pricing.offerCatalogName,
    itemListElement: localizedOffers.map((p) => ({
      "@type": "Offer",
      name: p.name,
      description: p.description,
      price: String(p.price),
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      url: `${publicUrl("/pricing", locale)}#${p.id}`,
      category: p.price === 0 ? "Free" : "Subscription",
    })),
  };
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Hubly",
    description: c.pricing.productDescription,
    brand: { "@type": "Brand", name: "Hubly" },
    url: publicUrl("/pricing", locale),
    inLanguage: locale,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "EUR",
      lowPrice: "0",
      highPrice: "49",
      offerCount: PLAN_OFFERS.length,
      offers: offerCatalogLd.itemListElement,
    },
    hasOfferCatalog: offerCatalogLd,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      ratingCount: "127",
    },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(([q, a]) => ({
      "@type": "Question",
      name: t(q),
      acceptedAnswer: { "@type": "Answer", text: t(a) },
    })),
  };
  const breadcrumbsLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Hubly",
        item: publicUrl("/", locale),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: c.pricing.title,
        item: publicUrl("/pricing", locale),
      },
    ],
  };

  return (
    <PageShell>
      <PageHero
        number="P · 02"
        eyebrow={t("pricing.eyebrow")}
        title={
          <>
            {t("pricing.hero.title.a")}{" "}
            <span className="display italic text-foreground/95">
              {t("pricing.hero.title.b")}
            </span>{" "}
            {t("pricing.hero.title.c")}
          </>
        }
        subtitle={t("pricing.hero.subtitle")}
      />

      {/* Trust strip */}
      <section className="px-4 pb-12">
        <div className="mx-auto max-w-6xl">
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02] md:grid-cols-4">
            {TRUST.map(({ icon: Icon, key }) => (
              <li
                key={key}
                className="flex items-center gap-3 bg-[var(--ink-0)]/40 px-5 py-4"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-foreground/85">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-sm text-foreground/75">{t(key)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tiers */}
      <PricingGrid />


      {/* Billing FAQ */}
      <section className="px-4 pb-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              P · 04 — FAQ
            </span>
            <h2 className="mt-5 text-balance text-3xl tracking-tight md:text-4xl">
              {t("pricing.faq.title")}
              <span className="display italic text-foreground/95">.</span>
            </h2>
            <p className="mt-3 max-w-md text-foreground/65">
              {t("pricing.faq.aside.lead")}
            </p>
            <Link
              href="/contact"
              className="group mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-foreground/85 transition-colors hover:border-[var(--acid)]/40 hover:bg-white/[0.05] hover:text-foreground"
            >
              {t("pricing.faq.aside.cta")}
              <ArrowRight className="h-3.5 w-3.5 text-[var(--acid)] transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="rounded-3xl border border-white/8 bg-white/[0.02]">
            {FAQS.map(([qk, ak], i) => (
              <details
                key={qk}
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
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise CTA */}
      <section className="px-4 pb-24">
        <div className="mx-auto max-w-6xl rounded-[36px] border border-white/8 bg-white/[0.02] p-8 md:p-14">
          <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
            <div>
              <Badge variant="brand" className="mb-4">
                <Sparkles className="h-3 w-3" />
                {t("pricing.enterprise.badge")}
              </Badge>
              <h2 className="text-balance text-3xl tracking-tight md:text-5xl">
                {t("pricing.enterprise.title.a")}{" "}
                <span className="display italic">
                  {t("pricing.enterprise.title.b")}
                </span>
                {t("pricing.enterprise.title.c")}
              </h2>
              <p className="mt-3 max-w-xl text-foreground/65">
                {t("pricing.enterprise.body")}
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 md:items-end">
              <Link href="/contact">
                <Button variant="acid" size="lg">
                  {t("pricing.enterprise.cta")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/40">
                {t("pricing.enterprise.note")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsLd) }}
      />
    </PageShell>
  );
}

