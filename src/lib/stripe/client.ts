/**
 * Stripe client + plan ↔ price mapping
 *
 * Lazy singleton. Returns null when STRIPE_SECRET_KEY is missing so
 * billing routes can respond with a graceful demo-mode message instead
 * of crashing.
 *
 * Inputs: env vars STRIPE_SECRET_KEY, STRIPE_PRICE_STARTER/PRO/BUSINESS.
 * Outputs: Stripe instance | null, planToPriceId helper.
 *
 * Dependencies: stripe.
 */
import "server-only";
import Stripe from "stripe";
import { PLANS, type PlanId } from "@/types/account";

let cached: Stripe | null | undefined;
const priceCache = new Map<string, string>(); // `${planId}:${interval}` → price_…

export function getStripe(): Stripe | null {
  if (cached !== undefined) return cached;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    cached = null;
    return null;
  }
  cached = new Stripe(key, {
    typescript: true,
    appInfo: { name: "Scripty", version: "1.0.0" },
  });
  return cached;
}

export function planToPriceId(plan: PlanId): string | null {
  switch (plan) {
    case "starter":
      return process.env.STRIPE_PRICE_STARTER ?? null;
    case "pro":
      return process.env.STRIPE_PRICE_PRO ?? null;
    case "business":
      return process.env.STRIPE_PRICE_BUSINESS ?? null;
    case "free":
      return null;
  }
}

export function priceIdToPlan(priceId: string): PlanId | null {
  if (priceId === process.env.STRIPE_PRICE_STARTER) return "starter";
  if (priceId === process.env.STRIPE_PRICE_PRO) return "pro";
  if (priceId === process.env.STRIPE_PRICE_BUSINESS) return "business";
  return null;
}

export function siteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://ai-you-tube-podcast-summarizer.vercel.app"
  );
}

/**
 * Resolve a Stripe Price ID for the given plan, lazily provisioning the
 * Product + Price in Stripe on first use. Honors a `STRIPE_PRICE_*` env
 * override when explicitly set to a real `price_…` value.
 *
 * Strategy:
 *  1. If `STRIPE_PRICE_<PLAN>` is a valid `price_…` id → use it.
 *  2. Otherwise look up an existing Product tagged with
 *     `metadata.scripty_plan = <plan>` (matches one we created earlier).
 *  3. If none exists, create one. Then find a matching active recurring
 *     Price (same currency + amount + interval) on it, or create one.
 *  4. Cache the resolved Price ID in memory for the rest of the process.
 */
export async function ensurePriceId(
  stripe: Stripe,
  plan: PlanId,
  interval: "month" | "year" = "month"
): Promise<string> {
  // Explicit override wins (some teams pin curated prices).
  const override = planToPriceId(plan);
  if (override && override.startsWith("price_")) return override;

  const cacheKey = `${plan}:${interval}`;
  const memo = priceCache.get(cacheKey);
  if (memo) return memo;

  const planDef = PLANS[plan];
  if (!planDef || planDef.monthlyEur <= 0) {
    throw new Error(`Plan ${plan} is not billable.`);
  }

  // 1. Find-or-create the Product (one per plan, agnostic of interval).
  const search = await stripe.products.search({
    query: `metadata['scripty_plan']:'${plan}' AND active:'true'`,
    limit: 1,
  });
  let product: Stripe.Product | undefined = search.data[0];
  if (!product) {
    product = await stripe.products.create({
      name: `Scripty ${planDef.name}`,
      description: `${Math.round(planDef.allowanceSeconds / 3600)} hours of AI summarization per month`,
      metadata: { scripty_plan: plan },
    });
  }

  // 2. Find-or-create the recurring Price for this interval + amount.
  const monthlyCents = Math.round(planDef.monthlyEur * 100);
  // Yearly price = 12 × monthly with a 20% discount, matching the UI toggle.
  const amountCents = interval === "year"
    ? Math.round(monthlyCents * 12 * 0.8)
    : monthlyCents;

  const prices = await stripe.prices.list({
    product: product.id,
    active: true,
    limit: 100,
  });

  let price = prices.data.find(
    (p) =>
      p.recurring?.interval === interval &&
      p.unit_amount === amountCents &&
      p.currency === "eur"
  );

  if (!price) {
    price = await stripe.prices.create({
      product: product.id,
      currency: "eur",
      unit_amount: amountCents,
      recurring: { interval },
      metadata: { scripty_plan: plan, scripty_interval: interval },
    });
  }

  priceCache.set(cacheKey, price.id);
  return price.id;
}
