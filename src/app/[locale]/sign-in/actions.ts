/**
 * Sign-in / sign-up / sign-out server actions
 *
 * Validates credentials, sets the session cookie, and redirects to the
 * dashboard on success.
 *
 * Inputs: FormData.
 * Outputs: redirect or { error } object for client form handling.
 *
 * Dependencies: lib/auth, lib/db/store.
 */
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { hashPassword, verifyPassword } from "@/lib/auth/hash";
import {
  SESSION_COOKIE_NAME,
  SESSION_TTL_MS,
  buildToken,
  cookieOptions,
} from "@/lib/auth/session";
import { createUser, findUserByEmail } from "@/lib/db/store";
import {
  sendWelcomeEmail,
  sendSignupAdminNotification,
} from "@/lib/email/send";
import { buildVerificationUrl } from "@/lib/auth/verification";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n/locales";

const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const signUpSchema = z.object({
  name: z.string().trim().min(1),
  email: z.string().email(),
  password: z.string().min(8),
});

export interface ActionResult {
  errorKey?: string;
}

async function setSessionCookie(uid: string): Promise<void> {
  const token = buildToken(uid);
  const jar = await cookies();
  jar.set(
    SESSION_COOKIE_NAME,
    token,
    cookieOptions(Math.floor(SESSION_TTL_MS / 1000))
  );
}

export async function signInAction(
  _prev: ActionResult | undefined,
  formData: FormData
): Promise<ActionResult> {
  const parsed = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { errorKey: "auth.error.invalid_email" };

  const user = await findUserByEmail(parsed.data.email);
  if (!user) return { errorKey: "auth.error.invalid_credentials" };

  const ok = await verifyPassword(parsed.data.password, user.passwordHash);
  if (!ok) return { errorKey: "auth.error.invalid_credentials" };

  await setSessionCookie(user.id);
  redirect("/dashboard");
}

export async function signUpAction(
  _prev: ActionResult | undefined,
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  };
  const localeRaw = String(formData.get("locale") ?? "");
  const locale = isLocale(localeRaw) ? localeRaw : DEFAULT_LOCALE;
  if (!raw.name || !raw.email || !raw.password) {
    return { errorKey: "auth.error.required" };
  }
  const parsed = signUpSchema.safeParse(raw);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    if (issue?.path[0] === "password") return { errorKey: "auth.error.weak_password" };
    if (issue?.path[0] === "email") return { errorKey: "auth.error.invalid_email" };
    return { errorKey: "auth.error.required" };
  }

  const existing = await findUserByEmail(parsed.data.email);
  if (existing) return { errorKey: "auth.error.email_taken" };

  const passwordHash = await hashPassword(parsed.data.password);
  const user = await createUser({
    email: parsed.data.email,
    name: parsed.data.name,
    passwordHash,
    locale,
  });
  await setSessionCookie(user.id);

  // Fire-and-forget — SMTP latency must not block the redirect.
  const verificationUrl = buildVerificationUrl(user.id, user.email);
  void sendWelcomeEmail({
    name: user.name,
    email: user.email,
    verificationUrl,
  });
  void sendSignupAdminNotification({ name: user.name, email: user.email });

  redirect("/dashboard?welcome=1");
}

export async function signOutAction(): Promise<void> {
  const jar = await cookies();
  jar.set(SESSION_COOKIE_NAME, "", cookieOptions(0));
  redirect("/");
}
