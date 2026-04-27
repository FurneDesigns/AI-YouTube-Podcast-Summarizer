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
  upsertSubscription,
} from "@/lib/db/store";
import { getStripe } from "@/lib/stripe/client";
import { syncFromSubscriptionEvent } from "@/lib/stripe/sync";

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
        await handleCheckoutCompleted(stripe, event.data.object);
        break;
      case "customer.subscription.created":
      case "customer.subscription.updated":
        await syncFromSubscriptionEvent(event.data.object);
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

async function handleCheckoutCompleted(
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

async function handleSubscriptionDeleted(
  sub: Stripe.Subscription
): Promise<void> {
  const customerId =
    typeof sub.customer === "string" ? sub.customer : sub.customer.id;
  const local = await findSubscriptionByCustomerId(customerId);
  if (!local) return;
  await upsertSubscription({
    userId: local.userId,
    plan: "free",
    stripeCustomerId: customerId,
    stripeSubscriptionId: undefined,
    periodStart: Date.now(),
  });
}
