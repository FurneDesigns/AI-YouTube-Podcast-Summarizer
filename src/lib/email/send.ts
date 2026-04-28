/**
 * Email sender
 *
 * High-level helpers used by server actions / API routes. All helpers
 * are non-throwing: SMTP failures are logged but never break the
 * caller's flow (e.g. signup must succeed even if email is misconfigured).
 *
 * Inputs: typed args per template.
 * Outputs: void.
 *
 * Dependencies: nodemailer transport, templates.
 */
import "server-only";
import { adminRecipient, getTransport, senderAddress } from "./transport";
import {
  contactInquiryEmail,
  newSignupAdminEmail,
  welcomeEmail,
  waitlistUserEmail,
  waitlistAdminEmail,
  planPurchaseEmail,
  planUpgradeEmail,
  planDowngradeEmail,
  planCancelEmail,
} from "./templates";
import type { EmailLocale } from "./strings";

async function safeSend(args: {
  to: string;
  subject: string;
  html: string;
  text: string;
}): Promise<void> {
  const transport = getTransport();
  if (!transport) {
    console.warn("[email] SMTP not configured — skipping send", { to: args.to, subject: args.subject });
    return;
  }
  try {
    await transport.sendMail({
      from: senderAddress(),
      to: args.to,
      subject: args.subject,
      html: args.html,
      text: args.text,
    });
  } catch (err) {
    console.error("[email] send failed", { to: args.to, subject: args.subject, err });
  }
}

export async function sendWelcomeEmail(input: {
  name: string;
  email: string;
  verificationUrl: string;
}): Promise<void> {
  const tpl = welcomeEmail(input);
  await safeSend({ to: input.email, ...tpl });
}

export async function sendSignupAdminNotification(input: {
  name: string;
  email: string;
}): Promise<void> {
  const to = adminRecipient();
  if (!to) return;
  const tpl = newSignupAdminEmail(input);
  await safeSend({ to, ...tpl });
}

/**
 * Waitlist confirmation to the user, in their UI locale.
 */
export async function sendWaitlistUserEmail(input: {
  email: string;
  toolName: string;
  locale: EmailLocale;
}): Promise<void> {
  const tpl = waitlistUserEmail({
    toolName: input.toolName,
    locale: input.locale,
  });
  await safeSend({ to: input.email, ...tpl });
}

/**
 * Waitlist notification to the admin inbox. Always English.
 */
export async function sendWaitlistAdminNotification(input: {
  email: string;
  toolName: string;
  locale: EmailLocale;
}): Promise<void> {
  const to = adminRecipient();
  if (!to) return;
  const tpl = waitlistAdminEmail(input);
  await safeSend({ to, ...tpl });
}

/**
 * Plan-lifecycle emails — fired from the Stripe webhook. All are
 * non-throwing so a transient SMTP failure never blocks Stripe's
 * retry/sync loop.
 */
export async function sendPlanPurchaseEmail(input: {
  email: string;
  planName: string;
  locale: EmailLocale;
}): Promise<void> {
  const tpl = planPurchaseEmail(input);
  await safeSend({ to: input.email, ...tpl });
}

export async function sendPlanUpgradeEmail(input: {
  email: string;
  fromName: string;
  toName: string;
  locale: EmailLocale;
}): Promise<void> {
  const tpl = planUpgradeEmail(input);
  await safeSend({ to: input.email, ...tpl });
}

export async function sendPlanDowngradeEmail(input: {
  email: string;
  fromName: string;
  toName: string;
  locale: EmailLocale;
}): Promise<void> {
  const tpl = planDowngradeEmail(input);
  await safeSend({ to: input.email, ...tpl });
}

export async function sendPlanCancelEmail(input: {
  email: string;
  planName: string;
  periodEndIso: string;
  locale: EmailLocale;
}): Promise<void> {
  const tpl = planCancelEmail(input);
  await safeSend({ to: input.email, ...tpl });
}

/**
 * Sends a /contact form submission to the admin inbox. Throws on
 * configuration / SMTP errors so the server action surfaces a real
 * error to the user instead of silently dropping the message.
 */
export async function sendContactInquiry(input: {
  name: string;
  email: string;
  topic: string;
  message: string;
}): Promise<void> {
  const to = adminRecipient();
  if (!to) throw new Error("GMAIL_RECIPIENT is not configured.");
  const transport = getTransport();
  if (!transport) throw new Error("SMTP transport is not configured.");
  const tpl = contactInquiryEmail(input);
  await transport.sendMail({
    from: senderAddress(),
    to,
    replyTo: `${input.name} <${input.email}>`,
    subject: tpl.subject,
    html: tpl.html,
    text: tpl.text,
  });
}
