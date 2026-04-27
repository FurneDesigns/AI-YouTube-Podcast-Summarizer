/**
 * Current user helpers
 *
 * Reads the session cookie and resolves the corresponding User from the
 * data store. Returns null when unauthenticated.
 *
 * Inputs: none (reads next/headers cookies).
 * Outputs: User | null.
 *
 * Dependencies: next/headers, lib/auth/session, lib/db/store.
 */
import "server-only";
import { cookies } from "next/headers";
import { SESSION_COOKIE_NAME, verifyToken } from "./session";
import { findUserById } from "@/lib/db/store";
import type { User } from "@/types/account";

export async function getCurrentUser(): Promise<User | null> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE_NAME)?.value;
  const payload = verifyToken(token);
  if (!payload) return null;
  return findUserById(payload.uid);
}

export async function requireUser(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("UNAUTHENTICATED");
  }
  return user;
}
