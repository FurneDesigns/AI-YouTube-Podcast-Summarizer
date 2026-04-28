/**
 * POST /api/waitlist
 *
 * Records a waitlist signup for an upcoming AI tool and fires two
 * emails: a localized confirmation to the user and an admin
 * notification to hello@hubly.app. Idempotent on (email, toolSlug) —
 * re-submitting the same pair returns 200 without sending again.
 *
 * Inputs: JSON { email, toolSlug, locale? }.
 * Outputs: { ok: true }.
 *
 * Dependencies: drizzle (waitlist_signups), email helpers, locales.
 */
import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { eq, and } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { waitlistSignups } from "@/lib/db/schema";
import {
  sendWaitlistUserEmail,
  sendWaitlistAdminNotification,
} from "@/lib/email/send";
import { pickEmailLocale } from "@/lib/email/strings";
import { getToolBySlug } from "@/lib/tools/registry";
import { en } from "@/lib/i18n/locales/en";
import { es } from "@/lib/i18n/locales/es";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "BAD_JSON" }, { status: 400 });
  }
  const { email, toolSlug, locale: rawLocale } = (body ?? {}) as {
    email?: string;
    toolSlug?: string;
    locale?: string;
  };
  if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "INVALID_EMAIL" }, { status: 400 });
  }
  if (!toolSlug || typeof toolSlug !== "string") {
    return NextResponse.json({ error: "INVALID_TOOL" }, { status: 400 });
  }
  const tool = getToolBySlug(toolSlug);
  if (!tool) {
    return NextResponse.json({ error: "UNKNOWN_TOOL" }, { status: 400 });
  }

  const locale = pickEmailLocale(rawLocale);
  const dict = locale === "es" ? es : en;
  const toolName = dict[tool.nameKey] ?? tool.slug;

  const db = getDb();
  if (db) {
    const existing = await db
      .select({ id: waitlistSignups.id })
      .from(waitlistSignups)
      .where(
        and(
          eq(waitlistSignups.email, email.toLowerCase()),
          eq(waitlistSignups.toolSlug, toolSlug)
        )
      )
      .limit(1);
    if (existing.length === 0) {
      await db.insert(waitlistSignups).values({
        id: randomUUID(),
        email: email.toLowerCase(),
        toolSlug,
        locale,
        userAgent: req.headers.get("user-agent") ?? null,
        referer: req.headers.get("referer") ?? null,
        createdAt: Date.now(),
      });
      // Only send emails on the first submission for this pair.
      await Promise.allSettled([
        sendWaitlistUserEmail({ email, toolName, locale }),
        sendWaitlistAdminNotification({ email, toolName, locale }),
      ]);
    }
  } else {
    // No DB configured (local dev) — still send the emails so the
    // flow is testable end-to-end.
    await Promise.allSettled([
      sendWaitlistUserEmail({ email, toolName, locale }),
      sendWaitlistAdminNotification({ email, toolName, locale }),
    ]);
  }

  return NextResponse.json({ ok: true });
}
