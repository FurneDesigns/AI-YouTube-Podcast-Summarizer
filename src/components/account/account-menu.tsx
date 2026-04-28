/**
 * AccountMenu (client)
 *
 * Compact avatar + dropdown shown in the nav for authenticated users.
 * Hovers reveal a panel with name/email, dashboard link and sign-out.
 *
 * Inputs: { name, email }.
 * Outputs: <div>.
 *
 * Dependencies: framer-motion, lucide-react, sign-in actions.
 */
"use client";

import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, LayoutDashboard, LogOut, UserRound } from "lucide-react";
import { signOutAction } from "@/app/[locale]/sign-in/actions";
import { useT } from "@/lib/i18n/provider";

export function AccountMenu({
  name,
  email,
}: {
  name: string;
  email: string;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const initials = name
    .split(/\s+/)
    .map((s) => s[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase() || email[0].toUpperCase();

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="inline-flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] pl-1 pr-3 text-sm transition-colors hover:border-white/25"
      >
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--brand-1),var(--brand-3))] text-[11px] font-medium text-white">
          {initials}
        </span>
        <span className="hidden md:inline text-foreground/85 font-medium tracking-tight">
          {name.split(" ")[0]}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-foreground/45 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-64 origin-top-right overflow-hidden rounded-2xl border border-white/10 bg-[var(--ink-1)]/95 backdrop-blur-xl shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)]"
          >
            <Link
              href="/profile"
              onClick={() => setOpen(false)}
              className="block border-b border-white/8 p-4 transition-colors hover:bg-white/5"
              aria-label={t("auth.profile")}
            >
              <p className="text-sm font-medium tracking-tight text-foreground">
                {name}
              </p>
              <p className="mt-0.5 truncate text-xs text-foreground/55">
                {email}
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--acid)]">
                <UserRound className="h-3 w-3" />
                {t("auth.profile")} →
              </p>
            </Link>
            <Link
              href="/dashboard"
              className="flex items-center gap-3 px-4 py-3 text-sm text-foreground/85 transition-colors hover:bg-white/5"
              onClick={() => setOpen(false)}
            >
              <LayoutDashboard className="h-4 w-4 text-foreground/55" />
              {t("auth.dashboard")}
            </Link>
            <form action={signOutAction}>
              <button
                type="submit"
                className="flex w-full items-center gap-3 px-4 py-3 text-sm text-foreground/85 transition-colors hover:bg-white/5"
              >
                <LogOut className="h-4 w-4 text-foreground/55" />
                {t("auth.signout")}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
