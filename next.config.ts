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
};

export default nextConfig;
