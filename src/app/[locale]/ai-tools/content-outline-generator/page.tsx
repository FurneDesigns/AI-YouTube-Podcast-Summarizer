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
import { stubToolMetadata } from "@/components/hub/tool-stub-metadata";
import { ToolSidebarServer } from "@/components/layout/tool-sidebar-server";
import { Footer } from "@/components/landing/footer";
import { ToolStubBody } from "@/components/hub/tool-stub-page";
import { ToolPageLd } from "@/components/hub/tool-page-ld";
import { SIDEBAR_OFFSET_CLASS } from "@/components/page/shell";

const SLUG = "content-outline-generator";

export const generateMetadata = (props: { params: Promise<{ locale: string }> }) =>
  stubToolMetadata({ params: props.params, slug: SLUG });

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <main id="top" className="relative">
      <NavServer />
      <ToolSidebarServer activeSlug={SLUG} />
      <div className={SIDEBAR_OFFSET_CLASS}>
        <ToolStubBody slug={SLUG} />
      </div>
      <Footer />
      <ToolPageLd slug={SLUG} locale={locale} />
    </main>
  );
}
