/**
 * URL locale middleware
 *
 * The site uses bare paths for English (the default locale) and a
 * /<code> prefix for every other supported locale. Internally, every
 * page lives under [locale]/, so this middleware bridges the two:
 *
 *  1. /en/...           → 301 redirect to the bare path (consolidate
 *                         SEO, hide the default-locale prefix from
 *                         crawlers).
 *  2. /<other>/...      → forward as-is, x-locale=<other>.
 *  3. anything else     → silent rewrite to /<preferred>/... so
 *                         [locale]/page.tsx matches; for English the
 *                         user-visible URL stays bare; for other
 *                         preferred locales we redirect to that
 *                         locale's prefix.
 *
 * API routes, static assets, file requests with extensions and the
 * SEO endpoints are excluded via the matcher.
 *
 * Inputs: incoming request.
 * Outputs: redirect, rewrite or NextResponse.next() with x-locale.
 */
import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  SUPPORTED_LOCALES,
  isLocale,
  type Locale,
} from "@/lib/i18n/locales";

function pickLocaleFromAccept(header: string | null): Locale {
  if (!header) return DEFAULT_LOCALE;
  // Accept-Language is comma-separated, ordered by preference. Walk
  // each entry and return the first one that maps to a supported
  // locale (matching just the primary subtag).
  const parts = header.split(",");
  for (const raw of parts) {
    const tag = raw.trim().toLowerCase().split(";")[0]?.trim() ?? "";
    if (!tag) continue;
    const primary = tag.split("-")[0] ?? tag;
    if ((SUPPORTED_LOCALES as readonly string[]).includes(primary)) {
      return primary as Locale;
    }
  }
  return DEFAULT_LOCALE;
}

const NON_DEFAULT_LOCALES = SUPPORTED_LOCALES.filter(
  (l) => l !== DEFAULT_LOCALE
);
const PREFIX_RE = new RegExp(
  `^/(${SUPPORTED_LOCALES.join("|")})(/.*)?$`
);

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const match = pathname.match(PREFIX_RE);
  if (match) {
    const matched = match[1] as Locale;
    // 1. /en/... → 301 to the bare path. The default locale should
    //    not appear in the URL so search engines see one canonical
    //    English URL. Sync the hubly_locale cookie too so a stale
    //    value from a previous language doesn't bounce the user back
    //    through the case-3 redirect to /<old-locale>/...
    if (matched === DEFAULT_LOCALE) {
      const url = request.nextUrl.clone();
      url.pathname = match[2] && match[2] !== "" ? match[2] : "/";
      const res = NextResponse.redirect(url, 301);
      res.cookies.set(LOCALE_COOKIE, DEFAULT_LOCALE, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
      });
      return res;
    }

    // 2. /<other>/... → render as-is, set x-locale=<other>.
    const headers = new Headers(request.headers);
    headers.set("x-locale", matched);
    const res = NextResponse.next({ request: { headers } });
    res.cookies.set(LOCALE_COOKIE, matched, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
    return res;
  }

  // 3. Anything else (including the home /) → silent rewrite to
  //    /<preferred>/<path>. Preference order: cookie, Accept-Language,
  //    default. English is served from the bare path (silent rewrite
  //    so the URL stays clean); other locales redirect to their
  //    prefix so the canonical URL reflects the chosen language.
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  const preferred: Locale =
    cookieLocale && isLocale(cookieLocale)
      ? cookieLocale
      : pickLocaleFromAccept(request.headers.get("accept-language"));

  if (
    preferred !== DEFAULT_LOCALE &&
    (NON_DEFAULT_LOCALES as readonly string[]).includes(preferred)
  ) {
    const url = request.nextUrl.clone();
    url.pathname = `/${preferred}${pathname === "/" ? "" : pathname}`;
    const res = NextResponse.redirect(url);
    res.cookies.set(LOCALE_COOKIE, preferred, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
    return res;
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;
  // Preserve the original search so server components can still read it.
  url.search = search;
  const headers = new Headers(request.headers);
  headers.set("x-locale", DEFAULT_LOCALE);
  const res = NextResponse.rewrite(url, { request: { headers } });
  res.cookies.set(LOCALE_COOKIE, DEFAULT_LOCALE, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  return res;
}

export const config = {
  // Run on every page request EXCEPT api routes, Next.js internals,
  // SEO endpoints and any file with an extension (favicon, png, …).
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|llms.txt|ai-profile.json|knowledge.json|services.json|.*\\..*).*)",
  ],
};
