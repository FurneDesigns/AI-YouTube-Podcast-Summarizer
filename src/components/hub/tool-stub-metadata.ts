/**
 * Shared metadata builder for the /ai-tools/{slug} stub pages.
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

/** Fixed copy by locale — "Coming soon" badge + tagline format. We
 *  only carry full translations for en/es today; every other
 *  supported locale falls back to en at lookup. */
const STUB_COPY: Partial<Record<Locale, {
  toolWord: string;
  comingSoon: string;
  taglineSuffix: (tagline: string) => string;
  fallbackDesc: string;
}>> = {
  en: {
    toolWord: "AI tool",
    comingSoon: "Coming soon",
    taglineSuffix: (t) =>
      `${t}. Coming soon — join the Hubly waitlist for early access when this AI tool ships.`,
    fallbackDesc:
      "Coming soon — join the Hubly waitlist for early access when this AI tool ships.",
  },
  es: {
    toolWord: "Herramienta IA",
    comingSoon: "Próximamente",
    taglineSuffix: (t) =>
      `${t}. Próximamente — apúntate a la lista de espera de Hubly para tener acceso anticipado cuando se publique.`,
    fallbackDesc:
      "Próximamente — apúntate a la lista de espera de Hubly para tener acceso anticipado.",
  },
};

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

  const copy = STUB_COPY[locale] ?? STUB_COPY.en!;
  const title = `${name} · ${copy.toolWord} · ${copy.comingSoon} · Hubly`;
  const description = tagline ? copy.taglineSuffix(tagline) : copy.fallbackDesc;

  return {
    title,
    description,
    alternates: alternatesFor(`/ai-tools/${slug}`, locale),
    openGraph: {
      title,
      description,
      url: publicUrl(`/ai-tools/${slug}`, locale),
    },
  };
}
