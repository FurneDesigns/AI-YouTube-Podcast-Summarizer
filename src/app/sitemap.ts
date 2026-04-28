/**
 * sitemap.xml
 *
 * Lists primary public routes for search engines. English (the default
 * locale) is emitted at bare paths (`/`, `/pricing`, …) and every
 * other supported locale under its `/code` prefix. The legacy
 * `/en/...` URLs are 301-redirected by middleware so they don't
 * appear here.
 *
 * Output: MetadataRoute.Sitemap.
 */
import type { MetadataRoute } from "next";
import { TOOLS } from "@/lib/tools/registry";
import {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  type Locale,
} from "@/lib/i18n/locales";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hubly.app";

/** Compose the public URL for a (locale, path). The default locale
 *  uses bare paths; everything else is prefixed by the locale code. */
function publicUrl(locale: Locale, path: string): string {
  if (locale === DEFAULT_LOCALE) {
    return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  }
  return path === "/"
    ? `${SITE_URL}/${locale}`
    : `${SITE_URL}/${locale}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of SUPPORTED_LOCALES) {
    entries.push(
      {
        url: publicUrl(locale, "/"),
        lastModified: now,
        changeFrequency: "weekly",
        priority: 1,
      },
      {
        url: publicUrl(locale, "/ai-tools"),
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.95,
      },
      {
        url: publicUrl(locale, "/pricing"),
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.9,
      },
      {
        url: publicUrl(locale, "/docs"),
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8,
      },
      {
        url: publicUrl(locale, "/faqs"),
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.85,
      },
      {
        url: publicUrl(locale, "/contact"),
        lastModified: now,
        changeFrequency: "yearly",
        priority: 0.6,
      },
      {
        url: publicUrl(locale, "/privacy"),
        lastModified: now,
        changeFrequency: "yearly",
        priority: 0.4,
      },
      {
        url: publicUrl(locale, "/terms"),
        lastModified: now,
        changeFrequency: "yearly",
        priority: 0.4,
      }
    );
    for (const tool of TOOLS) {
      entries.push({
        url: publicUrl(locale, `/ai-tools/${tool.slug}`),
        lastModified: now,
        changeFrequency: "weekly",
        priority: tool.status === "live" ? 0.95 : 0.7,
      });
    }
  }

  return entries;
}
