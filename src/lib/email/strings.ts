/**
 * Email copy by locale.
 *
 * Standalone from the UI i18n dictionary — emails render server-side
 * in webhook handlers (no request context), so we ship a tiny
 * self-contained strings table that any caller can index by locale.
 *
 * Inputs: none (static data).
 * Outputs: typed strings table.
 */

/** Locales we actually translate transactional emails into. Other
 *  supported UI locales fall back to English copy at send-time so we
 *  never block a payment/lifecycle email on missing translations. */
export type EmailLocale = "en" | "es";

const EMAIL_LOCALES: readonly EmailLocale[] = ["en", "es"];

export function pickEmailLocale(input: string | null | undefined): EmailLocale {
  return input && (EMAIL_LOCALES as readonly string[]).includes(input)
    ? (input as EmailLocale)
    : "en";
}

interface BaseTexts {
  signoff: string;
  brand: string;
  /** "Manage plan" deep link label. */
  manage: string;
  /** "Open dashboard" CTA label. */
  dashboard: string;
  /** "Contact" link label. */
  contact: string;
}

export interface EmailStrings {
  base: BaseTexts;
  waitlistUser: {
    subject: (toolName: string) => string;
    eyebrow: string;
    headline: (toolName: string) => string;
    intro: (toolName: string) => string;
    highlightTool: string;
    highlightStatus: string;
    highlightStatusValue: string;
    highlightLanguages: string;
    highlightLanguagesValue: string;
    callout: string;
    cta: string;
    secondary: string;
    text: (toolName: string) => string;
  };
  waitlistAdmin: {
    subject: (toolName: string, email: string) => string;
    eyebrow: string;
    headline: string;
    intro: (toolName: string, email: string) => string;
    cta: string;
    text: (toolName: string, email: string, locale: string) => string;
  };
  purchase: {
    subject: (planName: string) => string;
    eyebrow: string;
    headline: (planName: string) => string;
    intro: (planName: string) => string;
    callout: string;
    cta: string;
    text: (planName: string) => string;
  };
  upgrade: {
    subject: (toName: string) => string;
    eyebrow: string;
    headline: (toName: string) => string;
    intro: (fromName: string, toName: string) => string;
    cta: string;
    text: (fromName: string, toName: string) => string;
  };
  downgrade: {
    subject: (toName: string) => string;
    eyebrow: string;
    headline: (toName: string) => string;
    intro: (fromName: string, toName: string) => string;
    cta: string;
    text: (fromName: string, toName: string) => string;
  };
  cancel: {
    subject: string;
    eyebrow: string;
    headline: string;
    intro: (planName: string, periodEndIso: string) => string;
    callout: string;
    cta: string;
    text: (planName: string, periodEndIso: string) => string;
  };
}

const en: EmailStrings = {
  base: {
    signoff: "— Team Hubly",
    brand: "Hubly",
    manage: "Manage plan",
    dashboard: "Open dashboard",
    contact: "Contact us",
  },
  waitlistUser: {
    subject: (n) => `You're on the ${n} waitlist ✦`,
    eyebrow: "Waitlist confirmed",
    headline: (n) =>
      `You're <em style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;">in</em>, for ${escape(n)}.`,
    intro: (n) =>
      `Thanks for joining the waitlist for ${n}. We'll email you the moment it goes live — no spam, no upsells, just the launch ping.`,
    highlightTool: "01 · Tool",
    highlightStatus: "02 · Status",
    highlightStatusValue: "Coming soon",
    highlightLanguages: "03 · Languages",
    highlightLanguagesValue: "English, Spanish (12+ for AI output)",
    callout:
      "Want early access faster? Paid users get priority access to every new tool the day it lands.",
    cta: "Explore Hubly today",
    secondary: "view pricing",
    text: (n) =>
      `You're on the ${n} waitlist.\n\nWe'll email you the moment it goes live — no spam, no upsells.\n\nWant early access? Paid users get priority access to every new tool.\n\n— Team Hubly`,
  },
  waitlistAdmin: {
    subject: (tool, email) => `Waitlist · ${tool} · ${email}`,
    eyebrow: "New waitlist signup",
    headline: "Someone <em style=\"font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;\">queued up</em>.",
    intro: (tool, email) =>
      `${email} just joined the ${tool} waitlist.`,
    cta: "Open dashboard",
    text: (tool, email, locale) =>
      `New waitlist signup\n\nTool:    ${tool}\nEmail:   ${email}\nLocale:  ${locale}\nWhen:    ${new Date().toUTCString()}\n`,
  },
  purchase: {
    subject: (plan) => `Welcome to ${plan} ✦`,
    eyebrow: "Plan activated",
    headline: (plan) =>
      `Welcome to <em style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;">${escape(plan)}</em>.`,
    intro: (plan) =>
      `Your ${plan} plan is live. Every tool in the hub is now metered against your new monthly quota — minutes, tokens and images all reset on your billing date.`,
    callout:
      "You can manage, pause or cancel your plan any time from the dashboard.",
    cta: "Open dashboard",
    text: (plan) =>
      `Welcome to ${plan}.\n\nYour ${plan} plan is live. Every tool in the hub is now metered against your new monthly quota — minutes, tokens and images.\n\nManage your plan from the dashboard.\n\n— Team Hubly`,
  },
  upgrade: {
    subject: (toName) => `Upgraded to ${toName} ✦`,
    eyebrow: "Plan upgraded",
    headline: (toName) =>
      `You're now on <em style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;">${escape(toName)}</em>.`,
    intro: (from, to) =>
      `You upgraded from ${from} to ${to}. The new quotas are already in effect — every tool now draws from the bigger limits.`,
    cta: "Open dashboard",
    text: (from, to) =>
      `Upgraded to ${to}.\n\nYou upgraded from ${from} to ${to}. The new quotas are already in effect.\n\n— Team Hubly`,
  },
  downgrade: {
    subject: (toName) => `Plan changed to ${toName}`,
    eyebrow: "Plan changed",
    headline: (toName) =>
      `Switched to <em style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;">${escape(toName)}</em>.`,
    intro: (from, to) =>
      `You changed your plan from ${from} to ${to}. The new quotas apply from your next billing period.`,
    cta: "Manage plan",
    text: (from, to) =>
      `Plan changed to ${to}.\n\nYou changed from ${from} to ${to}. The new quotas apply from your next billing period.\n\n— Team Hubly`,
  },
  cancel: {
    subject: "Plan cancelled",
    eyebrow: "Subscription cancelled",
    headline:
      "Your subscription is <em style=\"font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;\">cancelled</em>.",
    intro: (plan, periodEndIso) =>
      `Your ${plan} plan is cancelled and won't renew. You keep full access until ${periodEndIso}, after which we'll move you to the free tier — no data is deleted.`,
    callout:
      "Changed your mind? Resume any time before the period ends and you keep your usage history intact.",
    cta: "Manage plan",
    text: (plan, periodEndIso) =>
      `Your ${plan} plan is cancelled and won't renew.\n\nYou keep full access until ${periodEndIso}, after which we'll move you to the free tier — no data is deleted.\n\nChanged your mind? Resume any time before the period ends.\n\n— Team Hubly`,
  },
};

const es: EmailStrings = {
  base: {
    signoff: "— Equipo Hubly",
    brand: "Hubly",
    manage: "Gestionar plan",
    dashboard: "Abrir dashboard",
    contact: "Escríbenos",
  },
  waitlistUser: {
    subject: (n) => `Estás en la lista de espera de ${n} ✦`,
    eyebrow: "Lista de espera confirmada",
    headline: (n) =>
      `Estás <em style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;">dentro</em>, para ${escape(n)}.`,
    intro: (n) =>
      `Gracias por apuntarte a la lista de ${n}. Te avisaremos en el instante en que se publique — sin spam, sin upsells, solo el aviso del lanzamiento.`,
    highlightTool: "01 · Herramienta",
    highlightStatus: "02 · Estado",
    highlightStatusValue: "Próximamente",
    highlightLanguages: "03 · Idiomas",
    highlightLanguagesValue: "Inglés, español (12+ para salida IA)",
    callout:
      "¿Quieres acceso anticipado? Los usuarios de pago tienen acceso prioritario a cada herramienta nueva el mismo día que se lanza.",
    cta: "Explora Hubly hoy",
    secondary: "ver precios",
    text: (n) =>
      `Estás en la lista de espera de ${n}.\n\nTe avisaremos en el instante en que se publique — sin spam, sin upsells.\n\n¿Acceso anticipado? Los usuarios de pago entran primero a cada herramienta nueva.\n\n— Equipo Hubly`,
  },
  waitlistAdmin: {
    subject: (tool, email) => `Lista de espera · ${tool} · ${email}`,
    eyebrow: "Nuevo registro en lista",
    headline:
      "Alguien <em style=\"font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;\">se ha apuntado</em>.",
    intro: (tool, email) =>
      `${email} se ha apuntado a la lista de espera de ${tool}.`,
    cta: "Abrir dashboard",
    text: (tool, email, locale) =>
      `Nuevo registro en lista de espera\n\nHerramienta:  ${tool}\nEmail:        ${email}\nIdioma:       ${locale}\nCuándo:       ${new Date().toUTCString()}\n`,
  },
  purchase: {
    subject: (plan) => `Bienvenido a ${plan} ✦`,
    eyebrow: "Plan activado",
    headline: (plan) =>
      `Bienvenido a <em style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;">${escape(plan)}</em>.`,
    intro: (plan) =>
      `Tu plan ${plan} está activo. Todas las herramientas del hub ya cuentan contra tu nueva cuota mensual — minutos, tokens e imágenes se resetean en tu fecha de facturación.`,
    callout:
      "Puedes gestionar, pausar o cancelar tu plan en cualquier momento desde el dashboard.",
    cta: "Abrir dashboard",
    text: (plan) =>
      `Bienvenido a ${plan}.\n\nTu plan ${plan} está activo. Todas las herramientas ya cuentan contra tu nueva cuota mensual.\n\nGestiona tu plan desde el dashboard.\n\n— Equipo Hubly`,
  },
  upgrade: {
    subject: (toName) => `Subido a ${toName} ✦`,
    eyebrow: "Plan ampliado",
    headline: (toName) =>
      `Ahora estás en <em style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;">${escape(toName)}</em>.`,
    intro: (from, to) =>
      `Has subido de ${from} a ${to}. Las nuevas cuotas ya están activas — todas las herramientas usan los límites más amplios.`,
    cta: "Abrir dashboard",
    text: (from, to) =>
      `Subido a ${to}.\n\nHas subido de ${from} a ${to}. Las nuevas cuotas ya están activas.\n\n— Equipo Hubly`,
  },
  downgrade: {
    subject: (toName) => `Plan cambiado a ${toName}`,
    eyebrow: "Plan modificado",
    headline: (toName) =>
      `Pasas a <em style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;">${escape(toName)}</em>.`,
    intro: (from, to) =>
      `Has cambiado tu plan de ${from} a ${to}. Las nuevas cuotas se aplican desde tu próximo periodo de facturación.`,
    cta: "Gestionar plan",
    text: (from, to) =>
      `Plan cambiado a ${to}.\n\nHas cambiado de ${from} a ${to}. Las nuevas cuotas se aplican en tu próximo periodo.\n\n— Equipo Hubly`,
  },
  cancel: {
    subject: "Plan cancelado",
    eyebrow: "Suscripción cancelada",
    headline:
      "Tu suscripción está <em style=\"font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;\">cancelada</em>.",
    intro: (plan, periodEndIso) =>
      `Tu plan ${plan} está cancelado y no se renovará. Mantienes el acceso completo hasta el ${periodEndIso}; después pasarás al plan gratuito — no se borra ningún dato.`,
    callout:
      "¿Cambiaste de idea? Reactiva antes de que termine el periodo y conservas todo tu historial intacto.",
    cta: "Gestionar plan",
    text: (plan, periodEndIso) =>
      `Tu plan ${plan} está cancelado y no se renovará.\n\nMantienes acceso completo hasta el ${periodEndIso}; después pasarás al plan gratuito.\n\n¿Cambiaste de idea? Reactiva antes de que termine el periodo.\n\n— Equipo Hubly`,
  },
};

export const EMAIL_STRINGS: Record<EmailLocale, EmailStrings> = { en, es };

function escape(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
