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
