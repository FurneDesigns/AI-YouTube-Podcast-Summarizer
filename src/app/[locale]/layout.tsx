/**
 * [locale] root layout
 *
 * URL-based locale routing. English (the default) is served from bare
 * paths (`/`, `/pricing`, …) — middleware silently rewrites them to
 * the internal `[locale]/...` folder. Spanish lives under the `/es`
 * prefix. Legacy `/en/*` URLs 301-redirect to the bare path.
 *
 * This is the only layout that emits <html> + <body>; the locale is
 * resolved from the route segment param so SEO sees the right `lang`
 * attribute and search engines index one canonical URL per locale.
 *
 * Inputs: children, params.locale.
 * Outputs: <html><body> tree.
 *
 * Dependencies: next/font, cursor-tracker, LocaleProvider, globals.css.
 */
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { CursorTracker } from "@/components/ui/cursor-tracker";
import { LocaleProvider } from "@/lib/i18n/provider";
import { LinkDedupProvider } from "@/components/i18n/link-dedup";
import {
  RTL_LOCALES,
  SUPPORTED_LOCALES,
  isLocale,
  type Locale,
} from "@/lib/i18n/locales";
import { getSeoCopy } from "@/lib/seo/strings";
import { alternatesFor, publicUrl, SITE_URL } from "@/lib/seo/urls";
import "../globals.css";

// `display: "swap"` lets the browser paint with a fallback font
// immediately and swap to the web font once it's loaded — turns a
// "blocked by font" delay into a barely-perceptible re-layout. Geist
// Sans is preloaded because it carries the LCP text; the mono and
// serif faces are scoped to small accents and don't need to block.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});
const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
});

/** BCP-47 locale codes used by Open Graph metadata. */
const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  es: "es_ES",
  fr: "fr_FR",
  de: "de_DE",
  it: "it_IT",
  pt: "pt_PT",
  nl: "nl_NL",
  ja: "ja_JP",
  zh: "zh_CN",
  ko: "ko_KR",
  ar: "ar_AR",
  ru: "ru_RU",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "en";
  const c = getSeoCopy(locale);
  const ogLocale = OG_LOCALE[locale];
  const alternateLocales = SUPPORTED_LOCALES.filter((l) => l !== locale).map(
    (l) => OG_LOCALE[l]
  );
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: c.layout.titleDefault,
      template: c.layout.titleTemplate,
    },
    description: c.layout.description,
    applicationName: "Hubly",
    keywords: [
      "AI tools",
      "AI hub",
      "AI workspace",
      "YouTube summarizer",
      "podcast summarizer",
      "PDF summarizer",
      "text summarizer",
      "transcript generator",
      "AI notes generator",
      "key points extractor",
      "content outline generator",
      "research summary tool",
      "AI writing assistant",
      "AI media generator",
    ],
    authors: [{ name: "Hubly" }],
    alternates: alternatesFor("/", locale),
    openGraph: {
      type: "website",
      title: c.layout.ogTitle,
      description: c.layout.ogDescription,
      url: publicUrl("/", locale),
      siteName: "Hubly",
      locale: ogLocale,
      alternateLocale: alternateLocales,
      images: [
        {
          url: `${SITE_URL}/og.png`,
          width: 1200,
          height: 630,
          alt: c.brand.tagline,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: c.layout.ogTitle,
      description: c.layout.twitterDescription,
      images: [`${SITE_URL}/logo.png`],
    },
    robots: { index: true, follow: true },
    category: "technology",
  };
}

export const viewport: Viewport = {
  themeColor: "#050409",
  colorScheme: "dark",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale: Locale = localeParam;

  return (
    <html
      lang={locale}
      dir={RTL_LOCALES.has(locale) ? "rtl" : "ltr"}
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      {/* suppressHydrationWarning: some browser extensions (ColorZilla, Grammarly,
          dark-mode plugins, password managers) inject attributes onto <body>
          that React would otherwise complain about. */}
      <body
        className="relative min-h-full flex flex-col overflow-x-hidden"
        suppressHydrationWarning
      >
        <CursorTracker />
        <LocaleProvider locale={locale}>
          <LinkDedupProvider>
            <div className="relative flex flex-1 flex-col">{children}</div>
          </LinkDedupProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
