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
import { and, asc, desc, eq, gte } from "drizzle-orm";
import { getDb, schema } from "./client";
import { fsStore } from "./store-fs";
import type {
  Project,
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

export async function upsertSubscription(input: Subscription): Promise<void> {
  const db = getDb();
  if (!db) return fsStore.upsertSubscription(input);
  // Drizzle has onConflictDoUpdate for upsert.
  await db
    .insert(schema.subscriptions)
    .values({
      userId: input.userId,
      plan: input.plan,
      stripeCustomerId: input.stripeCustomerId ?? null,
      stripeSubscriptionId: input.stripeSubscriptionId ?? null,
      periodStart: input.periodStart,
    })
    .onConflictDoUpdate({
      target: schema.subscriptions.userId,
      set: {
        plan: input.plan,
        stripeCustomerId: input.stripeCustomerId ?? null,
        stripeSubscriptionId: input.stripeSubscriptionId ?? null,
        periodStart: input.periodStart,
      },
    });
}

export async function findSubscriptionByCustomerId(
  customerId: string
): Promise<Subscription | null> {
  const db = getDb();
  if (!db) return fsStore.findSubscriptionByCustomerId(customerId);
  const rows = await db
    .select()
    .from(schema.subscriptions)
    .where(eq(schema.subscriptions.stripeCustomerId, customerId))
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
  input: Omit<SavedSummary, "id" | "createdAt" | "archived" | "projectId"> & {
    archived?: boolean;
    projectId?: string | null;
  }
): Promise<SavedSummary> {
  const db = getDb();
  if (!db) return fsStore.saveSummary(input);
  const saved: SavedSummary = {
    ...input,
    archived: input.archived ?? false,
    projectId: input.projectId ?? null,
    id: newId(),
    createdAt: Date.now(),
  };
  await db.insert(schema.summaries).values(saved);
  return saved;
}

export async function listSummaries(userId: string): Promise<SavedSummary[]> {
  const db = getDb();
  if (!db) return fsStore.listSummaries(userId);
  const rows = await db
    .select()
    .from(schema.summaries)
    .where(eq(schema.summaries.userId, userId))
    .orderBy(desc(schema.summaries.createdAt));
  return rows.map((r) => ({ ...r, projectId: r.projectId ?? null }));
}

export async function findSummaryById(id: string): Promise<SavedSummary | null> {
  const db = getDb();
  if (!db) return fsStore.findSummaryById(id);
  const rows = await db
    .select()
    .from(schema.summaries)
    .where(eq(schema.summaries.id, id))
    .limit(1);
  const row = rows[0];
  if (!row) return null;
  return { ...row, projectId: row.projectId ?? null };
}

export async function deleteSummary(id: string, userId: string): Promise<void> {
  const db = getDb();
  if (!db) return fsStore.deleteSummary(id, userId);
  await db
    .delete(schema.summaries)
    .where(
      and(eq(schema.summaries.id, id), eq(schema.summaries.userId, userId))
    );
}

export async function setSummaryArchived(
  id: string,
  userId: string,
  archived: boolean
): Promise<void> {
  const db = getDb();
  if (!db) return fsStore.setSummaryArchived(id, userId, archived);
  await db
    .update(schema.summaries)
    .set({ archived })
    .where(
      and(eq(schema.summaries.id, id), eq(schema.summaries.userId, userId))
    );
}

export async function setSummaryProject(
  id: string,
  userId: string,
  projectId: string | null
): Promise<void> {
  const db = getDb();
  if (!db) return fsStore.setSummaryProject(id, userId, projectId);
  await db
    .update(schema.summaries)
    .set({ projectId })
    .where(
      and(eq(schema.summaries.id, id), eq(schema.summaries.userId, userId))
    );
}

/* ---------- Projects ---------- */

export async function listProjects(userId: string): Promise<Project[]> {
  const db = getDb();
  if (!db) return fsStore.listProjects(userId);
  return await db
    .select()
    .from(schema.projects)
    .where(eq(schema.projects.userId, userId))
    .orderBy(asc(schema.projects.createdAt));
}

export async function createProject(input: {
  userId: string;
  name: string;
  color: string;
}): Promise<Project> {
  const db = getDb();
  if (!db) return fsStore.createProject(input);
  const project: Project = {
    id: newId(),
    userId: input.userId,
    name: input.name.trim(),
    color: input.color,
    createdAt: Date.now(),
  };
  await db.insert(schema.projects).values(project);
  return project;
}

export async function deleteProject(id: string, userId: string): Promise<void> {
  const db = getDb();
  if (!db) return fsStore.deleteProject(id, userId);
  await db
    .delete(schema.projects)
    .where(
      and(eq(schema.projects.id, id), eq(schema.projects.userId, userId))
    );
}

export async function renameProject(
  id: string,
  userId: string,
  name: string
): Promise<void> {
  const db = getDb();
  if (!db) return fsStore.renameProject(id, userId, name);
  await db
    .update(schema.projects)
    .set({ name: name.trim() })
    .where(
      and(eq(schema.projects.id, id), eq(schema.projects.userId, userId))
    );
}
