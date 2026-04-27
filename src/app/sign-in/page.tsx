/**
 * Sign-in page (/sign-in)
 *
 * Editorial split layout: hero copy left, form card right.
 *
 * Inputs: none.
 * Outputs: <main>.
 *
 * Dependencies: AuthShell, sign-in form, i18n.
 */
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/auth-shell";
import { SignInForm } from "./sign-in-form";
import { getCurrentUser } from "@/lib/auth/current-user";
import { getServerT } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your Scripty account.",
  alternates: { canonical: "/sign-in" },
  robots: { index: false, follow: true },
};

export default async function SignInPage() {
  if (await getCurrentUser()) redirect("/dashboard");
  const t = await getServerT();
  return (
    <AuthShell
      number="A · 01"
      eyebrow={t("auth.signin.eyebrow")}
      title={
        <>
          {t("auth.signin.title.welcome")}{" "}
          <span className="display italic text-foreground/95">
            {t("auth.signin.title.back")}
          </span>
        </>
      }
      subtitle={t("auth.signin.subtitle")}
      altPrompt={t("auth.signin.no_account")}
      altLinkLabel={t("auth.signin.create")}
      altHref="/sign-up"
    >
      <SignInForm />
    </AuthShell>
  );
}
