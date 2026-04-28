/**
 * Common strings — brand, nav, footer, generic errors, action labels,
 * loading stages, marquee, language selector.
 *
 * Inputs: none.
 * Outputs: flat key/value object merged into the master EN dictionary.
 */
export const common: Record<string, string> = {
  /* Brand */
  "brand.name": "Hubly",
  "brand.tagline": "The AI tool hub for makers",

  /* Nav */
  "nav.product": "Product",
  "nav.tools": "AI Tools",
  "nav.pricing": "Pricing",
  "nav.docs": "Docs",
  "nav.faqs": "FAQs",
  "nav.signin": "Sign in",
  "nav.cta": "Try free",
  "nav.language": "Language",

  /* Footer */
  "footer.copyright": "© 2026 Hubly. Crafted for curious minds.",
  "footer.links.privacy": "Privacy",
  "footer.links.terms": "Terms",
  "footer.links.contact": "Contact",
  "footer.col.tools": "AI Tools",
  "footer.col.product": "Hub",
  "footer.col.company": "Legal",
  "footer.col.resources": "Resources",
  "footer.note": "◦ Crafted with serif & gradient",

  /* Generic actions */
  "action.copy": "Copy",
  "action.copied": "Copied!",
  "action.download": "Download",
  "action.regenerate": "Regenerate",
  "action.share": "Share",
  "action.new": "New summary",
  "action.cancel": "Cancel",
  "action.save": "Save",
  "action.confirm": "Confirm",
  "action.delete": "Delete",
  "action.archive": "Archive",
  "action.restore": "Restore from archive",
  "action.dismiss": "Dismiss",
  "action.back": "Back",
  "action.close": "Close",
  "action.continue": "Continue",
  "action.open": "Open",
  "action.opening": "Opening…",
  "action.sending": "Sending…",
  "action.saving": "Saving…",

  /* Generic errors (used by the summarizer + API layer) */
  "error.invalid_url": "That doesn’t look like a valid YouTube URL.",
  "error.no_transcript":
    "We couldn’t find a transcript for this video. Try another one with captions enabled.",
  "error.ai_failure": "The AI ran into a problem. Please try again.",
  "error.generic": "Something went wrong. Please try again.",
  "error.email_not_verified": "Confirm your email first — we sent you a magic link.",
  "error.dismiss": "Dismiss",
  "error.required": "Required",

  /* Loading stages (multi-step spinner) */
  "loading.analyzing": "Analyzing URL…",
  "loading.fetching": "Fetching transcript…",
  "loading.summarizing": "Generating summary…",
  "loading.finishing": "Polishing the output…",

  /* Marquee */
  "marquee.label": "Trusted by curious minds at",

  /* Language selector */
  "language.en": "English",
  "language.es": "Spanish",
  "language.fr": "French",
  "language.de": "German",
  "language.it": "Italian",
  "language.pt": "Portuguese",
  "language.nl": "Dutch",
  "language.ja": "Japanese",
  "language.zh": "Chinese (Simplified)",
  "language.ko": "Korean",
  "language.ar": "Arabic",
  "language.ru": "Russian",
  "language.preference": "Language preference",
  "language.preference.help":
    "Used for UI copy and as the default language for AI summaries.",
};
