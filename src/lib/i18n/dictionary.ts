/**
 * i18n dictionary
 *
 * Centralized strings for the application. ALL user-facing text must go
 * through this dictionary — never hardcode strings in components.
 *
 * Locales: en, es.
 *
 * Dependencies: none (pure data).
 */
export const SUPPORTED_LOCALES = ["en", "es"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

type Dict = Record<string, string>;

export const dictionary: Record<Locale, Dict> = {
  en: {
    // Brand
    "brand.name": "Scripty",
    "brand.tagline": "AI YouTube & Podcast Summarizer",

    // Nav
    "nav.product": "Product",
    "nav.pricing": "Pricing",
    "nav.docs": "Docs",
    "nav.signin": "Sign in",
    "nav.cta": "Try free",

    // Hero
    "hero.eyebrow": "Powered by frontier AI",
    "hero.title.line1": "Turn hours of video",
    "hero.title.line2": "into minutes of insight",
    "hero.subtitle":
      "Paste any YouTube URL — podcast, interview, tutorial, or talk — and get a structured summary, key takeaways, chapters, quotes and action items in seconds.",
    "hero.input.placeholder": "Paste a YouTube URL…",
    "hero.input.cta": "Summarize",
    "hero.trust": "Used by curious minds at Notion, Vercel, Stripe, Loom and more.",

    "samples.try": "Try a sample",
    "samples.podcast.label": "Podcast",
    "samples.podcast.title": "Lex × Andrej Karpathy",
    "samples.tutorial.label": "Tutorial",
    "samples.tutorial.title": "Build with Next.js",
    "samples.interview.label": "Interview",
    "samples.interview.title": "Steve Jobs · 1995",

    "stats.in.label": "Hours of audio",
    "stats.in.value": "12,840",
    "stats.summaries.label": "Summaries shipped",
    "stats.summaries.value": "94,217",
    "stats.languages.label": "Languages",
    "stats.languages.value": "23",
    "stats.rating.label": "Avg rating",
    "stats.rating.value": "4.9",

    "section.compression.eyebrow": "Compression",
    "section.compression.number": "01",
    "section.compression.title.a": "From",
    "section.compression.title.b": "two hours",
    "section.compression.title.c": "to a coffee break.",
    "section.compression.subtitle": "Long-form audio is rich — but slow. Scripty turns dense transcripts into structured insight you can actually skim.",
    "section.compression.in.label": "Input",
    "section.compression.out.label": "Output",
    "section.compression.in.value": "2h 14m",
    "section.compression.out.value": "47s read",
    "section.compression.note": "Lossless on insight, ruthless on filler.",

    "marquee.label": "Trusted by curious minds at",

    "section.testimonials.eyebrow": "Notes from users",
    "section.testimonials.number": "04",
    "section.testimonials.title": "Built for people who actually press play.",
    "t1.quote": "I cancelled three productivity apps. This is the only one I open every morning.",
    "t1.author": "Maya R.",
    "t1.role": "Product, Linear",
    "t2.quote": "Finally a summarizer that respects the source material. Quotes are real, takeaways aren’t fluffy.",
    "t2.author": "Daniel V.",
    "t2.role": "Researcher",
    "t3.quote": "Two-hour Lex episode → twelve chapters in 4 seconds. My commute is 200% more useful now.",
    "t3.author": "Nadia K.",
    "t3.role": "Eng. Manager, Stripe",

    // Loading states
    "loading.analyzing": "Analyzing URL…",
    "loading.fetching": "Fetching transcript…",
    "loading.summarizing": "Generating summary…",
    "loading.finishing": "Polishing the output…",

    // Errors
    "error.invalid_url": "That doesn’t look like a valid YouTube URL.",
    "error.no_transcript":
      "We couldn’t find a transcript for this video. Try another one with captions enabled.",
    "error.ai_failure": "The AI ran into a problem. Please try again.",
    "error.generic": "Something went wrong. Please try again.",
    "error.email_not_verified":
      "Confirm your email first — we sent you a magic link.",
    "error.dismiss": "Dismiss",

    // Output tabs
    "tabs.summary": "Summary",
    "tabs.takeaways": "Key takeaways",
    "tabs.chapters": "Chapters",
    "tabs.transcript": "Transcript",
    "tabs.quotes": "Quotes",
    "tabs.actions": "Action items",
    "tabs.faq": "FAQ",

    // Output actions
    "action.copy": "Copy",
    "action.copied": "Copied!",
    "action.download": "Download Markdown",
    "action.regenerate": "Regenerate",
    "action.share": "Share",
    "action.new": "New summary",

    // Sections
    "section.how.eyebrow": "How it works",
    "section.how.title": "From URL to insight in three steps",
    "section.how.s1.title": "Paste a link",
    "section.how.s1.body":
      "Drop any YouTube URL. We validate it, fetch metadata and prepare the transcript.",
    "section.how.s2.title": "AI processes the content",
    "section.how.s2.body":
      "Long transcripts are chunked, summarized progressively and merged into structured output.",
    "section.how.s3.title": "Read, copy, share",
    "section.how.s3.body":
      "Get a rich summary with chapters, quotes and action items. Export as Markdown.",

    "section.usecases.eyebrow": "Use cases",
    "section.usecases.title": "Built for long-form content",
    "section.usecases.podcasts.title": "Podcasts",
    "section.usecases.podcasts.body":
      "Catch up on 3-hour interviews in five minutes — without losing the nuance.",
    "section.usecases.tutorials.title": "Tutorials",
    "section.usecases.tutorials.body":
      "Extract step-by-step instructions, code references and chapter timestamps.",
    "section.usecases.interviews.title": "Interviews",
    "section.usecases.interviews.body":
      "Surface the strongest quotes and key arguments from each speaker.",
    "section.usecases.talks.title": "Talks & courses",
    "section.usecases.talks.body":
      "Turn lectures into study notes, FAQs and action items you can act on.",

    "section.features.eyebrow": "Features",
    "section.features.title": "Everything you need to learn faster",
    "section.features.f1.title": "Structured JSON output",
    "section.features.f1.body":
      "Reliable schema with chapters, quotes, action items and FAQs.",
    "section.features.f2.title": "Smart chunking",
    "section.features.f2.body":
      "Handles 2-hour videos by summarizing progressively, then merging.",
    "section.features.f3.title": "Multilingual",
    "section.features.f3.body":
      "Built i18n-first. Summaries in your reader’s language.",
    "section.features.f4.title": "SEO & AI-ready",
    "section.features.f4.body":
      "Schema.org, sitemap, llms.txt — discoverable by humans and agents.",
    "section.features.f5.title": "Lightning fast",
    "section.features.f5.body":
      "Streamed responses, edge-friendly routes, no blocking UI.",
    "section.features.f6.title": "Privacy-aware",
    "section.features.f6.body":
      "We don’t store transcripts unless you explicitly save them.",

    "section.faq.eyebrow": "FAQ",
    "section.faq.title": "Questions, answered",
    "section.faq.q1": "Which videos are supported?",
    "section.faq.a1":
      "Any public YouTube video with captions available — auto-generated or human-made — including podcasts, interviews, tutorials and talks.",
    "section.faq.q2": "How long can the videos be?",
    "section.faq.a2":
      "We routinely handle 2-hour podcasts. Free tier covers up to 2 hours total; paid plans cover up to 100 hours per month.",
    "section.faq.q3": "Is my data stored?",
    "section.faq.a3":
      "Transcripts are processed in memory. We only persist summaries you explicitly save to your account.",
    "section.faq.q4": "Can I export the summary?",
    "section.faq.a4":
      "Yes — copy as Markdown or download the .md file. PDF and Notion export are on the roadmap.",
    "section.faq.q5": "What languages are supported?",
    "section.faq.a5":
      "The interface is available in English and Spanish. Summaries can be generated in the original language of the video.",

    // Pricing
    "pricing.eyebrow": "Pricing",
    "pricing.title": "Simple plans that scale with you",
    "pricing.subtitle":
      "Start free. Upgrade when you need more hours. Cancel anytime.",
    "pricing.free.name": "Free",
    "pricing.free.price": "€0",
    "pricing.free.period": "forever",
    "pricing.free.cta": "Get started",
    "pricing.starter.name": "Starter",
    "pricing.starter.price": "€9",
    "pricing.starter.period": "/month",
    "pricing.starter.cta": "Upgrade",
    "pricing.pro.name": "Pro",
    "pricing.pro.price": "€19",
    "pricing.pro.period": "/month",
    "pricing.pro.cta": "Go Pro",
    "pricing.pro.badge": "Most popular",
    "pricing.business.name": "Business",
    "pricing.business.price": "€49",
    "pricing.business.period": "/month",
    "pricing.business.cta": "Choose Business",

    "pricing.feature.hours.free": "2 hours total",
    "pricing.feature.hours.starter": "10 hours / month",
    "pricing.feature.hours.pro": "30 hours / month",
    "pricing.feature.hours.business": "100 hours / month",
    "pricing.feature.basic": "Basic summaries",
    "pricing.feature.detailed": "Detailed summaries",
    "pricing.feature.advanced": "Advanced insights",
    "pricing.feature.full": "Full structured output",
    "pricing.feature.export": "Markdown export",
    "pricing.feature.chapters": "Chapter detection",
    "pricing.feature.quotes": "Important quotes",
    "pricing.feature.actions": "Action items",
    "pricing.feature.faq": "FAQ generation",
    "pricing.feature.priority": "Priority processing",
    "pricing.feature.history": "Limited history",
    "pricing.feature.history_full": "Full history",

    "pricing.toggle.monthly": "Monthly",
    "pricing.toggle.yearly": "Yearly",
    "pricing.toggle.save": "save 20%",

    "pricing.trust.cancel": "Cancel anytime",
    "pricing.trust.refund": "14-day refund",
    "pricing.trust.secure": "Stripe-secured",
    "pricing.trust.vat": "VAT included",

    "pricing.compare.title": "Compare plans",
    "pricing.compare.subtitle": "Every feature, every tier — no fine-print surprises.",
    "pricing.compare.feature": "Feature",

    "pricing.faq.title": "Billing questions",
    "pricing.faq.q1": "Can I switch plans?",
    "pricing.faq.a1": "Yes, anytime. Upgrades are prorated; downgrades take effect at the end of the current period.",
    "pricing.faq.q2": "What if I exceed my hours?",
    "pricing.faq.a2": "We pause new summaries and prompt you to upgrade — we never auto-charge for overage.",
    "pricing.faq.q3": "Do you offer team or annual discounts?",
    "pricing.faq.a3": "Yearly billing saves 20%. Teams of 5+ can email sales for a custom plan.",
    "pricing.faq.q4": "Is there a free trial of paid plans?",
    "pricing.faq.a4": "The Free tier (2 hours total) lets you test everything. Upgrade only when you’re ready.",

    "auth.signin.title": "Welcome back.",
    "auth.signin.subtitle": "Sign in to keep your summary history and unlock paid plans.",
    "auth.signin.cta": "Sign in",
    "auth.signin.no_account": "No account yet?",
    "auth.signin.create": "Create one",

    "auth.signup.title": "Create your account.",
    "auth.signup.subtitle": "Two hours of summarization on the house. No card needed.",
    "auth.signup.cta": "Create account",
    "auth.signup.have_account": "Already have an account?",
    "auth.signup.signin": "Sign in",

    "auth.field.name": "Name",
    "auth.field.email": "Email",
    "auth.field.password": "Password",
    "auth.error.invalid_credentials": "Email or password is incorrect.",
    "auth.error.email_taken": "An account already exists with that email.",
    "auth.error.weak_password": "Password must be at least 8 characters.",
    "auth.error.invalid_email": "Please enter a valid email.",
    "auth.error.required": "All fields are required.",

    "auth.signout": "Sign out",
    "auth.dashboard": "Dashboard",
    "auth.account": "Account",

    // Footer
    "footer.copyright": "© 2026 Scripty. Crafted for curious minds.",
    "footer.links.privacy": "Privacy",
    "footer.links.terms": "Terms",
    "footer.links.contact": "Contact",
  },
  es: {
    "brand.name": "Scripty",
    "brand.tagline": "Resumidor de YouTube y Podcasts con IA",

    "nav.product": "Producto",
    "nav.pricing": "Precios",
    "nav.docs": "Documentación",
    "nav.signin": "Iniciar sesión",
    "nav.cta": "Probar gratis",

    "hero.eyebrow": "Impulsado por IA de vanguardia",
    "hero.title.line1": "Convierte horas de vídeo",
    "hero.title.line2": "en minutos de claridad",
    "hero.subtitle":
      "Pega cualquier URL de YouTube — podcast, entrevista, tutorial o charla — y obtén un resumen estructurado, ideas clave, capítulos, citas y acciones en segundos.",
    "hero.input.placeholder": "Pega una URL de YouTube…",
    "hero.input.cta": "Resumir",
    "hero.trust": "Usado por mentes curiosas en Notion, Vercel, Stripe, Loom y más.",

    "samples.try": "Prueba un ejemplo",
    "samples.podcast.label": "Podcast",
    "samples.podcast.title": "Lex × Andrej Karpathy",
    "samples.tutorial.label": "Tutorial",
    "samples.tutorial.title": "Construye con Next.js",
    "samples.interview.label": "Entrevista",
    "samples.interview.title": "Steve Jobs · 1995",

    "stats.in.label": "Horas procesadas",
    "stats.in.value": "12,840",
    "stats.summaries.label": "Resúmenes generados",
    "stats.summaries.value": "94,217",
    "stats.languages.label": "Idiomas",
    "stats.languages.value": "23",
    "stats.rating.label": "Valoración media",
    "stats.rating.value": "4.9",

    "section.compression.eyebrow": "Compresión",
    "section.compression.number": "01",
    "section.compression.title.a": "De",
    "section.compression.title.b": "dos horas",
    "section.compression.title.c": "a un café.",
    "section.compression.subtitle": "El audio largo es rico — pero lento. Scripty convierte transcripts densos en insight estructurado que sí puedes ojear.",
    "section.compression.in.label": "Entrada",
    "section.compression.out.label": "Salida",
    "section.compression.in.value": "2h 14m",
    "section.compression.out.value": "47s lectura",
    "section.compression.note": "Sin perder ideas, sin relleno.",

    "marquee.label": "Usado por mentes curiosas en",

    "section.testimonials.eyebrow": "Notas de usuarios",
    "section.testimonials.number": "04",
    "section.testimonials.title": "Hecho para gente que sí le da al play.",
    "t1.quote": "Cancelé tres apps de productividad. Esta es la única que abro cada mañana.",
    "t1.author": "Maya R.",
    "t1.role": "Producto, Linear",
    "t2.quote": "Por fin un resumidor que respeta el contenido. Las citas son reales y las ideas no son rellenitos.",
    "t2.author": "Daniel V.",
    "t2.role": "Investigador",
    "t3.quote": "Lex de dos horas → doce capítulos en 4 segundos. Mi viaje al trabajo rinde 200% más.",
    "t3.author": "Nadia K.",
    "t3.role": "Eng. Manager, Stripe",

    "loading.analyzing": "Analizando la URL…",
    "loading.fetching": "Obteniendo el transcript…",
    "loading.summarizing": "Generando el resumen…",
    "loading.finishing": "Puliendo el resultado…",

    "error.invalid_url": "Esa URL de YouTube no parece válida.",
    "error.no_transcript":
      "No encontramos un transcript para este vídeo. Prueba con otro con subtítulos.",
    "error.ai_failure": "La IA tuvo un problema. Inténtalo de nuevo.",
    "error.generic": "Algo salió mal. Inténtalo de nuevo.",
    "error.email_not_verified":
      "Confirma tu email primero — te enviamos un enlace.",
    "error.dismiss": "Cerrar",

    "tabs.summary": "Resumen",
    "tabs.takeaways": "Ideas clave",
    "tabs.chapters": "Capítulos",
    "tabs.transcript": "Transcript",
    "tabs.quotes": "Citas",
    "tabs.actions": "Acciones",
    "tabs.faq": "FAQ",

    "action.copy": "Copiar",
    "action.copied": "¡Copiado!",
    "action.download": "Descargar Markdown",
    "action.regenerate": "Regenerar",
    "action.share": "Compartir",
    "action.new": "Nuevo resumen",

    "section.how.eyebrow": "Cómo funciona",
    "section.how.title": "De URL a insight en tres pasos",
    "section.how.s1.title": "Pega un enlace",
    "section.how.s1.body":
      "Suelta cualquier URL de YouTube. Validamos, traemos metadatos y preparamos el transcript.",
    "section.how.s2.title": "La IA procesa el contenido",
    "section.how.s2.body":
      "Los transcripts largos se dividen, se resumen por partes y se fusionan en una salida estructurada.",
    "section.how.s3.title": "Lee, copia, comparte",
    "section.how.s3.body":
      "Obtén un resumen rico con capítulos, citas y acciones. Exporta como Markdown.",

    "section.usecases.eyebrow": "Casos de uso",
    "section.usecases.title": "Diseñado para contenido largo",
    "section.usecases.podcasts.title": "Podcasts",
    "section.usecases.podcasts.body":
      "Ponte al día con entrevistas de 3 horas en cinco minutos — sin perder los matices.",
    "section.usecases.tutorials.title": "Tutoriales",
    "section.usecases.tutorials.body":
      "Extrae instrucciones paso a paso, referencias de código y capítulos.",
    "section.usecases.interviews.title": "Entrevistas",
    "section.usecases.interviews.body":
      "Saca las mejores citas y los argumentos clave de cada participante.",
    "section.usecases.talks.title": "Charlas y cursos",
    "section.usecases.talks.body":
      "Convierte clases en notas de estudio, FAQs y acciones a tu alcance.",

    "section.features.eyebrow": "Funciones",
    "section.features.title": "Todo lo que necesitas para aprender más rápido",
    "section.features.f1.title": "Salida JSON estructurada",
    "section.features.f1.body":
      "Esquema fiable con capítulos, citas, acciones y FAQs.",
    "section.features.f2.title": "Chunking inteligente",
    "section.features.f2.body":
      "Maneja vídeos de 2 horas resumiendo por partes y fusionando.",
    "section.features.f3.title": "Multilingüe",
    "section.features.f3.body":
      "Diseñado i18n-first. Resúmenes en el idioma de tu lector.",
    "section.features.f4.title": "Listo para SEO e IA",
    "section.features.f4.body":
      "Schema.org, sitemap, llms.txt — descubrible por humanos y agentes.",
    "section.features.f5.title": "Súper rápido",
    "section.features.f5.body":
      "Respuestas en streaming, rutas edge-friendly, UI no bloqueante.",
    "section.features.f6.title": "Respeta la privacidad",
    "section.features.f6.body":
      "No guardamos transcripts a menos que los guardes explícitamente.",

    "section.faq.eyebrow": "FAQ",
    "section.faq.title": "Preguntas, resueltas",
    "section.faq.q1": "¿Qué vídeos están soportados?",
    "section.faq.a1":
      "Cualquier vídeo público de YouTube con subtítulos — automáticos o humanos — incluyendo podcasts, entrevistas, tutoriales y charlas.",
    "section.faq.q2": "¿Cuánto pueden durar los vídeos?",
    "section.faq.a2":
      "Solemos procesar podcasts de 2 horas. La capa gratuita cubre 2 horas; los planes de pago cubren hasta 100 horas/mes.",
    "section.faq.q3": "¿Se almacenan mis datos?",
    "section.faq.a3":
      "Los transcripts se procesan en memoria. Solo guardamos los resúmenes que tú decides guardar.",
    "section.faq.q4": "¿Puedo exportar el resumen?",
    "section.faq.a4":
      "Sí — copia como Markdown o descarga el .md. PDF y Notion están en el roadmap.",
    "section.faq.q5": "¿Qué idiomas están soportados?",
    "section.faq.a5":
      "La interfaz está disponible en inglés y español. Los resúmenes se generan en el idioma del vídeo.",

    "pricing.eyebrow": "Precios",
    "pricing.title": "Planes simples que escalan contigo",
    "pricing.subtitle":
      "Empieza gratis. Sube de plan cuando necesites más horas. Cancela cuando quieras.",
    "pricing.free.name": "Gratis",
    "pricing.free.price": "€0",
    "pricing.free.period": "para siempre",
    "pricing.free.cta": "Empezar",
    "pricing.starter.name": "Starter",
    "pricing.starter.price": "€9",
    "pricing.starter.period": "/mes",
    "pricing.starter.cta": "Mejorar",
    "pricing.pro.name": "Pro",
    "pricing.pro.price": "€19",
    "pricing.pro.period": "/mes",
    "pricing.pro.cta": "Elegir Pro",
    "pricing.pro.badge": "Más popular",
    "pricing.business.name": "Business",
    "pricing.business.price": "€49",
    "pricing.business.period": "/mes",
    "pricing.business.cta": "Elegir Business",

    "pricing.feature.hours.free": "2 horas en total",
    "pricing.feature.hours.starter": "10 horas / mes",
    "pricing.feature.hours.pro": "30 horas / mes",
    "pricing.feature.hours.business": "100 horas / mes",
    "pricing.feature.basic": "Resúmenes básicos",
    "pricing.feature.detailed": "Resúmenes detallados",
    "pricing.feature.advanced": "Insights avanzados",
    "pricing.feature.full": "Salida estructurada completa",
    "pricing.feature.export": "Exportar a Markdown",
    "pricing.feature.chapters": "Detección de capítulos",
    "pricing.feature.quotes": "Citas importantes",
    "pricing.feature.actions": "Acciones",
    "pricing.feature.faq": "Generación de FAQ",
    "pricing.feature.priority": "Procesamiento prioritario",
    "pricing.feature.history": "Historial limitado",
    "pricing.feature.history_full": "Historial completo",

    "pricing.toggle.monthly": "Mensual",
    "pricing.toggle.yearly": "Anual",
    "pricing.toggle.save": "ahorra 20%",

    "pricing.trust.cancel": "Cancela cuando quieras",
    "pricing.trust.refund": "14 días para reembolsar",
    "pricing.trust.secure": "Pago vía Stripe",
    "pricing.trust.vat": "IVA incluido",

    "pricing.compare.title": "Compara planes",
    "pricing.compare.subtitle": "Todas las funciones, todos los planes — sin letra pequeña.",
    "pricing.compare.feature": "Función",

    "pricing.faq.title": "Preguntas de facturación",
    "pricing.faq.q1": "¿Puedo cambiar de plan?",
    "pricing.faq.a1": "Sí, cuando quieras. Las subidas se prorratean; las bajadas se aplican al final del periodo.",
    "pricing.faq.q2": "¿Qué pasa si supero mis horas?",
    "pricing.faq.a2": "Pausamos los nuevos resúmenes y te pedimos confirmación — nunca cobramos extra automáticamente.",
    "pricing.faq.q3": "¿Hay descuentos para equipos o anuales?",
    "pricing.faq.a3": "El plan anual ahorra 20%. Equipos de 5+ pueden escribir a sales para un plan a medida.",
    "pricing.faq.q4": "¿Hay prueba gratis de los planes de pago?",
    "pricing.faq.a4": "El plan Free (2 horas) te deja probarlo todo. Sube de plan solo cuando lo necesites.",

    "auth.signin.title": "Bienvenido de nuevo.",
    "auth.signin.subtitle": "Inicia sesión para guardar tu historial y desbloquear planes de pago.",
    "auth.signin.cta": "Iniciar sesión",
    "auth.signin.no_account": "¿Aún no tienes cuenta?",
    "auth.signin.create": "Créala",

    "auth.signup.title": "Crea tu cuenta.",
    "auth.signup.subtitle": "Dos horas de resúmenes gratis. Sin tarjeta.",
    "auth.signup.cta": "Crear cuenta",
    "auth.signup.have_account": "¿Ya tienes cuenta?",
    "auth.signup.signin": "Iniciar sesión",

    "auth.field.name": "Nombre",
    "auth.field.email": "Email",
    "auth.field.password": "Contraseña",
    "auth.error.invalid_credentials": "Email o contraseña incorrectos.",
    "auth.error.email_taken": "Ya existe una cuenta con ese email.",
    "auth.error.weak_password": "La contraseña debe tener al menos 8 caracteres.",
    "auth.error.invalid_email": "Introduce un email válido.",
    "auth.error.required": "Todos los campos son obligatorios.",

    "auth.signout": "Cerrar sesión",
    "auth.dashboard": "Panel",
    "auth.account": "Cuenta",

    "footer.copyright": "© 2026 Scripty. Hecho para mentes curiosas.",
    "footer.links.privacy": "Privacidad",
    "footer.links.terms": "Términos",
    "footer.links.contact": "Contacto",
  },
};

export function t(key: string, locale: Locale = DEFAULT_LOCALE): string {
  return dictionary[locale]?.[key] ?? dictionary[DEFAULT_LOCALE]?.[key] ?? key;
}
