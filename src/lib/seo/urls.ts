/**
 * SEO URL helpers — locale-aware canonical, alternates and absolute URLs.
 *
 * The site uses bare paths for English (default) and `/es` prefix for
 * Spanish. Every page's metadata canonical, hreflang map and JSON-LD
 * URL must follow that convention so crawlers see one consistent
 * locale signal.
 *
 * Inputs: path (without locale) + current locale.
 * Outputs: relative + absolute URLs.
 */
import type { Locale } from "@/lib/i18n/locales";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://hubly.app";

/** Normalize a path to start with `/` and never end in `/` (except root). */
function normalize(path: string): string {
  if (!path || path === "/") return "/";
  const withSlash = path.startsWith("/") ? path : `/${path}`;
  return withSlash.length > 1 && withSlash.endsWith("/")
    ? withSlash.slice(0, -1)
    : withSlash;
}

/** Public path for a given locale. English uses bare paths. */
export function publicPath(path: string, locale: Locale): string {
  const p = normalize(path);
  if (locale === "en") return p;
  if (p === "/") return "/es";
  return `/es${p}`;
}

/** Absolute URL (protocol + host + path) for a given locale. */
export function publicUrl(path: string, locale: Locale): string {
  const rel = publicPath(path, locale);
  return rel === "/" ? SITE_URL : `${SITE_URL}${rel}`;
}

/** Build the metadata.alternates block for a path. Canonical is the
 *  current locale's public path; languages map covers every locale +
 *  x-default (which points at English). */
export function alternatesFor(path: string, currentLocale: Locale) {
  return {
    canonical: publicPath(path, currentLocale),
    languages: {
      en: publicPath(path, "en"),
      es: publicPath(path, "es"),
      "x-default": publicPath(path, "en"),
    },
  };
}
