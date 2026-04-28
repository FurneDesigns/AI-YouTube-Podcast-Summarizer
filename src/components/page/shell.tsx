/**
 * PageShell
 *
 * Shared layout for marketing / secondary pages: Nav at top, content
 * slot, Footer at bottom. Mounts the floating ToolSidebar (left rail
 * on md+, bottom horizontal pill on mobile) and reserves the matching
 * gutter so content never slides under either control.
 *
 * Props:
 *   - sidebar     : render the link-mode tool rail (default true).
 *                   Pages that mount their own sidebar (dashboard) set
 *                   this to false but keep `offset` true.
 *   - offset      : reserve the desktop left gutter + mobile bottom
 *                   gutter on `<main>` (default true).
 *   - activeSlug  : highlight a tool in the rail.
 *
 * Inputs: children, sidebar, offset, activeSlug.
 * Outputs: <main>.
 *
 * Dependencies: landing nav + footer, ToolSidebar.
 */
import { NavServer } from "@/components/landing/nav-server";
import { Footer } from "@/components/landing/footer";
import { ToolSidebarServer } from "@/components/layout/tool-sidebar-server";
import { cn } from "@/lib/utils";

interface PageShellProps {
  children: React.ReactNode;
  sidebar?: boolean;
  offset?: boolean;
  activeSlug?: string;
}

/** Tailwind-friendly class string for the sidebar offset. Exported so
 *  pages that build their own outer layout (home, tool landings) can
 *  apply the exact same gutters without re-deriving them. */
export const SIDEBAR_OFFSET_CLASS =
  "md:pl-[76px] lg:pl-[76px] xl:pl-[0px] pb-24 md:pb-0";

export function PageShell({
  children,
  sidebar = true,
  offset = true,
  activeSlug,
}: PageShellProps) {
  return (
    <main id="top" className="relative">
      <NavServer />
      {sidebar && <ToolSidebarServer activeSlug={activeSlug} />}
      <div className={cn(offset && SIDEBAR_OFFSET_CLASS)}>{children}</div>
      <Footer />
    </main>
  );
}
