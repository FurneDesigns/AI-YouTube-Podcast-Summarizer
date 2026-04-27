/**
 * Server-side i18n helpers.
 *
 * - `getServerLocale()` — read the active locale from the cookie.
 * - `getServerT()` — return a translator function bound to that locale.
 *
 * Used by Server Components and Server Actions.
 */
import "server-only";
import { cookies } from "next/headers";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  SUPPORTED_LOCALES,
  translate,
  type Locale,
} from "./locales";

export async function getServerLocale(): Promise<Locale> {
  const c = await cookies();
  const v = c.get(LOCALE_COOKIE)?.value;
  if (v && (SUPPORTED_LOCALES as readonly string[]).includes(v)) {
    return v as Locale;
  }
  return DEFAULT_LOCALE;
}

/** Server-side translator pre-bound to the user's current locale. */
export async function getServerT(): Promise<(key: string) => string> {
  const locale = await getServerLocale();
  return (key) => translate(key, locale);
}
