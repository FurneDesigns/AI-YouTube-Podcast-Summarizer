/**
 * File-backed JSON store (fallback)
 *
 * Used when DATABASE_URL is not configured. Persists records to a JSON
 * file under the OS temp dir (or `SCRIPTY_DB_PATH`).
 *
 * Inputs: read/write helpers.
 * Outputs: typed records.
 *
 * Dependencies: node:fs/promises, node:os, types/account.
 */
import "server-only";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { randomUUID } from "node:crypto";
import type {
  SavedSummary,
  Subscription,
  UsageRecord,
  User,
} from "@/types/account";

interface DbShape {
  users: User[];
  subscriptions: Subscription[];
  usage: UsageRecord[];
  summaries: SavedSummary[];
}

const EMPTY_DB: DbShape = { users: [], subscriptions: [], usage: [], summaries: [] };

const DB_PATH =
  process.env.SCRIPTY_DB_PATH ?? join(tmpdir(), "scripty", "db.json");

let cache: DbShape | null = null;
let writeQueue: Promise<void> = Promise.resolve();

async function readDb(): Promise<DbShape> {
  if (cache) return cache;
  try {
    const raw = await readFile(DB_PATH, "utf8");
    cache = { ...EMPTY_DB, ...JSON.parse(raw) };
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") {
      cache = { ...EMPTY_DB };
    } else {
      throw err;
    }
  }
  return cache!;
}

async function persist(): Promise<void> {
  await mkdir(dirname(DB_PATH), { recursive: true });
  await writeFile(DB_PATH, JSON.stringify(cache, null, 2), "utf8");
}

function enqueue<T>(fn: () => Promise<T>): Promise<T> {
  const next = writeQueue.then(fn);
  writeQueue = next.then(
    () => undefined,
    () => undefined
  );
  return next;
}

export const fsStore = {
  newId: () => randomUUID(),

  async findUserByEmail(email: string): Promise<User | null> {
    const db = await readDb();
    const lower = email.trim().toLowerCase();
    return db.users.find((u) => u.email.toLowerCase() === lower) ?? null;
  },
  async findUserById(id: string): Promise<User | null> {
    const db = await readDb();
    return db.users.find((u) => u.id === id) ?? null;
  },
  async createUser(input: {
    email: string;
    passwordHash: string;
    name: string;
  }): Promise<User> {
    return enqueue(async () => {
      const db = await readDb();
      const user: User = {
        id: randomUUID(),
        email: input.email.trim().toLowerCase(),
        passwordHash: input.passwordHash,
        name: input.name.trim(),
        createdAt: Date.now(),
        emailVerifiedAt: null,
      };
      db.users.push(user);
      db.subscriptions.push({
        userId: user.id,
        plan: "free",
        periodStart: Date.now(),
      });
      await persist();
      return user;
    });
  },
  async markEmailVerified(userId: string): Promise<void> {
    return enqueue(async () => {
      const db = await readDb();
      const u = db.users.find((x) => x.id === userId);
      if (!u) return;
      u.emailVerifiedAt = Date.now();
      await persist();
    });
  },
  async getSubscription(userId: string): Promise<Subscription | null> {
    const db = await readDb();
    return db.subscriptions.find((s) => s.userId === userId) ?? null;
  },
  async recordUsage(input: {
    userId: string;
    videoId: string;
    durationSeconds: number;
  }): Promise<UsageRecord> {
    return enqueue(async () => {
      const db = await readDb();
      const record: UsageRecord = {
        id: randomUUID(),
        userId: input.userId,
        videoId: input.videoId,
        durationSeconds: input.durationSeconds,
        createdAt: Date.now(),
      };
      db.usage.push(record);
      await persist();
      return record;
    });
  },
  async listUsage(userId: string, sinceEpochMs?: number): Promise<UsageRecord[]> {
    const db = await readDb();
    return db.usage
      .filter((r) => r.userId === userId)
      .filter((r) => (sinceEpochMs ? r.createdAt >= sinceEpochMs : true));
  },
  async saveSummary(
    input: Omit<SavedSummary, "id" | "createdAt">
  ): Promise<SavedSummary> {
    return enqueue(async () => {
      const db = await readDb();
      const saved: SavedSummary = {
        ...input,
        id: randomUUID(),
        createdAt: Date.now(),
      };
      db.summaries.push(saved);
      await persist();
      return saved;
    });
  },
  async listSummaries(userId: string): Promise<SavedSummary[]> {
    const db = await readDb();
    return db.summaries
      .filter((s) => s.userId === userId)
      .sort((a, b) => b.createdAt - a.createdAt);
  },
};

export type FsStore = typeof fsStore;
