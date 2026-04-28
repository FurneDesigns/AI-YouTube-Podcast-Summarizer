/**
 * ToolSidebar — floating left rail that grows in place.
 *
 * Two states, transitioned via a width animation (no overlay,
 * no body-scroll lock — just an inline grow):
 *  - collapsed (default): a slim glass column, icon-only.
 *  - expanded: the same column wider, showing icon + name + tagline
 *    + status badge per tool. Toggled by the top button.
 *
 * Two modes:
 *  - mode="link"   (marketing pages) — clicking a tool routes to
 *    /ai-tools/{slug}.
 *  - mode="select" (dashboard) — calls onSelect(slug) so the parent
 *    can swap the inline surface without leaving /dashboard.
 *
 * Inputs: tools, mode, activeSlug, onSelect.
 * Outputs: <aside>.
 *
 * Dependencies: framer-motion, lucide-react, locale-link, registry.
 */
"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  ChevronUp,
  Home,
  LayoutGrid,
  X,
} from "lucide-react";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { TOOLS } from "@/lib/tools/registry";
import { useT } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

type Mode = "link" | "select";

interface Props {
  mode?: Mode;
  activeSlug?: string;
  onSelect?: (slug: string) => void;
  /** When true AND `mode === "link"`, every tool tile routes into the
   *  user's workspace at `/dashboard?tool=<slug>` instead of the
   *  marketing landing `/ai-tools/<slug>`. The signed-in user has
   *  more value inside the dashboard (history, save-to-project,
   *  translations) than on the marketing page. Pass from a server
   *  parent based on `getCurrentUser()`. */
  signedIn?: boolean;
}

const COLLAPSED_WIDTH = 52;
const EXPANDED_WIDTH = 288;

export function ToolSidebar({
  mode = "link",
  activeSlug,
  onSelect,
  signedIn = false,
}: Props) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [mobileSheet, setMobileSheet] = useState(false);
  /** Ref to the desktop rail so we can detect "click outside → close". */
  const desktopRef = useRef<HTMLElement>(null);

  // Close on Escape — covers both the desktop expanded rail and the
  // mobile bottom-sheet so keyboard users always have an exit.
  useEffect(() => {
    if (!open && !mobileSheet) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMobileSheet(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, mobileSheet]);

  // Close the expanded desktop rail when the user clicks anywhere
  // outside of it. Only mounted while open so we don't tax idle pages.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node | null;
      if (target && desktopRef.current && !desktopRef.current.contains(target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("touchstart", onPointer, { passive: true });
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("touchstart", onPointer);
    };
  }, [open]);

  const handleSelect = (slug: string) => {
    if (mode === "select") onSelect?.(slug);
    // Keep the rail open after select → user sees the highlight move.
  };

  /** Marketing-page tool href. Signed-in users go straight to the
   *  workspace; visitors land on the marketing landing. Single source
   *  of truth — used by the desktop rail, mobile bottom nav and
   *  mobile sheet to keep them in sync. */
  const toolHref = (slug: string) =>
    signedIn ? `/dashboard?tool=${slug}` : `/ai-tools/${slug}`;

  return (
    <>
      {/* Desktop / tablet: floating rail that grows in place. */}
      <motion.aside
        ref={desktopRef}
        aria-label={t("sidebar.label")}
        initial={false}
        animate={{ width: open ? EXPANDED_WIDTH : COLLAPSED_WIDTH }}
        transition={{ type: "spring", stiffness: 320, damping: 32, mass: 0.8 }}
        className={cn(
          "fixed left-2 top-1/2 hidden -translate-y-1/2 overflow-hidden md:flex md:flex-col",
          // Bump above the sticky nav (z-50) when expanded so the
          // glass column overlaps it cleanly on small desktops.
          open ? "z-[60]" : "z-40",
          "rounded-3xl border border-white/8 bg-[var(--ink-0)]/65 backdrop-blur-xl backdrop-saturate-150",
          "shadow-[0_20px_60px_-30px_rgba(0,0,0,0.7)]"
        )}
      >
        {/* Top toggle row */}
        <div className="flex items-center gap-2 px-2.5 py-2">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t("sidebar.collapse") : t("sidebar.expand")}
            aria-expanded={open}
            className={cn(
              "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-foreground/65 transition-colors hover:bg-white/5 hover:text-foreground"
            )}
          >
            <motion.span
              initial={false}
              animate={{ rotate: open ? 90 : 0 }}
              transition={{ duration: 0.25 }}
              className="inline-flex"
            >
              {open ? <X className="h-4 w-4" /> : <LayoutGrid className="h-4 w-4" />}
            </motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.span
                key="label"
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                transition={{ duration: 0.18 }}
                className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45"
              >
                {t("sidebar.label")}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="mx-2.5 h-px shrink-0 bg-white/8" />

        {/* Tool list — px-2.5 matches the top toggle row, so icon
            centers stay locked at the same x position when the rail
            grows from 52 → 288 px. */}
        <ul className="flex flex-col gap-0.5 px-2.5 py-1.5">
          {/* Dashboard / Hub entry — only useful in select mode AND
              only when the rail is expanded. The collapsed rail keeps
              its tool-only icon column; users come back to the hub by
              opening the rail first (or via the nav). */}
          {mode === "select" && open && (
            <li>
              <Link
                href="/dashboard"
                aria-label={t("sidebar.dashboard")}
                title={open ? undefined : t("sidebar.dashboard")}
                className="block"
              >
                <div
                  className={cn(
                    "group relative flex w-full items-center rounded-2xl border border-transparent py-1.5 px-0 transition-colors",
                    open ? "gap-3" : "justify-start",
                    open &&
                      (activeSlug === "" || activeSlug === "__hub__"
                        ? "border-[var(--acid)]/30 bg-[var(--acid)]/10"
                        : "hover:border-white/10 hover:bg-white/[0.04]")
                  )}
                >
                  <span
                    className={cn(
                      "relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-transparent transition-colors",
                      "bg-white/[0.03] text-foreground/65 group-hover:text-foreground",
                      !open && "group-hover:bg-white/[0.08] group-hover:border-white/15"
                    )}
                  >
                    <Home className="h-4 w-4" />
                  </span>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        key="hub-text"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -6 }}
                        transition={{ duration: 0.22, delay: 0.04 }}
                        className="min-w-0 flex-1"
                      >
                        <p className="truncate text-sm text-foreground">
                          {t("sidebar.dashboard")}
                        </p>
                        <p className="truncate text-[11px] text-foreground/55">
                          {t("sidebar.dashboard.tagline")}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.span
                        key="hub-chev"
                        initial={{ opacity: 0, x: -4 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -4 }}
                        className="shrink-0 text-foreground/30 group-hover:text-foreground/55 group-hover:translate-x-0.5 transition-all"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </Link>
            </li>
          )}
          {/* Divider between Dashboard entry and the tools. Same
              visibility rule: only when expanded in select mode. */}
          {mode === "select" && open && (
            <li
              aria-hidden
              className="my-1 mx-1 h-px shrink-0 bg-white/8"
            />
          )}
          {TOOLS.map((tool, index) => {
            const Icon = tool.icon;
            const isActive = activeSlug === tool.slug;
            const isStub = tool.status === "stub";
            const inner = (
              <div
                className={cn(
                  "group relative flex w-full items-center rounded-2xl border border-transparent py-1.5 px-0 transition-colors",
                  open ? "gap-3" : "justify-start",
                  // Row-level highlight ONLY when expanded — when collapsed
                  // the highlight lives on the icon circle so it doesn't
                  // bleed into empty space around it.
                  open &&
                    (isActive
                      ? "border-[var(--acid)]/30 bg-[var(--acid)]/10"
                      : "hover:border-white/10 hover:bg-white/[0.04]")
                )}
              >
                <span
                  className={cn(
                    "relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-transparent transition-colors",
                    isActive
                      ? "bg-[var(--acid)]/20 text-foreground"
                      : "bg-white/[0.03] text-foreground/65 group-hover:text-foreground",
                    // When collapsed the circle is the entire interactive
                    // surface — give it a stronger highlight on hover and
                    // a glowing ring when active, so the visual aligns
                    // with the rail width.
                    !open &&
                      (isActive
                        ? "border-[var(--acid)]/45 shadow-[0_0_0_4px_rgba(214,255,55,0.08)]"
                        : "group-hover:bg-white/[0.08] group-hover:border-white/15")
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {/* Stub indicator dot — only visible while collapsed */}
                  <AnimatePresence initial={false}>
                    {!open && isStub && (
                      <motion.span
                        key="dot"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className="absolute right-0 top-0 h-1.5 w-1.5 rounded-full bg-amber-300/85"
                      />
                    )}
                  </AnimatePresence>
                </span>

                {/* Text column — only renders when expanded so width
                    transition stays smooth (no layout shift fights). */}
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      key="text"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -6 }}
                      transition={{
                        duration: 0.22,
                        delay: 0.04 + index * 0.02,
                      }}
                      className="min-w-0 flex-1"
                    >
                      <p className="flex items-center gap-1.5 truncate text-sm text-foreground">
                        <span className="truncate">{t(tool.nameKey)}</span>
                        {isStub && (
                          <span className="shrink-0 rounded-full border border-amber-300/30 bg-amber-300/10 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.16em] text-amber-200">
                            {t("tool.status.stub")}
                          </span>
                        )}
                      </p>
                      <p className="truncate text-[11px] text-foreground/55">
                        {t(tool.taglineKey)}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.span
                      key="chev"
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -4 }}
                      className="shrink-0 text-foreground/30 group-hover:text-foreground/55 group-hover:translate-x-0.5 transition-all"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            );

            // Tooltip when collapsed (so the icon-only rail still tells
            // the user what each tool is on hover).
            const ariaLabel = `${t(tool.nameKey)} — ${t(tool.taglineKey)}`;

            return (
              <li key={tool.id}>
                {mode === "link" ? (
                  <Link
                    href={toolHref(tool.slug)}
                    aria-label={ariaLabel}
                    title={open ? undefined : ariaLabel}
                    className="block"
                  >
                    {inner}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSelect(tool.slug)}
                    aria-label={ariaLabel}
                    title={open ? undefined : ariaLabel}
                    className="block w-full text-left"
                  >
                    {inner}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </motion.aside>

      {/* Mobile: full-width bottom pill — 5×2 grid of tool icons that
          stretch edge to edge so the touch targets stay generous,
          plus an "expand" button that opens a bottom sheet with
          names + taglines. Page wrappers reserve `pb-24 md:pb-0` so
          the last bit of content never hides behind it. */}
      <nav
        aria-label={t("sidebar.label")}
        className={cn(
          "fixed inset-x-3 bottom-3 z-40 md:hidden",
          "rounded-3xl border border-white/8 bg-[var(--ink-0)]/70 backdrop-blur-xl backdrop-saturate-150",
          "shadow-[0_20px_60px_-30px_rgba(0,0,0,0.7)]"
        )}
      >
        <div className="flex items-stretch gap-1.5 p-1.5">
          <ul className="grid flex-1 min-w-0 grid-cols-5 gap-1">
            {TOOLS.map((tool) => {
              const Icon = tool.icon;
              const isActive = activeSlug === tool.slug;
              const isStub = tool.status === "stub";
              const ariaLabel = `${t(tool.nameKey)} — ${t(tool.taglineKey)}`;
              const inner = (
                <span
                  className={cn(
                    "relative flex h-11 w-full items-center justify-center rounded-xl border border-transparent transition-colors",
                    isActive
                      ? "bg-[var(--acid)]/20 text-foreground border-[var(--acid)]/45 shadow-[0_0_0_3px_rgba(214,255,55,0.08)]"
                      : "bg-white/[0.03] text-foreground/65 hover:bg-white/[0.08] hover:border-white/15 hover:text-foreground"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {!isActive && isStub && (
                    <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-amber-300/85" />
                  )}
                </span>
              );
              return (
                <li key={tool.id} className="min-w-0">
                  {mode === "link" ? (
                    <Link
                      href={toolHref(tool.slug)}
                      aria-label={ariaLabel}
                      title={ariaLabel}
                      className="block"
                    >
                      {inner}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleSelect(tool.slug)}
                      aria-label={ariaLabel}
                      title={ariaLabel}
                      className="block w-full"
                    >
                      {inner}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Vertical separator + expand button spanning both rows. */}
          <div className="w-px self-stretch bg-white/10" />
          <button
            type="button"
            onClick={() => setMobileSheet(true)}
            aria-label={t("sidebar.expand")}
            className={cn(
              "inline-flex w-11 shrink-0 items-center justify-center self-stretch rounded-xl",
              "bg-white/[0.03] text-foreground/65 hover:bg-white/[0.08] hover:text-foreground transition-colors"
            )}
          >
            <ChevronUp className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Mobile bottom sheet — opens when the expand button is tapped.
          Full-screen on mobile so the long tool list breathes. Slides
          up from the bottom edge. */}
      <AnimatePresence>
        {mobileSheet && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className={cn(
              "fixed inset-0 z-[60] flex flex-col md:hidden",
              "bg-[var(--ink-1)]/95 backdrop-blur-2xl"
            )}
          >
            <div className="flex items-center justify-between px-5 py-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                {t("sidebar.label")}
              </span>
              <button
                type="button"
                onClick={() => setMobileSheet(false)}
                aria-label={t("sidebar.collapse")}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground/55 hover:bg-white/5 hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mx-5 h-px bg-white/8" />
            <ul className="flex-1 overflow-y-auto p-3">
                {/* Dashboard / Hub entry — only inside the dashboard's
                    embedded sidebar (mode="select"). Links to plain
                    /dashboard so the user can pop back to the hub. */}
                {mode === "select" && (
                  <>
                    <li>
                      <Link
                        href="/dashboard"
                        onClick={() => setMobileSheet(false)}
                        className="block"
                      >
                        <div className="group flex items-center gap-3 rounded-2xl border border-transparent px-2.5 py-2 transition-colors hover:border-white/10 hover:bg-white/[0.04]">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-foreground/65">
                            <Home className="h-4 w-4" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm text-foreground">
                              {t("sidebar.dashboard")}
                            </p>
                            <p className="truncate text-xs text-foreground/55">
                              {t("sidebar.dashboard.tagline")}
                            </p>
                          </div>
                          <ChevronRight className="h-4 w-4 text-foreground/35" />
                        </div>
                      </Link>
                    </li>
                    <li
                      aria-hidden
                      className="my-2 mx-3 h-px shrink-0 bg-white/8"
                    />
                  </>
                )}
                {TOOLS.map((tool) => {
                  const Icon = tool.icon;
                  const isActive = activeSlug === tool.slug;
                  const isStub = tool.status === "stub";
                  const row = (
                    <div
                      className={cn(
                        "group flex items-center gap-3 rounded-2xl border border-transparent px-2.5 py-2 transition-colors",
                        isActive
                          ? "border-[var(--acid)]/30 bg-[var(--acid)]/10"
                          : "hover:border-white/10 hover:bg-white/[0.04]"
                      )}
                    >
                      <span
                        className={cn(
                          "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                          isActive
                            ? "bg-[var(--acid)]/20 text-foreground"
                            : "bg-white/[0.04] text-foreground/65"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="flex items-center gap-1.5 text-sm text-foreground">
                          <span className="truncate">{t(tool.nameKey)}</span>
                          {isStub && (
                            <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-amber-200">
                              {t("tool.status.stub")}
                            </span>
                          )}
                        </p>
                        <p className="truncate text-xs text-foreground/55">
                          {t(tool.taglineKey)}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-foreground/35" />
                    </div>
                  );
                  return (
                    <li key={tool.id}>
                      {mode === "link" ? (
                        <Link
                          href={toolHref(tool.slug)}
                          onClick={() => setMobileSheet(false)}
                          className="block"
                        >
                          {row}
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            handleSelect(tool.slug);
                            setMobileSheet(false);
                          }}
                          className="block w-full text-left"
                        >
                          {row}
                        </button>
                      )}
                    </li>
                  );
                })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
