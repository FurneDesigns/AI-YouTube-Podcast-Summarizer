/**
 * Footer — editorial
 *
 * Mono-tagged columns, dotted divider, copyright + legal links.
 *
 * Inputs: none.
 * Outputs: <footer>.
 *
 * Dependencies: lucide-react, i18n.
 */
"use client";

import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { BrainCircuit } from "lucide-react";
import { useT } from "@/lib/i18n/provider";

export function Footer() {
  const t = useT();
  return (
    <footer className="relative border-t border-white/5 px-4 pb-10 pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--brand-1),var(--brand-3))] text-white">
                <BrainCircuit className="h-3.5 w-3.5" />
              </span>
              <span className="display text-[22px] italic leading-none">
                {t("brand.name")}
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm text-foreground/55">
              {t("brand.tagline")}.
            </p>
          </div>

          <FooterCol
            label={t("footer.col.product")}
            links={[
              { href: "/product", label: t("nav.product") },
              { href: "/pricing", label: t("nav.pricing") },
              { href: "/docs", label: t("nav.docs") },
            ]}
          />
          <FooterCol
            label={t("footer.col.company")}
            links={[
              { href: "/contact", label: t("footer.links.contact") },
              { href: "/privacy", label: t("footer.links.privacy") },
              { href: "/terms", label: t("footer.links.terms") },
            ]}
          />
          <FooterCol
            label={t("footer.col.resources")}
            links={[
              { href: "/llms.txt", label: "llms.txt" },
              { href: "/ai-profile.json", label: "ai-profile.json" },
              { href: "/sitemap.xml", label: "sitemap" },
            ]}
          />
        </div>

        <div className="divider-dotted my-10" />

        <div className="flex flex-col items-start justify-between gap-3 text-xs text-foreground/45 md:flex-row md:items-center">
          <span className="font-mono uppercase tracking-[0.18em]">
            {t("footer.copyright")}
          </span>
          <span className="font-mono uppercase tracking-[0.18em]">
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
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/40">
        {label}
      </p>
      <ul className="mt-3 space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="text-foreground/70 hover:text-foreground">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
