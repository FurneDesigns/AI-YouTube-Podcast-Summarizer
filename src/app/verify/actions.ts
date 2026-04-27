/**
 * Resend verification email server action
 *
 * Used by the "didn't get the email?" link on /verify and by the
 * persistent verify banner on the dashboard.
 *
 * Inputs: none (reads current session).
 * Outputs: { ok } or { errorKey }.
 *
 * Dependencies: lib/auth, lib/email/send.
 */
"use server";

import { getCurrentUser } from "@/lib/auth/current-user";
import { buildVerificationUrl } from "@/lib/auth/verification";
import { sendWelcomeEmail } from "@/lib/email/send";

export interface ResendResult {
  ok?: boolean;
  errorKey?: string;
}

export async function resendVerificationAction(): Promise<ResendResult> {
  const user = await getCurrentUser();
  if (!user) return { errorKey: "auth.error.invalid_credentials" };
  if (user.emailVerifiedAt) return { ok: true };
  const url = buildVerificationUrl(user.id, user.email);
  await sendWelcomeEmail({ name: user.name, email: user.email, verificationUrl: url });
  return { ok: true };
}
