/**
 * Usage enforcement helpers
 *
 * Computes a user's UsageSnapshot for the active billing window and
 * checks whether a new video of `durationSeconds` fits inside their
 * plan's allowance.
 *
 * Inputs: userId, durationSeconds.
 * Outputs: UsageSnapshot or boolean.
 *
 * Dependencies: lib/db/store, types/account.
 */
import "server-only";
import { getSubscription, listUsage } from "@/lib/db/store";
import { PLANS, type UsageSnapshot } from "@/types/account";

export async function getUsageSnapshot(userId: string): Promise<UsageSnapshot> {
  const sub = await getSubscription(userId);
  const plan = PLANS[sub?.plan ?? "free"];
  const periodStart = sub?.periodStart ?? Date.now();

  const sinceMs = plan.scope === "monthly" ? periodStart : undefined;
  const records = await listUsage(userId, sinceMs);
  const usedSeconds = records.reduce((acc, r) => acc + r.durationSeconds, 0);
  return {
    plan,
    usedSeconds,
    remainingSeconds: Math.max(0, plan.allowanceSeconds - usedSeconds),
    periodStart,
  };
}

export async function canSummarize(
  userId: string,
  durationSeconds: number
): Promise<{ allowed: boolean; snapshot: UsageSnapshot }> {
  const snapshot = await getUsageSnapshot(userId);
  return { allowed: snapshot.remainingSeconds >= durationSeconds, snapshot };
}
