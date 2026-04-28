/**
 * Home — AI Tool Hub landing
 *
 * Conversion + SEO-leaning landing for the entire hub. Composed of:
 *   1. Editorial hero with animated tool cluster + dual CTA
 *   2. Trust marquee (reused)
 *   3. Tools by category (3 buckets, every tool indexable)
 *   4. Compression viz (reused — universal value prop)
 *   5. How it works (3 steps for the hub flow)
 *   6. Features bento (6 value props, one spanning)
 *   7. Use cases (4 personas with sample workflows)
 *   8. Testimonials (reused)
 *   9. Pricing teaser (4-tier preview, links to /pricing)
 *  10. FAQ (5 hub-level questions, with FAQPage JSON-LD)
 *  11. CTA banner (reused)
 *
 * Structured data:
 *   - SoftwareApplication for the hub itself
 *   - ItemList of every tool (rendered inside HubCategories)
 *   - FAQPage from <HubFaq>
 *
 * Inputs: none.
 * Outputs: <main>.
 */
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { ArrowRight, Sparkles } from "lucide-react";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { Button } from "@/components/ui/button";
import { NavServer } from "@/components/landing/nav-server";
import { ToolSidebarServer } from "@/components/layout/tool-sidebar-server";
import { TrustMarquee } from "@/components/landing/trust-marquee";
import { HubSpec } from "@/components/landing/hub-spec";
import { SIDEBAR_OFFSET_CLASS } from "@/components/page/shell";
import { HubCategories } from "@/components/hub/hub-categories";
import { HubHowItWorks } from "@/components/hub/hub-how-it-works";
// Below-the-fold sections — code-split into their own chunks so they
// don't bloat the initial JS payload. Still SSR-rendered (no layout
// shift, no SEO regression), but their JS lands in separate bundles
// that the browser parses after the critical hero/categories slice.
const HubFeatures = dynamic(() =>
  import("@/components/hub/hub-features").then((m) => m.HubFeatures)
);
const HubUseCases = dynamic(() =>
  import("@/components/hub/hub-use-cases").then((m) => m.HubUseCases)
);
const Testimonials = dynamic(() =>
  import("@/components/landing/testimonials").then((m) => m.Testimonials)
);
const HubPricingTeaser = dynamic(() =>
  import("@/components/hub/hub-pricing-teaser").then((m) => m.HubPricingTeaser)
);
const HubFaq = dynamic(() =>
  import("@/components/hub/hub-faq").then((m) => m.HubFaq)
);
const CtaBanner = dynamic(() =>
  import("@/components/landing/cta-banner").then((m) => m.CtaBanner)
);
const Footer = dynamic(() =>
  import("@/components/landing/footer").then((m) => m.Footer)
);
import { TOOLS } from "@/lib/tools/registry";
import { getServerT } from "@/lib/i18n/server";
import { getCurrentUser } from "@/lib/auth/current-user";
import {
  SUPPORTED_LOCALES,
  isLocale,
  type Locale,
} from "@/lib/i18n/locales";
import { getSeoCopy } from "@/lib/seo/strings";
import {
  alternatesFor,
  publicUrl,
  OG_IMAGE,
  TWITTER_IMAGE,
  SITE_URL as SITE,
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
    title: c.home.title,
    description: c.home.description,
    alternates: alternatesFor("/", locale),
    openGraph: {
      title: c.home.ogTitle,
      description: c.home.ogDescription,
      url: publicUrl("/", locale),
      images: [{ ...OG_IMAGE, alt: c.home.ogTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: c.home.ogTitle,
      description: c.home.ogDescription,
      images: [...TWITTER_IMAGE],
    },
  };
}

export default async function HubHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "en";
  const c = getSeoCopy(locale);
  const t = await getServerT();
  // Auth-aware "Start free" CTA — anon users land on /sign-up,
  // signed-in users go straight to /dashboard.
  const user = await getCurrentUser();
  const startHref = user ? "/dashboard" : "/sign-up";
  const startLabel = user
    ? t("home.hero.cta.start_logged")
    : t("home.hero.cta.start");

  const homeUrl = publicUrl("/", locale);
  const aiToolsUrl = publicUrl("/ai-tools", locale);

  /* WebSite schema — enables sitelinks search box on Google SERP. */
  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Hubly",
    url: SITE,
    inLanguage: [...SUPPORTED_LOCALES],
    potentialAction: {
      "@type": "SearchAction",
      target: `${aiToolsUrl}?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  /* Organization schema — brand + social profiles for knowledge panel. */
  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Hubly",
    url: SITE,
    logo: `${SITE}/logo.png`,
    image: `${SITE}/logo.png`,
    sameAs: ["https://x.com/hubly_app"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: "hello@hubly.app",
        contactType: "customer support",
        availableLanguage: ["English", "Spanish"],
      },
    ],
  };

  /* SoftwareApplication schema for the hub itself. */
  const appLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Hubly",
    applicationCategory: "ProductivityApplication",
    operatingSystem: "Any",
    description: c.home.appDescription,
    image: `${SITE}/logo.png`,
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
  };

  return (
    <main id="top" className="relative">
      <NavServer />
      <ToolSidebarServer />

      <div className={SIDEBAR_OFFSET_CLASS}>
        {/* ── 1. Hero ─────────────────────────────────────── */}
        <section className="relative isolate px-4 pt-6 pb-12 md:pt-10 md:pb-20">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-[520px] max-w-7xl rounded-[60px] bg-[radial-gradient(ellipse_at_50%_30%,rgba(214,255,55,0.10),transparent_70%)] blur-3xl"
          />
          <div className="relative mx-auto max-w-6xl">
            <span className="eyebrow">
              <span className="text-foreground/65">
                {t("home.hero.number")}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] border border-white/10 px-2 py-0.5 text-foreground/70 normal-case tracking-normal">
                <Sparkles className="h-3 w-3 text-[var(--acid)]" />
                {t("home.hero.eyebrow")}
              </span>
            </span>

            {/* Editorial title — same recipe as the YouTube hero
                (sans + serif italic + paper-color highlight + gradient
                last word). Reads as one big balanced paragraph. */}
            <h1 className="mt-6 max-w-[800px] text-balance text-[44px] leading-[1.02] tracking-tight md:text-[64px] lg:text-[76px] font-medium">
              <span className="block">{t("home.hero.title.line1")}</span>
              <span className="mt-1 block">
                <span className="display italic text-foreground/90">
                  {t("home.hero.title.line2.a")}
                </span>{" "}
                <span className="mark">
                  <span>{t("home.hero.title.line2.b")}</span>
                </span>{" "}
                <span className="display italic text-foreground/90">
                  {t("home.hero.title.line2.c")}
                </span>{" "}
                <span className="gradient-text-static">
                  {t("home.hero.title.line2.d")}
                </span>
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/65 md:text-lg">
              {t("home.hero.subtitle")}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href={startHref}>
                <Button variant="acid" size="lg">
                  <Sparkles className="h-4 w-4" />
                  {startLabel}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/ai-tools">
                <Button variant="ghost" size="lg">
                  {t("home.hero.cta.tools")}
                </Button>
              </Link>
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/45">
              ◦ {t("home.hero.proof")}
            </p>
          </div>

          {/* Full-width KPI strip — sits below the hero block, spans
              the whole content column. */}
          <div className="relative mx-auto mt-12 max-w-6xl">
            <ul className="grid grid-cols-2 overflow-hidden rounded-3xl border border-white/8 bg-white/[0.02] md:grid-cols-4">
              {[
                [String(TOOLS.length), t("home.hero.kpi.tools")],
                ["12", t("home.hero.kpi.langs")],
                ["5", t("home.hero.kpi.export")],
                ["1", t("home.hero.kpi.plan")],
              ].map(([num, label], i) => (
                <li
                  key={label}
                  className={
                    // Mobile 2x2 grid: left border on right column,
                    //   top border on second row.
                    // md+ 1x4 grid: left border on every cell except
                    //   the first, no top borders anywhere.
                    "p-5 md:p-6 " +
                    (i % 2 === 1 ? "border-l border-white/5 " : "") +
                    (i >= 2 ? "border-t border-white/5 md:border-t-0 " : "") +
                    (i >= 1 ? "md:border-l md:border-white/5 " : "")
                  }
                >
                  <p className="ticker-num text-3xl font-medium tracking-tight md:text-4xl">
                    <span className="gradient-text-static">{num}</span>
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                    {label}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── 2. Trust marquee ─────────────────────────────── */}
        <TrustMarquee />

        {/* ── 3. Tools by category ─────────────────────────── */}
        <HubCategories />

        {/* ── 4. Hub spec — three meters · ten tools · twelve langs ─ */}
        <HubSpec />

        {/* ── 5. How it works ──────────────────────────────── */}
        <HubHowItWorks />

        {/* ── 6. Features bento ────────────────────────────── */}
        <HubFeatures />

        {/* ── 7. Use cases ─────────────────────────────────── */}
        <HubUseCases />

        {/* ── 8. Testimonials ──────────────────────────────── */}
        <Testimonials />

        {/* ── 9. Pricing teaser ────────────────────────────── */}
        <HubPricingTeaser />

        {/* ── 10. FAQ ──────────────────────────────────────── */}
        <HubFaq />

        {/* ── 11. CTA banner ───────────────────────────────── */}
        <CtaBanner />
      </div>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }}
      />
    </main>
  );
}
