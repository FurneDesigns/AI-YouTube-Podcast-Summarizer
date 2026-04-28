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
import { ArrowRight, Sparkles } from "lucide-react";
import { LocaleLink } from "@/components/i18n/locale-link";
import { Button } from "@/components/ui/button";
import { NavServer } from "@/components/landing/nav-server";
import { ToolSidebarServer } from "@/components/layout/tool-sidebar-server";
import { Hero } from "@/components/landing/hero";
import { SummarizerSection } from "@/components/landing/summarizer-section";
import { StartAttention } from "@/components/account/start-attention";
import { getCurrentUser } from "@/lib/auth/current-user";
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
import { alternatesFor, publicUrl, SITE_URL } from "@/lib/seo/urls";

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

export default async function YoutubeSummarizerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "en";
  const c = getSeoCopy(locale);
  const t = await getServerT();
  // Signed-in visitors don't need the marketing URL+samples block —
  // they already have the full workspace at /dashboard?tool=…. We
  // swap the Summarizer for a focused CTA that takes them there.
  const user = await getCurrentUser();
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
      <ToolSidebarServer activeSlug="youtube-video-summarizer" />
      <div className={SIDEBAR_OFFSET_CLASS}>
        <Hero signedIn={Boolean(user)} />
        {/* Anonymous: usage strip is null + paste-URL marketing input.
            Signed in: skip usage strip entirely (this page is for
            conversion/marketing, not workspace state) and surface a
            single editorial CTA that takes the user to the real
            workspace at /dashboard?tool=…. */}
        {user ? (
          <section id="start" className="scroll-mt-24 px-4 py-12">
            <div className="mx-auto w-full max-w-3xl rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-8 text-center md:p-10">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55">
                ◦ {t("yt.signedin.eyebrow")}
              </span>
              <h2 className="mt-4 text-balance text-2xl tracking-tight md:text-3xl">
                {t("yt.signedin.title.a")}{" "}
                <span className="display italic text-foreground/95">
                  {t("yt.signedin.title.b")}
                </span>
                {t("yt.signedin.title.c")}
              </h2>
              <div className="mt-6 inline-flex">
                <LocaleLink href="/dashboard?tool=youtube-video-summarizer">
                  <Button variant="acid" size="lg">
                    <Sparkles className="h-4 w-4" />
                    {t("yt.signedin.cta")}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </LocaleLink>
              </div>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/40">
                {t("yt.signedin.hint")}
              </p>
            </div>
          </section>
        ) : (
          <>
            <UsageStripServer />
            <section id="start" className="scroll-mt-24">
              <StartAttention>
                <SummarizerSection />
              </StartAttention>
            </section>
          </>
        )}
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
