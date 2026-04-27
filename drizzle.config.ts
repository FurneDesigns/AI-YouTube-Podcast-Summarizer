/**
 * Drizzle Kit config
 *
 * Drives `drizzle-kit generate` (SQL migrations) and
 * `drizzle-kit push` (apply schema directly to Neon).
 *
 * Loads `.env.local` first (Next-style), falling back to `.env`. Vercel
 * provides standard names like `DATABASE_URL` and `POSTGRES_URL` — we
 * accept either.
 */
import { config as loadEnv } from "dotenv";
import type { Config } from "drizzle-kit";

loadEnv({ path: ".env.local" });
loadEnv();

const url =
  process.env.DATABASE_URL ??
  process.env.POSTGRES_URL ??
  process.env.DATABASE_URL_UNPOOLED ??
  process.env.POSTGRES_URL_NON_POOLING ??
  "";

if (!url) {
  throw new Error(
    "No Postgres connection string found. Set DATABASE_URL (or POSTGRES_URL) in .env.local."
  );
}

export default {
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: { url },
  verbose: false,
  strict: false,
} satisfies Config;
