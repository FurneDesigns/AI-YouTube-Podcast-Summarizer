/**
 * Localized SEO strings — titles, descriptions, JSON-LD copy.
 *
 * Server-side helper used by every page's generateMetadata + JSON-LD.
 * Kept as a flat record so metadata exports stay synchronous and a
 * single import resolves a whole page's SEO surface for either locale.
 *
 * Inputs: locale.
 * Outputs: typed strings.
 */
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/locales";

export interface SeoCopy {
  /** Hubly brand-level. */
  brand: { name: string; tagline: string; description: string };
  layout: {
    titleDefault: string;
    titleTemplate: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    twitterDescription: string;
  };
  home: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    appDescription: string;
  };
  aiTools: {
    title: string;
    description: string;
    ogDescription: string;
    collectionName: string;
    collectionDescription: string;
    itemListName: string;
  };
  pricing: {
    title: string;
    description: string;
    productDescription: string;
    offerCatalogName: string;
    offers: {
      free: string;
      starter: string;
      pro: string;
      business: string;
    };
  };
  faqs: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    pageName: string;
  };
  docs: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    articleHeadline: string;
    articleDescription: string;
    breadcrumbName: string;
  };
  youtubeTool: {
    title: string;
    description: string;
    appName: string;
    appDescription: string;
    breadcrumbCatalog: string;
    breadcrumbTool: string;
  };
}

const en: SeoCopy = {
  brand: {
    name: "Hubly",
    tagline: "The AI tool hub for makers",
    description:
      "Hubly is an editorial-first AI tool hub. Summarize YouTube and podcasts, transcribe audio, generate notes, outlines, key points, research summaries and more — every tool, every plan.",
  },
  layout: {
    titleDefault: "Hubly · The AI tool hub for makers",
    titleTemplate: "%s · Hubly",
    description:
      "Hubly is the editorial-first AI hub. Summarize YouTube and podcasts, transcribe audio, generate notes, outlines, key points and more — all from a single workspace.",
    ogTitle: "Hubly · The AI tool hub for makers",
    ogDescription:
      "Every AI tool in one editorial-first workspace. Summarize, transcribe, outline, write — from a single hub.",
    twitterDescription:
      "Summarize YouTube, podcasts, PDFs and text. Generate notes, outlines, transcripts and more — from a single AI hub.",
  },
  home: {
    title: "Hubly · The AI tool hub for makers",
    description:
      "Hubly is the editorial-first AI hub. Summarize YouTube and podcasts, transcribe audio, generate notes, outlines, key points, research summaries and more — all from a single workspace, on a single plan.",
    ogTitle: "Hubly · The AI tool hub for makers",
    ogDescription:
      "Every AI tool in one editorial-first workspace. Summarize, transcribe, outline, write — from a single hub.",
    appDescription:
      "AI tool hub: summarize, transcribe, outline, generate notes and write — every tool on every plan.",
  },
  aiTools: {
    title: "AI Tools — The catalog · Hubly",
    description:
      "The complete index of Hubly AI tools: YouTube and podcast summarizer, transcript generator, PDF and text summarizer, AI notes, key points extractor, content outline, research summary, AI media generator and AI writing assistant — every entry, every meter, every plan.",
    ogDescription:
      "Browse every AI tool in the Hubly hub — live tools and what's coming soon.",
    collectionName: "AI Tools — The catalog · Hubly",
    collectionDescription:
      "The complete index of Hubly AI tools — every entry, every meter, every plan.",
    itemListName: "Hubly AI tools",
  },
  pricing: {
    title: "Pricing",
    description:
      "Simple plans for the Hubly AI tool hub. Start free, upgrade when you need more hours. Free, Starter (€9), Pro (€19), Business (€49) — every tool on every plan.",
    productDescription:
      "AI tool hub with growing toolkit — summarize, transcribe, outline, write — every tool on every plan.",
    offerCatalogName: "Hubly plans",
    offers: {
      free: "Try every Hubly AI tool with a 2-hour lifetime cap on video minutes.",
      starter:
        "10 hours of video, 500k tokens and 50 images per month for solo makers.",
      pro: "30 hours of video, 2M tokens and 200 images per month — the recommended plan.",
      business:
        "100 hours of video, 8M tokens and 800 images per month for teams.",
    },
  },
  faqs: {
    title: "FAQs — Every question, answered",
    description:
      "Everything you ever wanted to know about Hubly: how the AI tool hub works, pricing, plans, data privacy, supported languages, video limits, refunds and more. Short, direct answers — no marketing fluff.",
    ogTitle: "FAQs · Hubly",
    ogDescription:
      "Every question about Hubly — the AI tool hub for makers — answered.",
    pageName: "Hubly FAQs",
  },
  docs: {
    title: "Guide — How to use Hubly",
    description:
      "The Hubly user guide. Learn how to summarize YouTube videos and podcasts, translate summaries into 12+ languages, export SRT/VTT/TXT subtitles, save and organize your work, choose a plan and get the most out of every AI tool in the hub.",
    ogTitle: "Hubly user guide",
    ogDescription:
      "From your first summary to translation, subtitle export and plan management — every step of using Hubly, in plain language.",
    articleHeadline: "How to use Hubly — the user guide",
    articleDescription:
      "From your first summary to translation, subtitle export and plan management — every step of using Hubly, in plain language.",
    breadcrumbName: "Guide",
  },
  youtubeTool: {
    title: "YouTube Video Summarizer · AI",
    description:
      "Paste any YouTube URL and get a structured AI summary with chapters, quotes, action items and FAQ. Works on podcasts, interviews, tutorials and talks.",
    appName: "YouTube Video Summarizer",
    appDescription:
      "Paste any YouTube URL and get a structured AI summary with chapters, quotes, action items and FAQ.",
    breadcrumbCatalog: "AI Tools",
    breadcrumbTool: "YouTube Video Summarizer",
  },
};

const es: SeoCopy = {
  brand: {
    name: "Hubly",
    tagline: "El hub de herramientas IA para makers",
    description:
      "Hubly es el hub IA con enfoque editorial. Resume vídeos de YouTube y podcasts, transcribe audio, genera notas, outlines, ideas clave, resúmenes de investigación y más — todas las herramientas, todos los planes.",
  },
  layout: {
    titleDefault: "Hubly · El hub de herramientas IA para makers",
    titleTemplate: "%s · Hubly",
    description:
      "Hubly es el hub IA con enfoque editorial. Resume vídeos de YouTube y podcasts, transcribe audio, genera notas, outlines, ideas clave y más — todo desde un único workspace.",
    ogTitle: "Hubly · El hub de herramientas IA para makers",
    ogDescription:
      "Todas las herramientas IA en un workspace editorial. Resume, transcribe, organiza, escribe — desde un solo hub.",
    twitterDescription:
      "Resume YouTube, podcasts, PDFs y texto. Genera notas, outlines, transcripciones y más — desde un único hub IA.",
  },
  home: {
    title: "Hubly · El hub de herramientas IA para makers",
    description:
      "Hubly es el hub IA con enfoque editorial. Resume vídeos de YouTube y podcasts, transcribe audio, genera notas, outlines, ideas clave, resúmenes de investigación y más — todo desde un único workspace, en un único plan.",
    ogTitle: "Hubly · El hub de herramientas IA para makers",
    ogDescription:
      "Todas las herramientas IA en un workspace editorial. Resume, transcribe, organiza, escribe — desde un solo hub.",
    appDescription:
      "Hub de herramientas IA: resume, transcribe, organiza, genera notas y escribe — todas las herramientas en todos los planes.",
  },
  aiTools: {
    title: "Herramientas IA — El catálogo · Hubly",
    description:
      "Índice completo de herramientas IA de Hubly: resumidor de YouTube y podcasts, generador de transcripciones, resumidores de PDF y texto, notas IA, extractor de ideas clave, generador de outlines, resúmenes de investigación, generador de medios IA y asistente de escritura IA — cada entrada, cada medidor, cada plan.",
    ogDescription:
      "Explora todas las herramientas IA del hub de Hubly — las activas y las que vienen pronto.",
    collectionName: "Herramientas IA — El catálogo · Hubly",
    collectionDescription:
      "Índice completo de herramientas IA de Hubly — cada entrada, cada medidor, cada plan.",
    itemListName: "Herramientas IA de Hubly",
  },
  pricing: {
    title: "Precios",
    description:
      "Planes simples para el hub IA de Hubly. Empieza gratis, sube cuando necesites más horas. Free, Starter (€9), Pro (€19), Business (€49) — todas las herramientas en todos los planes.",
    productDescription:
      "Hub de herramientas IA con un toolkit en crecimiento — resume, transcribe, organiza, escribe — todas las herramientas en todos los planes.",
    offerCatalogName: "Planes de Hubly",
    offers: {
      free: "Prueba todas las herramientas IA de Hubly con un cap de 2 horas de minutos de vídeo de por vida.",
      starter:
        "10 horas de vídeo, 500k tokens y 50 imágenes al mes para makers en solitario.",
      pro: "30 horas de vídeo, 2M tokens y 200 imágenes al mes — el plan recomendado.",
      business:
        "100 horas de vídeo, 8M tokens y 800 imágenes al mes para equipos.",
    },
  },
  faqs: {
    title: "FAQ — Cada duda, resuelta",
    description:
      "Todo lo que querías saber de Hubly: cómo funciona el hub IA, precios, planes, privacidad de datos, idiomas soportados, límites de vídeo, reembolsos y más. Respuestas cortas y directas — sin relleno de marketing.",
    ogTitle: "FAQ · Hubly",
    ogDescription:
      "Cada pregunta sobre Hubly — el hub de herramientas IA para makers — resuelta.",
    pageName: "FAQ de Hubly",
  },
  docs: {
    title: "Guía — Cómo usar Hubly",
    description:
      "Guía de usuario de Hubly. Aprende a resumir vídeos de YouTube y podcasts, traducir resúmenes a 12+ idiomas, exportar subtítulos SRT/VTT/TXT, guardar y organizar tu trabajo, elegir plan y sacar el máximo a cada herramienta IA del hub.",
    ogTitle: "Guía de usuario de Hubly",
    ogDescription:
      "Desde tu primer resumen hasta traducción, exportación de subtítulos y gestión del plan — cada paso de Hubly explicado en lenguaje claro.",
    articleHeadline: "Cómo usar Hubly — la guía de usuario",
    articleDescription:
      "Desde tu primer resumen hasta traducción, exportación de subtítulos y gestión del plan — cada paso de Hubly explicado en lenguaje claro.",
    breadcrumbName: "Guía",
  },
  youtubeTool: {
    title: "Resumidor de Vídeos de YouTube · IA",
    description:
      "Pega cualquier URL de YouTube y obtén un resumen IA estructurado con capítulos, citas, acciones y FAQ. Funciona con podcasts, entrevistas, tutoriales y charlas.",
    appName: "Resumidor de Vídeos de YouTube",
    appDescription:
      "Pega cualquier URL de YouTube y obtén un resumen IA estructurado con capítulos, citas, acciones y FAQ.",
    breadcrumbCatalog: "Herramientas IA",
    breadcrumbTool: "Resumidor de Vídeos de YouTube",
  },
};

/** SEO metadata is only translated for `en` and `es` today. Every
 *  other supported locale falls back to the default-locale copy at
 *  render time — the page still ships valid metadata while we work on
 *  the localized SEO surface. */
const COPY: Partial<Record<Locale, SeoCopy>> = { en, es };

export function getSeoCopy(locale: Locale): SeoCopy {
  return COPY[locale] ?? COPY[DEFAULT_LOCALE]!;
}
