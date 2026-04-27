/**
 * UsageStripServer
 *
 * Server-rendered usage bar shown to authenticated users above the
 * summarizer input. Returns null when signed out (so the home page UI
 * stays clean for visitors).
 *
 * Inputs: none (reads session).
 * Outputs: <div> | null.
 *
 * Dependencies: lib/auth, UsageBar.
 */
import { getCurrentUser } from "@/lib/auth/current-user";
import { getUsageSnapshot } from "@/lib/auth/usage";
import { UsageBar } from "@/components/account/usage-bar";
import { getServerT } from "@/lib/i18n/server";

export async function UsageStripServer() {
  const user = await getCurrentUser();
  if (!user) return null;
  const [snapshot, t] = await Promise.all([
    getUsageSnapshot(user.id),
    getServerT(),
  ]);
  return (
    <div className="mx-auto mb-5 max-w-3xl">
      <div className="rounded-3xl border border-white/8 bg-white/[0.025] p-5">
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
            ◦ {t("usage_strip.signed_in_as")} {user.name}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--acid)]">
            {snapshot.plan.name}
          </span>
        </div>
        <UsageBar
          usedSeconds={snapshot.usedSeconds}
          allowanceSeconds={snapshot.plan.allowanceSeconds}
          scope={snapshot.plan.scope}
          compact
        />
      </div>
    </div>
  );
}
