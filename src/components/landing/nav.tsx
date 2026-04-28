/**
 * Top navigation — editorial style
 *
 * Brand mark left · centered links with monospace separators · version tag +
 * primary CTA right. Becomes a glass pill once you scroll. Receives an
 * optional `account` prop populated by the parent server component when a
 * user is signed in.
 *
 * Inputs: optional account = { name, email }.
 * Outputs: <header>.
 *
 * Dependencies: framer-motion, lucide-react, ui primitives, account menu.
 */
"use client";

import { useEffect, useState } from "react";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { Button } from "@/components/ui/button";
import { AccountMenu } from "@/components/account/account-menu";
import { LanguageSelector } from "@/components/landing/language-selector";
import { useT } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

const VERSION_TAG = "v1.0 · April 2026";

interface NavProps {
  account?: { name: string; email: string } | null;
}

export function Nav({ account }: NavProps = {}) {
  const t = useT();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="mx-auto flex max-w-7xl items-center px-4 py-3 md:px-6">
        <div
          className={cn(
            "flex flex-1 items-center gap-3 rounded-full px-3 py-2 md:px-4 transition-all duration-300",
            scrolled
              ? "border border-white/12 bg-[var(--ink-0)]/65 backdrop-blur-xl backdrop-saturate-150 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)]"
              : "border border-transparent bg-transparent"
          )}
        >
          <Link href="/" className="flex items-center gap-2 pr-2 tracking-tight">
            <span className="display text-[22px] italic leading-none">
              {t("brand.name")}
              <span className="font-bold not-italic text-[var(--acid)]">.</span>
            </span>
            <span className="ml-1 hidden font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/40 md:inline">
              ◦ Beta
            </span>
          </Link>

          <nav className="ml-auto hidden items-center gap-0.5 font-mono text-[12px] uppercase tracking-[0.16em] md:flex">
            <Link href="/ai-tools" className="rounded-full px-3 py-1.5 text-foreground/60 hover:text-foreground hover:bg-white/5">
              {t("nav.tools")}
            </Link>
            <span className="text-foreground/20">/</span>
            <Link href="/pricing" className="rounded-full px-3 py-1.5 text-foreground/60 hover:text-foreground hover:bg-white/5">
              {t("nav.pricing")}
            </Link>
            <span className="text-foreground/20">/</span>
            <Link href="/docs" className="rounded-full px-3 py-1.5 text-foreground/60 hover:text-foreground hover:bg-white/5">
              {t("nav.docs")}
            </Link>
          </nav>

          <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/40 lg:inline">
            {VERSION_TAG}
          </span>

          <div className="ml-auto flex items-center gap-2 md:ml-4">
            <LanguageSelector />
            {account ? (
              <AccountMenu name={account.name} email={account.email} />
            ) : (
              <>
                <Link href="/sign-in" className="hidden md:inline-flex">
                  <Button variant="ghost" size="sm">
                    {t("nav.signin")}
                  </Button>
                </Link>
                <Link href="/sign-up">
                  <Button variant="acid" size="sm">
                    {t("nav.cta")}
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
