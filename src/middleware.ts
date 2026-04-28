/**
 * URL locale middleware
 *
 * The site uses bare paths for English (the default locale) and the
 * /es prefix for Spanish. Internally, every page lives under
 * [locale]/, so this middleware bridges the two:
 *
 *  1. /en/...     → 301 redirect to the bare path (consolidate SEO,
 *                   hide the default-locale prefix from crawlers).
 *  2. /es/...     → forward as-is, x-locale=es.
 *  3. anything else → silent rewrite to /en/... so [locale]/page.tsx
 *                   matches; the user-visible URL stays bare,
 *                   x-locale=en.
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
  isLocale,
} from "@/lib/i18n/locales";

function pickLocaleFromAccept(header: string | null): "en" | "es" {
  if (!header) return DEFAULT_LOCALE;
  const first = header.split(",")[0]?.trim().toLowerCase() ?? "";
  if (first.startsWith("es")) return "es";
  return "en";
}

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // 1. /en/... → 301 to the bare path. The default locale should not
  //    appear in the URL so search engines see one canonical English URL.
  const enMatch = pathname.match(/^\/en(\/.*)?$/);
  if (enMatch) {
    const url = request.nextUrl.clone();
    url.pathname = enMatch[1] && enMatch[1] !== "" ? enMatch[1] : "/";
    return NextResponse.redirect(url, 301);
  }

  // 2. /es/... → render as-is, set x-locale=es.
  const esMatch = pathname.match(/^\/es(\/.*)?$/);
  if (esMatch) {
    const headers = new Headers(request.headers);
    headers.set("x-locale", "es");
    const res = NextResponse.next({ request: { headers } });
    res.cookies.set(LOCALE_COOKIE, "es", {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
    return res;
  }

  // 3. Anything else (including the home /) → silent rewrite to
  //    /en/<path> so the [locale] folder picks it up. The browser URL
  //    stays bare. Locale resolution still respects cookie /
  //    Accept-Language but only Spanish-preferring users get
  //    redirected to /es; English (the default) is served from the
  //    bare path.
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  const preferred =
    cookieLocale && isLocale(cookieLocale)
      ? cookieLocale
      : pickLocaleFromAccept(request.headers.get("accept-language"));

  if (preferred === "es") {
    const url = request.nextUrl.clone();
    url.pathname = `/es${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  // Preserve the original search so server components can still read it.
  url.search = search;
  const headers = new Headers(request.headers);
  headers.set("x-locale", "en");
  const res = NextResponse.rewrite(url, { request: { headers } });
  res.cookies.set(LOCALE_COOKIE, "en", {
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
