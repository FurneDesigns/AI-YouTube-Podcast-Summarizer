/**
 * GET /sitemap.xml
 *
 * Custom Route Handler instead of Next.js' `MetadataRoute.Sitemap`
 * helper because the helper can't emit the
 *   <?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
 * processing instruction we need to render a human-readable sitemap
 * in the browser. Same URL surface as before — one entry per logical
 * path, with `<xhtml:link rel="alternate" hreflang="…">` per locale
 * + `x-default` so Google + Bing get the i18n signal alongside the
 * in-document hreflang tags.
 *
 * Output: application/xml document.
 */
import { TOOLS } from "@/lib/tools/registry";
import {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  type Locale,
} from "@/lib/i18n/locales";
import { SITE_URL } from "@/lib/seo/urls";

type ChangeFrequency =
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never";

interface RouteDef {
  path: string;
  changeFrequency: ChangeFrequency;
  priority: number;
}

const ROUTES: RouteDef[] = [
  { path: "/",         changeFrequency: "weekly",  priority: 1.0  },
  { path: "/ai-tools", changeFrequency: "weekly",  priority: 0.95 },
  { path: "/pricing",  changeFrequency: "monthly", priority: 0.9  },
  { path: "/faqs",     changeFrequency: "monthly", priority: 0.85 },
  { path: "/docs",     changeFrequency: "monthly", priority: 0.8  },
  { path: "/contact",  changeFrequency: "yearly",  priority: 0.6  },
  { path: "/privacy",  changeFrequency: "yearly",  priority: 0.4  },
  { path: "/terms",    changeFrequency: "yearly",  priority: 0.4  },
];

function publicUrl(locale: Locale, path: string): string {
  if (locale === DEFAULT_LOCALE) {
    return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  }
  return path === "/"
    ? `${SITE_URL}/${locale}`
    : `${SITE_URL}/${locale}${path}`;
}

function escapeXml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function urlNode(
  loc: string,
  lastmod: string,
  changefreq: ChangeFrequency,
  priority: number,
  path: string
): string {
  const alts = SUPPORTED_LOCALES.map(
    (code) =>
      `    <xhtml:link rel="alternate" hreflang="${code}" href="${escapeXml(publicUrl(code, path))}"/>`
  ).join("\n");
  return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority.toFixed(2)}</priority>
${alts}
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(publicUrl(DEFAULT_LOCALE, path))}"/>
  </url>`;
}

export async function GET(): Promise<Response> {
  const lastmod = new Date().toISOString();

  const staticNodes = ROUTES.map((r) =>
    urlNode(
      publicUrl(DEFAULT_LOCALE, r.path),
      lastmod,
      r.changeFrequency,
      r.priority,
      r.path
    )
  );

  const toolNodes = TOOLS.map((tool) =>
    urlNode(
      publicUrl(DEFAULT_LOCALE, `/ai-tools/${tool.slug}`),
      lastmod,
      "weekly",
      tool.status === "live" ? 0.95 : 0.7,
      `/ai-tools/${tool.slug}`
    )
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...staticNodes, ...toolNodes].join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "content-type": "application/xml; charset=utf-8",
      // Cache aggressively at the edge — sitemap doesn't change per
      // request. Re-validates daily so newly added tool slugs surface
      // without a manual purge.
      "cache-control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
