/**
 * DashboardSidebar — embeds the floating ToolSidebar in `select` mode.
 *
 * When the user picks a tool the active dashboard surface swaps
 * (server-rendered, via `?tool={slug}` searchParam). YouTube remains
 * the only fully-functional one; everything else renders the shared
 * waitlist stub.
 *
 * Inputs: activeSlug (currently selected tool).
 * Outputs: <ToolSidebar>.
 *
 * Dependencies: next/navigation, ToolSidebar.
 */
"use client";

import { useRouter, usePathname } from "next/navigation";
import { ToolSidebar } from "@/components/layout/tool-sidebar";

export function DashboardSidebar({ activeSlug }: { activeSlug: string }) {
  const router = useRouter();
  const pathname = usePathname();

  const onSelect = (slug: string) => {
    if (slug === activeSlug) return;
    const sp = new URLSearchParams();
    if (slug !== "youtube-video-summarizer") sp.set("tool", slug);
    const qs = sp.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  return <ToolSidebar mode="select" activeSlug={activeSlug} onSelect={onSelect} />;
}
