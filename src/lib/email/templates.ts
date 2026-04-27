/**
 * Email templates
 *
 * Concrete templates built on top of the editorial layout.
 *
 * Inputs: typed template arguments.
 * Outputs: { subject, html, text }.
 *
 * Dependencies: ./layout.
 */
import { renderEmail } from "./layout";

const SITE =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://ai-you-tube-podcast-summarizer.vercel.app";

export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}

/* ---------- Welcome / signup confirmation ---------- */

export function welcomeEmail(opts: { name: string; email: string }): RenderedEmail {
  const firstName = opts.name.split(" ")[0] || "there";
  const subject = `${firstName}, welcome to Scripty ✦`;
  const headline = `Welcome, <em style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;">${escape(firstName)}</em>.`;

  const html = renderEmail({
    preheader: "Two free hours of summaries are waiting in your account.",
    eyebrow: "Account confirmed",
    headline,
    intro:
      "Your Scripty account is live. You can paste any YouTube URL — podcast, interview, tutorial, talk — and we’ll turn it into a structured summary you can actually skim. Two hours of free summarization are on the house.",
    highlights: [
      { label: "01 · Plan", value: "Free · 2 hours of video, lifetime" },
      { label: "02 · Output", value: "Title · summary · chapters · quotes · action items · FAQ" },
      { label: "03 · Languages", value: "Generates in the original language of the source" },
    ],
    callout:
      "Pro tip: try a sample podcast first — Lex × Karpathy is one of our favorites. The summary lands in seconds.",
    cta: { label: "Open Scripty", href: `${SITE}/` },
    secondaryLink: { label: "explore pricing", href: `${SITE}/pricing` },
    signoff: "— Team Scripty",
  });

  const text = `Welcome to Scripty, ${firstName}.

Your account is live. Two hours of free summarization are on the house.

Plan:    Free · 2 hours of video (lifetime)
Output:  Title · summary · chapters · quotes · action items · FAQ
Pro tip: Try a sample podcast — the summary lands in seconds.

Get started: ${SITE}/
Pricing:    ${SITE}/pricing

— Team Scripty
`;

  return { subject, html, text };
}

/* ---------- Admin notification ---------- */

export function newSignupAdminEmail(opts: { name: string; email: string }): RenderedEmail {
  const subject = `New signup · ${opts.name} <${opts.email}>`;
  const html = renderEmail({
    preheader: `${opts.name} just joined Scripty.`,
    eyebrow: "New signup",
    headline: `Someone just <em style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;">joined</em>.`,
    intro: `${opts.name} (${opts.email}) created an account. They’re on the Free plan with 2 hours of summarization to play with.`,
    highlights: [
      { label: "Name", value: opts.name },
      { label: "Email", value: opts.email },
      { label: "When", value: new Date().toUTCString() },
    ],
    cta: { label: "Open dashboard", href: `${SITE}/dashboard` },
    signoff: "— Scripty notifications",
  });
  const text = `New signup\n\n${opts.name} <${opts.email}>\n${new Date().toUTCString()}\n`;
  return { subject, html, text };
}

function escape(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
