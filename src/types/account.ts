/**
 * Account contract types
 *
 * Core entities for the SaaS layer: users, subscriptions, usage, summaries.
 *
 * Inputs: none (type-only).
 * Outputs: types reused by db, auth, API routes and UI.
 */
import type {
  StructuredSummary,
  TranscriptSegment,
  Translations,
  VideoMeta,
} from "./summary";

export type PlanId = "free" | "starter" | "pro" | "business";

/** Quotas exposed across the three meter types the hub tracks.
 *  Each tool in `lib/tools/registry` declares which meter it uses. */
export interface PlanQuotas {
  /** Video / audio: seconds available per period. */
  videoMinutes: number;
  /** Text generation: tokens per period (across all text/AI tools). */
  textTokens: number;
  /** AI media generator: images per period. */
  mediaImages: number;
}

export interface Plan {
  id: PlanId;
  name: string;
  monthlyEur: number;
  /** Allowance in seconds (alias of `quotas.videoMinutes`). Kept for
   *  backwards compatibility with code that pre-dates the multi-meter
   *  model; new code should read from `quotas` directly. */
  allowanceSeconds: number;
  /** "total" (capped lifetime) or "monthly" (resets at billing period). */
  scope: "total" | "monthly";
  /** Per-meter quotas — drives the multi-meter dashboard plan card
   *  and the pricing comparison table. */
  quotas: PlanQuotas;
}

export const PLANS: Record<PlanId, Plan> = {
  free: {
    id: "free",
    name: "Free",
    monthlyEur: 0,
    allowanceSeconds: 2 * 3600,
    scope: "total",
    quotas: { videoMinutes: 2 * 3600, textTokens: 50_000, mediaImages: 10 },
  },
  starter: {
    id: "starter",
    name: "Starter",
    monthlyEur: 9,
    allowanceSeconds: 10 * 3600,
    scope: "monthly",
    quotas: { videoMinutes: 10 * 3600, textTokens: 500_000, mediaImages: 50 },
  },
  pro: {
    id: "pro",
    name: "Pro",
    monthlyEur: 19,
    allowanceSeconds: 30 * 3600,
    scope: "monthly",
    quotas: { videoMinutes: 30 * 3600, textTokens: 2_000_000, mediaImages: 200 },
  },
  business: {
    id: "business",
    name: "Business",
    monthlyEur: 49,
    allowanceSeconds: 100 * 3600,
    scope: "monthly",
    quotas: { videoMinutes: 100 * 3600, textTokens: 8_000_000, mediaImages: 800 },
  },
};

export interface User {
  id: string;
  email: string;
  /** scrypt salted hash, base64. */
  passwordHash: string;
  /** Display name. */
  name: string;
  /** UI locale captured at signup. Drives transactional email language. */
  locale: string;
  createdAt: number; // epoch ms
  /** epoch ms when the user clicked the email confirmation link, null until verified. */
  emailVerifiedAt: number | null;
}

export interface Subscription {
  userId: string;
  plan: PlanId;
  /** Stripe customer / subscription ids — populated when wired up. */
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  /** Period start used for "monthly" scope reset. */
  periodStart: number; // epoch ms
}

export interface UsageRecord {
  id: string;
  userId: string;
  videoId: string;
  durationSeconds: number;
  createdAt: number;
}

export interface Project {
  id: string;
  userId: string;
  name: string;
  /** Brand-friendly hex value, e.g. "#a855f7". */
  color: string;
  createdAt: number;
}

/** Six-color palette projects can pick from. */
export const PROJECT_COLORS: { id: string; hex: string; label: string }[] = [
  { id: "violet",  hex: "#a855f7", label: "Violet" },
  { id: "pink",    hex: "#ec4899", label: "Pink" },
  { id: "indigo",  hex: "#6366f1", label: "Indigo" },
  { id: "cyan",    hex: "#22d3ee", label: "Cyan" },
  { id: "amber",   hex: "#fbbf24", label: "Amber" },
  { id: "acid",    hex: "#d6ff37", label: "Acid" },
];

export interface SavedSummary {
  id: string;
  userId: string;
  meta: VideoMeta;
  summary: StructuredSummary;
  transcript: string;
  /** Timestamped transcript segments — null on older rows. */
  segments: TranscriptSegment[] | null;
  /** Cached AI translations keyed by ISO 639-1 language code. */
  translations: Translations;
  createdAt: number;
  archived: boolean;
  projectId: string | null;
}

export interface UsageSnapshot {
  plan: Plan;
  usedSeconds: number;
  remainingSeconds: number;
  /** Period start for the current "billing month" if applicable. */
  periodStart: number;
}
