/**
 * LocaleLink — `next/link` wrapper that auto-prefixes the active
 * locale onto its `href`.
 *
 * Usage:
 *   <LocaleLink href="/pricing"> … </LocaleLink>
 *   becomes /pricing for English (default, no prefix) or /es/pricing
 *   for Spanish, depending on the active locale.
 *
 * `href` may already include a locale prefix; the helper detects that
 * and leaves it alone. External URLs (anything starting with http,
 * mailto:, tel:, #) pass through untouched.
 *
 * Inputs: same surface as next/link's <Link>.
 * Outputs: <Link>.
 *
 * Dependencies: next/link, useLocale, localePath helpers.
 */
"use client";

import Link, { type LinkProps } from "next/link";
import { forwardRef } from "react";
import { useLocale } from "@/lib/i18n/provider";
import { localePath, stripLocale } from "@/lib/i18n/path";
import { useLinkDedup } from "@/components/i18n/link-dedup";

type Props = Omit<LinkProps, "href"> & {
  href: string;
  children?: React.ReactNode;
  className?: string;
  target?: string;
  rel?: string;
  title?: string;
  "aria-label"?: string;
};

/** True for hrefs that should NEVER be locale-prefixed:
 *  external URLs, mail/tel, anchors, and static-asset paths
 *  (anything with a file extension like /llms.txt, /sitemap.xml). */
function shouldBypass(href: string): boolean {
  if (
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#")
  )
    return true;
  // Detect a static asset extension on the last segment.
  const last = href.split("?")[0].split("/").pop() ?? "";
  return /\.[a-zA-Z0-9]{2,5}$/.test(last);
}

export const LocaleLink = forwardRef<HTMLAnchorElement, Props>(function LocaleLink(
  { href, children, ...rest },
  ref
) {
  const locale = useLocale();
  const seen = useLinkDedup();

  let target = href;
  if (!shouldBypass(href)) {
    const { locale: existing } = stripLocale(href);
    if (!existing) target = localePath(href, locale);
  }

  // Per-page link-equity dedup: every internal href is canonicalized
  // (locale-prefixed where applicable, query/hash-stripped) so that
  // /pricing and /es/pricing#tier-pro both register against the same
  // /pricing key, and only the first occurrence on the page keeps a
  // bare rel. Every subsequent occurrence gains `rel="nofollow"`.
  // Same-page anchors and external URLs are bypassed.
  let dedupRel: string | undefined;
  if (seen && !shouldBypass(target)) {
    const key = canonicalDedupKey(target);
    if (seen.has(key)) {
      dedupRel = "nofollow";
    } else {
      seen.add(key);
    }
  }

  // Merge the dedup token with any caller-supplied rel so authors can
  // still pass `rel="noopener"` etc. without losing their value.
  const mergedRel = mergeRel(rest.rel, dedupRel);
  const finalRest = mergedRel === undefined ? rest : { ...rest, rel: mergedRel };

  return (
    <Link href={target} ref={ref} {...finalRest}>
      {children}
    </Link>
  );
});

/** Strip query + hash so `/pricing`, `/pricing?ref=hero` and
 *  `/pricing#plans` all dedup against the same key. */
function canonicalDedupKey(href: string): string {
  const q = href.indexOf("?");
  const h = href.indexOf("#");
  const cut = q === -1 ? h : h === -1 ? q : Math.min(q, h);
  return cut === -1 ? href : href.slice(0, cut);
}

function mergeRel(a: string | undefined, b: string | undefined): string | undefined {
  if (!a) return b;
  if (!b) return a;
  const tokens = new Set(`${a} ${b}`.trim().split(/\s+/).filter(Boolean));
  return Array.from(tokens).join(" ");
}
