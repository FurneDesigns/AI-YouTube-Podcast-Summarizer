/**
 * Docs page (/docs) — User guide (non-technical)
 *
 * A friendly walkthrough for end users: what Hubly is, how to run a
 * first summary, how to read the editorial output, translation, subtitle
 * export, the dashboard, plans & limits and troubleshooting tips. No
 * APIs, no schemas, no code — that lives in /llms.txt and the machine
 * profile JSONs for AI agents.
 *
 * All copy comes from the i18n dictionary (`docs.*`).
 *
 * Inputs: none.
 * Outputs: <main>.
 *
 * Dependencies: page primitives, lucide-react, i18n server helper.
 */
import type { Metadata } from "next";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { TOOLS } from "@/lib/tools/registry";
import { PageShell } from "@/components/page/shell";
import { PageHero } from "@/components/page/page-hero";
import { Button } from "@/components/ui/button";
import { DocsToc, type TocNode } from "@/components/docs/docs-toc";
import { getServerT } from "@/lib/i18n/server";
import { getCurrentUser } from "@/lib/auth/current-user";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hubly.app";

import { isLocale, type Locale } from "@/lib/i18n/locales";
import { getSeoCopy } from "@/lib/seo/strings";
import { alternatesFor, publicUrl } from "@/lib/seo/urls";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "en";
  const c = getSeoCopy(locale);
  return {
    title: c.docs.title,
    description: c.docs.description,
    keywords: [
      "Hubly guide",
      "Hubly user guide",
      "how to use Hubly",
      "AI YouTube summarizer guide",
      "podcast summarizer tutorial",
      "subtitle export guide",
      "AI summary translation",
      "Hubly tutorial",
      "AI tools tutorial",
      "Hubly help",
    ],
    alternates: alternatesFor("/docs", locale),
    openGraph: {
      type: "article",
      title: c.docs.ogTitle,
      description: c.docs.ogDescription,
      url: publicUrl("/docs", locale),
      images: [{ url: `${SITE_URL}/logo.png`, width: 1252, height: 1104 }],
    },
    twitter: {
      card: "summary_large_image",
      title: c.docs.ogTitle,
      description: c.docs.ogDescription,
      images: [`${SITE_URL}/logo.png`],
    },
    robots: { index: true, follow: true },
  };
}


/* Body keys for the per-tool description list in §02. The order
 * matches the registry so adding a new tool flows automatically. */
const TOOL_KEYS: Record<string, { titleKey: string; bodyKey: string }> = {
  "youtube-video-summarizer": {
    titleKey: "docs.tools.youtube.title",
    bodyKey: "docs.tools.youtube.body",
  },
  "transcript-generator": {
    titleKey: "docs.tools.transcript.title",
    bodyKey: "docs.tools.transcript.body",
  },
  "text-summarizer": {
    titleKey: "docs.tools.text.title",
    bodyKey: "docs.tools.text.body",
  },
  "pdf-summarizer": {
    titleKey: "docs.tools.pdf.title",
    bodyKey: "docs.tools.pdf.body",
  },
  "ai-notes-generator": {
    titleKey: "docs.tools.notes.title",
    bodyKey: "docs.tools.notes.body",
  },
  "key-points-extractor": {
    titleKey: "docs.tools.keypoints.title",
    bodyKey: "docs.tools.keypoints.body",
  },
  "content-outline-generator": {
    titleKey: "docs.tools.outline.title",
    bodyKey: "docs.tools.outline.body",
  },
  "research-summary-tool": {
    titleKey: "docs.tools.research.title",
    bodyKey: "docs.tools.research.body",
  },
  "ai-writing-assistant": {
    titleKey: "docs.tools.writing.title",
    bodyKey: "docs.tools.writing.body",
  },
  "ai-media-generator": {
    titleKey: "docs.tools.media.title",
    bodyKey: "docs.tools.media.body",
  },
};

export default async function DocsPage({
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

  /* Schema.org — TechArticle for the guide itself + BreadcrumbList. */
  const docsUrl = publicUrl("/docs", locale);
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: c.docs.articleHeadline,
    description: c.docs.articleDescription,
    url: docsUrl,
    inLanguage: locale,
    isPartOf: { "@type": "WebSite", name: "Hubly", url: SITE_URL },
    author: { "@type": "Organization", name: "Hubly", url: SITE_URL },
    publisher: { "@type": "Organization", name: "Hubly", url: SITE_URL },
    image: `${SITE_URL}/logo.png`,
    mainEntityOfPage: docsUrl,
    keywords:
      "AI tools, YouTube summarizer, podcast summarizer, transcript, subtitles, translation, AI hub",
  };
  const breadcrumbsLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Hubly", item: publicUrl("/", locale) },
      {
        "@type": "ListItem",
        position: 2,
        name: c.docs.breadcrumbName,
        item: docsUrl,
      },
    ],
  };

  /* TOC tree — leaves for hub-wide topics, one collapsible group
   * per tool that has its own user-guide chapters. Today only the
   * YouTube summarizer is live; future tools will append their own
   * group with the same shape. Icons are passed as string names so
   * the tree can cross the RSC → client boundary. */
  const toc: TocNode[] = [
    {
      kind: "leaf",
      id: "welcome",
      label: t("docs.toc.welcome"),
      icon: "Sparkles",
    },
    { kind: "leaf", id: "tools", label: t("docs.toc.tools"), icon: "Boxes" },
    {
      kind: "group",
      id: "youtube-video-summarizer",
      label: t("docs.toc.youtube_group"),
      icon: "Film",
      children: [
        { id: "firstrun", label: t("docs.toc.firstrun"), icon: "Zap" },
        { id: "reading", label: t("docs.toc.reading"), icon: "BookOpen" },
        {
          id: "translate",
          label: t("docs.toc.translate"),
          icon: "Languages",
        },
        {
          id: "subtitles",
          label: t("docs.toc.subtitles"),
          icon: "Download",
        },
        { id: "tips", label: t("docs.toc.tips"), icon: "LifeBuoy" },
      ],
    },
    {
      kind: "leaf",
      id: "save",
      label: t("docs.toc.save"),
      icon: "FolderOpen",
    },
    { kind: "leaf", id: "plans", label: t("docs.toc.plans"), icon: "Wallet" },
    {
      kind: "leaf",
      id: "upcoming",
      label: t("docs.toc.upcoming"),
      icon: "Clock3",
    },
  ];

  return (
    <PageShell>
      <PageHero
        number={t("docs.number")}
        eyebrow={t("docs.eyebrow")}
        title={
          <>
            {t("docs.title.a")}{" "}
            <span className="display italic text-foreground/95">
              {t("docs.title.b")}
            </span>
            {t("docs.title.c")}
          </>
        }
        subtitle={t("docs.subtitle")}
      />

      <section className="px-4 pb-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[260px_1fr]">
          {/* Sticky TOC */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              {t("docs.toc.heading")}
            </p>
            <div className="mt-4">
              <DocsToc items={toc} />
            </div>

            <div className="mt-8 rounded-2xl border border-[var(--acid)]/25 bg-[linear-gradient(180deg,rgba(214,255,55,0.08),transparent_70%)] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--acid)]">
                {t("docs.try.title")}
              </p>
              <p className="mt-2 text-sm text-foreground/75">
                {t("docs.try.body")}
              </p>
              <Link href={startHref} className="mt-3 inline-block">
                <Button variant="acid" size="sm">
                  {user ? t("docs.try.cta_logged") : t("docs.try.cta")}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </aside>

          {/* Body */}
          <div className="min-w-0">
            {/* 01. Welcome */}
            <Section id="welcome" number="01" title={t("docs.welcome.title")}>
              <p>{t("docs.welcome.intro")}</p>
              <p>{t("docs.welcome.toolkit")}</p>
              <BulletList
                items={[
                  t("docs.welcome.point1"),
                  t("docs.welcome.point2"),
                  t("docs.welcome.point3"),
                ]}
              />
            </Section>

            {/* 02. Toolkit — every tool the hub will ship */}
            <Section id="tools" number="02" title={t("docs.tools.title")}>
              <p>{t("docs.tools.intro")}</p>

              <h3 className="mt-6 text-lg font-medium text-foreground">
                {t("docs.tools.live.heading")}
              </h3>
              <ToolList
                liveLabel={t("docs.tools.badge.live")}
                soonLabel={t("docs.tools.badge.soon")}
                openLabel={t("docs.tools.cta.open")}
                landingLabel={t("docs.tools.cta.landing")}
                tools={TOOLS.filter((tool) => tool.status === "live").map(
                  (tool) => ({
                    slug: tool.slug,
                    title: t(TOOL_KEYS[tool.slug].titleKey),
                    body: t(TOOL_KEYS[tool.slug].bodyKey),
                    isLive: true,
                  })
                )}
              />

              <h3 className="mt-6 text-lg font-medium text-foreground">
                {t("docs.tools.upcoming.heading")}
              </h3>
              <ToolList
                liveLabel={t("docs.tools.badge.live")}
                soonLabel={t("docs.tools.badge.soon")}
                openLabel={t("docs.tools.cta.open")}
                landingLabel={t("docs.tools.cta.landing")}
                tools={TOOLS.filter((tool) => tool.status !== "live").map(
                  (tool) => ({
                    slug: tool.slug,
                    title: t(TOOL_KEYS[tool.slug].titleKey),
                    body: t(TOOL_KEYS[tool.slug].bodyKey),
                    isLive: false,
                  })
                )}
              />

              <p className="text-foreground/65">{t("docs.tools.signup")}</p>
            </Section>

            {/* 03. First run */}
            <Section id="firstrun" number="03" title={t("docs.firstrun.title")}>
              <p>{t("docs.firstrun.intro")}</p>
              <StepGrid
                steps={[
                  {
                    title: t("docs.firstrun.s1.title"),
                    body: t("docs.firstrun.s1.body"),
                  },
                  {
                    title: t("docs.firstrun.s2.title"),
                    body: t("docs.firstrun.s2.body"),
                  },
                  {
                    title: t("docs.firstrun.s3.title"),
                    body: t("docs.firstrun.s3.body"),
                  },
                ]}
              />
              <Callout>{t("docs.firstrun.note")}</Callout>
            </Section>

            {/* 04. Reading the summary */}
            <Section id="reading" number="04" title={t("docs.reading.title")}>
              <p>{t("docs.reading.intro")}</p>
              <DefinitionList
                rows={[
                  [t("docs.reading.short.title"), t("docs.reading.short.body")],
                  [
                    t("docs.reading.detailed.title"),
                    t("docs.reading.detailed.body"),
                  ],
                  [
                    t("docs.reading.takeaways.title"),
                    t("docs.reading.takeaways.body"),
                  ],
                  [
                    t("docs.reading.chapters.title"),
                    t("docs.reading.chapters.body"),
                  ],
                  [
                    t("docs.reading.quotes.title"),
                    t("docs.reading.quotes.body"),
                  ],
                  [
                    t("docs.reading.actions.title"),
                    t("docs.reading.actions.body"),
                  ],
                  [
                    t("docs.reading.concepts.title"),
                    t("docs.reading.concepts.body"),
                  ],
                  [
                    t("docs.reading.timeline.title"),
                    t("docs.reading.timeline.body"),
                  ],
                  [t("docs.reading.faq.title"), t("docs.reading.faq.body")],
                ]}
              />
              <p>{t("docs.reading.copy")}</p>
            </Section>

            {/* 05. Translate */}
            <Section id="translate" number="05" title={t("docs.translate.title")}>
              <p>{t("docs.translate.intro")}</p>
              <p>{t("docs.translate.how")}</p>
              <p className="text-foreground/65">{t("docs.translate.langs")}</p>
              <Callout>{t("docs.translate.tip")}</Callout>
            </Section>

            {/* 06. Subtitles */}
            <Section id="subtitles" number="06" title={t("docs.subtitles.title")}>
              <p>{t("docs.subtitles.intro")}</p>
              <h3 className="mt-6 text-lg font-medium text-foreground">
                {t("docs.subtitles.formats.title")}
              </h3>
              <DefinitionList
                rows={[
                  ["SRT", t("docs.subtitles.formats.srt")],
                  ["VTT", t("docs.subtitles.formats.vtt")],
                  ["TXT", t("docs.subtitles.formats.txt")],
                ]}
              />
              <p>{t("docs.subtitles.coverage")}</p>
              <p className="text-foreground/65">
                {t("docs.subtitles.translated")}
              </p>
            </Section>

            {/* 07. Save */}
            <Section id="save" number="07" title={t("docs.save.title")}>
              <p>{t("docs.save.intro")}</p>
              <p>{t("docs.save.dashboard")}</p>
              <p>{t("docs.save.history")}</p>
              <Callout>{t("docs.save.privacy")}</Callout>
            </Section>

            {/* 08. Plans & limits */}
            <Section id="plans" number="08" title={t("docs.plans.title")}>
              <p>{t("docs.plans.intro")}</p>

              <h3 className="mt-6 text-lg font-medium text-foreground">
                {t("docs.plans.meters.title")}
              </h3>
              <BulletList
                items={[
                  t("docs.plans.meters.video"),
                  t("docs.plans.meters.text"),
                  t("docs.plans.meters.images"),
                ]}
              />

              <h3 className="mt-6 text-lg font-medium text-foreground">
                {t("docs.plans.tiers.title")}
              </h3>
              <BulletList
                items={[
                  t("docs.plans.tiers.anon"),
                  t("docs.plans.tiers.free"),
                  t("docs.plans.tiers.starter"),
                  t("docs.plans.tiers.pro"),
                  t("docs.plans.tiers.business"),
                ]}
              />
              <p>{t("docs.plans.upgrade")}</p>
            </Section>

            {/* 09. Coming soon — preview the upcoming tools */}
            <Section
              id="upcoming"
              number="09"
              title={t("docs.upcoming.title")}
            >
              <p>{t("docs.upcoming.intro")}</p>
              <h3 className="mt-6 text-lg font-medium text-foreground">
                {t("docs.upcoming.flow.title")}
              </h3>
              <p>{t("docs.upcoming.flow.body")}</p>
              <h3 className="mt-6 text-lg font-medium text-foreground">
                {t("docs.upcoming.meters.title")}
              </h3>
              <p>{t("docs.upcoming.meters.body")}</p>
              <Callout>{t("docs.upcoming.notify")}</Callout>
            </Section>

            {/* 10. Tips */}
            <Section id="tips" number="10" title={t("docs.tips.title")}>
              <DefinitionList
                rows={[
                  [
                    t("docs.tips.captions.title"),
                    t("docs.tips.captions.body"),
                  ],
                  [t("docs.tips.long.title"), t("docs.tips.long.body")],
                  [
                    t("docs.tips.private.title"),
                    t("docs.tips.private.body"),
                  ],
                  [
                    t("docs.tips.errors.title"),
                    t("docs.tips.errors.body"),
                  ],
                ]}
              />
              <p className="text-foreground/65">
                {t("docs.tips.contact.a")}{" "}
                <Link
                  href="/contact"
                  className="underline decoration-[var(--acid)]/60 underline-offset-4 hover:decoration-[var(--acid)]"
                >
                  {t("docs.tips.contact.link")}
                </Link>{" "}
                {t("docs.tips.contact.b")}
              </p>
            </Section>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsLd) }}
      />
    </PageShell>
  );
}

function Section({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 first:mt-0 mt-16">
      <div className="flex items-center gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
          {number} · {title}
        </span>
        <span className="h-px flex-1 bg-white/8" />
      </div>
      <h2 className="mt-4 text-3xl tracking-tight md:text-4xl">{title}</h2>
      <div className="mt-5 space-y-4 text-[17px] leading-[1.75] text-foreground/80 md:text-[18px]">
        {children}
      </div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="my-2 space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--acid)]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function StepGrid({
  steps,
}: {
  steps: { title: string; body: string }[];
}) {
  return (
    <ol className="my-5 grid gap-3 md:grid-cols-3">
      {steps.map((s) => (
        <li
          key={s.title}
          className="rounded-2xl border border-white/8 bg-white/[0.025] p-5"
        >
          <p className="text-base font-medium text-foreground">{s.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-foreground/70">
            {s.body}
          </p>
        </li>
      ))}
    </ol>
  );
}

function DefinitionList({
  rows,
}: {
  rows: readonly (readonly [string, string])[];
}) {
  return (
    <dl className="my-5 divide-y divide-white/5 rounded-2xl border border-white/8 bg-white/[0.02]">
      {rows.map(([k, v]) => (
        <div
          key={k}
          className="grid gap-1.5 px-5 py-4 sm:grid-cols-[200px_1fr] sm:gap-6"
        >
          <dt className="text-sm font-medium text-foreground">{k}</dt>
          <dd className="text-sm leading-relaxed text-foreground/70">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function ToolList({
  tools,
  liveLabel,
  soonLabel,
  openLabel,
  landingLabel,
}: {
  tools: { slug: string; title: string; body: string; isLive: boolean }[];
  liveLabel: string;
  soonLabel: string;
  openLabel: string;
  landingLabel: string;
}) {
  return (
    <ul className="my-5 grid gap-3 md:grid-cols-2">
      {tools.map((tool) => (
        <li key={tool.slug}>
          <Link
            href={`/ai-tools/${tool.slug}`}
            className="group flex h-full flex-col rounded-2xl border border-white/8 bg-white/[0.025] p-5 transition-colors hover:border-white/20"
          >
            <div className="flex items-center gap-2">
              <p className="text-base font-medium text-foreground">
                {tool.title}
              </p>
              {tool.isLive ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-[var(--acid)]/35 bg-[var(--acid)]/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--acid)]">
                  {liveLabel}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/30 bg-amber-300/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-amber-200">
                  {soonLabel}
                </span>
              )}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-foreground/70">
              {tool.body}
            </p>
            <span className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45 group-hover:text-foreground/75">
              {tool.isLive ? openLabel : landingLabel}
              <ArrowRight className="h-3 w-3" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Callout({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-5 rounded-2xl border border-[var(--acid)]/25 bg-[var(--acid)]/[0.06] p-4 text-sm leading-relaxed text-foreground/85">
      {children}
    </div>
  );
}
