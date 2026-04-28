/**
 * SEO URL helpers — locale-aware canonical, alternates and absolute URLs.
 *
 * The site uses bare paths for English (default) and `/<code>` prefixes
 * for every other supported locale. Every page's metadata canonical,
 * hreflang map and JSON-LD URL must follow that convention so crawlers
 * see one consistent locale signal per locale.
 *
 * Inputs: path (without locale) + current locale.
 * Outputs: relative + absolute URLs.
 */
import {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  type Locale,
} from "@/lib/i18n/locales";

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

/** Public path for a given locale. The default locale uses bare paths. */
export function publicPath(path: string, locale: Locale): string {
  const p = normalize(path);
  if (locale === DEFAULT_LOCALE) return p;
  if (p === "/") return `/${locale}`;
  return `/${locale}${p}`;
}

/** Absolute URL (protocol + host + path) for a given locale. */
export function publicUrl(path: string, locale: Locale): string {
  const rel = publicPath(path, locale);
  return rel === "/" ? SITE_URL : `${SITE_URL}${rel}`;
}

/** Build the metadata.alternates block for a path. Canonical is the
 *  current locale's public path; languages map covers every locale +
 *  x-default (which points at the default locale). */
export function alternatesFor(path: string, currentLocale: Locale) {
  const languages: Record<string, string> = {};
  for (const code of SUPPORTED_LOCALES) {
    languages[code] = publicPath(path, code);
  }
  languages["x-default"] = publicPath(path, DEFAULT_LOCALE);
  return {
    canonical: publicPath(path, currentLocale),
    languages,
  };
}
