/**
 * Session cookies
 *
 * HMAC-SHA256 signed payloads stored in an httpOnly cookie. No JWT lib —
 * just Node crypto. Token format: `<base64url(payload-json)>.<base64url(sig)>`.
 *
 * Inputs: signSession(payload), verifySession(token).
 * Outputs: typed payload or null.
 *
 * Dependencies: node:crypto.
 */
import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

export interface SessionPayload {
  uid: string;
  /** Issued-at epoch ms. */
  iat: number;
  /** Expiry epoch ms. */
  exp: number;
}

const COOKIE_NAME = "scripty_sess";
const DEFAULT_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

function getSecret(): string {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 16) {
    // Dev fallback: stable per-process secret. Warn loudly the first time.
    if (!process.env.__SCRIPTY_DEV_SECRET_WARNED__) {
      console.warn(
        "[scripty] SESSION_SECRET is unset or too short — using a dev-only fallback. Set SESSION_SECRET in production."
      );
      process.env.__SCRIPTY_DEV_SECRET_WARNED__ = "1";
    }
    return "scripty-dev-fallback-do-not-use-in-prod-please-set-SESSION_SECRET";
  }
  return s;
}

function b64urlEncode(buf: Buffer): string {
  return buf.toString("base64url");
}

function sign(payload: string): string {
  return createHmac("sha256", getSecret()).update(payload).digest("base64url");
}

export function buildToken(uid: string, ttlMs = DEFAULT_TTL_MS): string {
  const now = Date.now();
  const payload: SessionPayload = { uid, iat: now, exp: now + ttlMs };
  const body = b64urlEncode(Buffer.from(JSON.stringify(payload), "utf8"));
  const sig = sign(body);
  return `${body}.${sig}`;
}

export function verifyToken(token: string | undefined | null): SessionPayload | null {
  if (!token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const expected = sign(body);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as SessionPayload;
    if (typeof payload.uid !== "string" || typeof payload.exp !== "number") return null;
    if (payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export const SESSION_COOKIE_NAME = COOKIE_NAME;
export const SESSION_TTL_MS = DEFAULT_TTL_MS;

/** Cookie attributes shared between set/clear ops. */
export function cookieOptions(maxAgeSeconds?: number) {
  return {
    httpOnly: true as const,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: maxAgeSeconds,
  };
}
