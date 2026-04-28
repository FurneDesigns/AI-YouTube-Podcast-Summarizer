/**
 * AuthShell
 *
 * Editorial shell shared between sign-in and sign-up. Uses the existing
 * PageShell (Nav + Footer) and a centered card layout.
 *
 * Inputs: title, subtitle, footer (alt link), children (form).
 * Outputs: <main>.
 */
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { PageShell } from "@/components/page/shell";
import { getServerT } from "@/lib/i18n/server";

interface Props {
  number: string;
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  children: React.ReactNode;
  altPrompt: string;
  altLinkLabel: string;
  altHref: string;
}

export async function AuthShell({
  number,
  eyebrow,
  title,
  subtitle,
  children,
  altPrompt,
  altLinkLabel,
  altHref,
}: Props) {
  const t = await getServerT();
  return (
    <PageShell>
      <section className="px-4 pt-12 pb-24 md:pt-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
            {/* Left: editorial hero */}
            <div>
              <span className="eyebrow">
                <span className="text-foreground/65">{number}</span>
                <span>{eyebrow}</span>
              </span>
              <h1 className="mt-5 text-balance text-[40px] leading-[1.04] tracking-tight md:text-[60px] lg:text-[68px] font-medium">
                {title}
              </h1>
              <p className="mt-5 max-w-md text-foreground/65 md:text-lg">
                {subtitle}
              </p>

              <ul className="mt-10 space-y-2 font-mono text-[12px] uppercase tracking-[0.16em] text-foreground/55">
                <li>◦ {t("auth.shell.v1")}</li>
                <li>◦ {t("auth.shell.v2")}</li>
                <li>◦ {t("auth.shell.v3")}</li>
              </ul>
            </div>

            {/* Right: form card */}
            <div>
              <div className="rounded-3xl border border-white/8 bg-white/[0.025] p-7 md:p-9">
                {children}
              </div>
              <p className="mt-5 text-center text-sm text-foreground/55 md:text-left">
                {altPrompt}{" "}
                <Link
                  href={altHref}
                  className="text-foreground underline decoration-[var(--acid)]/60 underline-offset-4 hover:decoration-[var(--acid)]"
                >
                  {altLinkLabel}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
