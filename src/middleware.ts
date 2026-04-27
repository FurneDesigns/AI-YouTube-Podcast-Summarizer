/**
 * URL locale middleware
 *
 * Owns two responsibilities:
 *  1. Redirect any non-prefixed page request to a locale-prefixed URL
 *     (`/pricing` → `/en/pricing` or `/es/pricing` based on the
 *     `Accept-Language` header / cookie / default).
 *  2. Forward the active locale as `x-locale` so server helpers
 *     (`getServerLocale`) can pick it up without re-parsing the URL.
 *
 * API routes, static assets, file requests with extensions and the
 * SEO endpoints are excluded via the matcher.
 *
 * Inputs: incoming request.
 * Outputs: redirect, or NextResponse.next() with x-locale.
 */
import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  SUPPORTED_LOCALES,
  isLocale,
} from "@/lib/i18n/locales";

const LOCALE_PREFIX = new RegExp(`^/(${SUPPORTED_LOCALES.join("|")})(?=/|$)`);

function pickLocaleFromAccept(header: string | null): "en" | "es" {
  if (!header) return DEFAULT_LOCALE;
  // Take the first language tag, lowercased, and match its primary subtag.
  const first = header.split(",")[0]?.trim().toLowerCase() ?? "";
  if (first.startsWith("es")) return "es";
  return "en";
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Already prefixed → forward locale via header.
  const match = pathname.match(LOCALE_PREFIX);
  if (match) {
    const locale = match[1];
    if (!isLocale(locale)) {
      // Unknown locale segment — fall through to redirect.
    } else {
      const headers = new Headers(request.headers);
      headers.set("x-locale", locale);
      const res = NextResponse.next({ request: { headers } });
      // Persist as cookie for server actions / non-prefixed routes.
      res.cookies.set(LOCALE_COOKIE, locale, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
      });
      return res;
    }
  }

  // 2. Pick locale (cookie > Accept-Language > default) and redirect.
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale =
    cookieLocale && isLocale(cookieLocale)
      ? cookieLocale
      : pickLocaleFromAccept(request.headers.get("accept-language"));

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Run on every page request EXCEPT api routes, Next.js internals,
  // SEO endpoints and any file with an extension (favicon, png, …).
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|llms.txt|ai-profile.json|knowledge.json|services.json|.*\\..*).*)",
  ],
};
