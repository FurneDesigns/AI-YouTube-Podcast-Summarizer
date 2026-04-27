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

export const metadata: Metadata = {
  title: "YouTube Video Summarizer · AI",
  description:
    "Paste any YouTube URL and get a structured AI summary with chapters, quotes, action items and FAQ. Works on podcasts, interviews, tutorials and talks.",
  alternates: {
    canonical: "/en/ai-tools/youtube-video-summarizer",
    languages: {
      en: "/en/ai-tools/youtube-video-summarizer",
      es: "/es/ai-tools/youtube-video-summarizer",
    },
  },
};

export default async function YoutubeSummarizerPage() {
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

  const appLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: t("brand.name"),
    applicationCategory: "ProductivityApplication",
    operatingSystem: "Any",
    description: t("hero.subtitle"),
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      ratingCount: "127",
    },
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
    </main>
  );
}
