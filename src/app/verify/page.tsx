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
import { ArrowRight, CheckCircle2, Mail, XCircle } from "lucide-react";
import { PageShell } from "@/components/page/shell";
import { PageHero } from "@/components/page/page-hero";
import { Button } from "@/components/ui/button";
import { verifyVerificationToken } from "@/lib/auth/verification";
import { findUserById, markEmailVerified } from "@/lib/db/store";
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

  if (!payload) {
    return (
      <Result
        ok={false}
        title="That link isn’t valid."
        body="The link may have expired (links last 7 days) or been used before. Sign in to send yourself a fresh one."
      />
    );
  }

  const user = await findUserById(payload.uid);
  if (!user || user.email !== payload.email) {
    return (
      <Result
        ok={false}
        title="We couldn’t verify that email."
        body="This account no longer exists or its email has changed. Try signing in to refresh the link."
      />
    );
  }

  if (!user.emailVerifiedAt) {
    await markEmailVerified(user.id);
  }

  return (
    <Result
      ok
      title={
        <>
          Email{" "}
          <span className="display italic text-foreground/95">confirmed.</span>
        </>
      }
      body={`You're all set, ${user.name.split(" ")[0]}. Your two free hours of summarization are ready.`}
    />
  );
}

function Result({
  ok,
  title,
  body,
}: {
  ok: boolean;
  title: React.ReactNode;
  body: string;
}) {
  return (
    <PageShell>
      <PageHero
        number="A · 03"
        eyebrow={ok ? "Email verified" : "Verification"}
        title={title}
        subtitle={body}
      />
      <section className="px-4 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-xl rounded-3xl border border-white/8 bg-white/[0.025] p-8 text-center md:p-10">
            <span
              className={
                "inline-flex h-14 w-14 items-center justify-center rounded-full " +
                (ok
                  ? "bg-[var(--acid)]/15 text-[var(--acid)]"
                  : "bg-rose-500/15 text-rose-300")
              }
            >
              {ok ? (
                <CheckCircle2 className="h-7 w-7" />
              ) : (
                <XCircle className="h-7 w-7" />
              )}
            </span>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              {ok ? "All set" : "Try again"}
            </p>
            <div className="mt-6 flex flex-col items-center gap-3">
              {ok ? (
                <Link href="/dashboard">
                  <Button variant="acid" size="md">
                    Open dashboard
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              ) : (
                <>
                  <ResendButton />
                  <Link
                    href="/sign-in"
                    className="text-sm text-foreground/70 underline decoration-[var(--acid)]/60 underline-offset-4 hover:text-foreground"
                  >
                    <Mail className="mr-1 inline h-3.5 w-3.5" />
                    Sign in to retry
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
