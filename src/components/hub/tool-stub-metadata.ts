/**
 * Shared metadata builder for the 9 /ai-tools/{slug} stub pages.
 *
 * Reads the locale from the route segment and emits a locale-aware
 * canonical + hreflang block. Title and description fall back to a
 * generic "Coming soon" placeholder until each tool ships its own
 * dedicated landing.
 *
 * Inputs: slug + params promise.
 * Outputs: Next.js Metadata object.
 *
 * Dependencies: tool registry, server i18n, SEO URL helpers.
 */
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/locales";
import { getServerT } from "@/lib/i18n/server";
import { getToolBySlug } from "@/lib/tools/registry";
import { alternatesFor, publicUrl } from "@/lib/seo/urls";

export async function stubToolMetadata({
  params,
  slug,
}: {
  params: Promise<{ locale: string }>;
  slug: string;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "en";
  const tool = getToolBySlug(slug);
  const t = await getServerT();
  const name = tool ? t(tool.nameKey) : slug;
  const tagline = tool ? t(tool.taglineKey) : "";

  const titleEn = `${name} · AI tool · Coming soon · Hubly`;
  const titleEs = `${name} · Herramienta IA · Próximamente · Hubly`;
  const descEn = tagline
    ? `${tagline}. Coming soon — join the Hubly waitlist for early access when this AI tool ships.`
    : "Coming soon — join the Hubly waitlist for early access when this AI tool ships.";
  const descEs = tagline
    ? `${tagline}. Próximamente — apúntate a la lista de espera de Hubly para tener acceso anticipado cuando se publique.`
    : "Próximamente — apúntate a la lista de espera de Hubly para tener acceso anticipado.";

  return {
    title: locale === "es" ? titleEs : titleEn,
    description: locale === "es" ? descEs : descEn,
    alternates: alternatesFor(`/ai-tools/${slug}`, locale),
    openGraph: {
      title: locale === "es" ? titleEs : titleEn,
      description: locale === "es" ? descEs : descEn,
      url: publicUrl(`/ai-tools/${slug}`, locale),
    },
  };
}
