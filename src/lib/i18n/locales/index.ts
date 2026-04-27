/**
 * Master locale dictionary — aggregates per-locale per-namespace files.
 */
import { en } from "./en";
import { es } from "./es";

export const SUPPORTED_LOCALES = ["en", "es"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

/** Type guard for narrowing a string to a Locale. */
export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === "string" &&
    (SUPPORTED_LOCALES as readonly string[]).includes(value)
  );
}

export const dictionary: Record<Locale, Record<string, string>> = { en, es };

export const LOCALE_COOKIE = "hubly_locale";

/** Pure translator. Falls back to default locale, then key. */
export function translate(key: string, locale: Locale = DEFAULT_LOCALE): string {
  return (
    dictionary[locale]?.[key] ??
    dictionary[DEFAULT_LOCALE]?.[key] ??
    key
  );
}
