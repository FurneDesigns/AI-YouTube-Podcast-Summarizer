/**
 * LockedDashboard
 *
 * Shown in place of the real dashboard while the user's email is
 * unverified. Makes it unmistakably clear the account is on hold.
 *
 * Marked `"use client"` because it consumes `useT()` for translations
 * and is rendered inside a server component (DashboardPage). Without
 * the directive Next.js tries to evaluate the hook in the server
 * pipeline and throws "useT is on the client" at signup time when
 * the unverified user lands on /dashboard.
 *
 * Inputs: name, email.
 * Outputs: <section>.
 *
 * Dependencies: lucide-react, ResendButton.
 */
"use client";

import { Lock, Inbox, MailCheck, MousePointerClick } from "lucide-react";
import { ResendButton } from "@/app/[locale]/verify/resend-button";
import { useT } from "@/lib/i18n/provider";

const STEPS = [
  { icon: Inbox, n: "01", titleKey: "locked.steps.s1.title", bodyKey: "locked.steps.s1.body" },
  { icon: MousePointerClick, n: "02", titleKey: "locked.steps.s2.title", bodyKey: "locked.steps.s2.body" },
  { icon: MailCheck, n: "03", titleKey: "locked.steps.s3.title", bodyKey: "locked.steps.s3.body" },
] as const;

export function LockedDashboard({
  name,
  email,
}: {
  name: string;
  email: string;
}) {
  const t = useT();
  const firstName = name.split(" ")[0] || "there";
  return (
    <section className="px-4 pt-12 pb-24 md:pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[36px] border border-[var(--acid)]/25 bg-[linear-gradient(180deg,rgba(214,255,55,0.05),rgba(255,255,255,0.015))] p-8 md:p-14">
          <span
            aria-hidden
            className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(214,255,55,0.18),transparent_70%)] blur-2xl"
          />

          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--acid)]/40 bg-[var(--acid)]/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--acid)]">
                <Lock className="h-3 w-3" />
                {t("locked.eyebrow")}
              </span>

              <h1 className="mt-5 text-balance text-[40px] leading-[1.04] tracking-tight md:text-[58px] font-medium">
                {t("locked.title.prefix")}{" "}
                <span className="display italic text-foreground/95">
                  {firstName}
                </span>
                .
              </h1>

              <p className="mt-5 max-w-xl text-foreground/70 md:text-lg">
                {t("locked.body")}
              </p>

              <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45">
                    {t("locked.sent_to")}
                  </span>
                  <span className="font-medium text-foreground">{email}</span>
                </span>
                <ResendButton variant="acid" size="md" />
              </div>

              <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45">
                {t("locked.note")}
              </p>
            </div>

            {/* Steps */}
            <ol className="relative space-y-3">
              {STEPS.map((s) => {
                const Icon = s.icon;
                return (
                  <li
                    key={s.n}
                    className="flex items-start gap-4 rounded-2xl border border-white/8 bg-white/[0.025] p-4 md:p-5"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(135deg,var(--brand-1),var(--brand-3))] text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/45">
                        {s.n}
                      </p>
                      <p className="mt-1 text-base font-medium tracking-tight">
                        {t(s.titleKey)}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-foreground/65">
                        {t(s.bodyKey)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
