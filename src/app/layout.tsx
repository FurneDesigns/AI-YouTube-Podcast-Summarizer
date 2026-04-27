/**
 * Root layout
 *
 * Sets fonts (Geist Sans + Geist Mono + Instrument Serif display), dark theme,
 * base metadata, ambient background, and the global cursor tracker that powers
 * the .spotlight utility.
 *
 * Inputs: children.
 * Outputs: <html><body> tree.
 *
 * Dependencies: next/font, ambient-background, cursor-tracker, globals.css.
 */
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { CursorTracker } from "@/components/ui/cursor-tracker";
import { LocaleProvider } from "@/lib/i18n/provider";
import { getServerLocale } from "@/lib/i18n/server";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://scripty.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Scripty · AI YouTube & Podcast Summarizer",
    template: "%s · Scripty",
  },
  description:
    "Turn long YouTube videos, podcasts, interviews, tutorials and talks into structured summaries, key takeaways, chapters, quotes and action items in seconds.",
  applicationName: "Scripty",
  keywords: [
    "YouTube summarizer",
    "podcast summarizer",
    "AI summary",
    "transcript summarizer",
    "AI video summary",
    "interview summary",
    "tutorial summary",
  ],
  authors: [{ name: "Scripty" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", es: "/?lang=es" },
  },
  openGraph: {
    type: "website",
    title: "Scripty · Turn hours of video into minutes of insight",
    description:
      "AI-powered summaries for YouTube videos and podcasts — structured, actionable, multilingual.",
    url: SITE_URL,
    siteName: "Scripty",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Scripty · AI YouTube & Podcast Summarizer",
    description:
      "Turn long videos and podcasts into structured insight — chapters, quotes, action items.",
  },
  robots: { index: true, follow: true },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#050409",
  colorScheme: "dark",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getServerLocale();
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
