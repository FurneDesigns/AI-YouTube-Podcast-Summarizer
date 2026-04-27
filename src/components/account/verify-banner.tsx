/**
 * VerifyBanner (client)
 *
 * Persistent strip displayed inside the dashboard while the user's
 * email is unverified. Includes a resend-email action.
 *
 * Inputs: email (string).
 * Outputs: <div>.
 *
 * Dependencies: lucide-react, resend button.
 */
"use client";

import { Mail } from "lucide-react";
import { ResendButton } from "@/app/verify/resend-button";

export function VerifyBanner({ email }: { email: string }) {
  return (
    <div className="mx-auto mb-6 flex max-w-7xl flex-col items-start gap-3 rounded-2xl border border-[var(--acid)]/25 bg-[linear-gradient(180deg,rgba(214,255,55,0.08),transparent)] p-4 sm:flex-row sm:items-center sm:gap-4">
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--acid)]/40 bg-[var(--acid)]/15 text-[var(--acid)]">
        <Mail className="h-4 w-4" />
      </span>
      <div className="flex-1 min-w-0">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45">
          Email not yet verified
        </p>
        <p className="mt-1 text-sm text-foreground/80">
          We sent a confirmation link to{" "}
          <span className="text-foreground">{email}</span>. Click it to unlock
          everything.
        </p>
      </div>
      <ResendButton size="sm" variant="acid" />
    </div>
  );
}
