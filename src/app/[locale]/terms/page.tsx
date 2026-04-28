/**
 * Terms of Service page (/terms)
 *
 * Conversational terms of service, fully translated via the i18n
 * dictionary. Email + site placeholders are interpolated client-side.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page/shell";
import { PageHero } from "@/components/page/page-hero";
import { Prose } from "@/components/page/prose";
import { getServerT } from "@/lib/i18n/server";
import { isLocale, type Locale } from "@/lib/i18n/locales";
import { publicUrl } from "@/lib/seo/urls";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Terms of service for Hubly — what we promise, what we expect from you, billing, cancellation and liability.",
  alternates: { canonical: "/terms" },
};

const HELLO = "hello@hubly.app";
const SECURITY = "security@hubly.app";
const BILLING = "billing@hubly.app";

/** Splits an i18n string on a placeholder and interleaves the JSX node. */
function interpolate(
  src: string,
  placeholder: string,
  node: React.ReactNode
): React.ReactNode[] {
  const [a, b = ""] = src.split(placeholder);
  return [a, node, b];
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const t = await getServerT();
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "en";

  const siteLink = <Link href="/">hubly.app</Link>;
  const helloLink = <a href={`mailto:${HELLO}`}>{HELLO}</a>;
  const securityLink = <a href={`mailto:${SECURITY}`}>{SECURITY}</a>;
  const billingLink = <a href={`mailto:${BILLING}`}>{BILLING}</a>;
  const breadcrumbsLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Hubly", item: publicUrl("/", locale) },
      {
        "@type": "ListItem",
        position: 2,
        name: t("terms.eyebrow"),
        item: publicUrl("/terms", locale),
      },
    ],
  };

  return (
    <PageShell>
      <PageHero
        number={t("terms.number")}
        eyebrow={t("terms.eyebrow")}
        title={
          <>
            {t("terms.title.a")}{" "}
            <span className="display italic text-foreground/95">
              {t("terms.title.b")}
            </span>{" "}
            {t("terms.title.c")}
          </>
        }
        subtitle={t("terms.subtitle")}
        updated={t("terms.updated")}
      />
      <Prose>
        <h2>{t("terms.h.service")}</h2>
        <p>{interpolate(t("terms.service.body"), "{siteLink}", siteLink)}</p>

        <h2>{t("terms.h.account")}</h2>
        <p>
          {interpolate(t("terms.account.body"), "{emailLink}", securityLink)}
        </p>

        <h2>{t("terms.h.use")}</h2>
        <ul>
          <li>{t("terms.use.b1")}</li>
          <li>{t("terms.use.b2")}</li>
          <li>{t("terms.use.b3")}</li>
        </ul>
        <p>{t("terms.use.body")}</p>

        <h2>{t("terms.h.billing")}</h2>
        <ul>
          <li>{t("terms.billing.b1")}</li>
          <li>{t("terms.billing.b2")}</li>
          <li>{t("terms.billing.b3")}</li>
          <li>{t("terms.billing.b4")}</li>
        </ul>

        <h2>{t("terms.h.refunds")}</h2>
        <p>
          {interpolate(t("terms.refunds.body"), "{emailLink}", billingLink)}
        </p>

        <h2>{t("terms.h.ip")}</h2>
        <p>{t("terms.ip.body")}</p>

        <h2>{t("terms.h.warranty")}</h2>
        <p>{t("terms.warranty.body")}</p>

        <h2>{t("terms.h.termination")}</h2>
        <p>{t("terms.termination.body")}</p>

        <h2>{t("terms.h.law")}</h2>
        <p>{t("terms.law.body")}</p>

        <h2>{t("terms.h.contact")}</h2>
        <p>
          {interpolate(t("terms.contact.body"), "{emailLink}", helloLink)}
        </p>

        <blockquote>{t("terms.tldr")}</blockquote>
      </Prose>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsLd) }}
      />
    </PageShell>
  );
}
