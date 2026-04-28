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
import { isLocale, type Locale } from "@/lib/i18n/locales";
import { getSeoCopy } from "@/lib/seo/strings";
import { alternatesFor, publicUrl } from "@/lib/seo/urls";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hubly.app";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "en";
  const c = getSeoCopy(locale);
  const ogLocale = locale === "es" ? "es_ES" : "en_US";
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
      alternateLocale: locale === "es" ? ["en_US"] : ["es_ES"],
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
      images: [`${SITE_URL}/og.png`],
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
          <div className="relative flex flex-1 flex-col">{children}</div>
        </LocaleProvider>
      </body>
    </html>
  );
}
