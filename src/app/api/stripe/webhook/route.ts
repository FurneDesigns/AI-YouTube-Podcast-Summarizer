/**
 * POST /api/stripe/webhook
 *
 * Receives Stripe events. Verifies the signature with
 * STRIPE_WEBHOOK_SECRET and syncs subscription state into our DB.
 *
 * Handled events:
 *  - checkout.session.completed → first activation
 *  - customer.subscription.created/updated → plan changes, period rolls
 *  - customer.subscription.deleted → revert to free
 *
 * Inputs: Stripe-Signature header + raw body.
 * Outputs: 200 ack or 400 on signature failure.
 *
 * Dependencies: stripe, lib/db/store, lib/stripe/client.
 */
import { NextResponse } from "next/server";
import type Stripe from "stripe";
import {
  findSubscriptionByCustomerId,
  findUserById,
  getSubscription,
  upsertSubscription,
} from "@/lib/db/store";
import { getStripe } from "@/lib/stripe/client";
import { planFromPrice, syncFromSubscriptionEvent } from "@/lib/stripe/sync";
import { PLANS, type PlanId } from "@/types/account";
import {
  sendPlanCancelEmail,
  sendPlanDowngradeEmail,
  sendPlanPurchaseEmail,
  sendPlanUpgradeEmail,
} from "@/lib/email/send";
import { pickEmailLocale } from "@/lib/email/strings";

const PLAN_RANK: Record<PlanId, number> = {
  free: 0,
  starter: 1,
  pro: 2,
  business: 3,
};

export const runtime = "nodejs";
// Webhook handlers must read the raw body for signature verification.
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) {
    return NextResponse.json(
      { error: "STRIPE_NOT_CONFIGURED" },
      { status: 503 }
    );
  }

  const sig = req.headers.get("stripe-signature");
  if (!sig) {
    return NextResponse.json({ error: "MISSING_SIGNATURE" }, { status: 400 });
  }

  const raw = await req.text();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(raw, sig, secret);
  } catch (err) {
    console.error("[stripe] webhook signature verification failed", err);
    return NextResponse.json({ error: "BAD_SIGNATURE" }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed":
        // Sync only — emails are emitted by `subscription.created`,
        // which Stripe always sends first and which carries the
        // pre-sync `priorPlan` snapshot we need to detect free→paid.
        // Doing the email here used to silently drop purchase emails:
        // by the time this event fired, `subscription.created` had
        // already moved the DB row from "free" to the new plan, so
        // the `priorPlan === "free"` guard here was always false.
        await handleCheckoutCompletedSyncOnly(stripe, event.data.object);
        break;
      case "customer.subscription.created":
        await handleSubscriptionUpsert(event.data.object, "created");
        break;
      case "customer.subscription.updated":
        await handleSubscriptionUpsert(event.data.object, "updated");
        break;
      case "customer.subscription.deleted":
        await handleSubscriptionDeleted(event.data.object);
        break;
      default:
        // Ignore other events but ack.
        break;
    }
  } catch (err) {
    console.error("[stripe] handler failure", { type: event.type, err });
    // Return 500 so Stripe retries.
    return NextResponse.json({ error: "HANDLER_FAILURE" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}

/** Sync the subscription on `checkout.session.completed` for safety
 *  (in case `customer.subscription.created` somehow misses), but do
 *  NOT emit emails here — see the switch comment for why. */
async function handleCheckoutCompletedSyncOnly(
  stripe: Stripe,
  session: Stripe.Checkout.Session
): Promise<void> {
  if (!session.subscription || !session.customer) return;
  const subId =
    typeof session.subscription === "string"
      ? session.subscription
      : session.subscription.id;
  const sub = await stripe.subscriptions.retrieve(subId);
  await syncFromSubscriptionEvent(sub);
}

/** Handles both `subscription.created` and `subscription.updated`.
 *  The `kind` discriminator decides which email to send:
 *    - `created` + free→paid  → purchase email
 *    - `updated` + plan up    → upgrade email
 *    - `updated` + plan down  → downgrade email
 *    - same plan / no-op transitions → no email
 *  Cancellations (subscription.deleted) are handled separately. */
async function handleSubscriptionUpsert(
  sub: Stripe.Subscription,
  kind: "created" | "updated"
): Promise<void> {
  const customerId =
    typeof sub.customer === "string" ? sub.customer : sub.customer.id;
  const prior = await findSubscriptionByCustomerId(customerId);
  const priorPlan: PlanId = prior?.plan ?? "free";

  await syncFromSubscriptionEvent(sub);

  const item = sub.items.data[0];
  const newPlan: PlanId = planFromPrice(item?.price);

  // Resolve user once. Without it we can't email anyone — log so the
  // failure mode is observable in production logs.
  const userId = prior?.userId ?? resolveUserIdFromSub(sub);
  if (!userId) {
    console.warn("[stripe] webhook event without resolvable userId", {
      kind,
      customerId,
      subId: sub.id,
      priorPlan,
      newPlan,
    });
    return;
  }

  // Created event: this is the user's first time on a paid tier.
  if (kind === "created") {
    if (priorPlan === "free" && newPlan !== "free") {
      await sendUserPlanEmail({ userId, kind: "purchase", plan: newPlan });
    }
    return;
  }

  // Updated event: plan transitions only. No-op if nothing changed.
  if (newPlan === priorPlan) return;
  // Free → paid through an `updated` event is rare (e.g. a re-activation
  // without a fresh checkout). Treat it as a purchase email so the user
  // still gets confirmation.
  if (priorPlan === "free" && newPlan !== "free") {
    await sendUserPlanEmail({ userId, kind: "purchase", plan: newPlan });
    return;
  }
  // Paid → free via update (rare; cancel usually fires `deleted`).
  // Let `subscription.deleted` handle the cancel email path.
  if (newPlan === "free") return;

  if (PLAN_RANK[newPlan] > PLAN_RANK[priorPlan]) {
    await sendUserPlanEmail({
      userId,
      kind: "upgrade",
      from: priorPlan,
      to: newPlan,
    });
  } else {
    await sendUserPlanEmail({
      userId,
      kind: "downgrade",
      from: priorPlan,
      to: newPlan,
    });
  }
}

async function handleSubscriptionDeleted(
  sub: Stripe.Subscription
): Promise<void> {
  const customerId =
    typeof sub.customer === "string" ? sub.customer : sub.customer.id;
  const local = await findSubscriptionByCustomerId(customerId);
  if (!local) return;
  const priorPlan: PlanId = local.plan;
  await upsertSubscription({
    userId: local.userId,
    plan: "free",
    stripeCustomerId: customerId,
    stripeSubscriptionId: undefined,
    periodStart: Date.now(),
  });

  if (priorPlan !== "free") {
    const periodEndSec =
      sub.items.data[0]?.current_period_end ??
      (sub as unknown as { current_period_end?: number }).current_period_end ??
      Math.floor(Date.now() / 1000);
    const periodEndIso = new Date(periodEndSec * 1000).toUTCString();
    await sendUserPlanEmail({
      userId: local.userId,
      kind: "cancel",
      plan: priorPlan,
      periodEndIso,
    });
  }
}

function resolveUserIdFromSub(sub: Stripe.Subscription): string | null {
  const meta = sub.metadata?.userId;
  return typeof meta === "string" ? meta : null;
}

type PlanEmailJob =
  | { userId: string | null; kind: "purchase"; plan: PlanId }
  | { userId: string | null; kind: "upgrade"; from: PlanId; to: PlanId }
  | { userId: string | null; kind: "downgrade"; from: PlanId; to: PlanId }
  | {
      userId: string | null;
      kind: "cancel";
      plan: PlanId;
      periodEndIso: string;
    };

async function sendUserPlanEmail(job: PlanEmailJob): Promise<void> {
  if (!job.userId) {
    console.warn("[stripe] plan email skipped — no userId", { kind: job.kind });
    return;
  }
  // Fetch fresh user (post-sync) so we have email + locale.
  const user = await findUserById(job.userId);
  if (!user) {
    console.warn("[stripe] plan email skipped — user not found", {
      kind: job.kind,
      userId: job.userId,
    });
    return;
  }
  // The cancel handler may run before subscriptions row reflects the
  // user's locale — fall back to the row we just upserted.
  const sub = await getSubscription(job.userId).catch(() => null);
  const locale = pickEmailLocale(user.locale ?? (sub ? "en" : "en"));
  const email = user.email;

  try {
    if (job.kind === "purchase") {
      await sendPlanPurchaseEmail({
        email,
        planName: PLANS[job.plan].name,
        locale,
      });
    } else if (job.kind === "upgrade") {
      await sendPlanUpgradeEmail({
        email,
        fromName: PLANS[job.from].name,
        toName: PLANS[job.to].name,
        locale,
      });
    } else if (job.kind === "downgrade") {
      await sendPlanDowngradeEmail({
        email,
        fromName: PLANS[job.from].name,
        toName: PLANS[job.to].name,
        locale,
      });
    } else if (job.kind === "cancel") {
      await sendPlanCancelEmail({
        email,
        planName: PLANS[job.plan].name,
        periodEndIso: job.periodEndIso,
        locale,
      });
    }
  } catch (err) {
    console.error("[stripe] plan email failed", { kind: job.kind, err });
  }
}
