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
import { DEFAULT_LOCALE, type Locale } from "./locales";

/** Strip a leading locale segment from a pathname (or null when missing). */
export function stripLocale(pathname: string): {
  locale: Locale | null;
  rest: string;
} {
  const m = pathname.match(/^\/(en|es)(\/.*)?$/);
  if (!m) return { locale: null, rest: pathname };
  return { locale: m[1] as Locale, rest: m[2] ?? "/" };
}

/**
 * Compose a localized path. Always returns a leading slash, the locale
 * segment, then the path. `path` may begin with `/` or not.
 *
 *   localePath("/pricing", "es") → "/es/pricing"
 *   localePath("dashboard", "en") → "/en/dashboard"
 *   localePath("/", "en")        → "/en"
 */
export function localePath(path: string, locale: Locale = DEFAULT_LOCALE): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (clean === "/") return `/${locale}`;
  return `/${locale}${clean}`;
}

/** Replace whatever locale prefix `pathname` has with `locale`. */
export function swapLocale(pathname: string, locale: Locale): string {
  const { rest } = stripLocale(pathname);
  return localePath(rest, locale);
}
