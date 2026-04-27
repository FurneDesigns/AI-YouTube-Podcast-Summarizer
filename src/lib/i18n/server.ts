/**
 * Server-side i18n helpers.
 *
 * - `getServerLocale()` — read the active locale. Order:
 *     1. `x-locale` header set by middleware from the URL prefix
 *     2. cookie (legacy fallback for routes outside [locale])
 *     3. default
 * - `getServerT()` — translator pre-bound to that locale.
 *
 * Used by Server Components and Server Actions. Pages inside
 * `app/[locale]/` should prefer reading `params.locale` directly
 * and passing it to `getServerT(locale)` for clarity.
 */
import "server-only";
import { cookies, headers } from "next/headers";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  isLocale,
  translate,
  type Locale,
} from "./locales";

export async function getServerLocale(): Promise<Locale> {
  // 1. Header from middleware (most accurate — reflects URL).
  const h = await headers();
  const fromHeader = h.get("x-locale");
  if (fromHeader && isLocale(fromHeader)) return fromHeader;

  // 2. Cookie fallback.
  const c = await cookies();
  const fromCookie = c.get(LOCALE_COOKIE)?.value;
  if (fromCookie && isLocale(fromCookie)) return fromCookie;

  return DEFAULT_LOCALE;
}

/**
 * Server-side translator pre-bound to a locale. Pages inside
 * `app/[locale]/` should pass the locale explicitly from `params`
 * so they don't depend on header propagation order:
 *
 *   const { locale } = await params;
 *   const t = await getServerT(locale);
 */
export async function getServerT(
  override?: Locale
): Promise<(key: string) => string> {
  const locale = override ?? (await getServerLocale());
  return (key) => translate(key, locale);
}
