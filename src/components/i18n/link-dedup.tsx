/**
 * LinkDedupProvider
 *
 * Per-page-render registry of every internal link rendered through
 * `LocaleLink`. The first occurrence of a given href on the page is
 * left untouched (the canonical link); every subsequent occurrence
 * gets `rel="nofollow"` appended so search engines don't treat the
 * page as repeatedly endorsing the same destination.
 *
 * Why a fresh Set per render and not useRef:
 *   - During SSR the provider renders once, children render top-down
 *     in JSX order, the Set fills up in that order, and the produced
 *     HTML is what the crawler sees. That's the only state that
 *     matters for SEO.
 *   - On client-side re-renders the provider also re-renders (state
 *     change at or above it), creating a new Set. Stale data across
 *     re-renders would only ever flip a `nofollow` on/off on a link
 *     that's actually first on the page — a cosmetic edge case that
 *     no crawler sees because crawlers don't run SPA navigations.
 *
 * Mounted once at the [locale]/layout root so every page benefits.
 */
"use client";

import { createContext, useContext } from "react";

const LinkDedupContext = createContext<Set<string> | null>(null);

export function LinkDedupProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // Brand-new Set on every render of this provider. Children's render
  // pass populates it in source order; the Set is discarded after the
  // render commits, so navigations / re-renders always start clean.
  return (
    <LinkDedupContext.Provider value={new Set()}>
      {children}
    </LinkDedupContext.Provider>
  );
}

/** Returns the current page's seen-href Set, or `null` if the
 *  provider isn't mounted. Callers should treat `null` as a no-op. */
export function useLinkDedup(): Set<string> | null {
  return useContext(LinkDedupContext);
}
