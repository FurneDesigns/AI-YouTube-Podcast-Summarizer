/**
 * Landing page (/)
 *
 * Composes the full editorial landing experience:
 * Nav → Hero (bento + live preview) → Trust marquee → Compression viz →
 * Stats strip → How it works (vertical stepper) → Features (bento) →
 * Use cases → Testimonials → FAQ → CTA → Footer
 *
 * Renders FAQPage + SoftwareApplication structured data for SEO.
 *
 * Inputs: none.
 * Outputs: <main>.
 */
import { NavServer } from "@/components/landing/nav-server";
import { Hero } from "@/components/landing/hero";
import { SummarizerSection } from "@/components/landing/summarizer-section";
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
import { getServerT } from "@/lib/i18n/server";
import { FAQ_KEYS } from "@/lib/landing/faq-keys";

export default async function HomePage() {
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
      <Hero />
      <UsageStripServer />
      <SummarizerSection />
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
