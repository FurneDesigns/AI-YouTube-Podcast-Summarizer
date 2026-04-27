/**
 * Contact form server action
 *
 * Validates the input with Zod and dispatches the email to the admin
 * inbox via the existing SMTP transport. Returns a structured result
 * the form can react to.
 *
 * Inputs: { name, email, topic, message }.
 * Outputs: { ok } | { errorKey }.
 *
 * Dependencies: zod, lib/email/send.
 */
"use server";

import { z } from "zod";
import { sendContactInquiry } from "@/lib/email/send";

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().email().max(200),
  topic: z.string().trim().min(1).max(40),
  message: z.string().trim().min(1).max(4000),
});

export interface ContactResult {
  ok?: boolean;
  errorKey?: string;
}

export async function sendContactAction(input: {
  name: string;
  email: string;
  topic: string;
  message: string;
}): Promise<ContactResult> {
  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    return { errorKey: "auth.error.required" };
  }
  try {
    await sendContactInquiry(parsed.data);
    return { ok: true };
  } catch (err) {
    console.error("[contact] send failed", err);
    return { errorKey: "contact.error.send" };
  }
}
