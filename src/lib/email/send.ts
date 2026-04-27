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
} from "./templates";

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
