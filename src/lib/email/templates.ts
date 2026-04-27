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

/* ---------- Welcome / verify email ---------- */

export function welcomeEmail(opts: {
  name: string;
  email: string;
  verificationUrl: string;
}): RenderedEmail {
  const firstName = opts.name.split(" ")[0] || "there";
  const subject = `${firstName}, confirm your Scripty email ✦`;
  const headline = `Welcome, <em style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;">${escape(firstName)}</em>.`;

  const html = renderEmail({
    preheader: "Confirm your email to unlock your free 2 hours of summaries.",
    eyebrow: "One last step",
    headline,
    intro:
      "Thanks for joining Scripty. To finish setting up your account and unlock your free 2 hours of summaries, confirm your email by clicking the button below. The link is valid for 7 days.",
    highlights: [
      { label: "01 · Plan", value: "Free · 2 hours of video, lifetime" },
      { label: "02 · Output", value: "Title · summary · chapters · quotes · action items · FAQ" },
      { label: "03 · Languages", value: "Generates in the original language of the source" },
    ],
    callout:
      "Didn’t create a Scripty account? You can safely ignore this email — no account will be activated.",
    cta: { label: "Confirm my email", href: opts.verificationUrl },
    secondaryLink: { label: "explore pricing", href: `${SITE}/pricing` },
    signoff: "— Team Scripty",
  });

  const text = `Welcome to Scripty, ${firstName}.

Confirm your email to unlock your free 2 hours of summaries:
${opts.verificationUrl}

(The link is valid for 7 days.)

Plan:    Free · 2 hours of video (lifetime)
Output:  Title · summary · chapters · quotes · action items · FAQ

Didn’t create a Scripty account? You can safely ignore this email.

— Team Scripty
`;

  return { subject, html, text };
}

/* ---------- Contact form ---------- */

export function contactInquiryEmail(opts: {
  name: string;
  email: string;
  topic: string;
  message: string;
}): RenderedEmail {
  const subject = `[${opts.topic}] ${opts.name} <${opts.email}>`;
  const html = renderEmail({
    preheader: `${opts.name} sent a message via /contact`,
    eyebrow: "Contact form",
    headline: `New <em style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;">${escape(opts.topic)}</em> message`,
    intro: opts.message,
    highlights: [
      { label: "Name", value: opts.name },
      { label: "Email", value: opts.email },
      { label: "Topic", value: opts.topic },
      { label: "When", value: new Date().toUTCString() },
    ],
    cta: { label: "Reply", href: `mailto:${opts.email}` },
    signoff: "— Scripty contact form",
  });
  const text = `New contact message

Name:   ${opts.name}
Email:  ${opts.email}
Topic:  ${opts.topic}
When:   ${new Date().toUTCString()}

${opts.message}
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
