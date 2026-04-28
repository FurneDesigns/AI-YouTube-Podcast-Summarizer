/**
 * CTA banner above the footer
 *
 * Editorial split layout: huge mixed-style headline left, big acid CTA
 * right, animated colour-shifting wash background. The primary CTA is
 * auth-aware — anonymous visitors land on /sign-up, signed-in users go
 * straight to /dashboard.
 *
 * Inputs: none.
 * Outputs: <section>.
 *
 * Dependencies: lucide-react, ui button, locale-link, server i18n,
 *               current-user.
 */
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LocaleLink } from "@/components/i18n/locale-link";
import { getServerT } from "@/lib/i18n/server";
import { getCurrentUser } from "@/lib/auth/current-user";

export async function CtaBanner() {
  const t = await getServerT();
  const user = await getCurrentUser();
  const startHref = user ? "/dashboard" : "/sign-up";
  const startLabel = user ? t("cta.button_logged") : t("cta.button");
  return (
    <section className="relative px-4 py-20">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] border border-white/8">
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0 opacity-95"
            style={{
              background:
                "linear-gradient(115deg, var(--brand-1), var(--brand-2) 35%, var(--brand-3) 70%, var(--brand-4))",
              backgroundSize: "220% 220%",
              animation: "gradient-shift 14s ease-in-out infinite",
            }}
          />
          <div className="absolute inset-0 bg-[var(--ink-0)]/35" />
          <span className="noise" />
        </div>

        <div className="relative z-10 grid gap-8 p-8 md:grid-cols-[1.4fr_1fr] md:items-end md:p-14">
          <div>
            <span className="eyebrow text-white/70 before:bg-white/40">
              <span>{t("cta.eyebrow")}</span>
            </span>
            <h2 className="mt-5 text-balance text-[44px] leading-[1.05] tracking-tight text-white md:text-6xl">
              <span>{t("cta.title.a")}</span>{" "}
              <span className="display italic">{t("cta.title.b")}</span>{" "}
              <span className="mark mark--cream">
                <span>{t("cta.title.c")}</span>
              </span>
            </h2>
            <p className="mt-4 max-w-lg text-white/80 md:text-lg">
              {t("cta.body")}
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <LocaleLink href={startHref}>
              <Button variant="acid" size="lg">
                <Sparkles className="h-4 w-4" />
                {startLabel}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </LocaleLink>
            <LocaleLink
              href="/pricing"
              className="text-sm text-white/75 hover:text-white underline-offset-4 hover:underline"
            >
              {t("nav.pricing")} →
            </LocaleLink>
          </div>
        </div>
      </div>
    </section>
  );
}
