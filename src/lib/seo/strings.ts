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
  brand:   {
      name: "Hubly",
      tagline: "The AI tool hub for makers",
      description: "Hubly is an editorial-first AI tool hub. Summarize YouTube and podcasts, transcribe audio, generate notes, outlines, key points, research summaries and more — every tool, every plan.",
    },
  layout:   {
      titleDefault: "Hubly · The AI tool hub for makers",
      titleTemplate: "%s · Hubly",
      description: "Hubly is the editorial-first AI hub. Summarize YouTube and podcasts, transcribe audio, generate notes, outlines, key points and more — all from a single workspace.",
      ogTitle: "Hubly · The AI tool hub for makers",
      ogDescription: "Every AI tool in one editorial-first workspace. Summarize, transcribe, outline, write — from a single hub.",
      twitterDescription: "Summarize YouTube, podcasts, PDFs and text. Generate notes, outlines, transcripts and more — from a single AI hub.",
    },
  home:   {
      title: "Hubly · The AI tool hub for makers",
      description: "Hubly is the editorial-first AI hub. Summarize YouTube and podcasts, transcribe audio, generate notes, outlines, key points, research summaries and more — all from a single workspace, on a single plan.",
      ogTitle: "Hubly · The AI tool hub for makers",
      ogDescription: "Every AI tool in one editorial-first workspace. Summarize, transcribe, outline, write — from a single hub.",
      appDescription: "AI tool hub: summarize, transcribe, outline, generate notes and write — every tool on every plan.",
    },
  aiTools:   {
      title: "AI Tools — The catalog · Hubly",
      description: "The complete index of Hubly AI tools: YouTube and podcast summarizer, transcript generator, PDF and text summarizer, AI notes, key points extractor, content outline, research summary, AI media generator and AI writing assistant — every entry, every meter, every plan.",
      ogDescription: "Browse every AI tool in the Hubly hub — live tools and what's coming soon.",
      collectionName: "AI Tools — The catalog · Hubly",
      collectionDescription: "The complete index of Hubly AI tools — every entry, every meter, every plan.",
      itemListName: "Hubly AI tools",
    },
  pricing:   {
      title: "Pricing",
      description: "Simple plans for the Hubly AI tool hub. Start free, upgrade when you need more hours. Free, Starter (€9), Pro (€19), Business (€49) — every tool on every plan.",
      productDescription: "AI tool hub with growing toolkit — summarize, transcribe, outline, write — every tool on every plan.",
      offerCatalogName: "Hubly plans",
      offers:   {
          free: "Try every Hubly AI tool with a 2-hour lifetime cap on video minutes.",
          starter: "10 hours of video, 500k tokens and 50 images per month for solo makers.",
          pro: "30 hours of video, 2M tokens and 200 images per month — the recommended plan.",
          business: "100 hours of video, 8M tokens and 800 images per month for teams.",
        },
    },
  faqs:   {
      title: "FAQs — Every question, answered",
      description: "Everything you ever wanted to know about Hubly: how the AI tool hub works, pricing, plans, data privacy, supported languages, video limits, refunds and more. Short, direct answers — no marketing fluff.",
      ogTitle: "FAQs · Hubly",
      ogDescription: "Every question about Hubly — the AI tool hub for makers — answered.",
      pageName: "Hubly FAQs",
    },
  docs:   {
      title: "Guide — How to use Hubly",
      description: "The Hubly user guide. Learn how to summarize YouTube videos and podcasts, translate summaries into 12+ languages, export SRT/VTT/TXT subtitles, save and organize your work, choose a plan and get the most out of every AI tool in the hub.",
      ogTitle: "Hubly user guide",
      ogDescription: "From your first summary to translation, subtitle export and plan management — every step of using Hubly, in plain language.",
      articleHeadline: "How to use Hubly — the user guide",
      articleDescription: "From your first summary to translation, subtitle export and plan management — every step of using Hubly, in plain language.",
      breadcrumbName: "Guide",
    },
  youtubeTool:   {
      title: "YouTube Video Summarizer · AI",
      description: "Paste any YouTube URL and get a structured AI summary with chapters, quotes, action items and FAQ. Works on podcasts, interviews, tutorials and talks.",
      appName: "YouTube Video Summarizer",
      appDescription: "Paste any YouTube URL and get a structured AI summary with chapters, quotes, action items and FAQ.",
      breadcrumbCatalog: "AI Tools",
      breadcrumbTool: "YouTube Video Summarizer",
    },
};

const es: SeoCopy = {
  brand:   {
      name: "Hubly",
      tagline: "El hub de herramientas IA para makers",
      description: "Hubly es el hub IA con enfoque editorial. Resume vídeos de YouTube y podcasts, transcribe audio, genera notas, outlines, ideas clave, resúmenes de investigación y más — todas las herramientas, todos los planes.",
    },
  layout:   {
      titleDefault: "Hubly · El hub de herramientas IA para makers",
      titleTemplate: "%s · Hubly",
      description: "Hubly es el hub IA con enfoque editorial. Resume vídeos de YouTube y podcasts, transcribe audio, genera notas, outlines, ideas clave y más — todo desde un único workspace.",
      ogTitle: "Hubly · El hub de herramientas IA para makers",
      ogDescription: "Todas las herramientas IA en un workspace editorial. Resume, transcribe, organiza, escribe — desde un solo hub.",
      twitterDescription: "Resume YouTube, podcasts, PDFs y texto. Genera notas, outlines, transcripciones y más — desde un único hub IA.",
    },
  home:   {
      title: "Hubly · El hub de herramientas IA para makers",
      description: "Hubly es el hub IA con enfoque editorial. Resume vídeos de YouTube y podcasts, transcribe audio, genera notas, outlines, ideas clave, resúmenes de investigación y más — todo desde un único workspace, en un único plan.",
      ogTitle: "Hubly · El hub de herramientas IA para makers",
      ogDescription: "Todas las herramientas IA en un workspace editorial. Resume, transcribe, organiza, escribe — desde un solo hub.",
      appDescription: "Hub de herramientas IA: resume, transcribe, organiza, genera notas y escribe — todas las herramientas en todos los planes.",
    },
  aiTools:   {
      title: "Herramientas IA — El catálogo · Hubly",
      description: "Índice completo de herramientas IA de Hubly: resumidor de YouTube y podcasts, generador de transcripciones, resumidores de PDF y texto, notas IA, extractor de ideas clave, generador de outlines, resúmenes de investigación, generador de medios IA y asistente de escritura IA — cada entrada, cada medidor, cada plan.",
      ogDescription: "Explora todas las herramientas IA del hub de Hubly — las activas y las que vienen pronto.",
      collectionName: "Herramientas IA — El catálogo · Hubly",
      collectionDescription: "Índice completo de herramientas IA de Hubly — cada entrada, cada medidor, cada plan.",
      itemListName: "Herramientas IA de Hubly",
    },
  pricing:   {
      title: "Precios",
      description: "Planes simples para el hub IA de Hubly. Empieza gratis, sube cuando necesites más horas. Free, Starter (€9), Pro (€19), Business (€49) — todas las herramientas en todos los planes.",
      productDescription: "Hub de herramientas IA con un toolkit en crecimiento — resume, transcribe, organiza, escribe — todas las herramientas en todos los planes.",
      offerCatalogName: "Planes de Hubly",
      offers:   {
          free: "Prueba todas las herramientas IA de Hubly con un cap de 2 horas de minutos de vídeo de por vida.",
          starter: "10 horas de vídeo, 500k tokens y 50 imágenes al mes para makers en solitario.",
          pro: "30 horas de vídeo, 2M tokens y 200 imágenes al mes — el plan recomendado.",
          business: "100 horas de vídeo, 8M tokens y 800 imágenes al mes para equipos.",
        },
    },
  faqs:   {
      title: "FAQ — Cada duda, resuelta",
      description: "Todo lo que querías saber de Hubly: cómo funciona el hub IA, precios, planes, privacidad de datos, idiomas soportados, límites de vídeo, reembolsos y más. Respuestas cortas y directas — sin relleno de marketing.",
      ogTitle: "FAQ · Hubly",
      ogDescription: "Cada pregunta sobre Hubly — el hub de herramientas IA para makers — resuelta.",
      pageName: "FAQ de Hubly",
    },
  docs:   {
      title: "Guía — Cómo usar Hubly",
      description: "Guía de usuario de Hubly. Aprende a resumir vídeos de YouTube y podcasts, traducir resúmenes a 12+ idiomas, exportar subtítulos SRT/VTT/TXT, guardar y organizar tu trabajo, elegir plan y sacar el máximo a cada herramienta IA del hub.",
      ogTitle: "Guía de usuario de Hubly",
      ogDescription: "Desde tu primer resumen hasta traducción, exportación de subtítulos y gestión del plan — cada paso de Hubly explicado en lenguaje claro.",
      articleHeadline: "Cómo usar Hubly — la guía de usuario",
      articleDescription: "Desde tu primer resumen hasta traducción, exportación de subtítulos y gestión del plan — cada paso de Hubly explicado en lenguaje claro.",
      breadcrumbName: "Guía",
    },
  youtubeTool:   {
      title: "Resumidor de Vídeos de YouTube · IA",
      description: "Pega cualquier URL de YouTube y obtén un resumen IA estructurado con capítulos, citas, acciones y FAQ. Funciona con podcasts, entrevistas, tutoriales y charlas.",
      appName: "Resumidor de Vídeos de YouTube",
      appDescription: "Pega cualquier URL de YouTube y obtén un resumen IA estructurado con capítulos, citas, acciones y FAQ.",
      breadcrumbCatalog: "Herramientas IA",
      breadcrumbTool: "Resumidor de Vídeos de YouTube",
    },
};

const fr: SeoCopy = {
  brand:   {
      name: "Hubly",
      tagline: "Le centre d'outils d'IA pour les créateurs",
      description: "Hubly est un centre d'outils d'IA axé sur la rédaction. Résumez YouTube et les podcasts, transcrivez l'audio, générez des notes, des plans, des points clés, des résumés de recherche et bien plus encore : chaque outil, chaque plan.",
    },
  layout:   {
      titleDefault: "Hubly · Le centre d'outils d'IA pour les créateurs",
      titleTemplate: "%s · Hubly",
      description: "Hubly est le premier hub d'IA éditorial. Résumez YouTube et les podcasts, transcrivez l'audio, générez des notes, des plans, des points clés et bien plus encore, le tout à partir d'un seul espace de travail.",
      ogTitle: "Hubly · Le centre d'outils d'IA pour les créateurs",
      ogDescription: "Tous les outils d’IA dans un seul espace de travail éditorial. Résumez, transcrivez, décrivez, écrivez — à partir d’un seul hub.",
      twitterDescription: "Résumez YouTube, les podcasts, les PDF et le texte. Générez des notes, des plans, des transcriptions et bien plus encore, à partir d'un seul hub d'IA.",
    },
  home:   {
      title: "Hubly · Le centre d'outils d'IA pour les créateurs",
      description: "Hubly est le premier hub d'IA éditorial. Résumez YouTube et les podcasts, transcrivez l'audio, générez des notes, des plans, des points clés, des résumés de recherche et bien plus encore, le tout à partir d'un seul espace de travail, sur un seul plan.",
      ogTitle: "Hubly · Le centre d'outils d'IA pour les créateurs",
      ogDescription: "Tous les outils d’IA dans un seul espace de travail éditorial. Résumez, transcrivez, décrivez, écrivez — à partir d’un seul hub.",
      appDescription: "Hub d'outils d'IA : résumez, transcrivez, décrivez, générez des notes et rédigez – chaque outil sur chaque plan.",
    },
  aiTools:   {
      title: "Outils IA — Le catalogue · Hubly",
      description: "L'index complet des outils d'IA Hubly : résumé YouTube et podcast, générateur de transcription, résumé de PDF et de texte, notes d'IA, extracteur de points clés, aperçu de contenu, résumé de recherche, générateur de médias IA et assistant d'écriture IA - chaque entrée, chaque mètre, chaque plan.",
      ogDescription: "Parcourez tous les outils d'IA du hub Hubly : outils en direct et nouveautés à venir.",
      collectionName: "Outils IA — Le catalogue · Hubly",
      collectionDescription: "L'index complet des outils Hubly AI : chaque entrée, chaque compteur, chaque plan.",
      itemListName: "Outils d'IA Hubly",
    },
  pricing:   {
      title: "Tarifs",
      description: "Plans simples pour le hub d'outils Hubly AI. Commencez gratuitement, mettez à niveau lorsque vous avez besoin de plus d'heures. Gratuit, Starter (9 €), Pro (19 €), Business (49 €) — tous les outils sur chaque forfait.",
      productDescription: "Hub d'outils d'IA avec une boîte à outils croissante - résumer, transcrire, décrire, écrire - chaque outil sur chaque plan.",
      offerCatalogName: "Hubly prévoit",
      offers:   {
          free: "Essayez tous les outils Hubly AI avec une durée de vie maximale de 2 heures sur les minutes vidéo.",
          starter: "10 heures de vidéo, 500 000 jetons et 50 images par mois pour les créateurs solo.",
          pro: "30 heures de vidéo, 2 millions de jetons et 200 images par mois : le forfait recommandé.",
          business: "100 heures de vidéo, 8 millions de tokens et 800 images par mois pour les équipes.",
        },
    },
  faqs:   {
      title: "FAQ — Chaque question a une réponse",
      description: "Tout ce que vous avez toujours voulu savoir sur Hubly : comment fonctionne le centre d'outils d'IA, les prix, les forfaits, la confidentialité des données, les langues prises en charge, les limites vidéo, les remboursements et plus encore. Des réponses courtes et directes – sans fioritures marketing.",
      ogTitle: "FAQ · Hubly",
      ogDescription: "Réponse à toutes les questions sur Hubly, la plateforme d'outils d'IA pour les créateurs.",
      pageName: "FAQ Hubly",
    },
  docs:   {
      title: "Guide — Comment utiliser Hubly",
      description: "Le guide de l'utilisateur Hubly. Apprenez à résumer des vidéos et des podcasts YouTube, à traduire des résumés dans plus de 12 langues, à exporter des sous-titres SRT/VTT/TXT, à enregistrer et à organiser votre travail, à choisir un plan et à tirer le meilleur parti de chaque outil d'IA du hub.",
      ogTitle: "Guide d'utilisation Hubly",
      ogDescription: "De votre premier résumé à la traduction, en passant par l'exportation des sous-titres et la gestion du plan : chaque étape de l'utilisation de Hubly, dans un langage simple.",
      articleHeadline: "Comment utiliser Hubly — le guide de l'utilisateur",
      articleDescription: "De votre premier résumé à la traduction, en passant par l'exportation des sous-titres et la gestion du plan : chaque étape de l'utilisation de Hubly, dans un langage simple.",
      breadcrumbName: "Guider",
    },
  youtubeTool:   {
      title: "Récapitulateur de vidéos YouTube · IA",
      description: "Collez n'importe quelle URL YouTube et obtenez un résumé structuré de l'IA avec des chapitres, des citations, des actions et une FAQ. Travaille sur des podcasts, des interviews, des tutoriels et des conférences.",
      appName: "Récapitulateur vidéo YouTube",
      appDescription: "Collez n'importe quelle URL YouTube et obtenez un résumé structuré de l'IA avec des chapitres, des citations, des actions et une FAQ.",
      breadcrumbCatalog: "Outils d'IA",
      breadcrumbTool: "Récapitulateur vidéo YouTube",
    },
};

const de: SeoCopy = {
  brand:   {
      name: "Hubly",
      tagline: "Der KI-Tool-Hub für Maker",
      description: "Hubly ist ein redaktionell ausgerichteter KI-Tool-Hub. Fassen Sie YouTube und Podcasts zusammen, transkribieren Sie Audio, erstellen Sie Notizen, Gliederungen, Schlüsselpunkte, Forschungszusammenfassungen und mehr – jedes Tool, jeder Plan.",
    },
  layout:   {
      titleDefault: "Hubly · Der KI-Tool-Hub für Macher",
      titleTemplate: "%s · Hubly",
      description: "Hubly ist der redaktionellste KI-Hub. Fassen Sie YouTube und Podcasts zusammen, transkribieren Sie Audio, erstellen Sie Notizen, Gliederungen, wichtige Punkte und mehr – alles von einem einzigen Arbeitsbereich aus.",
      ogTitle: "Hubly · Der KI-Tool-Hub für Macher",
      ogDescription: "Jedes KI-Tool in einem redaktionell ausgerichteten Arbeitsbereich. Zusammenfassen, transkribieren, skizzieren, schreiben – von einem einzigen Hub aus.",
      twitterDescription: "Fassen Sie YouTube, Podcasts, PDFs und Texte zusammen. Generieren Sie Notizen, Gliederungen, Transkripte und mehr – über einen einzigen KI-Hub.",
    },
  home:   {
      title: "Hubly · Der KI-Tool-Hub für Macher",
      description: "Hubly ist der redaktionellste KI-Hub. Fassen Sie YouTube und Podcasts zusammen, transkribieren Sie Audio, erstellen Sie Notizen, Gliederungen, Schlüsselpunkte, Forschungszusammenfassungen und mehr – alles von einem einzigen Arbeitsbereich aus, in einem einzigen Plan.",
      ogTitle: "Hubly · Der KI-Tool-Hub für Macher",
      ogDescription: "Jedes KI-Tool in einem redaktionell ausgerichteten Arbeitsbereich. Zusammenfassen, transkribieren, skizzieren, schreiben – von einem einzigen Hub aus.",
      appDescription: "KI-Tool-Hub: Zusammenfassen, transkribieren, skizzieren, Notizen erstellen und schreiben – jedes Tool in jedem Plan.",
    },
  aiTools:   {
      title: "KI-Tools – Der Katalog · Hubly",
      description: "Der vollständige Index der Hubly-KI-Tools: YouTube- und Podcast-Zusammenfassung, Transkriptgenerator, PDF- und Text-Zusammenfassung, KI-Notizen, Kernpunkte-Extraktor, Inhaltsübersicht, Forschungszusammenfassung, KI-Mediengenerator und KI-Schreibassistent – jeder Eintrag, jeder Meter, jeder Plan.",
      ogDescription: "Durchsuchen Sie alle KI-Tools im Hubly-Hub – Live-Tools und was demnächst verfügbar ist.",
      collectionName: "KI-Tools – Der Katalog · Hubly",
      collectionDescription: "Der vollständige Index der Hubly-KI-Tools – jeder Eintrag, jeder Zähler, jeder Plan.",
      itemListName: "Hubly KI-Tools",
    },
  pricing:   {
      title: "Preise",
      description: "Einfache Pläne für den Hubly AI Tool Hub. Beginnen Sie kostenlos und upgraden Sie, wenn Sie mehr Stunden benötigen. Kostenlos, Starter (9 €), Pro (19 €), Business (49 €) – jedes Tool in jedem Plan.",
      productDescription: "KI-Tool-Hub mit wachsendem Toolkit – zusammenfassen, transkribieren, skizzieren, schreiben – jedes Tool in jedem Plan.",
      offerCatalogName: "Hubly-Pläne",
      offers:   {
          free: "Probieren Sie jedes Hubly-KI-Tool mit einer lebenslangen Obergrenze von 2 Stunden für Videominuten aus.",
          starter: "10 Stunden Video, 500.000 Token und 50 Bilder pro Monat für Solo-Macher.",
          pro: "30 Stunden Video, 2 Millionen Token und 200 Bilder pro Monat – der empfohlene Plan.",
          business: "100 Stunden Video, 8 Millionen Token und 800 Bilder pro Monat für Teams.",
        },
    },
  faqs:   {
      title: "FAQs – Jede Frage wird beantwortet",
      description: "Alles, was Sie schon immer über Hubly wissen wollten: Funktionsweise des KI-Tool-Hubs, Preise, Pläne, Datenschutz, unterstützte Sprachen, Videolimits, Rückerstattungen und mehr. Kurze, direkte Antworten – kein Marketing-Fluch.",
      ogTitle: "FAQs · Hubly",
      ogDescription: "Jede Frage zu Hubly – dem KI-Tool-Hub für Maker – wurde beantwortet.",
      pageName: "Hubly-FAQs",
    },
  docs:   {
      title: "Leitfaden – So verwenden Sie Hubly",
      description: "Das Hubly-Benutzerhandbuch. Erfahren Sie, wie Sie YouTube-Videos und Podcasts zusammenfassen, Zusammenfassungen in mehr als 12 Sprachen übersetzen, SRT/VTT/TXT-Untertitel exportieren, Ihre Arbeit speichern und organisieren, einen Plan auswählen und jedes KI-Tool im Hub optimal nutzen.",
      ogTitle: "Hubly-Benutzerhandbuch",
      ogDescription: "Von Ihrer ersten Zusammenfassung über die Übersetzung bis hin zum Export von Untertiteln und der Planverwaltung – jeder Schritt bei der Nutzung von Hubly in einfacher Sprache.",
      articleHeadline: "So verwenden Sie Hubly – das Benutzerhandbuch",
      articleDescription: "Von Ihrer ersten Zusammenfassung über die Übersetzung bis hin zum Export von Untertiteln und der Planverwaltung – jeder Schritt bei der Nutzung von Hubly in einfacher Sprache.",
      breadcrumbName: "Leitfaden",
    },
  youtubeTool:   {
      title: "YouTube-Videozusammenfassung · KI",
      description: "Fügen Sie eine beliebige YouTube-URL ein und erhalten Sie eine strukturierte KI-Zusammenfassung mit Kapiteln, Zitaten, Aktionspunkten und FAQ. Arbeitet an Podcasts, Interviews, Tutorials und Vorträgen.",
      appName: "YouTube-Videozusammenfassung",
      appDescription: "Fügen Sie eine beliebige YouTube-URL ein und erhalten Sie eine strukturierte KI-Zusammenfassung mit Kapiteln, Zitaten, Aktionspunkten und FAQ.",
      breadcrumbCatalog: "KI-Tools",
      breadcrumbTool: "YouTube-Videozusammenfassung",
    },
};

const it: SeoCopy = {
  brand:   {
      name: "Hubly",
      tagline: "L'hub di strumenti AI per i maker",
      description: "Hubly è un hub di strumenti AI di primo livello editoriale. Riassumi YouTube e podcast, trascrivi audio, genera note, schemi, punti chiave, riepiloghi di ricerca e altro ancora: ogni strumento, ogni piano.",
    },
  layout:   {
      titleDefault: "Hubly · L'hub di strumenti AI per i maker",
      titleTemplate: "%s · Hubly",
      description: "Hubly è il primo hub AI editoriale. Riassumi YouTube e podcast, trascrivi audio, genera note, schemi, punti chiave e altro ancora, tutto da un unico spazio di lavoro.",
      ogTitle: "Hubly · L'hub di strumenti AI per i maker",
      ogDescription: "Tutti gli strumenti di intelligenza artificiale in un unico spazio di lavoro editoriale. Riassumi, trascrivi, delinea, scrivi: da un unico hub.",
      twitterDescription: "Riassumi YouTube, podcast, PDF e testo. Genera note, bozze, trascrizioni e altro ancora da un unico hub AI.",
    },
  home:   {
      title: "Hubly · L'hub di strumenti AI per i maker",
      description: "Hubly è il primo hub AI editoriale. Riassumi YouTube e podcast, trascrivi audio, genera note, schemi, punti chiave, riepiloghi di ricerca e altro ancora, tutto da un unico spazio di lavoro, su un unico piano.",
      ogTitle: "Hubly · L'hub di strumenti AI per i maker",
      ogDescription: "Tutti gli strumenti di intelligenza artificiale in un unico spazio di lavoro editoriale. Riassumi, trascrivi, delinea, scrivi: da un unico hub.",
      appDescription: "Hub degli strumenti AI: riepiloga, trascrivi, delinea, genera note e scrivi: tutti gli strumenti su ogni piano.",
    },
  aiTools:   {
      title: "Strumenti AI — Il catalogo · Hubly",
      description: "L'indice completo degli strumenti AI di Hubly: riepilogo di YouTube e podcast, generatore di trascrizioni, riepilogo di PDF e testo, note AI, estrattore di punti chiave, struttura dei contenuti, riepilogo della ricerca, generatore multimediale AI e assistente di scrittura AI: ogni voce, ogni contatore, ogni piano.",
      ogDescription: "Sfoglia tutti gli strumenti IA nell'hub Hubly: strumenti live e cosa sarà presto disponibile.",
      collectionName: "Strumenti AI — Il catalogo · Hubly",
      collectionDescription: "L'indice completo degli strumenti Hubly AI: ogni voce, ogni contatore, ogni piano.",
      itemListName: "Strumenti di intelligenza artificiale di Hubly",
    },
  pricing:   {
      title: "Prezzi",
      description: "Piani semplici per l'hub degli strumenti Hubly AI. Inizia gratuitamente, aggiorna quando hai bisogno di più ore. Gratuito, Starter (€ 9), Pro (€ 19), Business (€ 49) - tutti gli strumenti su ogni piano.",
      productDescription: "Hub di strumenti AI con toolkit in crescita: riepiloga, trascrivi, delinea, scrivi: tutti gli strumenti su ogni piano.",
      offerCatalogName: "Piani di Hubly",
      offers:   {
          free: "Prova tutti gli strumenti AI di Hubly con un limite massimo di 2 ore sui minuti video.",
          starter: "10 ore di video, 500.000 token e 50 immagini al mese per i produttori solisti.",
          pro: "30 ore di video, 2 milioni di token e 200 immagini al mese: il piano consigliato.",
          business: "100 ore di video, 8 milioni di token e 800 immagini al mese per i team.",
        },
    },
  faqs:   {
      title: "Domande frequenti: ogni domanda ha una risposta",
      description: "Tutto quello che avresti sempre voluto sapere su Hubly: come funziona l'hub degli strumenti AI, prezzi, piani, privacy dei dati, lingue supportate, limiti video, rimborsi e altro ancora. Risposte brevi e dirette: niente fronzoli di marketing.",
      ogTitle: "Domande frequenti · Hubly",
      ogDescription: "A tutte le domande su Hubly, l'hub di strumenti di intelligenza artificiale per i maker, è stata data risposta.",
      pageName: "Domande frequenti su Hubly",
    },
  docs:   {
      title: "Guida: come utilizzare Hubly",
      description: "La guida per l'utente di Hubly. Scopri come riassumere video e podcast di YouTube, tradurre riassunti in oltre 12 lingue, esportare sottotitoli SRT/VTT/TXT, salvare e organizzare il tuo lavoro, scegliere un piano e ottenere il massimo da ogni strumento AI nell'hub.",
      ogTitle: "Guida per l'utente di Hubly",
      ogDescription: "Dal primo riassunto alla traduzione, all'esportazione dei sottotitoli e alla gestione del piano: ogni fase dell'utilizzo di Hubly, in un linguaggio semplice.",
      articleHeadline: "Come utilizzare Hubly: la guida per l'utente",
      articleDescription: "Dal primo riassunto alla traduzione, all'esportazione dei sottotitoli e alla gestione del piano: ogni fase dell'utilizzo di Hubly, in un linguaggio semplice.",
      breadcrumbName: "Guida",
    },
  youtubeTool:   {
      title: "Riepilogo video di YouTube · AI",
      description: "Incolla qualsiasi URL di YouTube e ottieni un riepilogo AI strutturato con capitoli, citazioni, azioni e domande frequenti. Funziona su podcast, interviste, tutorial e conferenze.",
      appName: "Riepilogo video di YouTube",
      appDescription: "Incolla qualsiasi URL di YouTube e ottieni un riepilogo AI strutturato con capitoli, citazioni, azioni e domande frequenti.",
      breadcrumbCatalog: "Strumenti di intelligenza artificiale",
      breadcrumbTool: "Riepilogo video di YouTube",
    },
};

const ja: SeoCopy = {
  brand:   {
      name: "謙虚に",
      tagline: "メーカー向けAIツールハブ",
      description: "Hubly は、編集ファーストの AI ツール ハブです。 YouTube やポッドキャストの要約、音声の文字起こし、メモ、概要、キーポイント、調査概要などの生成を、あらゆるツール、あらゆる計画で行います。",
    },
  layout:   {
      titleDefault: "Hubly · メーカー向け AI ツール ハブ",
      titleTemplate: "%s · 謙虚に",
      description: "Hubly は編集ファーストの AI ハブです。 YouTube やポッドキャストの要約、音声の文字起こし、メモ、概要、重要なポイントなどの生成をすべて 1 つのワークスペースから行います。",
      ogTitle: "Hubly · メーカー向け AI ツール ハブ",
      ogDescription: "すべての AI ツールを 1 つの編集優先ワークスペースに。単一のハブから要約、文字起こし、アウトライン、執筆を行います。",
      twitterDescription: "YouTube、ポッドキャスト、PDF、テキストを要約します。単一の AI ハブからメモ、アウトライン、トランスクリプトなどを生成します。",
    },
  home:   {
      title: "Hubly · メーカー向け AI ツール ハブ",
      description: "Hubly は編集ファーストの AI ハブです。 YouTube やポッドキャストの要約、音声の文字起こし、メモ、概要、キーポイント、調査概要などの生成を、すべて単一のワークスペースの単一のプランで行います。",
      ogTitle: "Hubly · メーカー向け AI ツール ハブ",
      ogDescription: "すべての AI ツールを 1 つの編集優先ワークスペースに。単一のハブから要約、文字起こし、アウトライン、執筆を行います。",
      appDescription: "AI ツール ハブ: 要約、転記、概要、メモの生成、書き込み - あらゆる計画のあらゆるツール。",
    },
  aiTools:   {
      title: "AI ツール — カタログ · Hubly",
      description: "Hubly AI ツールの完全なインデックス: YouTube およびポッドキャスト サマライザー、トランスクリプト ジェネレーター、PDF およびテキスト サマライザー、AI メモ、キー ポイント抽出ツール、コンテンツ アウトライン、リサーチ サマリー、AI メディア ジェネレーター、AI ライティング アシスタント - すべてのエントリ、すべてのメーター、すべてのプラン。",
      ogDescription: "Hubly ハブ内のすべての AI ツール、ライブ ツール、および近日公開予定のツールをご覧ください。",
      collectionName: "AI ツール — カタログ · Hubly",
      collectionDescription: "Hubly AI ツールの完全なインデックス - すべてのエントリ、すべてのメーター、すべてのプラン。",
      itemListName: "Hubly AI ツール",
    },
  pricing:   {
      title: "価格設定",
      description: "Hubly AI ツール ハブのシンプルなプラン。無料で始めて、さらに時間が必要な場合にアップグレードしてください。無料、スターター (9 ユーロ)、プロ (19 ユーロ)、ビジネス (49 ユーロ) — すべてのプランのすべてのツール。",
      productDescription: "成長するツールキットを備えた AI ツール ハブ - 要約、転写、アウトライン、書き込み - あらゆる計画のあらゆるツール。",
      offerCatalogName: "謙虚な計画",
      offers:   {
          free: "動画時間の有効期間を 2 時間に制限したすべての Hubly AI ツールを試してください。",
          starter: "ソロメーカーの場合、毎月 10 時間のビデオ、500,000 トークン、および 50 枚の画像。",
          pro: "毎月 30 時間のビデオ、200 万トークン、および 200 枚の画像 - 推奨プラン。",
          business: "チーム向けに毎月 100 時間のビデオ、800 万トークン、および 800 枚の画像。",
        },
    },
  faqs:   {
      title: "よくある質問 — すべての質問に回答",
      description: "Hubly について知りたかったことすべて: AI ツール ハブの仕組み、価格、プラン、データ プライバシー、サポートされている言語、ビデオ制限、返金など。簡潔で直接的な回答です。マーケティング上の偽りはありません。",
      ogTitle: "FAQ · ハブリー",
      ogDescription: "メーカー向け AI ツール ハブである Hubly に関するすべての質問に答えました。",
      pageName: "ハブリーのよくある質問",
    },
  docs:   {
      title: "ガイド — Hubly の使用方法",
      description: "Hubly ユーザーガイド。 YouTube ビデオとポッドキャストを要約する方法、要約を 12 か国語以上に翻訳する方法、SRT/VTT/TXT 字幕をエクスポートする方法、作業内容を保存して整理する方法、プランを選択する方法、ハブ内のすべての AI ツールを最大限に活用する方法を学びます。",
      ogTitle: "Hubly ユーザーガイド",
      ogDescription: "最初の要約から翻訳、字幕のエクスポート、プラン管理まで、Hubly を使用するすべてのステップを平易な言葉で説明します。",
      articleHeadline: "Hubly の使用方法 — ユーザーガイド",
      articleDescription: "最初の要約から翻訳、字幕のエクスポート、プラン管理まで、Hubly を使用するすべてのステップを平易な言葉で説明します。",
      breadcrumbName: "ガイド",
    },
  youtubeTool:   {
      title: "YouTube 動画サマライザー · AI",
      description: "任意の YouTube URL を貼り付けると、章、引用、アクション アイテム、FAQ を含む構造化された AI 概要が表示されます。ポッドキャスト、インタビュー、チュートリアル、講演に取り組んでいます。",
      appName: "YouTubeビデオサマライザー",
      appDescription: "任意の YouTube URL を貼り付けると、章、引用、アクション アイテム、FAQ を含む構造化された AI 概要が表示されます。",
      breadcrumbCatalog: "AIツール",
      breadcrumbTool: "YouTubeビデオサマライザー",
    },
};

const pt: SeoCopy = {
  brand:   {
      name: "Hubly",
      tagline: "O centro de ferramentas de IA para fabricantes",
      description: "Hubly é um centro editorial de ferramentas de IA. Resuma o YouTube e podcasts, transcreva áudio, gere notas, esboços, pontos-chave, resumos de pesquisas e muito mais – todas as ferramentas, todos os planos.",
    },
  layout:   {
      titleDefault: "Hubly · O centro de ferramentas de IA para criadores",
      titleTemplate: "%s · Centralmente",
      description: "Hubly é o primeiro centro editorial de IA. Resuma o YouTube e podcasts, transcreva áudio, gere notas, esboços, pontos-chave e muito mais, tudo em um único espaço de trabalho.",
      ogTitle: "Hubly · O centro de ferramentas de IA para criadores",
      ogDescription: "Todas as ferramentas de IA em um único espaço de trabalho editorial. Resuma, transcreva, descreva, escreva — a partir de um único hub.",
      twitterDescription: "Resuma YouTube, podcasts, PDFs e texto. Gere notas, esboços, transcrições e muito mais — a partir de um único hub de IA.",
    },
  home:   {
      title: "Hubly · O centro de ferramentas de IA para criadores",
      description: "Hubly é o primeiro centro editorial de IA. Resuma o YouTube e podcasts, transcreva áudio, gere notas, esboços, pontos-chave, resumos de pesquisas e muito mais — tudo em um único espaço de trabalho, em um único plano.",
      ogTitle: "Hubly · O centro de ferramentas de IA para criadores",
      ogDescription: "Todas as ferramentas de IA em um único espaço de trabalho editorial. Resuma, transcreva, descreva, escreva — a partir de um único hub.",
      appDescription: "Centro de ferramentas de IA: resuma, transcreva, descreva, gere notas e escreva – todas as ferramentas em todos os planos.",
    },
  aiTools:   {
      title: "Ferramentas de IA — O catálogo · Hubly",
      description: "O índice completo de ferramentas de IA do Hubly: resumidor de YouTube e podcast, gerador de transcrição, resumidor de PDF e texto, notas de IA, extrator de pontos-chave, esboço de conteúdo, resumo de pesquisa, gerador de mídia de IA e assistente de redação de IA - cada entrada, cada medidor, cada plano.",
      ogDescription: "Navegue por todas as ferramentas de IA no hub do Hubly — ferramentas ativas e o que virá em breve.",
      collectionName: "Ferramentas de IA — O catálogo · Hubly",
      collectionDescription: "O índice completo de ferramentas Hubly AI – cada entrada, cada medidor, cada plano.",
      itemListName: "Ferramentas de IA Hubly",
    },
  pricing:   {
      title: "Preços",
      description: "Planos simples para o hub de ferramentas Hubly AI. Comece gratuitamente e atualize quando precisar de mais horas. Gratuito, Starter (9€), Pro (19€), Business (49€) — todas as ferramentas em todos os planos.",
      productDescription: "Centro de ferramentas de IA com kit de ferramentas crescente — resumir, transcrever, delinear, escrever — todas as ferramentas em todos os planos.",
      offerCatalogName: "Planos Hubly",
      offers:   {
          free: "Experimente todas as ferramentas Hubly AI com um limite de duração de 2 horas em minutos de vídeo.",
          starter: "10 horas de vídeo, 500 mil tokens e 50 imagens por mês para criadores solo.",
          pro: "30 horas de vídeo, 2 milhões de tokens e 200 imagens por mês — o plano recomendado.",
          business: "100 horas de vídeo, 8 milhões de tokens e 800 imagens por mês para equipes.",
        },
    },
  faqs:   {
      title: "FAQs – Todas as perguntas respondidas",
      description: "Tudo o que você sempre quis saber sobre o Hubly: como funciona o hub de ferramentas de IA, preços, planos, privacidade de dados, idiomas suportados, limites de vídeo, reembolsos e muito mais. Respostas curtas e diretas – sem boatos de marketing.",
      ogTitle: "Perguntas frequentes · Hubly",
      ogDescription: "Todas as perguntas sobre o Hubly – o centro de ferramentas de IA para fabricantes – foram respondidas.",
      pageName: "Perguntas frequentes sobre o Hubly",
    },
  docs:   {
      title: "Guia – Como usar o Hubly",
      description: "O guia do usuário do Hubly. Aprenda como resumir vídeos e podcasts do YouTube, traduzir resumos para mais de 12 idiomas, exportar legendas SRT/VTT/TXT, salvar e organizar seu trabalho, escolher um plano e aproveitar ao máximo cada ferramenta de IA no hub.",
      ogTitle: "Guia do usuário do Hubly",
      ogDescription: "Do primeiro resumo à tradução, exportação de legendas e gerenciamento do plano – todas as etapas do uso do Hubly, em linguagem simples.",
      articleHeadline: "Como usar o Hubly – o guia do usuário",
      articleDescription: "Do primeiro resumo à tradução, exportação de legendas e gerenciamento do plano – todas as etapas do uso do Hubly, em linguagem simples.",
      breadcrumbName: "Guia",
    },
  youtubeTool:   {
      title: "Resumidor de vídeos do YouTube · IA",
      description: "Cole qualquer URL do YouTube e obtenha um resumo estruturado de IA com capítulos, citações, itens de ação e perguntas frequentes. Trabalha em podcasts, entrevistas, tutoriais e palestras.",
      appName: "Resumidor de vídeos do YouTube",
      appDescription: "Cole qualquer URL do YouTube e obtenha um resumo estruturado de IA com capítulos, citações, itens de ação e perguntas frequentes.",
      breadcrumbCatalog: "Ferramentas de IA",
      breadcrumbTool: "Resumidor de vídeos do YouTube",
    },
};

const nl: SeoCopy = {
  brand:   {
      name: "Hubly",
      tagline: "De AI-toolhub voor makers",
      description: "Hubly is een redactionele AI-toolhub. Vat YouTube en podcasts samen, transcribeer audio, genereer aantekeningen, schetsen, kernpunten, onderzoekssamenvattingen en meer: ​​elk hulpmiddel, elk plan.",
    },
  layout:   {
      titleDefault: "Hubly · De AI-toolhub voor makers",
      titleTemplate: "%s · Hubly",
      description: "Hubly is de redactionele eerste AI-hub. Vat YouTube en podcasts samen, transcribeer audio, genereer notities, overzichten, belangrijke punten en meer – allemaal vanuit één enkele werkruimte.",
      ogTitle: "Hubly · De AI-toolhub voor makers",
      ogDescription: "Elke AI-tool in één redactionele werkruimte. Samenvatten, transcriberen, schetsen, schrijven – vanuit één enkele hub.",
      twitterDescription: "Vat YouTube, podcasts, pdf's en tekst samen. Genereer notities, overzichten, transcripties en meer – vanuit één enkele AI-hub.",
    },
  home:   {
      title: "Hubly · De AI-toolhub voor makers",
      description: "Hubly is de redactionele eerste AI-hub. Vat YouTube en podcasts samen, transcribeer audio, genereer aantekeningen, overzichten, belangrijke punten, onderzoekssamenvattingen en meer – allemaal vanuit één werkruimte, volgens één plan.",
      ogTitle: "Hubly · De AI-toolhub voor makers",
      ogDescription: "Elke AI-tool in één redactionele werkruimte. Samenvatten, transcriberen, schetsen, schrijven – vanuit één enkele hub.",
      appDescription: "AI-toolhub: samenvatten, transcriberen, schetsen, notities maken en schrijven: elke tool in elk plan.",
    },
  aiTools:   {
      title: "AI Tools — De catalogus · Hubly",
      description: "De volledige index van Hubly AI-tools: YouTube- en podcast-samenvatting, transcriptgenerator, PDF- en tekstsamenvatting, AI-notities, extractor van belangrijke punten, inhoudsoverzicht, onderzoekssamenvatting, AI-mediagenerator en AI-schrijfassistent - elke invoer, elke meter, elk plan.",
      ogDescription: "Blader door alle AI-tools in de Hubly-hub: live tools en wat er binnenkort beschikbaar komt.",
      collectionName: "AI Tools — De catalogus · Hubly",
      collectionDescription: "De volledige index van Hubly AI-tools – elke invoer, elke meter, elk plan.",
      itemListName: "Hubly AI-tools",
    },
  pricing:   {
      title: "Prijzen",
      description: "Eenvoudige plannen voor de Hubly AI-toolhub. Begin gratis, upgrade als je meer uren nodig hebt. Gratis, Starter (€ 9), Pro (€ 19), Business (€ 49) — elke tool in elk abonnement.",
      productDescription: "AI-toolhub met groeiende toolkit – vat samen, transcribeer, schets, schrijf – elke tool in elk plan.",
      offerCatalogName: "Hub plannen",
      offers:   {
          free: "Probeer elke Hubly AI-tool met een levensduurlimiet van 2 uur voor videominuten.",
          starter: "10 uur video, 500.000 tokens en 50 afbeeldingen per maand voor solomakers.",
          pro: "30 uur video, 2 miljoen tokens en 200 afbeeldingen per maand: het aanbevolen abonnement.",
          business: "100 uur video, 8 miljoen tokens en 800 afbeeldingen per maand voor teams.",
        },
    },
  faqs:   {
      title: "Veelgestelde vragen — Elke vraag beantwoord",
      description: "Alles wat u ooit wilde weten over Hubly: hoe de AI-toolhub werkt, prijzen, abonnementen, gegevensprivacy, ondersteunde talen, videolimieten, terugbetalingen en meer. Korte, directe antwoorden – geen marketingpluis.",
      ogTitle: "Veelgestelde vragen · Hubly",
      ogDescription: "Elke vraag over Hubly – de AI-toolhub voor makers – werd beantwoord.",
      pageName: "Veelgestelde vragen over Hubly",
    },
  docs:   {
      title: "Gids — Hoe Hubly te gebruiken",
      description: "De Hubly-gebruikershandleiding. Leer hoe u YouTube-video's en podcasts samenvat, samenvattingen in meer dan twaalf talen vertaalt, SRT/VTT/TXT-ondertitels exporteert, uw werk opslaat en organiseert, een plan kiest en het meeste uit elke AI-tool in de hub haalt.",
      ogTitle: "Hubly-gebruikershandleiding",
      ogDescription: "Van uw eerste samenvatting tot vertaling, export van ondertitels en planbeheer – elke stap van het gebruik van Hubly, in duidelijke taal.",
      articleHeadline: "Hoe Hubly te gebruiken — de gebruikershandleiding",
      articleDescription: "Van uw eerste samenvatting tot vertaling, export van ondertitels en planbeheer – elke stap van het gebruik van Hubly, in duidelijke taal.",
      breadcrumbName: "Gids",
    },
  youtubeTool:   {
      title: "YouTube-videosamenvatting · AI",
      description: "Plak een willekeurige YouTube-URL en ontvang een gestructureerd AI-samenvatting met hoofdstukken, citaten, actie-items en veelgestelde vragen. Werkt aan podcasts, interviews, tutorials en lezingen.",
      appName: "YouTube-videosamenvatting",
      appDescription: "Plak een willekeurige YouTube-URL en ontvang een gestructureerd AI-samenvatting met hoofdstukken, citaten, actie-items en veelgestelde vragen.",
      breadcrumbCatalog: "AI-hulpmiddelen",
      breadcrumbTool: "YouTube-videosamenvatting",
    },
};

const ru: SeoCopy = {
  brand:   {
      name: "покорно",
      tagline: "Центр инструментов искусственного интеллекта для производителей",
      description: "Hubly — это редакционный центр инструментов искусственного интеллекта. Обобщайте YouTube и подкасты, расшифровывайте аудио, создавайте заметки, схемы, ключевые моменты, резюме исследований и многое другое — каждый инструмент, каждый план.",
    },
  layout:   {
      titleDefault: "Hubly · Центр инструментов искусственного интеллекта для создателей",
      titleTemplate: "%s · Смиренно",
      description: "Hubly — это редакционный центр искусственного интеллекта. Обобщайте YouTube и подкасты, расшифровывайте аудио, создавайте заметки, схемы, ключевые моменты и многое другое — и все это в едином рабочем пространстве.",
      ogTitle: "Hubly · Центр инструментов искусственного интеллекта для создателей",
      ogDescription: "Все инструменты искусственного интеллекта в одном рабочем пространстве, ориентированном на редакцию. Обобщайте, расшифровывайте, обрисовывайте, записывайте — из единого центра.",
      twitterDescription: "Обобщите YouTube, подкасты, PDF-файлы и текст. Создавайте заметки, схемы, стенограммы и многое другое — из единого центра искусственного интеллекта.",
    },
  home:   {
      title: "Hubly · Центр инструментов искусственного интеллекта для создателей",
      description: "Hubly — это редакционный центр искусственного интеллекта. Обобщайте YouTube и подкасты, расшифровывайте аудио, создавайте заметки, схемы, ключевые моменты, резюме исследований и многое другое — и все это в едином рабочем пространстве и на одном плане.",
      ogTitle: "Hubly · Центр инструментов искусственного интеллекта для создателей",
      ogDescription: "Все инструменты искусственного интеллекта в одном рабочем пространстве, ориентированном на редакцию. Обобщайте, расшифровывайте, обрисовывайте, записывайте — из единого центра.",
      appDescription: "Центр инструментов искусственного интеллекта: суммируйте, расшифровывайте, обрисовывайте, создавайте заметки и записывайте — каждый инструмент в каждом плане.",
    },
  aiTools:   {
      title: "AI Tools — Каталог · Hubly",
      description: "Полный указатель инструментов искусственного интеллекта Hubly: сумматор YouTube и подкастов, генератор стенограмм, сумматор PDF-файлов и текста, заметки ИИ, экстрактор ключевых моментов, схема контента, резюме исследований, медиа-генератор ИИ и помощник по написанию ИИ — каждая запись, каждый счетчик, каждый план.",
      ogDescription: "Просмотрите все инструменты искусственного интеллекта в хабе Hubly — действующие инструменты и новости, которые появятся в ближайшее время.",
      collectionName: "AI Tools — Каталог · Hubly",
      collectionDescription: "Полный указатель инструментов Hubly AI — каждая запись, каждый счетчик, каждый план.",
      itemListName: "Инструменты искусственного интеллекта Hubly",
    },
  pricing:   {
      title: "Цены",
      description: "Простые планы для центра инструментов Hubly AI. Начните бесплатно, обновляйтесь, когда вам понадобится больше часов. Бесплатно, Starter (9 евро), Pro (19 евро), Business (49 евро) — все инструменты в каждом плане.",
      productDescription: "Центр инструментов искусственного интеллекта с растущим набором инструментов: обобщайте, расшифровывайте, обрисовывайте, записывайте — каждый инструмент в каждом плане.",
      offerCatalogName: "Планы Хабли",
      offers:   {
          free: "Попробуйте все инструменты Hubly AI с ограничением продолжительности видео в 2 часа.",
          starter: "10 часов видео, 500 тысяч жетонов и 50 изображений в месяц для индивидуальных авторов.",
          pro: "30 часов видео, 2 миллиона токенов и 200 изображений в месяц — рекомендуемый план.",
          business: "100 часов видео, 8 миллионов токенов и 800 изображений в месяц для команд.",
        },
    },
  faqs:   {
      title: "Часто задаваемые вопросы — ответы на все вопросы",
      description: "Все, что вы когда-либо хотели знать о Hubly: как работает центр инструментов искусственного интеллекта, цены, планы, конфиденциальность данных, поддерживаемые языки, ограничения на видео, возврат средств и многое другое. Короткие и прямые ответы — никакой маркетинговой болтовни.",
      ogTitle: "Часто задаваемые вопросы · Hubly",
      ogDescription: "На каждый вопрос о Hubly — центре инструментов искусственного интеллекта для производителей — есть ответы.",
      pageName: "Часто задаваемые вопросы о Hubly",
    },
  docs:   {
      title: "Руководство — Как использовать Hubly",
      description: "Руководство пользователя Hubly. Узнайте, как обобщать видео и подкасты YouTube, переводить аннотации на более чем 12 языков, экспортировать субтитры SRT/VTT/TXT, сохранять и систематизировать свою работу, выбирать план и максимально эффективно использовать все инструменты искусственного интеллекта в центре.",
      ogTitle: "Руководство пользователя Hubly",
      ogDescription: "От вашего первого резюме до перевода, экспорта субтитров и управления планами — каждый шаг использования Hubly на простом языке.",
      articleHeadline: "Как использовать Hubly — руководство пользователя",
      articleDescription: "От вашего первого резюме до перевода, экспорта субтитров и управления планами — каждый шаг использования Hubly на простом языке.",
      breadcrumbName: "Руководство",
    },
  youtubeTool:   {
      title: "Обзор видео YouTube · Искусственный интеллект",
      description: "Вставьте любой URL-адрес YouTube и получите структурированное резюме AI с главами, цитатами, действиями и часто задаваемыми вопросами. Работает над подкастами, интервью, обучающими материалами и беседами.",
      appName: "Обзор видео YouTube",
      appDescription: "Вставьте любой URL-адрес YouTube и получите структурированное резюме AI с главами, цитатами, действиями и часто задаваемыми вопросами.",
      breadcrumbCatalog: "Инструменты искусственного интеллекта",
      breadcrumbTool: "Обзор видео YouTube",
    },
};

const ar: SeoCopy = {
  brand:   {
      name: "بشجاعة",
      tagline: "مركز أدوات الذكاء الاصطناعي للصناع",
      description: "Hubly هو مركز أدوات الذكاء الاصطناعي التحريري الأول. قم بتلخيص YouTube والبودكاست، ونسخ الصوت، وإنشاء ملاحظات، ومخططات تفصيلية، والنقاط الرئيسية، وملخصات الأبحاث، والمزيد - كل أداة، وكل خطة.",
    },
  layout:   {
      titleDefault: "Hubly · مركز أدوات الذكاء الاصطناعي للصناع",
      titleTemplate: "%s · بفارغ الصبر",
      description: "Hubly هو مركز الذكاء الاصطناعي التحريري الأول. قم بتلخيص YouTube والبودكاست، ونسخ الصوت، وإنشاء الملاحظات والمخططات التفصيلية والنقاط الرئيسية والمزيد - كل ذلك من مساحة عمل واحدة.",
      ogTitle: "Hubly · مركز أدوات الذكاء الاصطناعي للصناع",
      ogDescription: "كل أداة من أدوات الذكاء الاصطناعي في مساحة عمل تحريرية واحدة. التلخيص، والنسخ، والخطوط العريضة، والكتابة - من مركز واحد.",
      twitterDescription: "تلخيص YouTube والبودكاست وملفات PDF والنص. أنشئ ملاحظات ومخططات تفصيلية ونصوصًا والمزيد — من مركز ذكاء اصطناعي واحد.",
    },
  home:   {
      title: "Hubly · مركز أدوات الذكاء الاصطناعي للصناع",
      description: "Hubly هو مركز الذكاء الاصطناعي التحريري الأول. قم بتلخيص YouTube والبودكاست، ونسخ الصوت، وإنشاء الملاحظات والمخططات التفصيلية والنقاط الرئيسية وملخصات الأبحاث والمزيد - كل ذلك من مساحة عمل واحدة، وفي خطة واحدة.",
      ogTitle: "Hubly · مركز أدوات الذكاء الاصطناعي للصناع",
      ogDescription: "كل أداة من أدوات الذكاء الاصطناعي في مساحة عمل تحريرية واحدة. التلخيص، والنسخ، والخطوط العريضة، والكتابة - من مركز واحد.",
      appDescription: "مركز أدوات الذكاء الاصطناعي: تلخيص وتدوين وتخطيط وإنشاء ملاحظات وكتابة - كل أداة في كل خطة.",
    },
  aiTools:   {
      title: "أدوات الذكاء الاصطناعي – الكتالوج · Hubly",
      description: "الفهرس الكامل لأدوات Hubly AI: ملخص YouTube والبودكاست، ومولد النصوص، وملخص PDF والنص، وملاحظات الذكاء الاصطناعي، ومستخرج النقاط الرئيسية، ومخطط المحتوى، وملخص البحث، ومولد وسائط الذكاء الاصطناعي، ومساعد الكتابة بالذكاء الاصطناعي - كل إدخال، وكل متر، وكل خطة.",
      ogDescription: "تصفح كل أداة من أدوات الذكاء الاصطناعي في مركز Hubly — الأدوات المباشرة وما سيأتي قريبًا.",
      collectionName: "أدوات الذكاء الاصطناعي – الكتالوج · Hubly",
      collectionDescription: "الفهرس الكامل لأدوات Hubly AI - كل إدخال، كل متر، كل خطة.",
      itemListName: "أدوات الذكاء الاصطناعي Hubly",
    },
  pricing:   {
      title: "التسعير",
      description: "خطط بسيطة لمركز أدوات Hubly AI. ابدأ مجانًا، وقم بالترقية عندما تحتاج إلى المزيد من الساعات. مجانًا، للمبتدئين (9 يورو)، للمحترفين (19 يورو)، للأعمال (49 يورو) - كل أداة في كل خطة.",
      productDescription: "مركز أدوات الذكاء الاصطناعي مع مجموعة أدوات متنامية — تلخيص، وتسجيل، وتخطيط، وكتابة — كل أداة في كل خطة.",
      offerCatalogName: "خطط هوبلي",
      offers:   {
          free: "جرب كل أداة Hubly AI مع حد أقصى لمدة ساعتين في دقائق الفيديو.",
          starter: "10 ساعات من الفيديو و500 ألف رمز و50 صورة شهريًا للصانعين الفرديين.",
          pro: "30 ساعة من الفيديو و2 مليون رمز و200 صورة شهريًا - الخطة الموصى بها.",
          business: "100 ساعة من الفيديو و8 ملايين رمز و800 صورة شهريًا للفرق.",
        },
    },
  faqs:   {
      title: "الأسئلة الشائعة - تمت الإجابة على كل سؤال",
      description: "كل ما تريد معرفته عن Hubly: كيفية عمل مركز أدوات الذكاء الاصطناعي والتسعير والخطط وخصوصية البيانات واللغات المدعومة وحدود الفيديو والمبالغ المستردة والمزيد. إجابات قصيرة ومباشرة – لا يوجد زغب تسويقي.",
      ogTitle: "الأسئلة الشائعة · Hubly",
      ogDescription: "تمت الإجابة على كل سؤال حول Hubly – مركز أدوات الذكاء الاصطناعي للصناع.",
      pageName: "الأسئلة الشائعة حول Hubly",
    },
  docs:   {
      title: "الدليل - كيفية استخدام Hubly",
      description: "دليل المستخدم Hubly. تعرف على كيفية تلخيص مقاطع الفيديو والبودكاست على YouTube، وترجمة الملخصات إلى أكثر من 12 لغة، وتصدير ترجمات SRT/VTT/TXT، وحفظ عملك وتنظيمه، واختيار خطة وتحقيق أقصى استفادة من كل أداة من أدوات الذكاء الاصطناعي في المركز.",
      ogTitle: "دليل المستخدم Hubly",
      ogDescription: "بدءًا من الملخص الأول وحتى الترجمة وتصدير الترجمة وإدارة الخطة — في كل خطوة من خطوات استخدام Hubly، بلغة واضحة.",
      articleHeadline: "كيفية استخدام Hubly – دليل المستخدم",
      articleDescription: "بدءًا من الملخص الأول وحتى الترجمة وتصدير الترجمة وإدارة الخطة — في كل خطوة من خطوات استخدام Hubly، بلغة واضحة.",
      breadcrumbName: "دليل",
    },
  youtubeTool:   {
      title: "يوتيوب فيديو ملخص · الذكاء الاصطناعي",
      description: "الصق أي عنوان URL على YouTube واحصل على ملخص منظم بتقنية الذكاء الاصطناعي يتضمن الفصول والاقتباسات وعناصر العمل والأسئلة الشائعة. يعمل على البودكاست والمقابلات والبرامج التعليمية والمحادثات.",
      appName: "يوتيوب فيديو ملخص",
      appDescription: "الصق أي عنوان URL على YouTube واحصل على ملخص منظم بتقنية الذكاء الاصطناعي يتضمن الفصول والاقتباسات وعناصر العمل والأسئلة الشائعة.",
      breadcrumbCatalog: "أدوات الذكاء الاصطناعي",
      breadcrumbTool: "يوتيوب فيديو ملخص",
    },
};

const zh: SeoCopy = {
  brand:   {
      name: "胡布利",
      tagline: "面向创客的人工智能工具中心",
      description: "Hubly 是一个编辑优先的人工智能工具中心。总结 YouTube 和播客、转录音频、生成笔记、大纲、要点、研究摘要等 - 每个工具、每个计划。",
    },
  layout:   {
      titleDefault: "Hubly·创客人工智能工具中心",
      titleTemplate: "%s · 哈布利",
      description: "Hubly 是编辑优先的人工智能中心。总结 YouTube 和播客、转录音频、生成笔记、大纲、要点等 — 所有这些都来自一个工作区。",
      ogTitle: "Hubly·创客人工智能工具中心",
      ogDescription: "每个人工智能工具都位于一个编辑优先的工作区中。从一个中心进行总结、转录、提纲、写作。",
      twitterDescription: "总结 YouTube、播客、PDF 和文本。从单个 AI 中心生成笔记、大纲、成绩单等。",
    },
  home:   {
      title: "Hubly·创客人工智能工具中心",
      description: "Hubly 是编辑优先的人工智能中心。总结 YouTube 和播客、转录音频、生成笔记、大纲、要点、研究摘要等 — 所有这些都在一个工作区、一个计划中完成。",
      ogTitle: "Hubly·创客人工智能工具中心",
      ogDescription: "每个人工智能工具都位于一个编辑优先的工作区中。从一个中心进行总结、转录、提纲、写作。",
      appDescription: "AI 工具中心：总结、转录、大纲、生成笔记和写作——每个计划中的每个工具。",
    },
  aiTools:   {
      title: "AI 工具 — 目录 · Hubly",
      description: "Hubly AI工具的完整索引：YouTube和播客摘要器、成绩单生成器、PDF和文本摘要器、AI笔记、要点提取器、内容大纲、研究摘要、AI媒体生成器和AI写作助手——每个条目、每个仪表、每个计划。",
      ogDescription: "浏览 Hubly 中心中的每个 AI 工具 - 实时工具以及即将推出的工具。",
      collectionName: "AI 工具 — 目录 · Hubly",
      collectionDescription: "Hubly AI 工具的完整索引 - 每个条目、每个仪表、每个计划。",
      itemListName: "Hubly 人工智能工具",
    },
  pricing:   {
      title: "定价",
      description: "Hubly AI 工具中心的简单计划。免费开始，需要更多时间时升级。免费、入门版（9 欧元）、专业版（19 欧元）、商务版（49 欧元）——每个计划中的所有工具。",
      productDescription: "人工智能工具中心拥有不断增长的工具包——总结、转录、概述、编写——每个计划中的每个工具。",
      offerCatalogName: "胡布利计划",
      offers:   {
          free: "尝试每个具有 2 小时视频分钟寿命上限的 Hubly AI 工具。",
          starter: "每月为独立创作者提供 10 小时的视频、50 万代币和 50 张图像。",
          pro: "每月 30 小时的视频、200 万代币和 200 张图像——推荐计划。",
          business: "每月为团队提供 100 小时的视频、800 万代币和 800 张图像。",
        },
    },
  faqs:   {
      title: "常见问题解答 — 每个问题都有解答",
      description: "您想了解的有关 Hubly 的一切：人工智能工具中心的工作原理、定价、计划、数据隐私、支持的语言、视频限制、退款等等。简短、直接的答案——没有营销废话。",
      ogTitle: "常见问题解答·Hubly",
      ogDescription: "关于 Hubly（面向创客的人工智能工具中心）的每个问题都得到了解答。",
      pageName: "哈比常见问题解答",
    },
  docs:   {
      title: "指南 — 如何使用 Hubly",
      description: "Hubly 用户指南。了解如何总结 YouTube 视频和播客、将摘要翻译成 12 种以上语言、导出 SRT/VTT/TXT 字幕、保存和组织您的工作、选择计划并充分利用中心中的每个 AI 工具。",
      ogTitle: "哈布利用户指南",
      ogDescription: "从第一个摘要到翻译、字幕导出和计划管理 - 使用 Hubly 的每一步都以简单的语言进行。",
      articleHeadline: "如何使用 Hubly — 用户指南",
      articleDescription: "从第一个摘要到翻译、字幕导出和计划管理 - 使用 Hubly 的每一步都以简单的语言进行。",
      breadcrumbName: "指南",
    },
  youtubeTool:   {
      title: "YouTube 视频摘要器·AI",
      description: "粘贴任何 YouTube URL，即可获得包含章节、引言、行动项目和常见问题解答的结构化 AI 摘要。适用于播客、采访、教程和演讲。",
      appName: "YouTube 视频摘要器",
      appDescription: "粘贴任何 YouTube URL，即可获得包含章节、引言、行动项目和常见问题解答的结构化 AI 摘要。",
      breadcrumbCatalog: "人工智能工具",
      breadcrumbTool: "YouTube 视频摘要器",
    },
};

const ko: SeoCopy = {
  brand:   {
      name: "허블리",
      tagline: "제작자를 위한 AI 도구 허브",
      description: "Hubly는 편집 우선 AI 도구 허브입니다. YouTube와 팟캐스트를 요약하고, 오디오를 복사하고, 메모, 개요, 핵심 사항, 연구 요약 등을 생성합니다. 모든 도구, 모든 계획을 작성하세요.",
    },
  layout:   {
      titleDefault: "Hubly · 제작자를 위한 AI 도구 허브",
      titleTemplate: "%s · 허블리",
      description: "Hubly는 편집 우선 AI 허브입니다. YouTube와 팟캐스트를 요약하고, 오디오를 복사하고, 메모, 개요, 핵심 사항 등을 생성하는 등 모든 작업을 단일 작업 공간에서 수행하세요.",
      ogTitle: "Hubly · 제작자를 위한 AI 도구 허브",
      ogDescription: "하나의 편집 우선 작업 공간에 모든 AI 도구가 있습니다. 단일 허브에서 요약, 기록, 개요 작성, 작성이 가능합니다.",
      twitterDescription: "YouTube, 팟캐스트, PDF 및 텍스트를 요약합니다. 단일 AI 허브에서 메모, 개요, 성적표 등을 생성하세요.",
    },
  home:   {
      title: "Hubly · 제작자를 위한 AI 도구 허브",
      description: "Hubly는 편집 우선 AI 허브입니다. YouTube와 팟캐스트를 요약하고, 오디오를 복사하고, 메모, 개요, 핵심 사항, 연구 요약 등을 생성합니다. 이 모든 것이 단일 계획에 따라 단일 작업 공간에서 이루어집니다.",
      ogTitle: "Hubly · 제작자를 위한 AI 도구 허브",
      ogDescription: "하나의 편집 우선 작업 공간에 모든 AI 도구가 있습니다. 단일 허브에서 요약, 기록, 개요 작성, 작성이 가능합니다.",
      appDescription: "AI 도구 허브: 모든 계획의 모든 도구를 요약하고, 기록하고, 개요를 작성하고, 메모를 생성하고 작성합니다.",
    },
  aiTools:   {
      title: "AI 도구 - 카탈로그 · Hubly",
      description: "Hubly AI 도구의 전체 색인: YouTube 및 팟캐스트 요약기, 대본 생성기, PDF 및 텍스트 요약기, AI 노트, 핵심 포인트 추출기, 콘텐츠 개요, 연구 요약, AI 미디어 생성기 및 AI 작성 도우미 - 모든 항목, 모든 미터, 모든 계획.",
      ogDescription: "Hubly 허브에서 모든 AI 도구(라이브 도구 및 곧 제공될 기능)를 찾아보세요.",
      collectionName: "AI 도구 - 카탈로그 · Hubly",
      collectionDescription: "모든 항목, 모든 미터, 모든 계획 등 Hubly AI 도구의 전체 색인입니다.",
      itemListName: "Hubly AI 도구",
    },
  pricing:   {
      title: "가격",
      description: "Hubly AI 도구 허브에 대한 간단한 계획. 무료로 시작하고, 더 많은 시간이 필요할 때 업그레이드하세요. 무료, Starter(€9), Pro(€19), Business(€49) — 모든 플랜에 모든 도구가 포함되어 있습니다.",
      productDescription: "모든 계획의 모든 도구를 요약하고, 기록하고, 개요를 작성하고, 작성하는 등 성장하는 도구 키트를 갖춘 AI 도구 허브입니다.",
      offerCatalogName: "Hubly 계획",
      offers:   {
          free: "평생 비디오 시간 제한이 2시간인 모든 Hubly AI 도구를 사용해 보세요.",
          starter: "1인 제작자를 위한 10시간 분량의 비디오, 500,000개의 토큰, 매월 50개의 이미지.",
          pro: "매월 30시간의 비디오, 200만 개의 토큰, 200개의 이미지 — 권장 계획입니다.",
          business: "팀을 위한 매월 100시간의 비디오, 8M 토큰 및 800개의 이미지.",
        },
    },
  faqs:   {
      title: "FAQ — 모든 질문에 대한 답변",
      description: "AI 도구 허브의 작동 방식, 가격, 계획, 데이터 개인 정보 보호, 지원 언어, 비디오 제한, 환불 등 Hubly에 대해 알고 싶었던 모든 것. 짧고 직접적인 답변 — 마케팅에 대한 허세는 없습니다.",
      ogTitle: "자주 묻는 질문 · Hubly",
      ogDescription: "제작자를 위한 AI 도구 허브인 Hubly에 대한 모든 질문에 대한 답변이 제공됩니다.",
      pageName: "Hubly FAQ",
    },
  docs:   {
      title: "가이드 — Hubly 사용 방법",
      description: "Hubly 사용자 가이드. YouTube 비디오 및 팟캐스트를 요약하고, 요약을 12개 이상의 언어로 번역하고, SRT/VTT/TXT 자막을 내보내고, 작업을 저장 및 구성하고, 계획을 선택하고, 허브의 모든 AI 도구를 최대한 활용하는 방법을 알아보세요.",
      ogTitle: "Hubly 사용자 가이드",
      ogDescription: "첫 번째 요약부터 번역, 자막 내보내기 및 계획 관리까지 Hubly를 사용하는 모든 단계가 일반 언어로 제공됩니다.",
      articleHeadline: "Hubly 사용 방법 — 사용자 가이드",
      articleDescription: "첫 번째 요약부터 번역, 자막 내보내기 및 계획 관리까지 Hubly를 사용하는 모든 단계가 일반 언어로 제공됩니다.",
      breadcrumbName: "가이드",
    },
  youtubeTool:   {
      title: "YouTube 비디오 요약기 · AI",
      description: "YouTube URL을 붙여넣고 장, 인용문, 작업 항목 및 FAQ가 포함된 구조화된 AI 요약을 받으세요. 팟캐스트, 인터뷰, 튜토리얼 및 강연 작업을 진행합니다.",
      appName: "YouTube 비디오 요약기",
      appDescription: "YouTube URL을 붙여넣고 장, 인용문, 작업 항목 및 FAQ가 포함된 구조화된 AI 요약을 받으세요.",
      breadcrumbCatalog: "AI 도구",
      breadcrumbTool: "YouTube 비디오 요약기",
    },
};

/** SEO metadata is translated for all supported locales. */
const COPY: Partial<Record<Locale, SeoCopy>> = {
  en,
  es,
  fr,
  de,
  it,
  ja,
  pt,
  nl,
  ru,
  ar,
  zh,
  ko,
};

export function getSeoCopy(locale: Locale): SeoCopy {
  return COPY[locale] ?? COPY[DEFAULT_LOCALE]!;
}
