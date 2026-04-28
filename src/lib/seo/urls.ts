/**
 * SEO URL helpers — locale-aware canonical, alternates and absolute URLs.
 *
 * The site uses bare paths for English (default) and `/<code>` prefixes
 * for every other supported locale. Every page's metadata canonical,
 * hreflang map and JSON-LD URL must follow that convention so crawlers
 * see one consistent locale signal per locale.
 *
 * Inputs: path (without locale) + current locale.
 * Outputs: relative + absolute URLs.
 */
import {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  type Locale,
} from "@/lib/i18n/locales";

/** Public site origin without a trailing slash.
 *
 *  Resolution order:
 *    1. `NEXT_PUBLIC_SITE_URL` if set AND not a `*.vercel.app` host.
 *       A vercel.app value here is never the canonical — every page
 *       would self-declare a non-self canonical and Screaming Frog /
 *       Google would flag the entire site as "No indexable".
 *    2. The hard-coded production domain.
 *
 *  Concatenating `${SITE_URL}/logo.png` is safe — no `//` ever appears
 *  even if the env value was set with a trailing slash. */
const RAW = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim();
const IS_VERCEL_PREVIEW = /\.vercel\.app(?:[/?#]|$)/i.test(RAW);
export const SITE_URL = (
  RAW && !IS_VERCEL_PREVIEW ? RAW : "https://www.lumefoodie.com"
).replace(/\/+$/, "");

/** Normalize a path to start with `/` and never end in `/` (except root). */
function normalize(path: string): string {
  if (!path || path === "/") return "/";
  const withSlash = path.startsWith("/") ? path : `/${path}`;
  return withSlash.length > 1 && withSlash.endsWith("/")
    ? withSlash.slice(0, -1)
    : withSlash;
}

/** Public path for a given locale. The default locale uses bare paths. */
export function publicPath(path: string, locale: Locale): string {
  const p = normalize(path);
  if (locale === DEFAULT_LOCALE) return p;
  if (p === "/") return `/${locale}`;
  return `/${locale}${p}`;
}

/** Absolute URL (protocol + host + path) for a given locale. */
export function publicUrl(path: string, locale: Locale): string {
  const rel = publicPath(path, locale);
  return rel === "/" ? SITE_URL : `${SITE_URL}${rel}`;
}

/** Default Open Graph image for the site. Every page that defines its
 *  own `openGraph` block must spread this in — Next.js does NOT
 *  deep-merge `openGraph` with the parent layout, so omitting it
 *  silently drops the og:image / twitter:image tags. 1200×630 is the
 *  Facebook/LinkedIn/Twitter `summary_large_image` standard so the
 *  asset previews at the right aspect ratio without cropping. */
export const OG_IMAGE = {
  url: `${SITE_URL}/og.png`,
  width: 1200,
  height: 630,
} as const;

/** Tuple form for `twitter.images` (which expects string URLs). */
export const TWITTER_IMAGE = [`${SITE_URL}/og.png`] as const;

/** Build the metadata.alternates block for a path. Canonical is the
 *  current locale's public path; languages map covers every locale +
 *  x-default (which points at the default locale). */
export function alternatesFor(path: string, currentLocale: Locale) {
  const languages: Record<string, string> = {};
  for (const code of SUPPORTED_LOCALES) {
    languages[code] = publicPath(path, code);
  }
  languages["x-default"] = publicPath(path, DEFAULT_LOCALE);
  return {
    canonical: publicPath(path, currentLocale),
    languages,
  };
}
