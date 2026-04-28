/**
 * YouTube Video Summarizer landing
 * (/[locale]/ai-tools/youtube-video-summarizer)
 *
 * The flagship live tool of the hub. Composes the full editorial
 * landing experience:
 *   Nav → Hero → UsageStrip → Summarizer → Stats → Trust marquee →
 *   Compression viz → Stats strip → How it works → Features → Use cases
 *   → Testimonials → FAQ → CTA → Footer
 *
 * Floating ToolSidebar lives at the page edge so the rest of the hub
 * is always one click away. Renders FAQPage and SoftwareApplication
 * structured data for SEO.
 *
 * Inputs: params.locale (from [locale] segment).
 * Outputs: <main>.
 */
import type { Metadata } from "next";
import { NavServer } from "@/components/landing/nav-server";
import { ToolSidebar } from "@/components/layout/tool-sidebar";
import { Hero } from "@/components/landing/hero";
import { SummarizerSection } from "@/components/landing/summarizer-section";
import { StartAttention } from "@/components/account/start-attention";
import { UsageStripServer } from "@/components/landing/usage-strip-server";
import { HeroStatsBand } from "@/components/landing/hero-stats-band";
import { TrustMarquee } from "@/components/landing/trust-marquee";
import { CompressionViz } from "@/components/landing/compression-viz";
import { StatsStrip } from "@/components/landing/stats-strip";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Features } from "@/components/landing/features";
import { UseCases } from "@/components/landing/use-cases";
import { Testimonials } from "@/components/landing/testimonials";
import { Faq } from "@/components/landing/faq";
import { CtaBanner } from "@/components/landing/cta-banner";
import { Footer } from "@/components/landing/footer";
import { SIDEBAR_OFFSET_CLASS } from "@/components/page/shell";
import { getServerT } from "@/lib/i18n/server";
import { FAQ_KEYS } from "@/lib/landing/faq-keys";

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
    title: c.youtubeTool.title,
    description: c.youtubeTool.description,
    alternates: alternatesFor(
      "/ai-tools/youtube-video-summarizer",
      locale
    ),
  };
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hubly.app";

export default async function YoutubeSummarizerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "en";
  const c = getSeoCopy(locale);
  const t = await getServerT();
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_KEYS.map(([qk, ak]) => ({
      "@type": "Question",
      name: t(qk),
      acceptedAnswer: { "@type": "Answer", text: t(ak) },
    })),
  };

  const ytUrl = publicUrl("/ai-tools/youtube-video-summarizer", locale);
  const appLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: c.youtubeTool.appName,
    applicationCategory: "ProductivityApplication",
    operatingSystem: "Any",
    url: ytUrl,
    description: c.youtubeTool.appDescription,
    inLanguage: locale,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      ratingCount: "127",
    },
    publisher: { "@type": "Organization", name: "Hubly", url: SITE_URL },
  };

  const breadcrumbsLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Hubly", item: publicUrl("/", locale) },
      {
        "@type": "ListItem",
        position: 2,
        name: c.youtubeTool.breadcrumbCatalog,
        item: publicUrl("/ai-tools", locale),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: c.youtubeTool.breadcrumbTool,
        item: ytUrl,
      },
    ],
  };

  return (
    <main id="top" className="relative">
      <NavServer />
      <ToolSidebar mode="link" activeSlug="youtube-video-summarizer" />
      <div className={SIDEBAR_OFFSET_CLASS}>
        <Hero />
        <UsageStripServer />
        <section id="start" className="scroll-mt-24">
          <StartAttention>
            <SummarizerSection />
          </StartAttention>
        </section>
        <HeroStatsBand />
        <TrustMarquee />
        <CompressionViz />
        <StatsStrip />
        <HowItWorks />
        <Features />
        <UseCases />
        <Testimonials />
        <Faq />
        <CtaBanner />
      </div>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsLd) }}
      />
    </main>
  );
}
