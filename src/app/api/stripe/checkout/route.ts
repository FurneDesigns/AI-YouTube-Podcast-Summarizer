/**
 * POST /api/stripe/checkout
 *
 * Creates a Stripe Checkout session for the authenticated user and the
 * requested plan. Returns the hosted-checkout URL for the client to
 * redirect to.
 *
 * Input body: { plan: "starter" | "pro" | "business" }
 * Output: { url } | { error }
 *
 * Dependencies:
 * - lib/auth/current-user
 * - lib/db/store (getSubscription, upsertSubscription)
 * - lib/stripe/client
 */
import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth/current-user";
import { getSubscription, upsertSubscription } from "@/lib/db/store";
import { ensurePriceId, getStripe, siteUrl } from "@/lib/stripe/client";
import type { PlanId } from "@/types/account";

export const runtime = "nodejs";

const bodySchema = z.object({
  plan: z.enum(["starter", "pro", "business"] as const),
});

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });
  }
  if (!user.emailVerifiedAt) {
    return NextResponse.json(
      { error: "EMAIL_NOT_VERIFIED" },
      { status: 403 }
    );
  }

  let body: { plan: PlanId };
  try {
    body = bodySchema.parse(await req.json());
  } catch {
    return NextResponse.json({ error: "INVALID_PLAN" }, { status: 400 });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      {
        error: "STRIPE_NOT_CONFIGURED",
        message:
          "Billing is not configured on this deployment. Set STRIPE_SECRET_KEY.",
      },
      { status: 503 }
    );
  }

  let priceId: string;
  try {
    priceId = await ensurePriceId(stripe, body.plan, "month");
  } catch (err) {
    console.error("[stripe] ensurePriceId failed", err);
    return NextResponse.json(
      {
        error: "PRICE_PROVISIONING_FAILED",
        message:
          err instanceof Error
            ? err.message
            : "Couldn't provision the Stripe Price for this plan.",
      },
      { status: 502 }
    );
  }

  // Reuse existing customer if we have one.
  const existing = await getSubscription(user.id);
  let customerId = existing?.stripeCustomerId;

  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user.email,
      name: user.name,
      metadata: { userId: user.id },
    });
    customerId = customer.id;
    // Persist the customer id even before checkout completes — webhooks
    // and the customer portal both need it later.
    await upsertSubscription({
      userId: user.id,
      plan: existing?.plan ?? "free",
      stripeCustomerId: customerId,
      stripeSubscriptionId: existing?.stripeSubscriptionId,
      periodStart: existing?.periodStart ?? Date.now(),
    });
  }

  const base = siteUrl();
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: customerId,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${base}/dashboard?upgrade=success&plan=${body.plan}`,
    cancel_url: `${base}/dashboard?upgrade=cancel`,
    allow_promotion_codes: true,
    automatic_tax: { enabled: false },
    metadata: { userId: user.id, plan: body.plan },
    subscription_data: {
      metadata: { userId: user.id, plan: body.plan },
    },
  });

  if (!session.url) {
    return NextResponse.json({ error: "STRIPE_NO_URL" }, { status: 502 });
  }
  return NextResponse.json({ url: session.url });
}
