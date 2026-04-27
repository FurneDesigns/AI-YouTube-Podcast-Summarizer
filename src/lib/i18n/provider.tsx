/**
 * LocaleProvider + useT / useLocale hooks.
 *
 * Mounted from the root layout with the cookie-resolved locale. Client
 * components call `useT()` to get a translator bound to the current
 * locale. When the cookie changes (via setLocaleAction), the layout
 * re-renders, the provider receives the new locale and every consumer
 * re-renders with translated copy.
 */
"use client";

import { createContext, useContext, useMemo } from "react";
import {
  DEFAULT_LOCALE,
  translate,
  type Locale,
} from "./locales";

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

export function useT(): (key: string) => string {
  const locale = useContext(LocaleContext);
  return useMemo(() => (key: string) => translate(key, locale), [locale]);
}
