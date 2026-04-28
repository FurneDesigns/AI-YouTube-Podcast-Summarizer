/**
 * ToolSidebarServer
 *
 * Server-rendered wrapper around `<ToolSidebar mode="link">` that
 * detects whether the visitor is authenticated and rewrites every
 * tool tile from the marketing landing
 *   /ai-tools/<slug>
 * to the in-workspace shortcut
 *   /dashboard?tool=<slug>
 * The dashboard's own embedded sidebar (mode="select") is
 * unaffected — `<DashboardSidebar/>` continues to render
 * `<ToolSidebar/>` directly.
 *
 * Inputs: optional activeSlug — passed through to the underlying
 * client component for active-tab highlighting on per-tool pages.
 * Outputs: <ToolSidebar/>.
 *
 * Dependencies: lib/auth, ToolSidebar.
 */
import { getCurrentUser } from "@/lib/auth/current-user";
import { ToolSidebar } from "./tool-sidebar";

interface Props {
  activeSlug?: string;
}

export async function ToolSidebarServer({ activeSlug }: Props) {
  const user = await getCurrentUser();
  return (
    <ToolSidebar
      mode="link"
      activeSlug={activeSlug}
      signedIn={Boolean(user)}
    />
  );
}
