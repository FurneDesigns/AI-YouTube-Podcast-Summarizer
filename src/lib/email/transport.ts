/**
 * SMTP transport (nodemailer)
 *
 * Lazy singleton. Returns null when SMTP_USER / SMTP_PASS aren't
 * configured so callers can no-op gracefully (e.g. in local dev).
 *
 * Inputs: env vars SMTP_USER, SMTP_PASS, optional SMTP_HOST + SMTP_PORT.
 * Outputs: nodemailer Transporter | null.
 *
 * Dependencies: nodemailer.
 */
import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

let cached: Transporter | null | undefined;

export function getTransport(): Transporter | null {
  if (cached !== undefined) return cached;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) {
    cached = null;
    return null;
  }
  cached = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT ?? 465),
    secure: true,
    auth: { user, pass },
  });
  return cached;
}

export function senderAddress(): string {
  const sender = process.env.GMAIL_SENDER ?? process.env.SMTP_USER ?? "no-reply@scripty.app";
  // Always set a friendly From name so inboxes display "Scripty <…>".
  return /^[^<]+<.+>$/.test(sender) ? sender : `Scripty <${sender}>`;
}

export function adminRecipient(): string | null {
  return process.env.GMAIL_RECIPIENT ?? null;
}
