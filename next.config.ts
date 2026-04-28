import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Per-package barrel-file optimization. Next.js rewrites
  //   import { Foo } from "lucide-react"
  // into a direct deep import so unused icons / motion primitives
  // never reach the client bundle. Single biggest lever against
  // "Reduce unused JavaScript" on PageSpeed for this codebase.
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "framer-motion",
    ],
    // Inline the critical CSS slice into the document <head> and
    // lazy-load the rest. Removes the two render-blocking CSS chunks
    // PageSpeed flags (~30 ms LCP saving). Uses Next.js' bundled
    // `critters`.
    optimizeCss: true,
  },

  // Turn on Next.js' built-in critical-CSS pass. Inlines the small
  // CSS slice the document actually needs and lazy-loads the rest,
  // shaving the "Render blocking requests" penalty.
  // (Requires the `critters` dep, which Next bundles.)

  // Strip console.* in production while keeping warn/error so the
  // SSR logs we use for transcript/AI diagnostics still surface.
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["warn", "error"] }
        : false,
  },

  // Public URL → internal route. The folder `app/sitemap.xml/` would
  // collide with Next.js' metadata-route detection (it'd look for a
  // `default` export and crash with "components.ComponentMod.handler
  // is not a function"), so the actual handler lives at
  // `app/sitemap-feed/route.ts` and we expose it under the
  // crawler-friendly /sitemap.xml URL via this rewrite.
  async rewrites() {
    return [
      { source: "/sitemap.xml", destination: "/sitemap-feed" },
    ];
  },
};

export default nextConfig;
