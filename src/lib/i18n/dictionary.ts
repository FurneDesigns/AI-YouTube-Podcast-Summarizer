/**
 * Compatibility shim
 *
 * Existing components import `t` from this path. The new home for
 * translations is `@/lib/i18n/locales`. We re-export the public API so
 * legacy `t("key")` calls keep working — they translate against the
 * default locale (English). Prefer `useT()` from `./provider` in
 * client components and `getServerT()` from `./server` in server
 * components — both are locale-aware.
 */
export {
  SUPPORTED_LOCALES,
  DEFAULT_LOCALE,
  type Locale,
  translate,
} from "./locales";

import { translate, DEFAULT_LOCALE, type Locale } from "./locales";

/** Legacy default-locale translator. New code should prefer useT() / getServerT(). */
export function t(key: string, locale: Locale = DEFAULT_LOCALE): string {
  return translate(key, locale);
}
