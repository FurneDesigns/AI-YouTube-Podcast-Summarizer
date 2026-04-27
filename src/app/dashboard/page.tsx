/**
 * Dashboard page (/dashboard)
 *
 * Authenticated-only. Shows:
 *  - account row + plan
 *  - usage bar
 *  - quick stats (summaries · minutes · saved)
 *  - recent summary history (links + thumbnails)
 *
 * Inputs: none (reads session).
 * Outputs: <main>.
 *
 * Dependencies: lib/auth, lib/db/store, page primitives, ui primitives.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Sparkles, Crown } from "lucide-react";
import { PageShell } from "@/components/page/shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UsageBar } from "@/components/account/usage-bar";
import { LockedDashboard } from "@/components/account/locked-dashboard";
import { WelcomeModal } from "@/components/account/welcome-modal";
import { VerifiedModal } from "@/components/account/verified-modal";
import { getCurrentUser } from "@/lib/auth/current-user";
import { getUsageSnapshot } from "@/lib/auth/usage";
import { listSummaries } from "@/lib/db/store";
import { formatDuration } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your Scripty usage, plan and summary history.",
  alternates: { canonical: "/dashboard" },
  robots: { index: false, follow: false },
};

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/sign-in");

  // Account is locked until the email is verified.
  if (!user.emailVerifiedAt) {
    return (
      <PageShell>
        <WelcomeModal name={user.name} email={user.email} />
        <LockedDashboard name={user.name} email={user.email} />
      </PageShell>
    );
  }

  const [snapshot, summaries] = await Promise.all([
    getUsageSnapshot(user.id),
    listSummaries(user.id),
  ]);

  const totalSeconds = summaries.reduce(
    (acc, s) => acc + (s.meta.durationSeconds ?? 0),
    0
  );

  return (
    <PageShell>
      <WelcomeModal name={user.name} email={user.email} />
      <VerifiedModal name={user.name} />
      <section className="px-4 pt-12 pb-10 md:pt-16">
        <div className="mx-auto max-w-7xl">
          <span className="eyebrow">
            <span className="text-foreground/65">D · 01</span>
            <span>Dashboard</span>
          </span>
          <div className="mt-5 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h1 className="text-balance text-[40px] leading-[1.04] tracking-tight md:text-[56px] font-medium">
                Hey{" "}
                <span className="display italic text-foreground/95">
                  {user.name.split(" ")[0]}
                </span>
                .
              </h1>
              <p className="mt-3 text-foreground/65">
                Here’s your account, your plan, and everything you’ve summarized.
              </p>
            </div>
            <Link href="/">
              <Button variant="acid" size="md">
                <Sparkles className="h-4 w-4" />
                New summary
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick stats + plan */}
      <section className="px-4 pb-10">
        <div className="mx-auto grid max-w-7xl gap-3 lg:grid-cols-[1.1fr_1fr]">
          {/* Plan card */}
          <div className="relative overflow-hidden rounded-3xl border border-white/8 bg-white/[0.025] p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                  Current plan
                </span>
                <div className="mt-3 flex items-baseline gap-3">
                  <h2 className="text-3xl font-medium tracking-tight md:text-4xl">
                    <span className="gradient-text-static">{snapshot.plan.name}</span>
                  </h2>
                  {snapshot.plan.id !== "business" && (
                    <Badge variant="soft">
                      <Crown className="h-3 w-3 text-[var(--acid)]" />
                      {snapshot.plan.scope === "total" ? "Lifetime" : "Monthly"}
                    </Badge>
                  )}
                </div>
                <p className="mt-2 text-sm text-foreground/65">
                  {snapshot.plan.id === "free"
                    ? "Free tier · 2 hours of summarization total"
                    : `€${snapshot.plan.monthlyEur} / month · ${formatDuration(
                        snapshot.plan.allowanceSeconds
                      )} of summarization`}
                </p>
              </div>
              <Link href="/pricing">
                <Button variant="secondary" size="sm">
                  {snapshot.plan.id === "business" ? "Manage" : "Upgrade"}
                </Button>
              </Link>
            </div>
            <div className="mt-6">
              <UsageBar
                usedSeconds={snapshot.usedSeconds}
                allowanceSeconds={snapshot.plan.allowanceSeconds}
                scope={snapshot.plan.scope}
                compact
              />
            </div>
          </div>

          {/* Stats */}
          <ul className="grid grid-cols-3 overflow-hidden rounded-3xl border border-white/8 bg-white/[0.02]">
            {[
              ["Summaries", String(summaries.length)],
              ["Minutes saved", String(Math.round(totalSeconds / 60))],
              ["Account", new Date(user.createdAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })],
            ].map(([label, value], i) => (
              <li
                key={label}
                className={
                  "p-6 " +
                  (i !== 0 ? "border-l border-white/5" : "")
                }
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                  {label}
                </p>
                <p className="mt-3 ticker-num text-3xl font-medium tracking-tight md:text-4xl">
                  <span className="gradient-text-static">{value}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* History */}
      <section className="px-4 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              D · 02 — History
            </span>
            <span className="h-px flex-1 bg-white/8" />
          </div>
          <h2 className="mt-5 text-3xl tracking-tight md:text-4xl">
            Your{" "}
            <span className="display italic text-foreground/95">summaries</span>.
          </h2>

          {summaries.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-dashed border-white/10 bg-white/[0.015] p-10 text-center">
              <p className="text-foreground/70">
                You haven’t saved any summaries yet.
              </p>
              <Link href="/" className="mt-5 inline-block">
                <Button variant="acid" size="md">
                  Try your first summary
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          ) : (
            <ul className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {summaries.map((s) => (
                <li
                  key={s.id}
                  className="group overflow-hidden rounded-3xl border border-white/8 bg-white/[0.025] transition-colors hover:border-white/20"
                >
                  <a
                    href={`https://www.youtube.com/watch?v=${s.meta.videoId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={s.meta.thumbnailUrl}
                      alt={s.meta.title}
                      className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </a>
                  <div className="p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45">
                      {new Date(s.createdAt).toLocaleDateString("en-US", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                      {s.meta.durationSeconds
                        ? ` · ${formatDuration(s.meta.durationSeconds)}`
                        : ""}
                    </p>
                    <h3 className="mt-2 line-clamp-2 text-base font-medium tracking-tight">
                      {s.summary.title || s.meta.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm text-foreground/65">
                      {s.summary.shortSummary}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </PageShell>
  );
}
