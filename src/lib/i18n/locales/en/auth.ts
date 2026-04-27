/**
 * Auth + profile strings.
 */
export const auth: Record<string, string> = {
  /* Sign in */
  "auth.signin.title": "Welcome back.",
  "auth.signin.subtitle":
    "Sign in to keep your summary history and unlock paid plans.",
  "auth.signin.cta": "Sign in",
  "auth.signin.no_account": "No account yet?",
  "auth.signin.create": "Create one",
  "auth.signin.title.welcome": "Welcome",
  "auth.signin.title.back": "back.",
  "auth.signin.eyebrow": "Sign in",

  /* Sign up */
  "auth.signup.title": "Create your account.",
  "auth.signup.subtitle":
    "Two hours of summarization on the house. No card needed.",
  "auth.signup.cta": "Create account",
  "auth.signup.have_account": "Already have an account?",
  "auth.signup.signin": "Sign in",
  "auth.signup.title.make": "Make a",
  "auth.signup.title.free": "free",
  "auth.signup.title.account": "account.",
  "auth.signup.eyebrow": "Create account",
  "auth.shell.v1": "2 hours of summarization free",
  "auth.shell.v2": "Markdown export · multilingual",
  "auth.shell.v3": "No card required to start",

  /* Fields */
  "auth.field.name": "Name",
  "auth.field.email": "Email",
  "auth.field.password": "Password",
  "auth.field.password_current": "Current password",
  "auth.field.password_new": "New password",
  "auth.field.password_new_confirm": "Confirm new password",

  /* Errors */
  "auth.error.invalid_credentials": "Email or password is incorrect.",
  "auth.error.email_taken": "An account already exists with that email.",
  "auth.error.weak_password": "Password must be at least 8 characters.",
  "auth.error.invalid_email": "Please enter a valid email.",
  "auth.error.required": "All fields are required.",
  "auth.error.password_mismatch": "New passwords don’t match.",
  "auth.error.password_same": "New password must be different from current.",

  /* Account menu */
  "auth.signout": "Sign out",
  "auth.dashboard": "Dashboard",
  "auth.account": "Account",
  "auth.profile": "Profile",

  /* Profile page */
  "profile.title": "Your profile",
  "profile.subtitle":
    "Update your account, change your password and choose your interface language.",
  "profile.eyebrow": "Account",

  "profile.section.account": "Account",
  "profile.section.account.subtitle":
    "Your name and email — visible only to you.",
  "profile.account.email_locked":
    "Email changes aren’t self-service yet — write to support if you need it.",
  "profile.account.member_since": "Member since",
  "profile.account.email_verified": "Email verified",
  "profile.account.email_verified_yes": "Verified",
  "profile.account.email_verified_no": "Not yet verified",

  "profile.section.password": "Change password",
  "profile.section.password.subtitle":
    "Pick something at least 8 characters long. We’ll sign you out of other devices.",
  "profile.password.cta": "Update password",
  "profile.password.success": "Password updated. Stay safe out there.",

  "profile.section.preferences": "Preferences",
  "profile.section.preferences.subtitle":
    "Choose your interface language. AI summaries are generated in the source video’s language.",
  "profile.preferences.cta": "Save preferences",
  "profile.preferences.success": "Preferences saved.",

  "profile.section.danger": "Danger zone",
  "profile.section.danger.subtitle":
    "Deleting your account is permanent. All summaries, projects and usage records are removed.",
  "profile.danger.delete": "Delete account",
  "profile.danger.confirm.title": "Delete your account?",
  "profile.danger.confirm.body":
    "This permanently removes your data — summaries, projects, usage records — from Scripty. You can sign up again anytime, but the history won’t be restored.",
  "profile.danger.confirm.cta": "Yes, delete everything",
};
