/**
 * POST /api/stripe/resume
 *
 * Reverses a pending cancellation: clears `cancel_at_period_end` so
 * the subscription continues to renew. Used by the BillingModal's
 * "Resume" CTA when a scheduled cancel hasn't kicked in yet.
 *
 * Inputs: none (reads session).
 * Outputs: { ok } | { error }.
 *
 * Dependencies: lib/auth, lib/db/store, lib/stripe/client.
 */
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/current-user";
import { getSubscription } from "@/lib/db/store";
import { getStripe } from "@/lib/stripe/client";

export const runtime = "nodejs";

export async function POST() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      { error: "STRIPE_NOT_CONFIGURED" },
      { status: 503 }
    );
  }

  const sub = await getSubscription(user.id);
  if (!sub?.stripeSubscriptionId) {
    return NextResponse.json({ error: "NO_SUBSCRIPTION" }, { status: 400 });
  }

  try {
    await stripe.subscriptions.update(sub.stripeSubscriptionId, {
      cancel_at_period_end: false,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[stripe] resume failed", err);
    return NextResponse.json(
      {
        error: "RESUME_FAILED",
        message: err instanceof Error ? err.message : String(err),
      },
      { status: 502 }
    );
  }
}
