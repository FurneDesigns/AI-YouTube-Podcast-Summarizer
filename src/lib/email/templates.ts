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
import { EMAIL_STRINGS, type EmailLocale } from "./strings";

const SITE =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://ai-you-tube-podcast-summarizer.vercel.app";

function localePath(locale: EmailLocale, path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE}/${locale}${clean}`;
}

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
  const subject = `${firstName}, confirm your Hubly email ✦`;
  const headline = `Welcome, <em style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;">${escape(firstName)}</em>.`;

  const html = renderEmail({
    preheader: "Confirm your email to unlock your free 2 hours of summaries.",
    eyebrow: "One last step",
    headline,
    intro:
      "Thanks for joining Hubly. To finish setting up your account and unlock your free 2 hours of summaries, confirm your email by clicking the button below. The link is valid for 7 days.",
    highlights: [
      { label: "01 · Plan", value: "Free · 2 hours of video, lifetime" },
      { label: "02 · Output", value: "Title · summary · chapters · quotes · action items · FAQ" },
      { label: "03 · Languages", value: "Generates in the original language of the source" },
    ],
    callout:
      "Didn’t create a Hubly account? You can safely ignore this email — no account will be activated.",
    cta: { label: "Confirm my email", href: opts.verificationUrl },
    secondaryLink: { label: "explore pricing", href: `${SITE}/pricing` },
    signoff: "— Team Hubly",
  });

  const text = `Welcome to Hubly, ${firstName}.

Confirm your email to unlock your free 2 hours of summaries:
${opts.verificationUrl}

(The link is valid for 7 days.)

Plan:    Free · 2 hours of video (lifetime)
Output:  Title · summary · chapters · quotes · action items · FAQ

Didn’t create a Hubly account? You can safely ignore this email.

— Team Hubly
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
    signoff: "— Hubly contact form",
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
    preheader: `${opts.name} just joined Hubly.`,
    eyebrow: "New signup",
    headline: `Someone just <em style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;">joined</em>.`,
    intro: `${opts.name} (${opts.email}) created an account. They’re on the Free plan with 2 hours of summarization to play with.`,
    highlights: [
      { label: "Name", value: opts.name },
      { label: "Email", value: opts.email },
      { label: "When", value: new Date().toUTCString() },
    ],
    cta: { label: "Open dashboard", href: `${SITE}/dashboard` },
    signoff: "— Hubly notifications",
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

/* ---------- Waitlist (user confirmation) ---------- */

export function waitlistUserEmail(opts: {
  toolName: string;
  locale: EmailLocale;
}): RenderedEmail {
  const s = EMAIL_STRINGS[opts.locale].waitlistUser;
  const html = renderEmail({
    preheader: s.intro(opts.toolName),
    eyebrow: s.eyebrow,
    headline: s.headline(opts.toolName),
    intro: s.intro(opts.toolName),
    highlights: [
      { label: s.highlightTool, value: opts.toolName },
      { label: s.highlightStatus, value: s.highlightStatusValue },
      { label: s.highlightLanguages, value: s.highlightLanguagesValue },
    ],
    callout: s.callout,
    cta: { label: s.cta, href: localePath(opts.locale, "/ai-tools") },
    secondaryLink: {
      label: s.secondary,
      href: localePath(opts.locale, "/pricing"),
    },
    signoff: EMAIL_STRINGS[opts.locale].base.signoff,
  });
  return {
    subject: s.subject(opts.toolName),
    html,
    text: s.text(opts.toolName),
  };
}

/* ---------- Waitlist (admin notification) ---------- */

export function waitlistAdminEmail(opts: {
  toolName: string;
  email: string;
  locale: EmailLocale;
}): RenderedEmail {
  const s = EMAIL_STRINGS.en.waitlistAdmin; // admin always English
  const html = renderEmail({
    preheader: s.intro(opts.toolName, opts.email),
    eyebrow: s.eyebrow,
    headline: s.headline,
    intro: s.intro(opts.toolName, opts.email),
    highlights: [
      { label: "Tool", value: opts.toolName },
      { label: "Email", value: opts.email },
      { label: "Locale", value: opts.locale },
      { label: "When", value: new Date().toUTCString() },
    ],
    cta: { label: s.cta, href: `${SITE}/dashboard` },
    signoff: "— Hubly notifications",
  });
  return {
    subject: s.subject(opts.toolName, opts.email),
    html,
    text: s.text(opts.toolName, opts.email, opts.locale),
  };
}

/* ---------- Plan: purchase ---------- */

export function planPurchaseEmail(opts: {
  planName: string;
  locale: EmailLocale;
}): RenderedEmail {
  const s = EMAIL_STRINGS[opts.locale].purchase;
  const html = renderEmail({
    preheader: s.intro(opts.planName),
    eyebrow: s.eyebrow,
    headline: s.headline(opts.planName),
    intro: s.intro(opts.planName),
    highlights: [{ label: "Plan", value: opts.planName }],
    callout: s.callout,
    cta: { label: s.cta, href: localePath(opts.locale, "/dashboard") },
    signoff: EMAIL_STRINGS[opts.locale].base.signoff,
  });
  return { subject: s.subject(opts.planName), html, text: s.text(opts.planName) };
}

/* ---------- Plan: upgrade ---------- */

export function planUpgradeEmail(opts: {
  fromName: string;
  toName: string;
  locale: EmailLocale;
}): RenderedEmail {
  const s = EMAIL_STRINGS[opts.locale].upgrade;
  const html = renderEmail({
    preheader: s.intro(opts.fromName, opts.toName),
    eyebrow: s.eyebrow,
    headline: s.headline(opts.toName),
    intro: s.intro(opts.fromName, opts.toName),
    highlights: [
      { label: "From", value: opts.fromName },
      { label: "To", value: opts.toName },
    ],
    cta: { label: s.cta, href: localePath(opts.locale, "/dashboard") },
    signoff: EMAIL_STRINGS[opts.locale].base.signoff,
  });
  return {
    subject: s.subject(opts.toName),
    html,
    text: s.text(opts.fromName, opts.toName),
  };
}

/* ---------- Plan: downgrade ---------- */

export function planDowngradeEmail(opts: {
  fromName: string;
  toName: string;
  locale: EmailLocale;
}): RenderedEmail {
  const s = EMAIL_STRINGS[opts.locale].downgrade;
  const html = renderEmail({
    preheader: s.intro(opts.fromName, opts.toName),
    eyebrow: s.eyebrow,
    headline: s.headline(opts.toName),
    intro: s.intro(opts.fromName, opts.toName),
    highlights: [
      { label: "From", value: opts.fromName },
      { label: "To", value: opts.toName },
    ],
    cta: { label: s.cta, href: localePath(opts.locale, "/dashboard") },
    signoff: EMAIL_STRINGS[opts.locale].base.signoff,
  });
  return {
    subject: s.subject(opts.toName),
    html,
    text: s.text(opts.fromName, opts.toName),
  };
}

/* ---------- Plan: cancel ---------- */

export function planCancelEmail(opts: {
  planName: string;
  periodEndIso: string;
  locale: EmailLocale;
}): RenderedEmail {
  const s = EMAIL_STRINGS[opts.locale].cancel;
  const html = renderEmail({
    preheader: s.intro(opts.planName, opts.periodEndIso),
    eyebrow: s.eyebrow,
    headline: s.headline,
    intro: s.intro(opts.planName, opts.periodEndIso),
    highlights: [
      { label: "Plan", value: opts.planName },
      { label: "Access until", value: opts.periodEndIso },
    ],
    callout: s.callout,
    cta: { label: s.cta, href: localePath(opts.locale, "/dashboard") },
    signoff: EMAIL_STRINGS[opts.locale].base.signoff,
  });
  return {
    subject: s.subject,
    html,
    text: s.text(opts.planName, opts.periodEndIso),
  };
}
