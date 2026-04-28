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
  let target = href;
  if (!shouldBypass(href)) {
    const { locale: existing } = stripLocale(href);
    if (!existing) target = localePath(href, locale);
  }
  return (
    <Link href={target} ref={ref} {...rest}>
      {children}
    </Link>
  );
});
