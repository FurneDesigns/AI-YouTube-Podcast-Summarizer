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
import { UpgradePlanButton } from "@/components/account/upgrade-plan-button";
import { UpgradeSuccessBanner } from "@/components/account/upgrade-success-banner";
import { SummarizerSection } from "@/components/landing/summarizer-section";
import { StartAttention } from "@/components/account/start-attention";
import { SummariesSection } from "@/components/dashboard/summaries-section";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { DashboardToolsDirectory } from "@/components/dashboard/tools-directory";
import { ActivityLog } from "@/components/dashboard/activity-log";
import { ToolStubBody } from "@/components/hub/tool-stub-page";
import { MeterBar } from "@/components/account/meter-bar";
import { listProjects } from "@/lib/db/store";
import { getSubscription, listSummaries } from "@/lib/db/store";
import { getCurrentUser } from "@/lib/auth/current-user";
import { getUsageSnapshot } from "@/lib/auth/usage";
import { syncFromStripe, getBillingStatus } from "@/lib/stripe/sync";
import { getServerT } from "@/lib/i18n/server";
import { formatDuration, wordCount as countWords } from "@/lib/utils";

/** Compact token formatter (`50,000` → `50k`, `2,000,000` → `2M`). */
function formatTokensShort(value: number): string {
  if (value >= 1_000_000)
    return `${(value / 1_000_000).toFixed(value % 1_000_000 === 0 ? 0 : 1)}M`;
  if (value >= 1_000) return `${Math.round(value / 1_000)}k`;
  return String(value);
}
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

  /* Summaries created in the last 30 days — used as the "this month"
   * hint on the hub stats card. Snapshot once per server-render
   * (this is an async server component, not a client effect). */
  const MONTH_MS = 30 * 24 * 60 * 60 * 1000;
  // eslint-disable-next-line react-hooks/purity
  const renderTime = Date.now();
  const summariesThisMonth = summaries.filter(
    (s) => renderTime - s.createdAt < MONTH_MS
  ).length;

  /* Total words digested across every transcript Hubly ever produced
   * for this user. Approximated as transcript-length / 5 (avg word
   * length) so we don't pay an O(n) split for thousands of rows. */
  const totalWords = summaries.reduce(
    (acc, s) => acc + Math.max(0, Math.round((s.transcript?.length ?? 0) / 5)),
    0
  );

  /** Compact word formatter — `12,300` → `12.3k`, `1,200,000` → `1.2M`. */
  const formatWordsShort = (n: number): string => {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
    if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 10_000 ? 0 : 1)}k`;
    return String(n);
  };

  const distinctLangs = langCounts.size;
  const topTwoLangs = [...langCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([code]) => code.toUpperCase())
    .join(" · ");

  // Tool routing: ?tool={slug} scopes the dashboard to that tool.
  // No tool param ⇒ "hub" mode: a directory of every tool plus all
  // three meters in the plan card. Unknown slugs collapse to hub too
  // so deeplinks never error.
  const toolParam = typeof sp.tool === "string" ? sp.tool : undefined;
  const activeToolMeta = toolParam ? getToolBySlug(toolParam) ?? null : null;
  const activeTool = activeToolMeta?.slug ?? null;
  const isHub = activeTool === null;
  const isYoutube = activeTool === "youtube-video-summarizer";

  return (
    <PageShell sidebar={false}>
      <DashboardSidebar activeSlug={activeTool ?? ""} />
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
            {/* "New X" CTA — only meaningful on a live tool. Hidden
                on the hub home and on stub tools (nowhere to scroll
                to). YouTube uses the existing "New summary" key;
                future live tools can declare their own action key. */}
            {isYoutube && (
              <a href="#start">
                <Button variant="acid" size="md">
                  <Sparkles className="h-4 w-4" />
                  {t("dashboard.cta.new")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
            )}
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
                    : `€${snapshot.plan.monthlyEur} / ${t("pricing.toggle.monthly").toLowerCase()}`}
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
                <UpgradePlanButton
                  usage={{
                    usedSeconds: snapshot.usedSeconds,
                    allowanceSeconds: snapshot.plan.allowanceSeconds,
                    plan: snapshot.plan.id,
                  }}
                />
              )}
            </div>
            <div className="mt-6 space-y-3">
              {/*
                Plan card meters — adaptive to the active tool:
                  - Hub (no tool):       show all three meters stacked
                  - Video tool (live):   <UsageBar> with live tick
                  - Text/Media tool:     scoped <MeterBar> only
                Token/image usage is 0 today (those tools are stubs)
                but the bars already render the plan's allowance.
              */}
              {(isHub || activeToolMeta?.meter === "videoMinutes") && (
                <UsageBar
                  usedSeconds={snapshot.usedSeconds}
                  allowanceSeconds={snapshot.plan.quotas.videoMinutes}
                  scope={snapshot.plan.scope}
                  compact
                  prevAllowanceSeconds={
                    prevPlanId &&
                    PLANS[prevPlanId].quotas.videoMinutes !==
                      snapshot.plan.quotas.videoMinutes
                      ? PLANS[prevPlanId].quotas.videoMinutes
                      : undefined
                  }
                />
              )}
              {(isHub || activeToolMeta?.meter === "textTokens") && (
                <MeterBar
                  kind="textTokens"
                  used={0}
                  allowance={snapshot.plan.quotas.textTokens}
                  scope={snapshot.plan.scope}
                  compact
                />
              )}
              {(isHub || activeToolMeta?.meter === "mediaImages") && (
                <MeterBar
                  kind="mediaImages"
                  used={0}
                  allowance={snapshot.plan.quotas.mediaImages}
                  scope={snapshot.plan.scope}
                  compact
                />
              )}
            </div>
          </div>

          {/* Stats — 2x2 grid. Content adapts to context:
                - Hub:           cross-tool aggregate (summaries, time
                                 saved, tools used, member since)
                - YouTube:       per-tool stats (current YT-specific set)
                - Stub tools:    quota + status + waitlist context
              The list builds inline so each branch only renders what
              actually has data, avoiding misleading zeros. */}
          <ul className="grid grid-cols-2 overflow-hidden rounded-3xl border border-white/8 bg-white/[0.02] lg:grid-cols-2">
            {(isHub
              ? [
                  {
                    label: t("dashboard.stats.summaries"),
                    value: String(summaries.length),
                    hint:
                      summaries.length > 0
                        ? t("dashboard.stats.hub.summaries.hint").replace(
                            "{thisMonth}",
                            String(summariesThisMonth)
                          )
                        : t("dashboard.stats.summaries.hint.empty"),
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
                    label: t("dashboard.stats.hub.words"),
                    value:
                      totalWords > 0 ? formatWordsShort(totalWords) : "0",
                    hint:
                      totalWords > 0
                        ? t("dashboard.stats.hub.words.hint")
                        : t("dashboard.stats.hub.words.empty"),
                  },
                  {
                    label: t("dashboard.stats.hub.languages"),
                    value:
                      distinctLangs > 0 ? String(distinctLangs) : "—",
                    hint:
                      distinctLangs > 0
                        ? topTwoLangs
                        : t("dashboard.stats.hub.languages.empty"),
                  },
                ]
              : isYoutube
                ? [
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
                        totalSeconds > 0
                          ? formatDuration(totalSeconds)
                          : "0:00",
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
                        savedSeconds > 0
                          ? formatDuration(savedSeconds)
                          : "0:00",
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
                  ]
                : /* Stub tools — no usage data yet, so we surface the
                     quota + status + plan + tool category so the row
                     still feels informative. */
                  (() => {
                    const meter = activeToolMeta?.meter ?? "textTokens";
                    const quotaLabel =
                      meter === "videoMinutes"
                        ? t("meter.label.video")
                        : meter === "textTokens"
                          ? t("meter.label.tokens")
                          : t("meter.label.images");
                    const quotaValue =
                      meter === "videoMinutes"
                        ? formatDuration(snapshot.plan.quotas.videoMinutes)
                        : meter === "textTokens"
                          ? formatTokensShort(
                              snapshot.plan.quotas.textTokens
                            )
                          : String(snapshot.plan.quotas.mediaImages);
                    return [
                      {
                        label: t("dashboard.stats.tool.usage_label"),
                        value: quotaValue,
                        hint: t(
                          "dashboard.stats.tool.usage_hint"
                        ).replace("{plan}", snapshot.plan.name),
                      },
                      {
                        label: quotaLabel,
                        value:
                          snapshot.plan.scope === "monthly"
                            ? t("meter.scope.monthly")
                            : t("meter.scope.total"),
                        hint: `€${snapshot.plan.monthlyEur}/${t(
                          "pricing.toggle.monthly"
                        ).toLowerCase()}`,
                      },
                      {
                        label: t("dashboard.stats.tool.status"),
                        value:
                          activeToolMeta?.status === "live"
                            ? t("dashboard.stats.tool.status.live")
                            : t("dashboard.stats.tool.status.stub"),
                        hint: t(activeToolMeta?.taglineKey ?? ""),
                      },
                      {
                        label: t("dashboard.stats.summaries"),
                        value: String(summaries.length),
                        hint:
                          summaries.length > 0
                            ? t("dashboard.stats.summaries.hint")
                            : t("dashboard.stats.summaries.hint.empty"),
                      },
                    ];
                  })()
            ).map((stat, i) => (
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

      {/* D · 02 onwards — adaptive surface. */}
      {isHub ? (
        <>
          <section className="px-4 pb-2">
            <div className="mx-auto max-w-6xl">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                  D · 02 — {t("dashboard.hub.eyebrow")}
                </span>
                <span className="h-px flex-1 bg-white/8" />
              </div>
              <h2 className="mt-5 text-2xl tracking-tight md:text-3xl">
                {t("dashboard.hub.title.a")}{" "}
                <span className="display italic text-foreground/95">
                  {t("dashboard.hub.title.b")}
                </span>
                .
              </h2>
              <p className="mt-3 max-w-2xl text-foreground/65">
                {t("dashboard.hub.subtitle")}
              </p>
            </div>
          </section>
          <DashboardToolsDirectory />

          {/* Hub D · 03 — minimal activity log instead of the full
              summaries cards (which only really fit per-tool). */}
          <section className="px-4 pb-24">
            <div className="mx-auto max-w-6xl">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                  D · 03 — {t("dashboard.activity.label")}
                </span>
                <span className="h-px flex-1 bg-white/8" />
              </div>
              <h2 className="mt-5 text-3xl tracking-tight md:text-4xl">
                {t("dashboard.activity.title.a")}{" "}
                <span className="display italic text-foreground/95">
                  {t("dashboard.activity.title.b")}
                </span>
                .
              </h2>
              <ActivityLog summaries={summaries} />
            </div>
          </section>
        </>
      ) : isYoutube ? (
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
