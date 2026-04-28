/**
 * UpgradeModal / BillingModal
 *
 * One modal serves two flows:
 *
 *   mode="rate-limit" (default) — shown when /api/summarize returns
 *     RATE_LIMIT. Surfaces the user's projected usage (current +
 *     requested video) and lets them upgrade with one click. Stripe
 *     Checkout fires inline.
 *
 *   mode="manage" — shown when the user clicks "Manage billing" on
 *     the dashboard. Adds:
 *       · A header summarizing the next renewal (or pending cancel).
 *       · A "Cancel subscription" CTA that schedules cancellation at
 *         the end of the current period (no immediate downgrade).
 *       · A "Resume" CTA when a cancellation is already pending.
 *       · A link to the Stripe Billing Portal for payment-method edits.
 *
 * Inputs: open, onClose, mode, usage, billingStatus.
 * Outputs: <div role="dialog">.
 *
 * Dependencies: framer-motion, lucide-react, ui Button, lib utils,
 *               next/navigation router, /api/stripe/* routes.
 */
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CreditCard,
  Loader2,
  RotateCcw,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { UsageBar } from "./usage-bar";
import { MeterBar } from "./meter-bar";
import { useLocale, useT } from "@/lib/i18n/provider";
import { cn, formatDuration } from "@/lib/utils";
import { PLANS, type PlanId } from "@/types/account";

type Mode = "rate-limit" | "manage";

interface BillingStatus {
  cancelAtPeriodEnd: boolean;
  cancelAt: number | null;
  currentPeriodEnd: number | null;
}

interface Props {
  open: boolean;
  onClose: () => void;
  mode?: Mode;
  usage?: {
    usedSeconds: number;
    allowanceSeconds: number;
    plan: string;
    requestedSeconds?: number;
  };
  billingStatus?: BillingStatus | null;
}

interface UpgradeTier {
  id: Exclude<PlanId, "free">;
  monthlyEur: number;
  hoursKey: string;
  highlight?: boolean;
}

const TIERS: UpgradeTier[] = [
  { id: "starter", monthlyEur: 9, hoursKey: "upgrade.plan.hours.starter" },
  { id: "pro", monthlyEur: 19, hoursKey: "upgrade.plan.hours.pro", highlight: true },
  { id: "business", monthlyEur: 49, hoursKey: "upgrade.plan.hours.business" },
];

export function UpgradeModal({
  open,
  onClose,
  mode = "rate-limit",
  usage,
  billingStatus,
}: Props) {
  const t = useT();
  const locale = useLocale();
  const router = useRouter();
  const [pendingTier, setPendingTier] = useState<UpgradeTier["id"] | null>(null);
  const [, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [pendingCancel, setPendingCancel] = useState(false);
  const [pendingResume, setPendingResume] = useState(false);
  const [pendingPortal, setPendingPortal] = useState(false);
  // Local mirror so the modal can show optimistic results from
  // cancel/resume without waiting for the server round-trip.
  const [localStatus, setLocalStatus] = useState<BillingStatus | null>(
    billingStatus ?? null
  );
  // Render-time reset pattern: when `open` flips we sync local state
  // from props (re-arming the modal for its next showing) without an
  // effect cascade. React's recommended approach for "reset on prop
  // change" — see https://react.dev/reference/react/useState#storing-information-from-previous-renders
  const [trackedOpen, setTrackedOpen] = useState(open);
  if (trackedOpen !== open) {
    setTrackedOpen(open);
    if (open) {
      setLocalStatus(billingStatus ?? null);
    } else {
      setError(null);
      setConfirmCancel(false);
      setPendingTier(null);
    }
  }

  const requested = usage?.requestedSeconds ?? 0;
  const projectedUsed = (usage?.usedSeconds ?? 0) + requested;
  const overage =
    usage && projectedUsed > usage.allowanceSeconds
      ? projectedUsed - usage.allowanceSeconds
      : 0;
  const displayedUsedSeconds =
    mode === "rate-limit" ? projectedUsed : usage?.usedSeconds ?? 0;

  const startCheckout = (tier: UpgradeTier["id"]) => {
    if (pendingTier) return;
    setError(null);
    setPendingTier(tier);
    startTransition(async () => {
      try {
        const res = await fetch("/api/stripe/checkout", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ plan: tier }),
        });
        const json = (await res.json()) as {
          url?: string;
          error?: string;
          message?: string;
        };
        if (res.status === 401) {
          router.push(
            `/sign-in?next=${encodeURIComponent("/dashboard?upgrade=needed")}`
          );
          return;
        }
        if (res.status === 403 && json.error === "EMAIL_NOT_VERIFIED") {
          setError("Confirm your email first to upgrade.");
          return;
        }
        if (!json.url) {
          setError(json.message ?? "Couldn't start checkout. Please try again.");
          return;
        }
        window.location.href = json.url;
      } catch {
        setError("Couldn't reach Stripe. Please try again.");
      } finally {
        setPendingTier(null);
      }
    });
  };

  const cancelSubscription = () => {
    if (pendingCancel) return;
    setError(null);
    setPendingCancel(true);
    startTransition(async () => {
      try {
        const res = await fetch("/api/stripe/cancel", { method: "POST" });
        const json = (await res.json()) as {
          ok?: boolean;
          cancelAt?: number | null;
          message?: string;
        };
        if (!res.ok || !json.ok) {
          setError(json.message ?? "Couldn't cancel. Please try again.");
          return;
        }
        setLocalStatus((prev) => ({
          cancelAtPeriodEnd: true,
          cancelAt: json.cancelAt ?? prev?.cancelAt ?? null,
          currentPeriodEnd: prev?.currentPeriodEnd ?? json.cancelAt ?? null,
        }));
        setConfirmCancel(false);
        // Refresh the server snapshot so other UI (plan badge etc.)
        // reflects the canceling state on the next render.
        router.refresh();
      } catch {
        setError("Couldn't reach Stripe. Please try again.");
      } finally {
        setPendingCancel(false);
      }
    });
  };

  const resumeSubscription = () => {
    if (pendingResume) return;
    setError(null);
    setPendingResume(true);
    startTransition(async () => {
      try {
        const res = await fetch("/api/stripe/resume", { method: "POST" });
        const json = (await res.json()) as {
          ok?: boolean;
          message?: string;
        };
        if (!res.ok || !json.ok) {
          setError(json.message ?? "Couldn't resume. Please try again.");
          return;
        }
        setLocalStatus((prev) =>
          prev
            ? { ...prev, cancelAtPeriodEnd: false, cancelAt: null }
            : { cancelAtPeriodEnd: false, cancelAt: null, currentPeriodEnd: null }
        );
        router.refresh();
      } catch {
        setError("Couldn't reach Stripe. Please try again.");
      } finally {
        setPendingResume(false);
      }
    });
  };

  const openPortal = () => {
    if (pendingPortal) return;
    setError(null);
    setPendingPortal(true);
    startTransition(async () => {
      try {
        const res = await fetch("/api/stripe/customer-portal", {
          method: "POST",
        });
        const json = (await res.json()) as { url?: string; error?: string };
        if (!res.ok || !json.url) {
          setError(json.error ?? "Couldn't open billing portal.");
          return;
        }
        window.location.href = json.url;
      } catch {
        setError("Couldn't reach Stripe. Please try again.");
      } finally {
        setPendingPortal(false);
      }
    });
  };

  const isManage = mode === "manage";
  const canceling = Boolean(localStatus?.cancelAtPeriodEnd);
  const periodEnd = localStatus?.cancelAt ?? localStatus?.currentPeriodEnd ?? null;
  const periodEndLabel = periodEnd
    ? new Date(periodEnd).toLocaleDateString(locale, {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[var(--ink-0)]/70 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/10 bg-[var(--ink-1)] p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] md:p-8"
          >
            <button
              onClick={onClose}
              aria-label={t("action.close")}
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-foreground/55 hover:bg-white/5 hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--acid)]/15 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--acid)]">
              {isManage ? <CreditCard className="h-3 w-3" /> : <Zap className="h-3 w-3" />}
              {isManage ? t("billing.badge") : t("upgrade.badge")}
            </span>

            <h2 className="mt-4 text-balance text-3xl tracking-tight md:text-4xl">
              {isManage ? t("billing.title.a") : t("upgrade.title.a")}{" "}
              <span className="display italic text-foreground/95">
                {isManage ? t("billing.title.b") : t("upgrade.title.b")}
              </span>
              .
            </h2>

            {!isManage && (
              <p className="mt-2 text-foreground/65">
                {t("upgrade.body.prefix")} {usage?.plan ?? "free"}
                {t("upgrade.body.suffix")}
              </p>
            )}
            {isManage && periodEndLabel && (
              <p className="mt-2 text-foreground/65">
                {canceling ? (
                  <>
                    {t("billing.body.canceling.prefix")}{" "}
                    <strong className="text-foreground">{periodEndLabel}</strong>
                    {t("billing.body.canceling.suffix")}
                  </>
                ) : (
                  <>
                    {t("billing.body.renews")}{" "}
                    <strong className="text-foreground">{periodEndLabel}</strong>
                    .
                  </>
                )}
              </p>
            )}

            {usage && (
              <div className="mt-5 space-y-3">
                {/* Video meter — always shown when there's video usage
                    data. In rate-limit it hosts the projected total
                    + overage hint. In manage mode it sits alongside
                    the token / image meters below. */}
                <UsageBar
                  usedSeconds={displayedUsedSeconds}
                  allowanceSeconds={usage.allowanceSeconds}
                  scope="total"
                  compact
                  animate={false}
                />
                {!isManage && requested > 0 && (
                  <p className="text-sm text-foreground/65">
                    {t("upgrade.over.prefix")}{" "}
                    <strong className="text-foreground">
                      {formatDuration(requested)}
                    </strong>{" "}
                    {t("upgrade.over.middle")}{" "}
                    <strong className="text-foreground">
                      {formatDuration(projectedUsed)} /{" "}
                      {formatDuration(usage.allowanceSeconds)}
                    </strong>
                    {overage > 0 && (
                      <>
                        {" — "}
                        <span className="text-rose-300">
                          {formatDuration(overage)}{" "}
                          {t("upgrade.over.suffix")}
                        </span>
                      </>
                    )}
                  </p>
                )}

                {/* Manage mode → show every meter so the user gets
                    the full plan utilization picture. Token / image
                    usage is 0 today (those tools are stubs) but the
                    bars already render the plan's allowance. */}
                {isManage && PLANS[usage.plan as PlanId] && (
                  <>
                    <MeterBar
                      kind="textTokens"
                      used={0}
                      allowance={
                        PLANS[usage.plan as PlanId].quotas.textTokens
                      }
                      scope={PLANS[usage.plan as PlanId].scope}
                      compact
                    />
                    <MeterBar
                      kind="mediaImages"
                      used={0}
                      allowance={
                        PLANS[usage.plan as PlanId].quotas.mediaImages
                      }
                      scope={PLANS[usage.plan as PlanId].scope}
                      compact
                    />
                  </>
                )}
              </div>
            )}

            {/* Cancel-pending banner */}
            {isManage && canceling && periodEndLabel && (
              <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-amber-100">
                  <strong>{t("billing.body.canceling.prefix")} {periodEndLabel}.</strong>{" "}
                  {t("billing.body.canceling.suffix").replace(/^\.\s*/, "")}
                </p>
                <Button
                  variant="acid"
                  size="sm"
                  onClick={resumeSubscription}
                  disabled={pendingResume}
                >
                  {pendingResume ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {t("billing.resume.pending")}
                    </>
                  ) : (
                    <>
                      <RotateCcw className="h-4 w-4" />
                      {t("billing.resume.cta")}
                    </>
                  )}
                </Button>
              </div>
            )}

            <div className="mt-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                {isManage ? t("billing.plans.title") : t("upgrade.plans.title")}
              </p>

              {error && (
                <div className="mt-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-100">
                  {error}
                </div>
              )}

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {TIERS.map((tier) => {
                  const isCurrent = usage?.plan === tier.id;
                  const isPending = pendingTier === tier.id;
                  return (
                    <div
                      key={tier.id}
                      className={cn(
                        "relative flex flex-col rounded-2xl border bg-white/[0.025] p-4 transition-colors",
                        tier.highlight
                          ? "border-[var(--acid)]/40"
                          : "border-white/8 hover:border-white/20"
                      )}
                    >
                      {tier.highlight && (
                        <span className="absolute -top-2 left-4 rounded-full bg-[var(--acid)]/15 px-2 py-0.5 text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--acid)]">
                          {t("upgrade.plan.popular")}
                        </span>
                      )}

                      <div className="flex items-baseline justify-between">
                        <h3 className="text-base font-medium tracking-tight">
                          {t(`pricing.${tier.id}.name`)}
                        </h3>
                        <div className="flex items-baseline gap-0.5">
                          <span className="text-2xl font-medium tracking-tight tabular-nums">
                            €{tier.monthlyEur}
                          </span>
                          <span className="text-[11px] text-foreground/55">
                            /mo
                          </span>
                        </div>
                      </div>

                      <p className="mt-2 flex items-center gap-1.5 text-sm text-foreground/75">
                        <Check className="h-3.5 w-3.5 text-[var(--acid)]" />
                        {t(tier.hoursKey)}
                      </p>

                      <Button
                        onClick={() => startCheckout(tier.id)}
                        disabled={pendingTier !== null || isCurrent}
                        variant={tier.highlight ? "acid" : "secondary"}
                        size="sm"
                        className="mt-4 w-full"
                      >
                        {isCurrent ? (
                          t("upgrade.plan.current")
                        ) : isPending ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            {t("upgrade.plan.redirecting")}
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-4 w-4" />
                            {t("upgrade.plan.upgrade")}
                            <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Manage-mode footer: payment method + cancel */}
            {isManage && (
              <div className="mt-6 flex flex-col gap-3 border-t border-white/8 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={openPortal}
                  disabled={pendingPortal}
                  className="inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-foreground"
                >
                  {pendingPortal ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <CreditCard className="h-3.5 w-3.5" />
                  )}
                  {t("billing.payment.cta")}
                </button>

                {!canceling && (
                  <div className="flex flex-wrap items-center justify-end gap-3">
                    {confirmCancel ? (
                      <>
                        <span className="text-sm text-foreground/70">
                          {t("billing.cancel.confirm")}
                        </span>
                        <button
                          type="button"
                          onClick={() => setConfirmCancel(false)}
                          disabled={pendingCancel}
                          className="text-sm text-foreground/70 hover:text-foreground"
                        >
                          {t("billing.cancel.confirm.no")}
                        </button>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={cancelSubscription}
                          disabled={pendingCancel}
                          className="border-rose-500/40 text-rose-200 hover:border-rose-500/60 hover:bg-rose-500/10"
                        >
                          {pendingCancel ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" />
                              {t("billing.cancel.pending")}
                            </>
                          ) : (
                            t("billing.cancel.confirm.yes")
                          )}
                        </Button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmCancel(true)}
                        className="text-sm text-rose-300/85 hover:text-rose-200"
                      >
                        {t("billing.cancel.cta")}
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {!isManage && (
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-sm text-foreground/65 hover:text-foreground"
                >
                  {t("upgrade.cta.later")}
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
