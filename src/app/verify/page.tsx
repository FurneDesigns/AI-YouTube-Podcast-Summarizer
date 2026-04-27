/**
 * /verify
 *
 * Lands the email-confirmation magic link. Validates the HMAC token,
 * marks the user as verified, then renders a success / error state.
 *
 * Inputs: ?token query string.
 * Outputs: <main>.
 *
 * Dependencies: lib/auth/verification, lib/db/store, page primitives.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Mail, XCircle } from "lucide-react";
import { PageShell } from "@/components/page/shell";
import { PageHero } from "@/components/page/page-hero";
import { getCurrentUser } from "@/lib/auth/current-user";
import { verifyVerificationToken } from "@/lib/auth/verification";
import { findUserById, markEmailVerified } from "@/lib/db/store";
import { getServerT } from "@/lib/i18n/server";
import { ResendButton } from "./resend-button";

export const metadata: Metadata = {
  title: "Verify email",
  description: "Confirm your Scripty email.",
  alternates: { canonical: "/verify" },
  robots: { index: false, follow: false },
};

interface PageProps {
  searchParams: Promise<{ token?: string }>;
}

export default async function VerifyPage({ searchParams }: PageProps) {
  const { token } = await searchParams;
  const payload = verifyVerificationToken(token);
  const t = await getServerT();

  if (!payload) {
    return (
      <ErrorPage
        title={t("verify.error.invalid.title")}
        body={t("verify.error.invalid.body")}
      />
    );
  }

  const user = await findUserById(payload.uid);
  if (!user || user.email !== payload.email) {
    return (
      <ErrorPage
        title={t("verify.error.unknown.title")}
        body={t("verify.error.unknown.body")}
      />
    );
  }

  if (!user.emailVerifiedAt) {
    await markEmailVerified(user.id);
  }

  // Success — celebrate inside the dashboard via a modal, not on a
  // standalone page. If the user has an active session, hand them
  // straight to /dashboard?verified=1; otherwise nudge them to sign in.
  const session = await getCurrentUser();
  if (session) redirect("/dashboard?verified=1");
  redirect("/sign-in?verified=1");
}

async function ErrorPage({ title, body }: { title: string; body: string }) {
  const t = await getServerT();
  return (
    <PageShell>
      <PageHero
        number="A · 03"
        eyebrow={t("auth.signin.eyebrow")}
        title={title}
        subtitle={body}
      />
      <section className="px-4 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-xl rounded-3xl border border-white/8 bg-white/[0.025] p-8 text-center md:p-10">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-rose-500/15 text-rose-300">
              <XCircle className="h-7 w-7" />
            </span>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              {t("action.continue")}
            </p>
            <div className="mt-6 flex flex-col items-center gap-3">
              <ResendButton />
              <Link
                href="/sign-in"
                className="text-sm text-foreground/70 underline decoration-[var(--acid)]/60 underline-offset-4 hover:text-foreground"
              >
                <Mail className="mr-1 inline h-3.5 w-3.5" />
                {t("verify.signin_retry")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
