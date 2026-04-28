/**
 * ToolPageLd — JSON-LD emitter shared by every /ai-tools/{slug} page.
 *
 * Renders SoftwareApplication + BreadcrumbList structured data for the
 * given tool, using the registry as the source of truth so a single
 * change there keeps every tool page in sync. Locale-aware: URLs,
 * `inLanguage` and the BreadcrumbList catalog label localize per page.
 *
 * Inputs: slug + locale (defaults to 'en').
 * Outputs: two <script type="application/ld+json"> tags (or null if the
 *   slug isn't in the registry).
 *
 * Dependencies: tool registry, server i18n, SEO copy.
 */
import { getToolBySlug } from "@/lib/tools/registry";
import { getServerT } from "@/lib/i18n/server";
import { isLocale, type Locale } from "@/lib/i18n/locales";
import { getSeoCopy } from "@/lib/seo/strings";
import { publicUrl, SITE_URL } from "@/lib/seo/urls";

interface Props {
  slug: string;
  /** Current locale — passed from the page so the JSON-LD URL,
   *  inLanguage and breadcrumb labels stay in sync with the page. */
  locale?: string;
}

export async function ToolPageLd({ slug, locale: localeProp }: Props) {
  const tool = getToolBySlug(slug);
  if (!tool) return null;
  const locale: Locale = isLocale(localeProp ?? "") ? (localeProp as Locale) : "en";
  const c = getSeoCopy(locale);
  const t = await getServerT();
  const url = publicUrl(`/ai-tools/${tool.slug}`, locale);
  const name = t(tool.nameKey);

  const appLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    applicationCategory: "ProductivityApplication",
    operatingSystem: "Any",
    url,
    description: t(tool.descriptionKey),
    inLanguage: locale,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
    },
    publisher: { "@type": "Organization", name: "Hubly", url: SITE_URL },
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
      { "@type": "ListItem", position: 3, name, item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsLd) }}
      />
    </>
  );
}
