/**
 * File-backed JSON store (fallback)
 *
 * Used when DATABASE_URL is not configured. Persists records to a JSON
 * file under the OS temp dir (or `HUBLY_DB_PATH`).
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
  Project,
  SavedSummary,
  Subscription,
  UsageRecord,
  User,
} from "@/types/account";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n/locales";

interface AnonUsageRow {
  ip: string;
  videoId: string;
  durationSeconds: number;
  userAgent: string | null;
  createdAt: number;
}

interface DbShape {
  users: User[];
  subscriptions: Subscription[];
  usage: UsageRecord[];
  summaries: SavedSummary[];
  projects: Project[];
  anonUsage: AnonUsageRow[];
}

const EMPTY_DB: DbShape = {
  users: [],
  subscriptions: [],
  usage: [],
  summaries: [],
  projects: [],
  anonUsage: [],
};

const DB_PATH =
  process.env.HUBLY_DB_PATH ?? join(tmpdir(), "hubly", "db.json");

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
    locale?: string;
  }): Promise<User> {
    return enqueue(async () => {
      const db = await readDb();
      const user: User = {
        id: randomUUID(),
        email: input.email.trim().toLowerCase(),
        passwordHash: input.passwordHash,
        name: input.name.trim(),
        locale: isLocale(input.locale) ? input.locale : DEFAULT_LOCALE,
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
  async updateUserLocale(userId: string, locale: string): Promise<void> {
    return enqueue(async () => {
      const db = await readDb();
      const u = db.users.find((x) => x.id === userId);
      if (!u) return;
      u.locale = isLocale(locale) ? locale : DEFAULT_LOCALE;
      await persist();
    });
  },
  async getSubscription(userId: string): Promise<Subscription | null> {
    const db = await readDb();
    return db.subscriptions.find((s) => s.userId === userId) ?? null;
  },
  async upsertSubscription(input: Subscription): Promise<void> {
    return enqueue(async () => {
      const db = await readDb();
      const idx = db.subscriptions.findIndex((s) => s.userId === input.userId);
      if (idx === -1) db.subscriptions.push(input);
      else db.subscriptions[idx] = input;
      await persist();
    });
  },
  async findSubscriptionByCustomerId(
    customerId: string
  ): Promise<Subscription | null> {
    const db = await readDb();
    return (
      db.subscriptions.find((s) => s.stripeCustomerId === customerId) ?? null
    );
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
    input: Omit<
      SavedSummary,
      | "id"
      | "createdAt"
      | "archived"
      | "projectId"
      | "translations"
      | "segments"
    > & {
      archived?: boolean;
      projectId?: string | null;
      translations?: SavedSummary["translations"];
      segments?: SavedSummary["segments"];
    }
  ): Promise<SavedSummary> {
    return enqueue(async () => {
      const db = await readDb();
      const saved: SavedSummary = {
        ...input,
        archived: input.archived ?? false,
        projectId: input.projectId ?? null,
        translations: input.translations ?? {},
        segments: input.segments ?? null,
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
      .map((s) => ({
        ...s,
        archived: s.archived ?? false,
        projectId: s.projectId ?? null,
        translations: s.translations ?? {},
        segments: s.segments ?? null,
      }))
      .sort((a, b) => b.createdAt - a.createdAt);
  },
  async findSummaryById(id: string): Promise<SavedSummary | null> {
    const db = await readDb();
    const s = db.summaries.find((x) => x.id === id);
    if (!s) return null;
    return {
      ...s,
      archived: s.archived ?? false,
      projectId: s.projectId ?? null,
      translations: s.translations ?? {},
      segments: s.segments ?? null,
    };
  },
  async deleteSummary(id: string, userId: string): Promise<void> {
    return enqueue(async () => {
      const db = await readDb();
      db.summaries = db.summaries.filter(
        (s) => !(s.id === id && s.userId === userId)
      );
      await persist();
    });
  },
  async setSummaryArchived(
    id: string,
    userId: string,
    archived: boolean
  ): Promise<void> {
    return enqueue(async () => {
      const db = await readDb();
      const s = db.summaries.find((x) => x.id === id && x.userId === userId);
      if (s) s.archived = archived;
      await persist();
    });
  },
  async setSummaryProject(
    id: string,
    userId: string,
    projectId: string | null
  ): Promise<void> {
    return enqueue(async () => {
      const db = await readDb();
      const s = db.summaries.find((x) => x.id === id && x.userId === userId);
      if (s) s.projectId = projectId;
      await persist();
    });
  },
  async setSummaryTranslation(
    id: string,
    userId: string,
    language: string,
    translation: SavedSummary["translations"][string]
  ): Promise<void> {
    return enqueue(async () => {
      const db = await readDb();
      const s = db.summaries.find((x) => x.id === id && x.userId === userId);
      if (!s) return;
      s.translations = { ...(s.translations ?? {}), [language]: translation };
      await persist();
    });
  },

  /* ---------- Projects ---------- */
  async listProjects(userId: string): Promise<Project[]> {
    const db = await readDb();
    return db.projects
      .filter((p) => p.userId === userId)
      .sort((a, b) => a.createdAt - b.createdAt);
  },
  async createProject(input: {
    userId: string;
    name: string;
    color: string;
  }): Promise<Project> {
    return enqueue(async () => {
      const db = await readDb();
      const project: Project = {
        id: randomUUID(),
        userId: input.userId,
        name: input.name.trim(),
        color: input.color,
        createdAt: Date.now(),
      };
      db.projects.push(project);
      await persist();
      return project;
    });
  },
  async deleteProject(id: string, userId: string): Promise<void> {
    return enqueue(async () => {
      const db = await readDb();
      db.projects = db.projects.filter(
        (p) => !(p.id === id && p.userId === userId)
      );
      db.summaries.forEach((s) => {
        if (s.projectId === id) s.projectId = null;
      });
      await persist();
    });
  },
  async renameProject(id: string, userId: string, name: string): Promise<void> {
    return enqueue(async () => {
      const db = await readDb();
      const p = db.projects.find((x) => x.id === id && x.userId === userId);
      if (p) p.name = name.trim();
      await persist();
    });
  },

  /* ---------- Anonymous (pre-signup) usage cap ---------- */
  async getAnonUsage(ip: string): Promise<AnonUsageRow | null> {
    const db = await readDb();
    return db.anonUsage?.find((r) => r.ip === ip) ?? null;
  },
  async recordAnonUsage(input: AnonUsageRow): Promise<void> {
    return enqueue(async () => {
      const db = await readDb();
      if (!db.anonUsage) db.anonUsage = [];
      const idx = db.anonUsage.findIndex((r) => r.ip === input.ip);
      if (idx >= 0) db.anonUsage[idx] = input;
      else db.anonUsage.push(input);
      await persist();
    });
  },
};

export type FsStore = typeof fsStore;
