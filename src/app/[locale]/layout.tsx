/**
 * [locale] root layout
 *
 * URL-based locale routing: every page lives under /en/* or /es/*.
 * This is the only layout that emits <html> + <body>; the locale is
 * resolved from the route segment param (so SEO sees the right
 * `lang` attribute and search engines can index each language at a
 * distinct URL).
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hubly · 10 AI tools, one workspace",
    template: "%s · Hubly",
  },
  description:
    "Hubly is a hub of focused AI tools — summarize YouTube, podcasts, PDFs and text; generate notes, outlines, transcripts and more.",
  applicationName: "Hubly",
  keywords: [
    "AI tools",
    "AI hub",
    "YouTube summarizer",
    "podcast summarizer",
    "PDF summarizer",
    "text summarizer",
    "transcript generator",
    "AI notes",
    "key points extractor",
    "content outline",
    "AI writing assistant",
  ],
  authors: [{ name: "Hubly" }],
  alternates: {
    canonical: "/en",
    languages: { en: "/en", es: "/es" },
  },
  openGraph: {
    type: "website",
    title: "Hubly · 10 AI tools, one workspace",
    description:
      "A hub of AI tools for summarizing, transcribing, outlining and writing — built editorial-first.",
    url: SITE_URL,
    siteName: "Hubly",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hubly · 10 AI tools, one workspace",
    description:
      "Summarize YouTube, podcasts, PDFs and text. Generate notes, outlines, transcripts and more.",
  },
  robots: { index: true, follow: true },
  category: "technology",
};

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
