/**
 * /ai-tools — AI Tool catalog
 *
 * Distinct identity from the home: a typographic CATALOG / index
 * rather than another magazine masthead. Reads like the table of
 * contents of a periodical — numbered entries, monospace columns,
 * rule lines, no oversized hero. Per-tool deep landings live at
 * /ai-tools/{slug}; this page is the gateway.
 *
 * Composition (top → bottom):
 *   1. Compact masthead (issue line, "The toolkit." H1, lede,
 *      inline 4-stat row)
 *   2. Sticky chip jump-nav (kept — it's a catalog after all)
 *   3. The Index — numbered TOC of every tool with meter + status
 *   4. The Meters — three category cards explaining how counting
 *      works (Video / Text / Create), with the tools each contains
 *   5. Pricing teaser (reused)
 *   6. FAQ
 *   7. Closing CTA band (auth-aware)
 *   8. CtaBanner
 *
 * Structured data: CollectionPage (wrapping ItemList), BreadcrumbList,
 * FAQPage.
 */
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock3,
  Sparkles,
} from "lucide-react";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { Button } from "@/components/ui/button";
import { NavServer } from "@/components/landing/nav-server";
import { ToolSidebarServer } from "@/components/layout/tool-sidebar-server";
import { Footer } from "@/components/landing/footer";
import { SIDEBAR_OFFSET_CLASS } from "@/components/page/shell";
import { HubToolJumpNav } from "@/components/hub/hub-tool-jump-nav";
import { HubPricingTeaser } from "@/components/hub/hub-pricing-teaser";
import { TOOLS, type Tool, type ToolMeter } from "@/lib/tools/registry";
import { getServerT } from "@/lib/i18n/server";
import { getCurrentUser } from "@/lib/auth/current-user";
import { cn } from "@/lib/utils";

import { isLocale, type Locale } from "@/lib/i18n/locales";
import { getSeoCopy } from "@/lib/seo/strings";
import {
  alternatesFor,
  publicUrl,
  OG_IMAGE,
  TWITTER_IMAGE,
  SITE_URL,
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
    title: c.aiTools.title,
    description: c.aiTools.description,
    keywords: [
      "AI tools catalog",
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
    alternates: alternatesFor("/ai-tools", locale),
    openGraph: {
      title: c.aiTools.title,
      description: c.aiTools.ogDescription,
      url: publicUrl("/ai-tools", locale),
      images: [{ ...OG_IMAGE, alt: c.aiTools.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: c.aiTools.title,
      description: c.aiTools.ogDescription,
      images: [...TWITTER_IMAGE],
    },
  };
}

const FAQ_KEYS = [
  ["tools_index.faq.q1", "tools_index.faq.a1"],
  ["tools_index.faq.q2", "tools_index.faq.a2"],
  ["tools_index.faq.q3", "tools_index.faq.a3"],
  ["tools_index.faq.q4", "tools_index.faq.a4"],
  ["tools_index.faq.q5", "tools_index.faq.a5"],
] as const;

/** Index ordering: live tools first, then stubs. Stable alphabetical
 *  inside each group so the catalog stays predictable across builds. */
function sortedIndex(): Tool[] {
  return [...TOOLS].sort((a, b) => {
    if (a.status !== b.status) return a.status === "live" ? -1 : 1;
    return a.id.localeCompare(b.id);
  });
}

export default async function AiToolsLanding({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "en";
  const c = getSeoCopy(locale);
  const t = await getServerT();
  const user = await getCurrentUser();
  const startHref = user ? "/dashboard" : "/sign-up";
  const startLabel = user
    ? t("tools_index.cta_band.primary_logged")
    : t("tools_index.cta_band.primary");

  const indexed = sortedIndex();
  const liveCount = TOOLS.filter((tool) => tool.status === "live").length;

  /* Group by meter for the "Meters" section AND for the index list
   * (which is now category-scoped so the chip nav can jump to a
   * specific bucket). */
  const byMeter = indexed.reduce(
    (acc, tool) => {
      acc[tool.meter].push(tool);
      return acc;
    },
    { videoMinutes: [], textTokens: [], mediaImages: [] } as Record<
      ToolMeter,
      Tool[]
    >
  );

  /** Shared category metadata — must match the chip nav's anchor ids. */
  const CATEGORIES: {
    id: string;
    meter: ToolMeter;
    labelKey: string;
    unitKey: string;
  }[] = [
    {
      id: "video-audio",
      meter: "videoMinutes",
      labelKey: "tools_index.meters.video.label",
      unitKey: "tools_index.meters.video.unit",
    },
    {
      id: "text-knowledge",
      meter: "textTokens",
      labelKey: "tools_index.meters.text.label",
      unitKey: "tools_index.meters.text.unit",
    },
    {
      id: "create",
      meter: "mediaImages",
      labelKey: "tools_index.meters.media.label",
      unitKey: "tools_index.meters.media.unit",
    },
  ];

  /* Build a continuous-numbered, category-ordered listing so the
   * Index reads as one catalog but lives under its right anchor. */
  const numberedByCategory: { cat: (typeof CATEGORIES)[number]; rows: { tool: Tool; num: number }[] }[] = [];
  let counter = 0;
  for (const cat of CATEGORIES) {
    const rows = byMeter[cat.meter].map((tool) => ({ tool, num: ++counter }));
    numberedByCategory.push({ cat, rows });
  }

  /* Schema.org — CollectionPage is the canonical type for an index
   * page; we embed the ItemList as its mainEntity so crawlers get
   * both the page-level signal AND the enumerable list of tools. */
  const itemListLd = {
    "@type": "ItemList",
    name: c.aiTools.itemListName,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: TOOLS.length,
    itemListElement: TOOLS.map((tool, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: publicUrl(`/ai-tools/${tool.slug}`, locale),
      name: t(tool.nameKey),
      description: t(tool.descriptionKey),
    })),
  };
  const collectionPageLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: c.aiTools.collectionName,
    url: publicUrl("/ai-tools", locale),
    inLanguage: locale,
    description: c.aiTools.collectionDescription,
    isPartOf: { "@type": "WebSite", name: "Hubly", url: SITE_URL },
    mainEntity: itemListLd,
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
    ],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_KEYS.map(([q, a]) => ({
      "@type": "Question",
      name: t(q),
      acceptedAnswer: { "@type": "Answer", text: t(a) },
    })),
  };

  return (
    <main id="top" className="relative">
      <NavServer />
      <ToolSidebarServer />
      <div className={SIDEBAR_OFFSET_CLASS}>
        {/* ── 1. Catalog masthead ─────────────────────────── */}
        <section className="relative px-4 pt-10 pb-10 md:pt-14 md:pb-14">
          <div className="mx-auto max-w-6xl">
            {/* Issue plate — like a periodical's masthead line. */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-white/10 py-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/55">
                {t("tools_index.catalog.label")}
              </span>
              <span className="h-3 w-px bg-white/15" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                {t("tools_index.catalog.issue")}
              </span>
              <span className="inline-flex w-full items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45 md:ml-auto md:w-auto">
                <Sparkles className="h-3 w-3 text-[var(--acid)]" />
                {t("tools_index.eyebrow")}
              </span>
            </div>

            {/* Big serif italic catalog title — short, declarative. */}
            <h1 className="mt-10 text-balance text-[56px] leading-[0.95] tracking-tight md:text-[120px] lg:text-[160px] font-medium">
              <span className="display italic text-foreground/95">
                {t("tools_index.catalog.title")}
              </span>
            </h1>

            {/* Lede in a measured serif italic column. */}
            <p className="mt-6 max-w-2xl border-l-2 border-[var(--acid)]/40 pl-5 text-base italic leading-relaxed text-foreground/75 md:text-lg">
              {t("tools_index.catalog.lede")}
            </p>

            {/* Inline stats row — 4 figures in a strict mono grid. */}
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02] sm:grid-cols-4">
              {[
                [String(TOOLS.length), t("tools_index.catalog.stat.entries")],
                [String(liveCount), t("tools_index.catalog.stat.live")],
                ["3", t("tools_index.catalog.stat.meters")],
                ["12", t("tools_index.catalog.stat.langs")],
              ].map(([num, label]) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-3 bg-[var(--ink-0)]/40 px-4 py-3 sm:flex-col sm:items-start sm:gap-1"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45 sm:order-2">
                    {label}
                  </dt>
                  <dd className="ticker-num text-2xl font-medium tracking-tight tabular-nums md:text-3xl">
                    <span className="gradient-text-static">{num}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── 2. Sticky chip jump-nav ─────────────────────── */}
        <HubToolJumpNav />

        {/* ── 3. The Index — numbered TOC of every tool ───── */}
        <section className="px-4 pb-20">
          <div className="mx-auto max-w-6xl">
            <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/55">
                §
              </span>
              <h2 className="text-balance text-3xl tracking-tight md:text-5xl">
                <span className="display italic text-foreground/95">
                  {t("tools_index.index.label")}
                </span>
              </h2>
              <p className="ml-auto font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                {t("tools_index.index.hint")}
              </p>
            </header>

            <div className="mt-8 space-y-12">
              {numberedByCategory.map(({ cat, rows }) => (
                <section
                  key={cat.id}
                  id={cat.id}
                  className="scroll-mt-24"
                >
                  {/* Category header — anchor target for the chip nav. */}
                  <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-white/10 pb-3">
                    <h3 className="text-balance text-xl tracking-tight md:text-2xl">
                      <span className="display italic text-foreground/95">
                        {t(cat.labelKey)}
                      </span>
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                      {t(cat.unitKey)}
                    </span>
                    <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45 tabular-nums">
                      {String(rows.length).padStart(2, "0")}
                    </span>
                  </header>

                  {/* Column header (desktop only) */}
                  <div className="mt-2 hidden grid-cols-[3rem_1fr_8rem_3rem] items-baseline gap-4 border-b border-white/5 pb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/40 md:grid">
                    <span>{t("tools_index.index.col.no")}</span>
                    <span>{t("tools_index.index.col.tool")}</span>
                    <span>{t("tools_index.index.col.status")}</span>
                    <span aria-hidden />
                  </div>

                  <ol className="divide-y divide-white/8">
                    {rows.map(({ tool, num }) => {
                      const Icon = tool.icon;
                      const isLive = tool.status === "live";
                      return (
                        <li
                          key={tool.id}
                          id={tool.slug}
                          className="group scroll-mt-24"
                        >
                          <Link
                            href={`/ai-tools/${tool.slug}`}
                            className="block px-1 transition-colors hover:bg-white/[0.02]"
                          >
                            <div className="grid grid-cols-[3rem_1fr_3rem] items-baseline gap-4 py-5 md:grid-cols-[3rem_1fr_8rem_3rem] md:py-6">
                              {/* № */}
                              <span className="ticker-num font-mono text-base tabular-nums text-foreground/55 md:text-lg">
                                {String(num).padStart(2, "0")}
                              </span>

                              {/* Tool name + tagline */}
                              <div className="min-w-0">
                                <div className="flex items-center gap-2.5">
                                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-foreground/85">
                                    <Icon className="h-3.5 w-3.5" />
                                  </span>
                                  <h4 className="text-balance text-lg font-medium tracking-tight md:text-2xl">
                                    {t(tool.nameKey)}
                                  </h4>
                                </div>
                                <p className="mt-1.5 max-w-2xl text-sm text-foreground/65 md:mt-2 md:text-[15px]">
                                  {t(tool.taglineKey)}
                                </p>
                                {/* mobile-only status line */}
                                <p
                                  className={cn(
                                    "mt-2 font-mono text-[10px] uppercase tracking-[0.18em] md:hidden",
                                    isLive
                                      ? "text-[var(--acid)]"
                                      : "text-amber-200"
                                  )}
                                >
                                  {isLive
                                    ? t("tool.status.live")
                                    : t("tool.status.stub")}
                                </p>
                              </div>

                              {/* Status pill (desktop) */}
                              <span
                                className={cn(
                                  "hidden md:inline-flex md:items-center md:gap-1.5 md:rounded-full md:border md:px-2.5 md:py-0.5 md:font-mono md:text-[10px] md:uppercase md:tracking-[0.18em]",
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

                              {/* Open arrow */}
                              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-foreground/55 transition-all group-hover:border-[var(--acid)]/40 group-hover:text-[var(--acid)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </span>
                            </div>
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                </section>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. The Meters — 3 cards explaining how counting works ─ */}
        <section className="px-4 pb-20">
          <div className="mx-auto max-w-6xl">
            <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/55">
                §§
              </span>
              <h2 className="text-balance text-3xl tracking-tight md:text-5xl">
                {t("tools_index.meters.title.a")}{" "}
                <span className="display italic text-foreground/95">
                  {t("tools_index.meters.title.b")}
                </span>
              </h2>
            </header>
            <p className="mt-3 max-w-2xl text-foreground/65">
              {t("tools_index.meters.body")}
            </p>

            <div className="mt-10 space-y-3">
              {(
                [
                  {
                    id: "videoMinutes" as ToolMeter,
                    anchorId: "video-audio",
                    labelKey: "tools_index.meters.video.label",
                    unitKey: "tools_index.meters.video.unit",
                    bodyKey: "tools_index.meters.video.body",
                    audienceKey: "tools_index.meters.video.audience",
                    accent:
                      "from-rose-400/30 via-orange-300/25 to-amber-200/25",
                    roman: "I",
                  },
                  {
                    id: "textTokens" as ToolMeter,
                    anchorId: "text-knowledge",
                    labelKey: "tools_index.meters.text.label",
                    unitKey: "tools_index.meters.text.unit",
                    bodyKey: "tools_index.meters.text.body",
                    audienceKey: "tools_index.meters.text.audience",
                    accent: "from-sky-400/30 via-cyan-300/25 to-teal-200/25",
                    roman: "II",
                  },
                  {
                    id: "mediaImages" as ToolMeter,
                    anchorId: "create",
                    labelKey: "tools_index.meters.media.label",
                    unitKey: "tools_index.meters.media.unit",
                    bodyKey: "tools_index.meters.media.body",
                    audienceKey: "tools_index.meters.media.audience",
                    accent:
                      "from-fuchsia-400/30 via-pink-300/25 to-purple-200/25",
                    roman: "III",
                  },
                ]
              ).map((m, idx) => {
                const count = byMeter[m.id].length;
                return (
                  <article
                    key={m.id}
                    className="relative overflow-hidden rounded-3xl border border-white/8 bg-white/[0.025] p-6 md:p-10 lg:p-12"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-60 blur-3xl",
                        "bg-gradient-to-br",
                        m.accent
                      )}
                    />

                    <div className="relative grid gap-8 md:grid-cols-[1fr_2.4fr] md:gap-12">
                      {/* Left rail — chapter plate */}
                      <aside className="flex flex-col">
                        <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
                          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/55">
                            {t("tools_index.catalog.label").split(" ")[0]} ·{" "}
                            {m.roman}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45 tabular-nums">
                            {String(count).padStart(2, "0")} ◦{" "}
                            {String(idx + 1).padStart(2, "0")}/03
                          </span>
                        </div>
                        <span
                          className="display ticker-num mt-6 text-[110px] italic leading-[0.85] text-foreground/95 md:text-[160px]"
                          aria-hidden
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/65">
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--acid)]" />
                          {t(m.unitKey)}
                        </span>
                      </aside>

                      {/* Right column — title + body + audience + CTA */}
                      <div className="min-w-0">
                        <h3 className="text-balance text-[40px] leading-[0.98] tracking-tight md:text-[56px]">
                          <span className="display italic text-foreground/95">
                            {t(m.labelKey)}
                          </span>
                        </h3>

                        <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/80 md:text-[17px]">
                          {t(m.bodyKey)}
                        </p>

                        {/* Audience — numbered editorial list, not a
                            free-form sentence. Reads like a magazine
                            sidebar of "best for" callouts. */}
                        <div className="mt-10">
                          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/45">
                            {t(`${m.audienceKey}.label`)}
                          </p>
                          <ol className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                            {[1, 2, 3, 4, 5].map((n) => (
                              <li
                                key={n}
                                className="group flex items-baseline gap-3 border-b border-white/5 pb-2 text-sm md:text-[15px]"
                              >
                                <span className="ticker-num font-mono text-[11px] tabular-nums text-foreground/40">
                                  {String(n).padStart(2, "0")}
                                </span>
                                <span className="text-foreground/80">
                                  {t(`${m.audienceKey}.${n}`)}
                                </span>
                              </li>
                            ))}
                          </ol>
                        </div>

                        <Link
                          href={startHref}
                          className="mt-10 inline-flex items-center gap-2 rounded-full border border-[var(--acid)]/35 bg-[var(--acid)]/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--acid)] transition-colors hover:bg-[var(--acid)]/15"
                        >
                          {startLabel}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 5. Pricing teaser ───────────────────────────── */}
        <HubPricingTeaser />

        {/* ── 6. FAQ ──────────────────────────────────────── */}
        <section className="px-4 pb-20">
          <div className="mx-auto max-w-6xl">
            <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/55">
                §§§
              </span>
              <h2 className="text-balance text-3xl tracking-tight md:text-5xl">
                {t("tools_index.faq.title.a")}{" "}
                <span className="display italic text-foreground/95">
                  {t("tools_index.faq.title.b")}
                </span>
              </h2>
            </header>
            <div className="mt-8 grid gap-3 md:grid-cols-2">
              {FAQ_KEYS.map(([q, a]) => (
                <details
                  key={q}
                  className="group rounded-3xl border border-white/8 bg-white/[0.025] p-5 transition-colors hover:border-white/20"
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-3">
                    <span className="text-balance text-base font-medium text-foreground md:text-lg">
                      {t(q)}
                    </span>
                    <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-foreground/45 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/65 md:text-base">
                    {t(a)}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── 7. Closing CTA band ─────────────────────────── */}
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
      </div>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
    </main>
  );
}
