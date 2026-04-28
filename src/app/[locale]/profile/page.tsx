/**
 * Profile page (/profile)
 *
 * Authenticated. Shows account info, change-password form, language
 * preference and danger zone (delete account).
 */
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PageShell } from "@/components/page/shell";
import { PageHero } from "@/components/page/page-hero";
import { getCurrentUser } from "@/lib/auth/current-user";
import { getServerT } from "@/lib/i18n/server";
import { isLocale, type Locale } from "@/lib/i18n/locales";
import { ProfileForm } from "./profile-form";

export const metadata: Metadata = {
  title: "Profile",
  description: "Your Hubly account, password and language preference.",
  alternates: { canonical: "/profile" },
  robots: { index: false, follow: false },
};

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/sign-in");
  const t = await getServerT();
  const preferredLocale: Locale = isLocale(user.locale) ? user.locale : "en";

  return (
    <PageShell>
      <PageHero
        number="P · 00"
        eyebrow={t("profile.eyebrow")}
        title={
          <>
            {t("profile.title").replace(/\.$/, "")}
            <span className="display italic text-foreground/95">.</span>
          </>
        }
        subtitle={t("profile.subtitle")}
      />
      <section className="px-4 pb-24">
        <div className="mx-auto max-w-6xl">
          <ProfileForm
            initialName={user.name}
            email={user.email}
            createdAt={user.createdAt}
            emailVerified={Boolean(user.emailVerifiedAt)}
            preferredLocale={preferredLocale}
          />
        </div>
      </section>
    </PageShell>
  );
}
