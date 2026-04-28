/**
 * LanguageSelector (client)
 *
 * Compact dropdown for switching the interface language. Calls
 * setLocaleAction which writes the cookie and revalidates the layout
 * so every server component (and every consumer of useT) re-renders
 * with translated copy.
 *
 * Inputs: optional className for size adjustments.
 * Outputs: <div>.
 */
"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Globe } from "lucide-react";
import { setLocaleAction } from "@/app/actions/locale";
import { useLocale, useT } from "@/lib/i18n/provider";
import { SUPPORTED_LOCALES, type Locale } from "@/lib/i18n/locales";
import { swapLocale } from "@/lib/i18n/path";
import { cn } from "@/lib/utils";

interface Props {
  variant?: "nav" | "block";
  className?: string;
}

const FLAG: Record<Locale, string> = {
  en: "EN",
  es: "ES",
  fr: "FR",
  de: "DE",
  it: "IT",
  pt: "PT",
  nl: "NL",
  ja: "JA",
  zh: "ZH",
  ko: "KO",
  ar: "AR",
  ru: "RU",
};

export function LanguageSelector({ variant = "nav", className }: Props) {
  const t = useT();
  const locale = useLocale();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onDocClick(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function pick(next: Locale) {
    setOpen(false);
    if (next === locale) return;
    const qs = searchParams?.toString() ?? "";
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    const swapped = swapLocale(pathname || "/", next);
    const target = `${swapped}${qs ? `?${qs}` : ""}${hash}`;
    const currentFull = `${pathname || "/"}${qs ? `?${qs}` : ""}${hash}`;
    // Hard navigation: guarantees the Set-Cookie from setLocaleAction
    // is applied by the browser before the next request fires, and
    // sidesteps any RSC-cache reuse from the previous locale.
    startTransition(async () => {
      await setLocaleAction(next, currentFull);
      window.location.assign(target);
    });
  }

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t("nav.language")}
        aria-haspopup="menu"
        aria-expanded={open}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] text-foreground/75 transition-colors hover:border-white/25 hover:text-foreground",
          variant === "nav" ? "h-9 px-3 text-xs" : "h-10 px-4 text-sm"
        )}
      >
        <Globe className="h-3.5 w-3.5" />
        <span className="font-mono uppercase tracking-[0.16em]">
          {FLAG[locale]}
        </span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform",
            open && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full z-50 mt-2 w-48 max-h-[60vh] origin-top-right overflow-y-auto overflow-x-hidden rounded-2xl border border-white/10 bg-[var(--ink-1)]/95 backdrop-blur-xl shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)]"
          >
            <p className="border-b border-white/8 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              {t("nav.language")}
            </p>
            <ul>
              {SUPPORTED_LOCALES.map((code) => (
                <li key={code}>
                  <button
                    type="button"
                    onClick={() => pick(code)}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-foreground/85 transition-colors hover:bg-white/5"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/55 w-5">
                      {FLAG[code]}
                    </span>
                    <span className="flex-1">{t(`language.${code}`)}</span>
                    {locale === code && (
                      <Check className="h-3.5 w-3.5 text-[var(--acid)]" />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
