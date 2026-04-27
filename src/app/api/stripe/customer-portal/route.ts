/**
 * POST /api/stripe/customer-portal
 *
 * Creates a Stripe Billing Portal session for the authenticated user
 * and returns its URL. Clients redirect to this URL so users can manage
 * payment methods, invoices and cancellation directly with Stripe.
 *
 * Inputs: none (reads session).
 * Outputs: { url } | { error }.
 *
 * Dependencies: lib/auth, lib/db/store, lib/stripe/client.
 */
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/current-user";
import { getSubscription } from "@/lib/db/store";
import { getStripe, siteUrl } from "@/lib/stripe/client";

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
  if (!sub?.stripeCustomerId) {
    return NextResponse.json(
      { error: "NO_BILLING_RELATIONSHIP" },
      { status: 400 }
    );
  }

  const session = await stripe.billingPortal.sessions.create({
    customer: sub.stripeCustomerId,
    return_url: `${siteUrl()}/dashboard`,
  });

  return NextResponse.json({ url: session.url });
}
