/**
 * Drizzle schema — Postgres (Neon)
 *
 * Tables:
 *  - users         account credentials & profile
 *  - subscriptions plan + Stripe references, one row per user
 *  - usage_records minutes tracked per summarized video
 *  - summaries     persisted AI summaries (history)
 *
 * Inputs: none (schema-only).
 * Outputs: typed Drizzle table objects + inferred types.
 *
 * Dependencies: drizzle-orm/pg-core.
 */
import {
  pgTable,
  text,
  bigint,
  integer,
  jsonb,
  boolean,
  index,
  uniqueIndex,
  timestamp,
} from "drizzle-orm/pg-core";
import type { StructuredSummary, VideoMeta } from "@/types/summary";
import type { PlanId } from "@/types/account";

export const users = pgTable(
  "users",
  {
    id: text("id").primaryKey(),
    email: text("email").notNull(),
    passwordHash: text("password_hash").notNull(),
    name: text("name").notNull(),
    createdAt: bigint("created_at", { mode: "number" }).notNull(),
    emailVerifiedAt: bigint("email_verified_at", { mode: "number" }),
  },
  (t) => ({
    emailUnique: uniqueIndex("users_email_unique").on(t.email),
  })
);

export const subscriptions = pgTable("subscriptions", {
  userId: text("user_id").primaryKey().references(() => users.id, { onDelete: "cascade" }),
  plan: text("plan").$type<PlanId>().notNull().default("free"),
  stripeCustomerId: text("stripe_customer_id"),
  stripeSubscriptionId: text("stripe_subscription_id"),
  periodStart: bigint("period_start", { mode: "number" }).notNull(),
});

export const usageRecords = pgTable(
  "usage_records",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    videoId: text("video_id").notNull(),
    durationSeconds: integer("duration_seconds").notNull(),
    createdAt: bigint("created_at", { mode: "number" }).notNull(),
  },
  (t) => ({
    userIdx: index("usage_records_user_idx").on(t.userId),
    createdIdx: index("usage_records_created_idx").on(t.createdAt),
  })
);

export const projects = pgTable(
  "projects",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    color: text("color").notNull(),
    createdAt: bigint("created_at", { mode: "number" }).notNull(),
  },
  (t) => ({
    userIdx: index("projects_user_idx").on(t.userId),
  })
);

export const summaries = pgTable(
  "summaries",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    projectId: text("project_id").references(() => projects.id, {
      onDelete: "set null",
    }),
    meta: jsonb("meta").$type<VideoMeta>().notNull(),
    summary: jsonb("summary").$type<StructuredSummary>().notNull(),
    transcript: text("transcript").notNull(),
    archived: boolean("archived").notNull().default(false),
    createdAt: bigint("created_at", { mode: "number" }).notNull(),
  },
  (t) => ({
    userIdx: index("summaries_user_idx").on(t.userId),
    projectIdx: index("summaries_project_idx").on(t.projectId),
    archivedIdx: index("summaries_archived_idx").on(t.archived),
  })
);

/** Convenience timestamp column kept around for future migrations. */
export const _ts = timestamp;
