/**
 * Email verification tokens
 *
 * Stateless HMAC-signed tokens carrying { uid, email, exp } so we don't
 * need a separate `email_verifications` DB table. Reuses SESSION_SECRET.
 *
 * Inputs: buildVerificationToken(uid, email), verifyVerificationToken(token).
 * Outputs: token string / parsed payload.
 *
 * Dependencies: node:crypto.
 */
import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { SITE_URL } from "@/lib/seo/urls";

const TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

interface VerificationPayload {
  uid: string;
  email: string;
  iat: number;
  exp: number;
}

function getSecret(): string {
  return (
    process.env.SESSION_SECRET ??
    "hubly-dev-fallback-do-not-use-in-prod-please-set-SESSION_SECRET"
  );
}

function sign(body: string): string {
  return createHmac("sha256", getSecret() + ":verify").update(body).digest("base64url");
}

export function buildVerificationToken(uid: string, email: string): string {
  const now = Date.now();
  const payload: VerificationPayload = {
    uid,
    email: email.toLowerCase(),
    iat: now,
    exp: now + TTL_MS,
  };
  const body = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  return `${body}.${sign(body)}`;
}

export function verifyVerificationToken(
  token: string | undefined | null
): VerificationPayload | null {
  if (!token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const a = Buffer.from(sig);
  const b = Buffer.from(sign(body));
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const payload = JSON.parse(
      Buffer.from(body, "base64url").toString("utf8")
    ) as VerificationPayload;
    if (
      typeof payload.uid !== "string" ||
      typeof payload.email !== "string" ||
      typeof payload.exp !== "number"
    )
      return null;
    if (payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export function buildVerificationUrl(
  uid: string,
  email: string,
  siteUrl?: string
): string {
  // Strip any trailing slash from a caller-supplied override; the
  // shared SITE_URL constant is already normalized.
  const base = (siteUrl ?? SITE_URL).replace(/\/+$/, "");
  return `${base}/verify?token=${encodeURIComponent(buildVerificationToken(uid, email))}`;
}
