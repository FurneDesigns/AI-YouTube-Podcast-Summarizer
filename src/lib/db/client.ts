/**
 * Neon + Drizzle client
 *
 * Lazily instantiates a Drizzle client backed by Neon's HTTP driver.
 * Returns null when DATABASE_URL is not configured so callers can fall
 * back to the file-backed store for local dev / demo mode.
 *
 * Inputs: env var DATABASE_URL.
 * Outputs: Drizzle PG client or null.
 *
 * Dependencies: drizzle-orm/neon-http, @neondatabase/serverless.
 */
import "server-only";
import { neon } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "./schema";

let cached: NeonHttpDatabase<typeof schema> | null | undefined;

export function getDb(): NeonHttpDatabase<typeof schema> | null {
  if (cached !== undefined) return cached;
  // Accept the standard Vercel/Neon env aliases — pooled URL preferred
  // for serverless workloads (Neon's HTTP driver doesn't pool itself).
  const url =
    process.env.DATABASE_URL ??
    process.env.POSTGRES_URL ??
    process.env.DATABASE_URL_UNPOOLED ??
    process.env.POSTGRES_URL_NON_POOLING;
  if (!url) {
    cached = null;
    return null;
  }
  const sql = neon(url);
  cached = drizzle(sql, { schema });
  return cached;
}

export { schema };
