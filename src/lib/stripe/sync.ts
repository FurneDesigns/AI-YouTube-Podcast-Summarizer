/**
 * Stripe → DB subscription sync
 *
 * Reconciles a user's local subscription record from Stripe. Runs in
 * two situations:
 *   - Webhook handler (canonical, see api/stripe/webhook)
 *   - Dashboard "?upgrade=success" landing — covers the case where the
 *     webhook hasn't been delivered yet, or where a misconfigured
 *     webhook left the local row stale.
 *
 * Resolution order for the plan:
 *   1. `price.metadata.scripty_plan` (set by ensurePriceId)
 *   2. `priceIdToPlan(price.id)` (env-var override)
 *   3. `"free"`
 *
 * Inputs: userId.
 * Outputs: PlanId | null (null when nothing to sync).
 */
import "server-only";
import type Stripe from "stripe";
import {
  findSubscriptionByCustomerId,
  getSubscription,
  upsertSubscription,
} from "@/lib/db/store";
import { getStripe, priceIdToPlan } from "./client";
import type { PlanId } from "@/types/account";

export function planFromPrice(price: Stripe.Price | undefined | null): PlanId {
  if (!price) return "free";
  const metaPlan = price.metadata?.scripty_plan as PlanId | undefined;
  if (metaPlan && ["starter", "pro", "business"].includes(metaPlan)) {
    return metaPlan;
  }
  return priceIdToPlan(price.id) ?? "free";
}

/**
 * Pull the active Stripe subscription for the user and upsert it locally.
 * Returns the resolved plan (or null if nothing to sync).
 */
export async function syncFromStripe(userId: string): Promise<PlanId | null> {
  const stripe = getStripe();
  if (!stripe) return null;
  const local = await getSubscription(userId);
  if (!local?.stripeCustomerId) return null;

  const list = await stripe.subscriptions.list({
    customer: local.stripeCustomerId,
    status: "all",
    limit: 5,
  });
  // Prefer active / trialing subscriptions over canceled ones.
  const sub =
    list.data.find((s) => s.status === "active" || s.status === "trialing") ??
    list.data[0];
  if (!sub) return null;

  const item = sub.items.data[0];
  const plan = planFromPrice(item?.price);
  const periodStartSec =
    item?.current_period_start ??
    (sub as unknown as { current_period_start?: number }).current_period_start ??
    Math.floor(Date.now() / 1000);

  await upsertSubscription({
    userId,
    plan: sub.status === "canceled" || sub.status === "incomplete_expired" ? "free" : plan,
    stripeCustomerId: local.stripeCustomerId,
    stripeSubscriptionId: sub.id,
    periodStart: periodStartSec * 1000,
  });
  return plan;
}

/**
 * Read the live cancellation state for the user's subscription. Used
 * by the dashboard to show "Your plan ends on X" copy in the billing
 * modal. Returns null when the user has no Stripe subscription on
 * file or Stripe isn't configured.
 */
export interface BillingStatus {
  /** Stripe subscription id (echoed for client-side debugging). */
  subscriptionId: string;
  /** True when a downgrade-at-period-end is queued. */
  cancelAtPeriodEnd: boolean;
  /** Epoch ms when access will end (only meaningful when cancelAtPeriodEnd). */
  cancelAt: number | null;
  /** Epoch ms of the next renewal date for active subs. */
  currentPeriodEnd: number | null;
}

export async function getBillingStatus(
  userId: string
): Promise<BillingStatus | null> {
  const stripe = getStripe();
  if (!stripe) return null;
  const local = await getSubscription(userId);
  if (!local?.stripeSubscriptionId) return null;

  try {
    const sub = await stripe.subscriptions.retrieve(local.stripeSubscriptionId);
    const periodEndSec =
      sub.items.data[0]?.current_period_end ??
      (sub as unknown as { current_period_end?: number }).current_period_end ??
      null;
    return {
      subscriptionId: sub.id,
      cancelAtPeriodEnd: Boolean(sub.cancel_at_period_end),
      cancelAt: sub.cancel_at ? sub.cancel_at * 1000 : null,
      currentPeriodEnd: periodEndSec ? periodEndSec * 1000 : null,
    };
  } catch (err) {
    console.warn("[stripe] getBillingStatus failed", err);
    return null;
  }
}

/** Webhook variant: resolve user via customer id (or metadata fallback). */
export async function syncFromSubscriptionEvent(
  sub: Stripe.Subscription
): Promise<void> {
  const customerId =
    typeof sub.customer === "string" ? sub.customer : sub.customer.id;
  const local = await findSubscriptionByCustomerId(customerId);
  const userId =
    local?.userId ?? (typeof sub.metadata?.userId === "string" ? sub.metadata.userId : null);
  if (!userId) {
    console.warn("[stripe] subscription event without resolvable userId", {
      customerId,
      sub: sub.id,
    });
    return;
  }

  const item = sub.items.data[0];
  const plan = planFromPrice(item?.price);
  const periodStartSec =
    item?.current_period_start ??
    (sub as unknown as { current_period_start?: number }).current_period_start ??
    Math.floor(Date.now() / 1000);

  await upsertSubscription({
    userId,
    plan,
    stripeCustomerId: customerId,
    stripeSubscriptionId: sub.id,
    periodStart: periodStartSec * 1000,
  });
}
