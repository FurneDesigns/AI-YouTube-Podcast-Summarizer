/**
 * POST /api/stripe/cancel
 *
 * Schedules cancellation of the user's active subscription at the end
 * of the current billing period. Stripe keeps the plan active until
 * `current_period_end`, then transitions it to canceled. Until that
 * date the user keeps full access — no immediate downgrade.
 *
 * Inputs: none (reads session).
 * Outputs: { ok, cancelAt } | { error }.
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
    const updated = await stripe.subscriptions.update(sub.stripeSubscriptionId, {
      cancel_at_period_end: true,
    });
    const cancelAtSec =
      updated.cancel_at ??
      updated.items.data[0]?.current_period_end ??
      (updated as unknown as { current_period_end?: number }).current_period_end ??
      null;
    return NextResponse.json({
      ok: true,
      cancelAt: cancelAtSec ? cancelAtSec * 1000 : null,
    });
  } catch (err) {
    console.error("[stripe] cancel failed", err);
    return NextResponse.json(
      {
        error: "CANCEL_FAILED",
        message: err instanceof Error ? err.message : String(err),
      },
      { status: 502 }
    );
  }
}
