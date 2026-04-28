/**
 * Master locale dictionary — aggregates per-locale per-namespace files.
 *
 * Adding a language: create `./<code>/index.ts` (re-exporting per-namespace
 * files), import it here, then extend `SUPPORTED_LOCALES` and `dictionary`.
 */
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { de } from "./de";
import { it } from "./it";
import { pt } from "./pt";
import { nl } from "./nl";
import { ja } from "./ja";
import { zh } from "./zh";
import { ko } from "./ko";
import { ar } from "./ar";
import { ru } from "./ru";

export const SUPPORTED_LOCALES = [
  "en",
  "es",
  "fr",
  "de",
  "it",
  "pt",
  "nl",
  "ja",
  "zh",
  "ko",
  "ar",
  "ru",
] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

/** Locales that render right-to-left. The HTML `dir` attribute is set
 *  from this set in the root layout. */
export const RTL_LOCALES: ReadonlySet<Locale> = new Set<Locale>(["ar"]);

/** Type guard for narrowing a string to a Locale. */
export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === "string" &&
    (SUPPORTED_LOCALES as readonly string[]).includes(value)
  );
}

export const dictionary: Record<Locale, Record<string, string>> = {
  en,
  es,
  fr,
  de,
  it,
  pt,
  nl,
  ja,
  zh,
  ko,
  ar,
  ru,
};

export const LOCALE_COOKIE = "hubly_locale";

/** Pure translator. Falls back to default locale, then key. */
export function translate(key: string, locale: Locale = DEFAULT_LOCALE): string {
  return (
    dictionary[locale]?.[key] ??
    dictionary[DEFAULT_LOCALE]?.[key] ??
    key
  );
}
