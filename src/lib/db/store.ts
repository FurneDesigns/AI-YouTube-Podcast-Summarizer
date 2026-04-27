/**
 * Unified data-access layer
 *
 * Routes calls to either:
 *   - Neon + Drizzle (when DATABASE_URL is configured) — production path
 *   - File-backed JSON store — local-dev / demo fallback
 *
 * This keeps the rest of the app oblivious to where data lives.
 *
 * Inputs: high-level query helpers.
 * Outputs: typed records.
 *
 * Dependencies: drizzle-orm, db client, schema, fs fallback, types/account.
 */
import "server-only";
import { randomUUID } from "node:crypto";
import { and, desc, eq, gte } from "drizzle-orm";
import { getDb, schema } from "./client";
import { fsStore } from "./store-fs";
import type {
  SavedSummary,
  Subscription,
  UsageRecord,
  User,
} from "@/types/account";

export function newId(): string {
  return randomUUID();
}

export function isPersisted(): boolean {
  return getDb() !== null;
}

/* ---------- Users ---------- */

export async function findUserByEmail(email: string): Promise<User | null> {
  const db = getDb();
  if (!db) return fsStore.findUserByEmail(email);
  const rows = await db
    .select()
    .from(schema.users)
    .where(eq(schema.users.email, email.trim().toLowerCase()))
    .limit(1);
  return rows[0] ?? null;
}

export async function findUserById(id: string): Promise<User | null> {
  const db = getDb();
  if (!db) return fsStore.findUserById(id);
  const rows = await db
    .select()
    .from(schema.users)
    .where(eq(schema.users.id, id))
    .limit(1);
  return rows[0] ?? null;
}

export async function createUser(input: {
  email: string;
  passwordHash: string;
  name: string;
}): Promise<User> {
  const db = getDb();
  if (!db) return fsStore.createUser(input);
  const user: User = {
    id: newId(),
    email: input.email.trim().toLowerCase(),
    passwordHash: input.passwordHash,
    name: input.name.trim(),
    createdAt: Date.now(),
    emailVerifiedAt: null,
  };
  await db.insert(schema.users).values(user);
  await db.insert(schema.subscriptions).values({
    userId: user.id,
    plan: "free",
    periodStart: Date.now(),
  });
  return user;
}

export async function markEmailVerified(userId: string): Promise<void> {
  const db = getDb();
  if (!db) return fsStore.markEmailVerified(userId);
  await db
    .update(schema.users)
    .set({ emailVerifiedAt: Date.now() })
    .where(eq(schema.users.id, userId));
}

/* ---------- Subscriptions ---------- */

export async function getSubscription(userId: string): Promise<Subscription | null> {
  const db = getDb();
  if (!db) return fsStore.getSubscription(userId);
  const rows = await db
    .select()
    .from(schema.subscriptions)
    .where(eq(schema.subscriptions.userId, userId))
    .limit(1);
  const row = rows[0];
  if (!row) return null;
  return {
    userId: row.userId,
    plan: row.plan,
    stripeCustomerId: row.stripeCustomerId ?? undefined,
    stripeSubscriptionId: row.stripeSubscriptionId ?? undefined,
    periodStart: row.periodStart,
  };
}

/* ---------- Usage ---------- */

export async function recordUsage(input: {
  userId: string;
  videoId: string;
  durationSeconds: number;
}): Promise<UsageRecord> {
  const db = getDb();
  if (!db) return fsStore.recordUsage(input);
  const record: UsageRecord = {
    id: newId(),
    userId: input.userId,
    videoId: input.videoId,
    durationSeconds: input.durationSeconds,
    createdAt: Date.now(),
  };
  await db.insert(schema.usageRecords).values(record);
  return record;
}

export async function listUsage(
  userId: string,
  sinceEpochMs?: number
): Promise<UsageRecord[]> {
  const db = getDb();
  if (!db) return fsStore.listUsage(userId, sinceEpochMs);
  const where =
    sinceEpochMs !== undefined
      ? and(
          eq(schema.usageRecords.userId, userId),
          gte(schema.usageRecords.createdAt, sinceEpochMs)
        )
      : eq(schema.usageRecords.userId, userId);
  return await db.select().from(schema.usageRecords).where(where);
}

/* ---------- Saved summaries ---------- */

export async function saveSummary(
  input: Omit<SavedSummary, "id" | "createdAt">
): Promise<SavedSummary> {
  const db = getDb();
  if (!db) return fsStore.saveSummary(input);
  const saved: SavedSummary = {
    ...input,
    id: newId(),
    createdAt: Date.now(),
  };
  await db.insert(schema.summaries).values(saved);
  return saved;
}

export async function listSummaries(userId: string): Promise<SavedSummary[]> {
  const db = getDb();
  if (!db) return fsStore.listSummaries(userId);
  return await db
    .select()
    .from(schema.summaries)
    .where(eq(schema.summaries.userId, userId))
    .orderBy(desc(schema.summaries.createdAt));
}
