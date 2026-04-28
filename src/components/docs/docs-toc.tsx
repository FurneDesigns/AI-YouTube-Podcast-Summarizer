/**
 * DocsToc — sidebar table of contents for /docs.
 *
 * Renders a flat list of items and one or more collapsible groups
 * (one per tool that already has user-guide chapters). Each group
 * toggles open/closed on click, defaulting to expanded so the first
 * load shows everything. Built so adding a new tool is just appending
 * another group entry.
 *
 * Icons are passed as string names (lucide component objects can't
 * cross the RSC boundary as plain props) and resolved client-side.
 *
 * Inputs: items (top-level rows + groups, both with resolved labels).
 * Outputs: <ul>.
 *
 * Dependencies: lucide-react, locale-link.
 */
"use client";

import { useState } from "react";
import {
  BookOpen,
  Boxes,
  ChevronRight,
  Clock3,
  Download,
  Film,
  FolderOpen,
  Languages,
  LifeBuoy,
  Sparkles,
  Wallet,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { cn } from "@/lib/utils";

/** Whitelist of icon names usable in the TOC. Extend when a new
 *  tool group needs a fresh glyph. */
export type TocIconName =
  | "Sparkles"
  | "Boxes"
  | "Film"
  | "Zap"
  | "BookOpen"
  | "Languages"
  | "Download"
  | "LifeBuoy"
  | "FolderOpen"
  | "Wallet"
  | "Clock3";

const ICONS: Record<TocIconName, LucideIcon> = {
  Sparkles,
  Boxes,
  Film,
  Zap,
  BookOpen,
  Languages,
  Download,
  LifeBuoy,
  FolderOpen,
  Wallet,
  Clock3,
};

interface TocLeaf {
  kind: "leaf";
  id: string;
  label: string;
  icon: TocIconName;
}

interface TocGroup {
  kind: "group";
  id: string;
  label: string;
  icon: TocIconName;
  children: { id: string; label: string; icon: TocIconName }[];
}

export type TocNode = TocLeaf | TocGroup;

export function DocsToc({ items }: { items: TocNode[] }) {
  /* All groups open by default. Collapsed state is per-group so the
   * user can hide tool sections they're not currently reading. */
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      items.filter((i) => i.kind === "group").map((g) => [g.id, true])
    )
  );

  /* Continuous numbering across leaves AND group children so the
   * sidebar reads as one numbered TOC rather than restarting per
   * group. */
  let counter = 0;
  const numberOf = () => String(++counter).padStart(2, "0");

  return (
    <ul className="space-y-1">
      {items.map((node) => {
        if (node.kind === "leaf") {
          const Icon = ICONS[node.icon];
          const num = numberOf();
          return (
            <li key={node.id}>
              <Link
                href={`/docs#${node.id}`}
                className="group flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-foreground/65 transition-colors hover:bg-white/5 hover:text-foreground"
              >
                <span className="font-mono text-[10px] tracking-[0.16em] text-foreground/35">
                  {num}
                </span>
                <Icon className="h-3.5 w-3.5 text-foreground/45 group-hover:text-[var(--acid)]" />
                {node.label}
              </Link>
            </li>
          );
        }

        // group
        const Icon = ICONS[node.icon];
        const isOpen = openGroups[node.id] ?? false;
        const groupNum = numberOf();
        return (
          <li key={node.id}>
            <button
              type="button"
              onClick={() =>
                setOpenGroups((prev) => ({ ...prev, [node.id]: !prev[node.id] }))
              }
              aria-expanded={isOpen}
              className="group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-foreground/75 transition-colors hover:bg-white/5 hover:text-foreground"
            >
              <span className="font-mono text-[10px] tracking-[0.16em] text-foreground/35">
                {groupNum}
              </span>
              <Icon className="h-3.5 w-3.5 text-foreground/55 group-hover:text-[var(--acid)]" />
              <span className="flex-1 truncate">{node.label}</span>
              <ChevronRight
                className={cn(
                  "h-3.5 w-3.5 shrink-0 text-foreground/40 transition-transform",
                  isOpen && "rotate-90 text-foreground/70"
                )}
              />
            </button>
            {isOpen && (
              <ul className="mt-1 space-y-0.5 border-l border-white/10 pl-3 ml-[22px]">
                {node.children.map((child) => {
                  const ChildIcon = ICONS[child.icon];
                  const childNum = numberOf();
                  return (
                    <li key={child.id}>
                      <Link
                        href={`/docs#${child.id}`}
                        className="group flex items-center gap-3 rounded-xl px-3 py-1.5 text-sm text-foreground/60 transition-colors hover:bg-white/5 hover:text-foreground"
                      >
                        <span className="font-mono text-[10px] tracking-[0.16em] text-foreground/30">
                          {childNum}
                        </span>
                        <ChildIcon className="h-3 w-3 text-foreground/40 group-hover:text-[var(--acid)]" />
                        {child.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}
