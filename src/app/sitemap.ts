/**
 * sitemap.xml
 *
 * Lists primary public routes for search engines, expanded with one
 * entry per AI tool landing under /ai-tools so every page in the hub
 * is independently indexable. Both EN and ES locales are emitted.
 *
 * Output: MetadataRoute.Sitemap.
 */
import type { MetadataRoute } from "next";
import { TOOLS } from "@/lib/tools/registry";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hubly.app";
const LOCALES = ["en", "es"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    const base = `${SITE_URL}/${locale}`;
    entries.push(
      { url: `${base}`, lastModified: now, changeFrequency: "weekly", priority: 1 },
      { url: `${base}/ai-tools`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
      { url: `${base}/pricing`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
      { url: `${base}/docs`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
      { url: `${base}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
      { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
      { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.4 }
    );
    for (const tool of TOOLS) {
      entries.push({
        url: `${base}/ai-tools/${tool.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: tool.status === "live" ? 0.95 : 0.7,
      });
    }
  }

  return entries;
}
