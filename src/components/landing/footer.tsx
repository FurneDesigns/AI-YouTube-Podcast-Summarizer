/**
 * Footer — editorial
 *
 * Responsive multi-column layout:
 *   - mobile (default): single column, every section stacks
 *   - sm+: tools list moves to 2-up internal grid, hub/legal split
 *   - lg+: classic 3-column desktop layout
 *
 * Reserves the floating-rail gutter on md+, and extra bottom space
 * on mobile so the fixed bottom toolbar (mobile sidebar) never
 * obscures the copyright row.
 *
 * Inputs: none.
 * Outputs: <footer>.
 *
 * Dependencies: locale-link, tools registry, i18n.
 */
"use client";

import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { TOOLS } from "@/lib/tools/registry";
import { useT } from "@/lib/i18n/provider";

export function Footer() {
  const t = useT();
  return (
    <footer
      className={
        "relative border-t border-white/5 px-4 pt-12 md:pt-16 " +
        // Extra bottom space on mobile so the fixed bottom toolbar
        // (the mobile sidebar pill) never crops the copyright row.
        // md+ uses normal padding because the sidebar is on the side.
        "pb-32 md:pb-10 " +
        // Match the sidebar gutter on md+ so the rail never overlaps.
        "md:pl-[76px] lg:pl-[92px]"
      }
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_2fr_1fr] lg:gap-10">
          {/* Brand block — full width on mobile, normal on lg. */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center">
              <span className="display text-[26px] italic leading-none">
                {t("brand.name")}
                <span className="font-bold not-italic text-[var(--acid)]">.</span>
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm text-foreground/55">
              {t("brand.tagline")}.
            </p>
            <p className="mt-6 hidden font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/40 lg:block">
              {t("footer.copyright")}
            </p>
          </div>

          {/* All AI tools — single column on phones, two-up on sm+. */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/40">
              {t("footer.col.tools")}
            </p>
            <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
              {TOOLS.map((tool) => (
                <li key={tool.id} className="min-w-0">
                  <Link
                    href={`/ai-tools/${tool.slug}`}
                    className="group inline-flex items-start gap-1.5 text-foreground/70 hover:text-foreground"
                  >
                    <span className="break-words">{t(tool.nameKey)}</span>
                    {tool.status === "stub" && (
                      <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300/85" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hub + Legal — side by side on mobile/sm, stacked on lg. */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:col-span-2 lg:col-span-1 lg:grid-cols-1 lg:gap-y-8">
            <FooterCol
              label={t("footer.col.product")}
              links={[
                { href: "/ai-tools", label: t("nav.tools") },
                { href: "/pricing", label: t("nav.pricing") },
                { href: "/docs", label: t("nav.docs") },
                { href: "/faqs", label: t("nav.faqs") },
                { href: "/contact", label: t("footer.links.contact") },
              ]}
            />
            <FooterCol
              label={t("footer.col.company")}
              links={[
                { href: "/privacy", label: t("footer.links.privacy") },
                { href: "/terms", label: t("footer.links.terms") },
              ]}
            />
          </div>
        </div>

        <div className="divider-dotted my-10" />

        <div className="flex flex-col items-start justify-between gap-3 text-xs text-foreground/45 md:flex-row md:items-center">
          <span className="font-mono uppercase tracking-[0.18em] lg:hidden">
            {t("footer.copyright")}
          </span>
          <span className="font-mono uppercase tracking-[0.18em] md:ml-auto">
            {t("footer.note")}
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  label,
  links,
}: {
  label: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div className="min-w-0">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/40">
        {label}
      </p>
      <ul className="mt-3 space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className="text-foreground/70 hover:text-foreground"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
