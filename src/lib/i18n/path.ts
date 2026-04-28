/**
 * URL-locale helpers
 *
 * Tiny utilities for composing localized URLs in Links and metadata.
 * `localePath("/pricing", "es")` → `/es/pricing`. Hides the prefix
 * concatenation so the rest of the codebase doesn't have to think
 * about the locale segment.
 *
 * Inputs: path, locale.
 * Outputs: prefixed path string.
 */
import { DEFAULT_LOCALE, SUPPORTED_LOCALES, type Locale } from "./locales";

const LOCALE_PREFIX_RE = new RegExp(
  `^/(${SUPPORTED_LOCALES.join("|")})(/.*)?$`
);

/** Strip a leading locale segment from a pathname (or null when missing). */
export function stripLocale(pathname: string): {
  locale: Locale | null;
  rest: string;
} {
  const m = pathname.match(LOCALE_PREFIX_RE);
  if (!m) return { locale: null, rest: pathname };
  return { locale: m[1] as Locale, rest: m[2] ?? "/" };
}

/**
 * Compose a public path for a given locale.
 *
 * English (DEFAULT_LOCALE) lives at bare paths: `/`, `/pricing`,
 * `/ai-tools`. Non-default locales prepend the locale segment:
 * `/es`, `/es/pricing`. This keeps the public URL surface minimal
 * for the default locale (good for crawlers) while still routing
 * other languages under their own canonical prefix.
 *
 *   localePath("/pricing", "es") → "/es/pricing"
 *   localePath("dashboard", "en") → "/dashboard"
 *   localePath("/", "en")         → "/"
 *   localePath("/", "es")         → "/es"
 */
export function localePath(path: string, locale: Locale = DEFAULT_LOCALE): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) {
    return clean;
  }
  if (clean === "/") return `/${locale}`;
  return `/${locale}${clean}`;
}

/** Replace whatever locale prefix `pathname` has with `locale`. */
export function swapLocale(pathname: string, locale: Locale): string {
  const { rest } = stripLocale(pathname);
  return localePath(rest, locale);
}
