/**
 * Privacy page (/privacy)
 *
 * Plain-English privacy policy. Editorial typography via the shared
 * Prose component. All copy comes from the i18n dictionary.
 */
import type { Metadata } from "next";
import { PageShell } from "@/components/page/shell";
import { PageHero } from "@/components/page/page-hero";
import { Prose } from "@/components/page/prose";
import { getServerT } from "@/lib/i18n/server";
import { isLocale, type Locale } from "@/lib/i18n/locales";
import { publicUrl } from "@/lib/seo/urls";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Hubly handles your data. Plain English: what we collect, why, where it lives, and how to delete it.",
  alternates: { canonical: "/privacy" },
};

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const t = await getServerT();
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "en";
  const PRIVACY_EMAIL = "privacy@hubly.app";
  const intro = t("privacy.intro");
  const [introA, introB] = intro.split("{emailLink}");
  const rights = t("privacy.rights.body");
  const [rightsA, rightsB] = rights.split("{emailLink}");
  const breadcrumbsLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Hubly", item: publicUrl("/", locale) },
      {
        "@type": "ListItem",
        position: 2,
        name: t("privacy.eyebrow"),
        item: publicUrl("/privacy", locale),
      },
    ],
  };

  return (
    <PageShell>
      <PageHero
        number={t("privacy.number")}
        eyebrow={t("privacy.eyebrow")}
        title={
          <>
            {t("privacy.title.a")}{" "}
            <span className="display italic text-foreground/95">
              {t("privacy.title.b")}
            </span>
          </>
        }
        subtitle={t("privacy.subtitle")}
        updated={t("privacy.updated")}
      />
      <Prose>
        <p>
          {introA}
          <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>
          {introB}
        </p>

        <h2>{t("privacy.h.collect")}</h2>
        <ul>
          <li>{t("privacy.collect.account")}</li>
          <li>{t("privacy.collect.usage")}</li>
          <li>{t("privacy.collect.summaries")}</li>
          <li>{t("privacy.collect.logs")}</li>
        </ul>

        <h2>{t("privacy.h.dont_collect")}</h2>
        <ul>
          <li>{t("privacy.dont.tracking")}</li>
          <li>{t("privacy.dont.sell")}</li>
          <li>{t("privacy.dont.transcripts")}</li>
          <li>{t("privacy.dont.train")}</li>
        </ul>

        <h2>{t("privacy.h.where")}</h2>
        <p>{t("privacy.where.body")}</p>

        <h2>{t("privacy.h.rights")}</h2>
        <p>
          {rightsA}
          <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>
          {rightsB}
        </p>

        <h2>{t("privacy.h.cookies")}</h2>
        <p>{t("privacy.cookies.body")}</p>

        <h2>{t("privacy.h.changes")}</h2>
        <p>{t("privacy.changes.body")}</p>

        <blockquote>{t("privacy.quote")}</blockquote>
      </Prose>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsLd) }}
      />
    </PageShell>
  );
}
