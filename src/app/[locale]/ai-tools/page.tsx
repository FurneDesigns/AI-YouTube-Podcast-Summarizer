/**
 * /ai-tools — AI Tool hub landing
 *
 * SEO-leaning sales landing for the entire hub. Composed of:
 *   - Hero with hub-level value prop + dual CTA
 *   - "Why a hub" 3-up benefits row
 *   - One full editorial section per tool (deep description, status,
 *     accent gradient and per-tool CTA — every section is its own
 *     anchor for sharable deep-links and indexable headings)
 *   - Closing CTA band
 *   - JSON-LD ItemList structured data so search engines can surface
 *     each tool as part of the hub
 *
 * Inputs: none.
 * Outputs: <main>.
 *
 * Dependencies: PageShell, ToolSidebar, registry, locale-link.
 */
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Check, Clock3, Sparkles } from "lucide-react";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NavServer } from "@/components/landing/nav-server";
import { ToolSidebar } from "@/components/layout/tool-sidebar";
import { Footer } from "@/components/landing/footer";
import { CtaBanner } from "@/components/landing/cta-banner";
import { SIDEBAR_OFFSET_CLASS } from "@/components/page/shell";
import { TOOLS } from "@/lib/tools/registry";
import { getServerT } from "@/lib/i18n/server";
import { getCurrentUser } from "@/lib/auth/current-user";
import { cn } from "@/lib/utils";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hubly.app";

export const metadata: Metadata = {
  title: "AI Tools — Summarize, transcribe, outline, write",
  description:
    "Hubly bundles purpose-built AI tools for makers and teams: YouTube summarizer, podcast summarizer, PDF summarizer, transcript generator, AI notes, key points extractor, content outline generator, research summary tool, AI media generator and AI writing assistant — one workspace, one subscription.",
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
  alternates: {
    canonical: "/en/ai-tools",
    languages: {
      en: "/en/ai-tools",
      es: "/es/ai-tools",
    },
  },
};

export default async function AiToolsLanding() {
  const t = await getServerT();
  // Auth-aware closing CTA — anon → /sign-up, signed-in → /dashboard.
  const user = await getCurrentUser();
  const startHref = user ? "/dashboard" : "/sign-up";
  const startLabel = user
    ? t("tools_index.cta_band.primary_logged")
    : t("tools_index.cta_band.primary");

  /* ItemList schema → Google may render this as a "List" rich result. */
  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Hubly AI tools",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: TOOLS.length,
    itemListElement: TOOLS.map((tool, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/en/ai-tools/${tool.slug}`,
      name: t(tool.nameKey),
      description: t(tool.descriptionKey),
    })),
  };

  return (
    <main id="top" className="relative">
      <NavServer />
      <ToolSidebar mode="link" />
      <div className={SIDEBAR_OFFSET_CLASS}>
        {/* Hero */}
        <section className="relative px-4 pt-16 pb-12 md:pt-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-6 flex items-center gap-3">
              <Badge variant="soft">
                <Sparkles className="h-3 w-3 text-[var(--acid)]" />
                {t("tools_index.eyebrow")}
              </Badge>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/40">
                {t("tools_index.number")}
              </span>
            </div>

            <h1 className="text-balance text-[44px] leading-[1.04] tracking-tight md:text-[80px] font-medium">
              {t("tools_index.title.a")}{" "}
              <span className="display italic text-foreground/95">
                {t("tools_index.title.b")}
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg text-foreground/70">
              {t("tools_index.subtitle")}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/ai-tools/youtube-video-summarizer">
                <Button variant="acid" size="lg">
                  <Sparkles className="h-4 w-4" />
                  {t("tools_index.cta.start")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/pricing">
                <Button variant="ghost" size="lg">
                  {t("tools_index.cta.pricing")}
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Benefits row */}
        <section className="px-4 pb-16">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                {t("tools_index.benefits.label")}
              </span>
              <span className="h-px flex-1 bg-white/8" />
            </div>
            <ul className="mt-6 grid gap-3 md:grid-cols-3">
              {([1, 2, 3] as const).map((i) => (
                <li
                  key={i}
                  className="rounded-3xl border border-white/8 bg-white/[0.025] p-6"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                    0{i}
                  </p>
                  <h3 className="mt-3 text-lg font-medium tracking-tight md:text-xl">
                    {t(`tools_index.benefits.${i}.title`)}
                  </h3>
                  <p className="mt-2 text-sm text-foreground/70 md:text-base">
                    {t(`tools_index.benefits.${i}.body`)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section header */}
        <section className="px-4 pb-6">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                {t("tools_index.section.label")}
              </span>
              <span className="h-px flex-1 bg-white/8" />
            </div>
            <h2 className="mt-4 text-balance text-3xl tracking-tight md:text-5xl">
              {t("tools_index.section.title").split(".")[0]}
              <span className="display italic text-foreground/95">.</span>
            </h2>
          </div>
        </section>

        {/* Per-tool sections — each one fully indexable. */}
        <div className="px-4 pb-12">
          <div className="mx-auto max-w-6xl space-y-3">
            {TOOLS.map((tool, i) => {
              const Icon = tool.icon;
              const isLive = tool.status === "live";
              const number = String(i + 1).padStart(2, "0");
              const reverse = i % 2 === 1;
              return (
                <section
                  key={tool.id}
                  id={tool.slug}
                  className="scroll-mt-24"
                >
                  <article
                    className={cn(
                      "spotlight relative overflow-hidden rounded-3xl border border-white/8 bg-white/[0.025] p-6 md:p-10"
                    )}
                    data-spotlight
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute h-64 w-64 rounded-full opacity-50 blur-3xl",
                        "bg-gradient-to-br",
                        tool.accent,
                        reverse
                          ? "-left-12 -bottom-16"
                          : "-right-12 -top-16"
                      )}
                    />

                    <div
                      className={cn(
                        "relative grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center",
                        reverse && "md:[&>div:first-child]:order-2"
                      )}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                            {t("tools_index.tool.section_eyebrow")} · {number}
                          </span>
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em]",
                              isLive
                                ? "border-[var(--acid)]/35 bg-[var(--acid)]/10 text-[var(--acid)]"
                                : "border-amber-300/30 bg-amber-300/10 text-amber-200"
                            )}
                          >
                            {isLive ? (
                              <>
                                <Check className="h-3 w-3" />
                                {t("tool.status.live")}
                              </>
                            ) : (
                              <>
                                <Clock3 className="h-3 w-3" />
                                {t("tool.status.stub")}
                              </>
                            )}
                          </span>
                        </div>

                        <h3 className="mt-4 text-balance text-3xl font-medium tracking-tight md:text-4xl">
                          {t(tool.nameKey)}
                        </h3>
                        <p className="mt-3 text-foreground/65">
                          {t(tool.taglineKey)}
                        </p>
                        <p className="mt-5 max-w-xl text-foreground/85">
                          {t(tool.descriptionKey)}
                        </p>

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                          <Link href={`/ai-tools/${tool.slug}`}>
                            <Button
                              variant={isLive ? "acid" : "secondary"}
                              size="md"
                            >
                              {isLive ? (
                                <Sparkles className="h-4 w-4" />
                              ) : (
                                <Clock3 className="h-4 w-4" />
                              )}
                              {isLive
                                ? t("tools_index.tool.cta")
                                : t("tools_index.tool.coming_soon")}
                              <ArrowRight className="h-4 w-4" />
                            </Button>
                          </Link>
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45">
                            /ai-tools/{tool.slug}
                          </span>
                        </div>
                      </div>

                      {/* Visual side: large icon tile */}
                      <div
                        className={cn(
                          "flex items-center justify-center",
                          reverse && "md:order-1"
                        )}
                      >
                        <div
                          className={cn(
                            "relative grid h-40 w-40 place-items-center rounded-3xl border border-white/10 bg-white/[0.04] md:h-56 md:w-56",
                            "shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]"
                          )}
                        >
                          <span
                            aria-hidden
                            className={cn(
                              "pointer-events-none absolute -inset-3 rounded-[28px] opacity-60 blur-2xl",
                              "bg-gradient-to-br",
                              tool.accent
                            )}
                          />
                          <Icon className="relative h-14 w-14 text-foreground md:h-20 md:w-20" />
                          <span className="absolute right-3 top-3 inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-black/40 text-foreground/65">
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                </section>
              );
            })}
          </div>
        </div>

        {/* Closing CTA band */}
        <section className="px-4 pb-16">
          <div className="mx-auto max-w-6xl rounded-[36px] border border-[var(--acid)]/25 bg-[linear-gradient(180deg,rgba(214,255,55,0.08),transparent_70%)] p-8 md:p-12">
            <div className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-end">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--acid)]">
                  {t("tools_index.eyebrow")}
                </p>
                <h2 className="mt-3 text-balance text-3xl tracking-tight md:text-5xl">
                  {t("tools_index.cta_band.title.a")}{" "}
                  <span className="display italic text-foreground/95">
                    {t("tools_index.cta_band.title.b")}
                  </span>
                </h2>
                <p className="mt-3 max-w-xl text-foreground/70">
                  {t("tools_index.cta_band.body")}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-3">
                <Link href={startHref}>
                  <Button variant="acid" size="lg">
                    <Sparkles className="h-4 w-4" />
                    {startLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button variant="ghost" size="lg">
                    {t("tools_index.cta_band.secondary")}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <CtaBanner />
      </div>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
      />
    </main>
  );
}
