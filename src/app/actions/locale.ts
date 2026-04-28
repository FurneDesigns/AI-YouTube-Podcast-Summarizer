/**
 * setLocaleAction — switch the active locale.
 *
 * Persists the cookie (so non-[locale] routes still pick it up) AND
 * returns the destination path the client should navigate to. Locale
 * lives in the URL now, so the LanguageSelector calls this and then
 * pushes to the new path.
 *
 * Inputs: locale, currentPath.
 * Outputs: { ok, path } | { ok: false }.
 */
"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth/current-user";
import { updateUserLocale } from "@/lib/db/store";
import { isLocale, LOCALE_COOKIE, type Locale } from "@/lib/i18n/locales";
import { swapLocale } from "@/lib/i18n/path";

export interface SetLocaleResult {
  ok: boolean;
  path?: string;
}

export async function setLocaleAction(
  locale: string,
  currentPath: string = "/"
): Promise<SetLocaleResult> {
  if (!isLocale(locale)) return { ok: false };
  const c = await cookies();
  c.set(LOCALE_COOKIE, locale as Locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    httpOnly: false,
    sameSite: "lax",
  });
  const user = await getCurrentUser();
  if (user) {
    await updateUserLocale(user.id, locale);
  }
  // Preserve query string and hash when swapping the locale prefix.
  const queryStart = currentPath.search(/[?#]/);
  const pathOnly = queryStart === -1 ? currentPath : currentPath.slice(0, queryStart);
  const suffix = queryStart === -1 ? "" : currentPath.slice(queryStart);
  const next = `${swapLocale(pathOnly, locale)}${suffix}`;
  revalidatePath("/", "layout");
  return { ok: true, path: next };
}
