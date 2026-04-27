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
    default: "Hubly · The AI tool hub for makers",
    template: "%s · Hubly",
  },
  description:
    "Hubly is the editorial-first AI hub. Summarize YouTube and podcasts, transcribe audio, generate notes, outlines, key points and more — all from a single workspace.",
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
  alternates: {
    canonical: "/en",
    languages: { en: "/en", es: "/es" },
  },
  openGraph: {
    type: "website",
    title: "Hubly · The AI tool hub for makers",
    description:
      "Every AI tool in one editorial-first workspace. Summarize, transcribe, outline, write — from a single hub.",
    url: SITE_URL,
    siteName: "Hubly",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hubly · The AI tool hub for makers",
    description:
      "Summarize YouTube, podcasts, PDFs and text. Generate notes, outlines, transcripts and more — from a single AI hub.",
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
        {/* FurneDesigns widget — loaded after-interactive so it doesn't
            block the LCP. */}
        <script
          async
          src="https://app.furnedesigns.com/fd-widget.js"
          data-key="fd_hzshlpljusk"
        />
      </body>
    </html>
  );
}
