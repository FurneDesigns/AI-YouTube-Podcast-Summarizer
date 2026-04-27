/**
 * setLocaleAction — persists the user's preferred locale in a cookie
 * and revalidates the entire layout so server components re-render
 * with translated copy.
 *
 * Inputs: locale (must be in SUPPORTED_LOCALES).
 * Outputs: void (revalidates).
 */
"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import {
  LOCALE_COOKIE,
  SUPPORTED_LOCALES,
  type Locale,
} from "@/lib/i18n/locales";

export async function setLocaleAction(locale: string): Promise<void> {
  if (!(SUPPORTED_LOCALES as readonly string[]).includes(locale)) return;
  const c = await cookies();
  c.set(LOCALE_COOKIE, locale as Locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    httpOnly: false,
    sameSite: "lax",
  });
  revalidatePath("/", "layout");
}
