/**
 * /contact, /privacy and /terms strings.
 *
 * Long-form legal copy is split into a finite set of keys so the layout
 * stays the same across locales — paragraphs, headings, bullets — and
 * the source language remains the canonical legal text.
 */
export const legal: Record<string, string> = {
  /* ====================== /contact ====================== */
  "contact.eyebrow": "Contact",
  "contact.number": "C · 01",
  "contact.title.a": "Say",
  "contact.title.b": "hi",
  "contact.title.c": ". We read everything.",
  "contact.subtitle":
    "Whether it’s a bug, a feature idea, a partnership or just a kind note — your inbox-to-inbox shortcut is below.",

  "contact.channels.label": "Channels",
  "contact.channel.email": "Email",
  "contact.channel.twitter": "X / Twitter",
  "contact.channel.github": "GitHub",
  "contact.channel.status": "Status",
  "contact.channel.status.value": "All systems normal",

  "contact.hours.title": "Office hours",
  "contact.hours.body":
    "We’re a small team in Europe. Replies are usually back within a working day, often faster.",
  "contact.hours.window": "Mon–Fri · 09:00–18:00 CET",

  /* Form */
  "contact.form.topic": "Topic",
  "contact.form.topic.general": "General",
  "contact.form.topic.sales": "Sales / pricing",
  "contact.form.topic.bug": "Bug report",
  "contact.form.topic.feature": "Feature request",
  "contact.form.topic.press": "Press",
  "contact.form.field.name": "Name",
  "contact.form.field.email": "Email",
  "contact.form.field.message": "Message",
  "contact.form.placeholder.name": "Ada Lovelace",
  "contact.form.placeholder.email": "ada@example.com",
  "contact.form.placeholder.message":
    "Tell us what you’re building, what broke, or what you wish Scripty could do…",
  "contact.form.reply_within": "◦ We reply within 24 hours",
  "contact.form.cta": "Send message",
  "contact.form.cta.sending": "Sending…",

  "contact.success.title": "Message sent.",
  "contact.success.body":
    "Thanks {name}. We’ve got your message and will reply to {email} within one working day.",
  "contact.success.cta": "Send another",

  "contact.error.send": "Couldn’t send the message. Try again or email hello@scripty.app directly.",

  /* ====================== /privacy ====================== */
  "privacy.eyebrow": "Privacy",
  "privacy.number": "L · 01",
  "privacy.title.a": "Your data, in",
  "privacy.title.b": "plain English.",
  "privacy.subtitle":
    "No dark patterns, no surprise data sharing, no tracking beyond what we need to keep the lights on.",
  "privacy.updated": "2026-04-27",

  "privacy.intro":
    "This policy explains what data Scripty collects when you use our AI YouTube & Podcast Summarizer, why we collect it, where it lives, and how to ask us to delete it. If anything below is unclear, email {emailLink} and a human will reply.",

  "privacy.h.collect": "What we collect",
  "privacy.collect.account":
    "Account data — email, hashed password (or magic-link token), display name. Used to authenticate you.",
  "privacy.collect.usage":
    "Usage data — minutes of video processed, tied to your account. Used to enforce plan limits and bill correctly.",
  "privacy.collect.summaries":
    "Saved summaries — only the summaries you explicitly save. Transcripts are processed in memory and are not persisted unless you save them.",
  "privacy.collect.logs":
    "Operational logs — request status, error codes, anonymized timing data. Retained for 30 days for debugging.",

  "privacy.h.dont_collect": "What we don’t collect",
  "privacy.dont.tracking": "We don’t track you across the web.",
  "privacy.dont.sell": "We don’t sell your data, ever.",
  "privacy.dont.transcripts":
    "We don’t store the raw transcript of every video you summarize.",
  "privacy.dont.train": "We don’t train models on your saved summaries.",

  "privacy.h.where": "Where the data lives",
  "privacy.where.body":
    "Scripty runs on Vercel and uses a managed Postgres database (regions in Europe and North America). Stripe handles billing data; we never see your full card number. AI inference is performed via the OpenAI API per OpenAI’s data usage policy.",

  "privacy.h.rights": "Your rights",
  "privacy.rights.body":
    "You can request a copy of all your data, correct anything that’s wrong, or ask us to delete your account at any time. Email {emailLink} and we’ll act within 30 days. If you’re in the EU/UK, you have GDPR rights; if you’re in California, CCPA rights apply.",

  "privacy.h.cookies": "Cookies",
  "privacy.cookies.body":
    "We use a small number of first-party cookies for authentication and remembering your language preference. We don’t use third-party advertising cookies.",

  "privacy.h.changes": "Changes to this policy",
  "privacy.changes.body":
    "When we make material changes we’ll bump the date at the top of this page and email account holders. Older versions are kept on request.",

  "privacy.quote":
    "Privacy at Scripty is a product principle, not a checkbox.",

  /* ====================== /terms ====================== */
  "terms.eyebrow": "Terms",
  "terms.number": "L · 02",
  "terms.title.a": "The",
  "terms.title.b": "short version.",
  "terms.title.c": "Be excellent.",
  "terms.subtitle":
    "By using Scripty you agree to these terms. They’re short on purpose. The legal team got their cut, but we kept it readable.",
  "terms.updated": "2026-04-27",

  "terms.h.service": "1. The service",
  "terms.service.body":
    "Scripty (“we”, “us”) provides an AI YouTube & Podcast summarization service available at {siteLink}. We may improve, change or discontinue features at any time, and will give reasonable notice when we remove anything you actively use.",

  "terms.h.account": "2. Your account",
  "terms.account.body":
    "You’re responsible for keeping your credentials safe and for any activity under your account. Tell us at {emailLink} if you suspect compromise.",

  "terms.h.use": "3. Acceptable use",
  "terms.use.b1":
    "Don’t use Scripty to violate copyright, harass others, or process content you don’t have a right to access.",
  "terms.use.b2":
    "Don’t try to bypass plan limits or scrape the service.",
  "terms.use.b3":
    "Don’t attempt to reverse-engineer the AI pipeline to redistribute it as a clone product.",
  "terms.use.body":
    "We can suspend accounts that violate these rules.",

  "terms.h.billing": "4. Billing",
  "terms.billing.b1":
    "Free plan: no charge, capped at 2 hours of video duration total.",
  "terms.billing.b2":
    "Paid plans renew monthly. You can cancel anytime — access continues until the end of the current period.",
  "terms.billing.b3":
    "We don’t auto-charge if your usage exceeds the plan; we ask first.",
  "terms.billing.b4":
    "EU customers are billed in euros; VAT is added where applicable.",

  "terms.h.refunds": "5. Refunds",
  "terms.refunds.body":
    "Within 14 days of a paid subscription, email {emailLink} for a full refund — no need to justify it. After that we don’t refund the current period but cancellation stops future charges.",

  "terms.h.ip": "6. Content & IP",
  "terms.ip.body":
    "You keep full ownership of the videos you point us at and the summaries we generate for you. We retain ownership of the Scripty product, brand and code.",

  "terms.h.warranty": "7. Warranty & liability",
  "terms.warranty.body":
    "Scripty is provided “as is”. The AI summary is a model output and may contain errors — please don’t use it as the sole source for legal, medical or safety-critical decisions. Our total liability for any claim is limited to the amount you paid us in the previous 12 months.",

  "terms.h.termination": "8. Termination",
  "terms.termination.body":
    "You can delete your account at any time from settings or by emailing us. We can terminate accounts that violate these terms; we’ll let you know why and give you a chance to export your summaries first.",

  "terms.h.law": "9. Governing law",
  "terms.law.body":
    "These terms are governed by the laws of Spain. Disputes are subject to the courts of Barcelona, unless local consumer law gives you stronger rights.",

  "terms.h.contact": "10. Contact",
  "terms.contact.body":
    "Questions about these terms? Write to {emailLink}.",

  "terms.tldr":
    "TL;DR — be a good citizen, pay if you’re using paid features, and we’ll do everything we reasonably can to keep Scripty great.",

  /* Shared */
  "legal.last_updated": "Last updated",
};
