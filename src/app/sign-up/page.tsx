/**
 * Sign-up page (/sign-up)
 *
 * Editorial split layout: hero copy left, form card right.
 */
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/auth-shell";
import { SignUpForm } from "./sign-up-form";
import { getCurrentUser } from "@/lib/auth/current-user";
import { getServerT } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "Create account",
  description: "Create your Scripty account and get 2 hours of summaries on the house.",
  alternates: { canonical: "/sign-up" },
  robots: { index: false, follow: true },
};

export default async function SignUpPage() {
  if (await getCurrentUser()) redirect("/dashboard");
  const t = await getServerT();
  return (
    <AuthShell
      number="A · 02"
      eyebrow={t("auth.signup.eyebrow")}
      title={
        <>
          {t("auth.signup.title.make")}{" "}
          <span className="display italic text-foreground/95">
            {t("auth.signup.title.free")}
          </span>{" "}
          {t("auth.signup.title.account")}
        </>
      }
      subtitle={t("auth.signup.subtitle")}
      altPrompt={t("auth.signup.have_account")}
      altLinkLabel={t("auth.signup.signin")}
      altHref="/sign-in"
    >
      <SignUpForm />
    </AuthShell>
  );
}
