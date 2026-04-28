/**
 * sitemap.xml
 *
 * Emits one entry per logical URL with a full `alternates.languages`
 * block listing every locale's variant + an `x-default` pointing at
 * the default-locale URL. Next.js renders these as
 *   <xhtml:link rel="alternate" hreflang="…" href="…" />
 * inside each <url> in the XML, which is what Google + Bing expect
 * for hreflang signals delivered via sitemap (the sibling channel to
 * the in-document <link rel="alternate"> tags).
 *
 * English (the default locale) lives at bare paths (`/pricing`);
 * every other locale lives at `/<code>/pricing`. The legacy `/en/...`
 * URLs are 301-redirected by middleware so they don't appear here.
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
import { SITE_URL } from "@/lib/seo/urls";

/** Compose the public URL for a (locale, path). The default locale
 *  uses bare paths; every other locale is prefixed by its code. */
function publicUrl(locale: Locale, path: string): string {
  if (locale === DEFAULT_LOCALE) {
    return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  }
  return path === "/"
    ? `${SITE_URL}/${locale}`
    : `${SITE_URL}/${locale}${path}`;
}

interface RouteDef {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}

const ROUTES: RouteDef[] = [
  { path: "/",         changeFrequency: "weekly",  priority: 1.0  },
  { path: "/ai-tools", changeFrequency: "weekly",  priority: 0.95 },
  { path: "/pricing",  changeFrequency: "monthly", priority: 0.9  },
  { path: "/faqs",     changeFrequency: "monthly", priority: 0.85 },
  { path: "/docs",     changeFrequency: "monthly", priority: 0.8  },
  { path: "/contact",  changeFrequency: "yearly",  priority: 0.6  },
  { path: "/privacy",  changeFrequency: "yearly",  priority: 0.4  },
  { path: "/terms",    changeFrequency: "yearly",  priority: 0.4  },
];

/** Build the per-path hreflang map. Includes every supported locale
 *  plus `x-default` aimed at the default locale — Google's preferred
 *  way to declare a fallback when none of the user's languages match. */
function buildLanguageAlternates(
  path: string
): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const code of SUPPORTED_LOCALES) {
    languages[code] = publicUrl(code, path);
  }
  languages["x-default"] = publicUrl(DEFAULT_LOCALE, path);
  return languages;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  // Static routes — one entry per logical path, default-locale URL
  // as the canonical, and every other locale declared as an
  // hreflang alternate on the same entry.
  for (const route of ROUTES) {
    entries.push({
      url: publicUrl(DEFAULT_LOCALE, route.path),
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: { languages: buildLanguageAlternates(route.path) },
    });
  }

  // Per-tool landings — same hreflang treatment. Live tool wins a
  // higher priority than stub waitlist landings.
  for (const tool of TOOLS) {
    const path = `/ai-tools/${tool.slug}`;
    entries.push({
      url: publicUrl(DEFAULT_LOCALE, path),
      lastModified: now,
      changeFrequency: "weekly",
      priority: tool.status === "live" ? 0.95 : 0.7,
      alternates: { languages: buildLanguageAlternates(path) },
    });
  }

  return entries;
}
