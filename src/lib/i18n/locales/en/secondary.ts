/**
 * Strings shared by the secondary pages (product / docs / contact /
 * privacy / terms / verify / upgrade modal).
 */
export const secondary: Record<string, string> = {
  /* Verify page */
  "verify.success.title.a": "Email",
  "verify.success.title.b": "confirmed.",
  "verify.success.body.prefix": "You’re all set,",
  "verify.success.body.suffix":
    ". Your two free hours of summarization are ready.",
  "verify.error.invalid.title": "That link isn’t valid.",
  "verify.error.invalid.body":
    "The link may have expired (links last 7 days) or been used before. Sign in to send yourself a fresh one.",
  "verify.error.unknown.title": "We couldn’t verify that email.",
  "verify.error.unknown.body":
    "This account no longer exists or its email has changed. Try signing in to refresh the link.",
  "verify.resend": "Resend confirmation",
  "verify.resend.sending": "Sending…",
  "verify.resend.sent": "Email sent",
  "verify.signin_retry": "Sign in to retry",

  /* Welcome modal (post-signup) */
  "welcome.badge": "Welcome aboard",
  "welcome.title.prefix": "Thanks,",
  "welcome.body":
    "One last step. We just emailed you with a magic link — click it to confirm your address and unlock your free two hours of summaries.",
  "welcome.didnt_get": "Didn’t get it?",
  "welcome.didnt_get.body":
    "Check spam, or have us resend the email. Links last 7 days.",
  "welcome.cta": "Got it",

  /* Verified modal */
  "verified.badge": "All set",
  "verified.title.a": "Email",
  "verified.title.b": "confirmed",
  "verified.body.prefix": "You’re all set,",
  "verified.body.suffix":
    ". Your two free hours of summarization are ready — paste any YouTube URL and we’ll do the rest.",
  "verified.cta.try": "Try a summary",
  "verified.cta.stay": "Stay here",

  /* Locked dashboard */
  "locked.eyebrow": "Account on hold",
  "locked.title.prefix": "One last step,",
  "locked.body":
    "Your dashboard, usage and summary history are locked until you confirm your email. We sent a magic link to the address below — clicking it unlocks everything.",
  "locked.sent_to": "sent to",
  "locked.note": "◦ Link valid for 7 days · check spam if it’s missing",
  "locked.steps.s1.title": "Open your inbox",
  "locked.steps.s1.body":
    "We sent the link to the address below. Check spam if you don’t see it.",
  "locked.steps.s2.title": "Click “Confirm my email”",
  "locked.steps.s2.body":
    "Hits the magic link in the email and proves you own the address.",
  "locked.steps.s3.title": "Come back here",
  "locked.steps.s3.body":
    "Your dashboard, usage and history will unlock automatically.",

  /* Verify banner (in dashboard before verification) */
  "verify_banner.title": "Email not yet verified",
  "verify_banner.body.prefix": "We sent a confirmation link to",
  "verify_banner.body.suffix": ". Click it to unlock everything.",

  /* Upgrade modal (rate limit) */
  "upgrade.badge": "Limit reached",
  "upgrade.title.a": "Time to",
  "upgrade.title.b": "level up",
  "upgrade.body.prefix": "You’ve used your",
  "upgrade.body.suffix": " allowance. Upgrade to keep summarizing without interruption.",
  "upgrade.cta.see": "See plans",
  "upgrade.cta.later": "Maybe later",
  "upgrade.over.prefix": "This",
  "upgrade.over.middle": "video would put you at",
  "upgrade.over.suffix": "over your plan.",
  "upgrade.plans.title": "Pick a plan and keep going",
  "upgrade.plan.upgrade": "Upgrade",
  "upgrade.plan.redirecting": "Redirecting…",
  "upgrade.plan.current": "Current plan",
  "upgrade.plan.popular": "Popular",
  "upgrade.plan.hours.starter": "10 h / month",
  "upgrade.plan.hours.pro": "30 h / month",
  "upgrade.plan.hours.business": "100 h / month",

  /* Anonymous (pre-signup) gate modal */
  "anon.badge.duration": "45-min limit",
  "anon.badge.quota": "Free summary used",
  "anon.title.duration.a": "Heads up — that's a",
  "anon.title.duration.b": "long one",
  "anon.title.quota.a": "You've used your",
  "anon.title.quota.b": "free summary",
  "anon.body.duration.prefix": "This video is",
  "anon.body.duration.middle": "long. Without an account we cap free summaries at",
  "anon.body.duration.suffix": " per video.",
  "anon.body.quota":
    "You already used your one free summary. Create a free account and you'll get 2 hours of video every month — plus a saved history of every summary.",
  "anon.free.eyebrow": "Free account",
  "anon.free.title.a": "2 hours / month,",
  "anon.free.title.b": "on the house",
  "anon.free.bullet.hours": "2 hours of video summaries every month, no card needed",
  "anon.free.bullet.history": "All your summaries saved, organized by project",
  "anon.free.bullet.translate": "Translate, export and share in 12 languages",
  "anon.cta.later": "Maybe later",
  "anon.cta.signup": "Create free account",

  /* Manage-billing modal (paying users) */
  "billing.badge": "Manage billing",
  "billing.title.a": "Your",
  "billing.title.b": "plan",
  "billing.body.renews": "Renews automatically on",
  "billing.body.canceling.prefix": "Your plan stays active until",
  "billing.body.canceling.suffix": ". After that you’ll move to Free.",
  "billing.cancel.cta": "Cancel subscription",
  "billing.cancel.confirm": "Are you sure? You keep access until the end of the period.",
  "billing.cancel.confirm.yes": "Yes, cancel at period end",
  "billing.cancel.confirm.no": "Keep my plan",
  "billing.cancel.pending": "Canceling…",
  "billing.resume.cta": "Resume subscription",
  "billing.resume.pending": "Resuming…",
  "billing.payment.cta": "Update payment method",
  "billing.plans.title": "Switch plan",
  "billing.close": "Close",

  /* Upgrade success banner */
  "upgrade.success.title": "Plan upgraded",
  "upgrade.success.body.with_plan":
    "Welcome to {plan}. New monthly limits are active.",
  "upgrade.success.body.generic":
    "Your new plan is active. Higher monthly limits unlocked.",
};
