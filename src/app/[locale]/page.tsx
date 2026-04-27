/**
 * Home — AI Tool Hub
 *
 * Replaces the old YouTube-summarizer-only landing. Now showcases all
 * 10 tools in the hub:
 *   Nav → Hero → ToolGrid → TrustMarquee → Testimonials → CTA → Footer
 *
 * Each tool card links to its /ai-tools/{slug} landing. The flagship
 * (YouTube summarizer) lives at /ai-tools/youtube-video-summarizer.
 *
 * Inputs: none.
 * Outputs: <main>.
 */
import type { Metadata } from "next";
import { ArrowRight, Sparkles } from "lucide-react";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NavServer } from "@/components/landing/nav-server";
import { ToolSidebar } from "@/components/layout/tool-sidebar";
import { TrustMarquee } from "@/components/landing/trust-marquee";
import { Testimonials } from "@/components/landing/testimonials";
import { CtaBanner } from "@/components/landing/cta-banner";
import { Footer } from "@/components/landing/footer";
import { ToolGrid } from "@/components/hub/tool-grid";
import { SIDEBAR_OFFSET_CLASS } from "@/components/page/shell";
import { TOOLS } from "@/lib/tools/registry";
import { getServerT } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "Hubly · The AI tool hub for makers",
  description:
    "Hubly is the editorial-first AI hub. Summarize YouTube and podcasts, transcribe audio, generate notes, outlines, key points, research summaries and more — all from a single workspace.",
  alternates: {
    canonical: "/en",
    languages: { en: "/en", es: "/es" },
  },
};

export default async function HubHomePage() {
  const t = await getServerT();
  return (
    <main id="top" className="relative">
      <NavServer />
      <ToolSidebar mode="link" />
      <div className={SIDEBAR_OFFSET_CLASS}>

      {/* Hero */}
      <section className="relative px-4 pt-16 pb-14 md:pt-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex items-center gap-3">
            <Badge variant="soft">
              <Sparkles className="h-3 w-3 text-[var(--acid)]" />
              {t("hub.eyebrow")}
            </Badge>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/40">
              {t("hub.number")}
            </span>
          </div>

          <h1 className="text-balance text-[44px] leading-[1.02] tracking-tight md:text-[88px] font-medium">
            {t("hub.title.a")}{" "}
            <span className="display italic text-foreground/95">
              {t("hub.title.b")}
            </span>{" "}
            <span className="text-foreground/55">{t("hub.title.c")}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-foreground/65">
            {t("hub.subtitle")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/ai-tools/youtube-video-summarizer">
              <Button variant="acid" size="lg">
                <Sparkles className="h-4 w-4" />
                {t("hub.cta.start")}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href="#tools">
              <Button variant="ghost" size="lg">
                {t("hub.cta.see_all")}
              </Button>
            </a>
          </div>

          {/* Kicker / quick pitch row */}
          <div className="mt-16 grid gap-3 md:grid-cols-[1.2fr_1fr]">
            <div className="rounded-3xl border border-white/8 bg-white/[0.025] p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                {t("hub.kicker.label")}
              </p>
              <p className="mt-4 text-balance text-2xl tracking-tight text-foreground/90 md:text-3xl">
                {t("hub.kicker.body")}
              </p>
            </div>
            <ul className="grid grid-cols-2 overflow-hidden rounded-3xl border border-white/8 bg-white/[0.02]">
              {[
                [String(TOOLS.length), t("hub.tools_label").toLowerCase()],
                ["1", "workspace"],
                ["∞", "ideas"],
                ["0", "friction"],
              ].map(([num, label], i) => (
                <li
                  key={label}
                  className={
                    "p-6 " +
                    (i % 2 ? "border-l border-white/5" : "") +
                    (i >= 2 ? " border-t border-white/5" : "")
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
        </div>
      </section>

      <div id="tools" className="scroll-mt-24" />
      <ToolGrid />

      <TrustMarquee />
      <Testimonials />
      <CtaBanner />
      </div>
      <Footer />
    </main>
  );
}
