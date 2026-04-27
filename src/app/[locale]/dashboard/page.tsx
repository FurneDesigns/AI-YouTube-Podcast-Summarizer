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
import { ManageBillingButton } from "@/components/account/manage-billing-button";
import { UpgradeSuccessBanner } from "@/components/account/upgrade-success-banner";
import { SummarizerSection } from "@/components/landing/summarizer-section";
import { StartAttention } from "@/components/account/start-attention";
import { SummariesSection } from "@/components/dashboard/summaries-section";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { ToolStubBody } from "@/components/hub/tool-stub-page";
import { listProjects } from "@/lib/db/store";
import { getSubscription, listSummaries } from "@/lib/db/store";
import { getCurrentUser } from "@/lib/auth/current-user";
import { getUsageSnapshot } from "@/lib/auth/usage";
import { syncFromStripe, getBillingStatus } from "@/lib/stripe/sync";
import { getServerT } from "@/lib/i18n/server";
import { formatDuration, wordCount as countWords } from "@/lib/utils";
import { PLANS, type PlanId } from "@/types/account";
import { getToolBySlug } from "@/lib/tools/registry";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your Hubly usage, plan and summary history.",
  alternates: { canonical: "/dashboard" },
  robots: { index: false, follow: false },
};

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function DashboardPage({ searchParams }: PageProps) {
  const user = await getCurrentUser();
  if (!user) redirect("/sign-in");
  const t = await getServerT();

  // After a successful Stripe Checkout the user lands on /dashboard
  // ?upgrade=success. Reconcile the local subscription from Stripe before
  // rendering — covers the case where the webhook is slow or hasn't been
  // configured yet (so users always see the right plan post-payment).
  const sp = await searchParams;
  let prevPlanId: PlanId | null = null;
  if (sp.upgrade === "success") {
    // Capture the previous plan BEFORE syncing so we can hand it to
    // <UsageBar> as `prevAllowanceSeconds` for the grow-animation.
    const preSync = await getSubscription(user.id);
    prevPlanId = (preSync?.plan as PlanId | undefined) ?? "free";
    try {
      await syncFromStripe(user.id);
    } catch (err) {
      console.error("[dashboard] post-upgrade sync failed", err);
    }
  }

  // Account is locked until the email is verified.
  if (!user.emailVerifiedAt) {
    return (
      <PageShell>
        <WelcomeModal name={user.name} email={user.email} />
        <LockedDashboard name={user.name} email={user.email} />
      </PageShell>
    );
  }

  const [snapshot, summaries, subscription, projects] = await Promise.all([
    getUsageSnapshot(user.id),
    listSummaries(user.id),
    getSubscription(user.id),
    listProjects(user.id),
  ]);
  const isPaying = Boolean(subscription?.stripeCustomerId && snapshot.plan.id !== "free");
  // Live cancel-at-period-end / next-renewal info for the BillingModal.
  // Cheap (one Stripe API call) and only fires for paying users.
  const billingStatus = isPaying ? await getBillingStatus(user.id) : null;

  const totalSeconds = summaries.reduce(
    (acc, s) => acc + (s.meta.durationSeconds ?? 0),
    0
  );

  /* Time-saved estimate: assume the user reads the summary instead of
   * watching the full video. Summary reading time ≈ words / 230 wpm
   * across short + detailed + professional + per-section text.
   * Older saved summaries may be missing some of these fields, hence
   * the `?? ""` / `?? []` fallbacks. */
  const summaryReadingSeconds = summaries.reduce((acc, s) => {
    const ss = s.summary;
    const wc =
      countWords(ss.shortSummary ?? "") +
      countWords(ss.detailedSummary ?? "") +
      countWords(ss.professionalSummary ?? "") +
      (ss.keyTakeaways ?? []).reduce(
        (a, t) => a + countWords(t ?? ""),
        0
      ) +
      (ss.conclusions ?? []).reduce(
        (a, t) => a + countWords(t ?? ""),
        0
      );
    return acc + Math.round((wc / 230) * 60);
  }, 0);
  const savedSeconds = Math.max(0, totalSeconds - summaryReadingSeconds);

  /* Most-used source language across the saved history. */
  const langCounts = new Map<string, number>();
  summaries.forEach((s) => {
    const lang = s.summary.language ?? "en";
    langCounts.set(lang, (langCounts.get(lang) ?? 0) + 1);
  });
  const topLang =
    [...langCounts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;

  // Tool routing: ?tool={slug} swaps the D·02-onwards surface to that
  // tool. Default = the live YouTube summarizer. Unknown slugs fall
  // back too, so deeplinks never error.
  const toolParam = typeof sp.tool === "string" ? sp.tool : undefined;
  const activeTool =
    (toolParam && getToolBySlug(toolParam)?.slug) ?? "youtube-video-summarizer";
  const isYoutube = activeTool === "youtube-video-summarizer";
  const activeToolMeta = getToolBySlug(activeTool);

  return (
    <PageShell sidebar={false}>
      <DashboardSidebar activeSlug={activeTool} />
      <WelcomeModal name={user.name} email={user.email} />
      <VerifiedModal name={user.name} />
      <section className="px-4 pt-6">
        <UpgradeSuccessBanner />
      </section>
      <section className="px-4 pt-6 pb-10 md:pt-10">
        <div className="mx-auto max-w-6xl">
          <span className="eyebrow">
            <span className="text-foreground/65">D · 01</span>
            <span>{t("dashboard.eyebrow")}</span>
          </span>
          <div className="mt-5 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h1 className="text-balance text-[40px] leading-[1.04] tracking-tight md:text-[56px] font-medium">
                {t("dashboard.greeting.prefix")}{" "}
                <span className="display italic text-foreground/95">
                  {user.name.split(" ")[0]}
                </span>
                {t("dashboard.greeting.suffix")}
              </h1>
              <p className="mt-3 text-foreground/65">
                {t("dashboard.subtitle")}
              </p>
            </div>
            <a href="#start">
              <Button variant="acid" size="md">
                <Sparkles className="h-4 w-4" />
                {t("dashboard.cta.new")}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Quick stats + plan */}
      <section className="px-4 pb-10">
        <div className="mx-auto grid max-w-6xl gap-3 lg:grid-cols-[1.1fr_1fr]">
          {/* Plan card */}
          <div className="relative overflow-hidden rounded-3xl border border-white/8 bg-white/[0.025] p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                  {t("dashboard.plan.eyebrow")}
                </span>
                <div className="mt-3 flex items-baseline gap-3">
                  <h2 className="text-3xl font-medium tracking-tight md:text-4xl">
                    <span className="gradient-text-static">{snapshot.plan.name}</span>
                  </h2>
                  {snapshot.plan.id !== "business" && (
                    <Badge variant="soft">
                      <Crown className="h-3 w-3 text-[var(--acid)]" />
                      {snapshot.plan.scope === "total"
                        ? t("dashboard.plan.scope.total")
                        : t("dashboard.plan.scope.monthly")}
                    </Badge>
                  )}
                </div>
                <p className="mt-2 text-sm text-foreground/65">
                  {snapshot.plan.id === "free"
                    ? t("dashboard.plan.free_desc")
                    : `€${snapshot.plan.monthlyEur} / ${t("pricing.toggle.monthly").toLowerCase()} · ${formatDuration(
                        snapshot.plan.allowanceSeconds
                      )}`}
                </p>
              </div>
              {isPaying ? (
                <ManageBillingButton
                  usage={{
                    usedSeconds: snapshot.usedSeconds,
                    allowanceSeconds: snapshot.plan.allowanceSeconds,
                    plan: snapshot.plan.id,
                  }}
                  billingStatus={billingStatus}
                />
              ) : (
                <Link href="/pricing">
                  <Button variant="secondary" size="sm">
                    {t("dashboard.plan.cta.upgrade")}
                  </Button>
                </Link>
              )}
            </div>
            <div className="mt-6">
              <UsageBar
                usedSeconds={snapshot.usedSeconds}
                allowanceSeconds={snapshot.plan.allowanceSeconds}
                scope={snapshot.plan.scope}
                compact
                prevAllowanceSeconds={
                  prevPlanId &&
                  PLANS[prevPlanId].allowanceSeconds !==
                    snapshot.plan.allowanceSeconds
                    ? PLANS[prevPlanId].allowanceSeconds
                    : undefined
                }
              />
            </div>
          </div>

          {/* Stats — 2x2 grid that scales to 4 columns at lg+. */}
          <ul className="grid grid-cols-2 overflow-hidden rounded-3xl border border-white/8 bg-white/[0.02] lg:grid-cols-2">
            {[
              {
                label: t("dashboard.stats.summaries"),
                value: String(summaries.length),
                hint:
                  summaries.length > 0
                    ? t("dashboard.stats.summaries.hint")
                    : t("dashboard.stats.summaries.hint.empty"),
              },
              {
                label: t("dashboard.stats.video_processed"),
                value:
                  totalSeconds > 0 ? formatDuration(totalSeconds) : "0:00",
                hint:
                  summaries.length > 0
                    ? `${Math.round(totalSeconds / 60)} ${t(
                        "dashboard.stats.minutes_short"
                      )}`
                    : t("dashboard.stats.video_processed.hint.empty"),
              },
              {
                label: t("dashboard.stats.time_saved"),
                value:
                  savedSeconds > 0 ? formatDuration(savedSeconds) : "0:00",
                hint:
                  savedSeconds > 0
                    ? t("dashboard.stats.time_saved.hint")
                    : t("dashboard.stats.time_saved.hint.empty"),
              },
              {
                label: t("dashboard.stats.top_lang"),
                value: topLang ? topLang.toUpperCase() : "—",
                hint: topLang
                  ? t(`summary.translate.lang.${topLang}`)
                  : t("dashboard.stats.top_lang.hint.empty"),
              },
            ].map((stat, i) => (
              <li
                key={stat.label}
                className={
                  "p-5 md:p-6 " +
                  (i % 2 !== 0 ? "border-l border-white/5 " : "") +
                  (i >= 2 ? "border-t border-white/5 " : "")
                }
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                  {stat.label}
                </p>
                <p className="mt-3 ticker-num text-2xl font-medium tracking-tight md:text-3xl">
                  <span className="gradient-text-static">{stat.value}</span>
                </p>
                <p className="mt-1.5 text-[11px] text-foreground/55">
                  {stat.hint}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* D · 02 onwards — tool-specific surface. */}
      {isYoutube ? (
        <>
          {/* Inline summarizer — keeps the user inside the dashboard */}
          <section id="start" className="px-4 pb-10 scroll-mt-24">
            <div className="mx-auto max-w-6xl">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                  D · 02 — {t("dashboard.start.eyebrow")}
                </span>
                <span className="h-px flex-1 bg-white/8" />
              </div>
              <h2 className="mt-5 text-2xl tracking-tight md:text-3xl">
                {t("dashboard.start.title.a")}{" "}
                <span className="display italic text-foreground/95">
                  {t("dashboard.start.title.b")}
                </span>{" "}
                {t("dashboard.start.title.c")}
              </h2>
            </div>
            <div className="mt-6">
              <StartAttention>
                <SummarizerSection showSamples={false} widthClass="max-w-6xl" />
              </StartAttention>
            </div>
          </section>

          {/* History */}
          <section className="px-4 pb-24">
            <div className="mx-auto max-w-6xl">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                  D · 03 — {t("dashboard.history.eyebrow")}
                </span>
                <span className="h-px flex-1 bg-white/8" />
              </div>
              <h2 className="mt-5 text-3xl tracking-tight md:text-4xl">
                {t("dashboard.history.title").replace(/\.$/, "")}
                <span className="display italic text-foreground/95">.</span>
              </h2>

              {summaries.length === 0 ? (
                <div className="mt-8 rounded-3xl border border-dashed border-white/10 bg-white/[0.015] p-10 text-center">
                  <p className="text-foreground/70">
                    {t("dashboard.history.empty")}
                  </p>
                  <a href="#start" className="mt-5 inline-block">
                    <Button variant="acid" size="md">
                      {t("dashboard.history.empty.cta")}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </a>
                </div>
              ) : (
                <div className="mt-8">
                  <SummariesSection
                    initialSummaries={summaries}
                    initialProjects={projects}
                  />
                </div>
              )}
            </div>
          </section>
        </>
      ) : (
        <section className="px-4 pb-24">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                D · 02 — {activeToolMeta ? t(activeToolMeta.nameKey) : ""}
              </span>
              <span className="h-px flex-1 bg-white/8" />
            </div>
          </div>
          <ToolStubBody slug={activeTool} />
        </section>
      )}
    </PageShell>
  );
}
