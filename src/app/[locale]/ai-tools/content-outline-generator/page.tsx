/**
 * Stub landing for /ai-tools/content-outline-generator.
 *
 * Coming-soon page that uses the shared <ToolStubBody> layout.
 * Real functionality will replace this once the tool ships; for now
 * we capture waitlist signups and cross-link to the rest of the hub.
 *
 * Inputs: none.
 * Outputs: <main>.
 */
import type { Metadata } from "next";
import { NavServer } from "@/components/landing/nav-server";
import { ToolSidebar } from "@/components/layout/tool-sidebar";
import { Footer } from "@/components/landing/footer";
import { ToolStubBody } from "@/components/hub/tool-stub-page";
import { SIDEBAR_OFFSET_CLASS } from "@/components/page/shell";

const SLUG = "content-outline-generator";

export const metadata: Metadata = {
  title: "content-outline-generator · AI tool",
  description:
    "Coming soon — part of the Hubly AI tool hub. Join the waitlist to get early access.",
  alternates: {
    canonical: `/en/ai-tools/${SLUG}`,
    languages: {
      en: `/en/ai-tools/${SLUG}`,
      es: `/es/ai-tools/${SLUG}`,
    },
  },
};

export default function Page() {
  return (
    <main id="top" className="relative">
      <NavServer />
      <ToolSidebar mode="link" activeSlug={SLUG} />
      <div className={SIDEBAR_OFFSET_CLASS}>
        <ToolStubBody slug={SLUG} />
      </div>
      <Footer />
    </main>
  );
}
