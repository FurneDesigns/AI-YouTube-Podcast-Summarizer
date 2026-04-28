/**
 * DE — home strings.
 */
export const home: Record<string, string> = {
  /* Hero */
  "hero.eyebrow": "Angetrieben von Spitzen-KI",
  "hero.title.line1": "Stundenlange Videos",
  "hero.title.line2": "in Minuten an Erkenntnis",
  "hero.title.line2.a": "in",
  "hero.title.line2.b": "Minuten",
  "hero.title.line2.c": "an",
  "hero.title.line2.d": "Erkenntnis.",
  "hero.subtitle":
    "Füg eine beliebige YouTube-URL ein — Podcast, Interview, Tutorial oder Vortrag — und erhalte in Sekunden eine strukturierte Zusammenfassung mit Kernaussagen, Kapiteln, Zitaten und To-dos.",
  "hero.cta.start": "URL einfügen, um zu starten",
  "hero.input.placeholder": "YouTube-URL einfügen…",
  "hero.input.cta": "Zusammenfassen",
  "hero.trust": "Genutzt von neugierigen Köpfen bei Notion, Vercel, Stripe, Loom und mehr.",

  /* Sample chips */
  "samples.try": "Beispiel ausprobieren",
  "samples.podcast.label": "Podcast",
  "samples.podcast.title": "Lex × Andrej Karpathy",
  "samples.tutorial.label": "Tutorial",
  "samples.tutorial.title": "Mit Next.js bauen",
  "samples.interview.label": "Interview",
  "samples.interview.title": "Steve Jobs · 1995",

  /* Hero stats band */
  "stats.in.label": "Stunden Audio",
  "stats.in.value": "12.840",
  "stats.summaries.label": "Erstellte Zusammenfassungen",
  "stats.summaries.value": "94.217",
  "stats.languages.label": "Sprachen",
  "stats.languages.value": "23",
  "stats.rating.label": "Ø Bewertung",
  "stats.rating.value": "4,9",

  /* Hub spec (home-only). */
  "section.spec.eyebrow": "So funktioniert der Hub",
  "section.spec.number": "01",
  "section.spec.title.a": "Ein Arbeitsbereich.",
  "section.spec.title.b": "Drei Messer.",
  "section.spec.title.c": "Keine Quotenkonkurrenz.",
  "section.spec.subtitle":
    "Die meisten KI-Bundles werfen alle Tools in einen einzigen Credits-Pool — ein Podcast frisst dann Ihr Essay-Budget. Hubly teilt die Nutzung auf drei orthogonale Messer auf: Videominuten, Text-Tokens, generierte Bilder. Plan einmal wählen; jedes Tool zieht vom richtigen Messer.",
  "section.spec.note": "Ein Abo. Drei Messer. Zehn Tools. Zwölf Sprachen.",

  "spec.meter.video.label": "Video-Messer",
  "spec.meter.video.unit": "Minuten",
  "spec.meter.video.tools": "YouTube · Podcasts · Transkripte",
  "spec.meter.video.copy": "Verbrauch proportional zur Quellendauer. Ein 30-Min-Interview kostet genauso viel wie eine 30-Min-Vorlesung — die Laufzeit ist der einzige Stellknopf.",

  "spec.meter.tokens.label": "Text-Messer",
  "spec.meter.tokens.unit": "Tokens",
  "spec.meter.tokens.tools": "PDF · Notizen · Outlines · Recherche · Schreiben",
  "spec.meter.tokens.copy": "Zählt Input- + Output-Tokens. Ein 4-Seiten-Brief und ein 40-Seiten-Deck ziehen aus demselben Topf — proportional zum tatsächlich bewegten Text.",

  "spec.meter.images.label": "Medien-Messer",
  "spec.meter.images.unit": "Bilder",
  "spec.meter.images.tools": "Generierung · Bearbeitung · Hochskalierung",
  "spec.meter.images.copy": "Zählt jedes generierte Asset. Iterieren Sie frei bis zum besten Ergebnis — kein Aufschlag pro Prompt innerhalb des Plans.",

  "spec.tools.label": "Tools live oder in Vorbereitung",
  "spec.langs.label": "Ausgabesprachen vom ersten Tag",
  "spec.langs.value": "12",
  "spec.tools.value": "10",
  "spec.plans.label": "Pläne, alle mit allen Tools",
  "spec.plans.value": "4",

  "spec.cycle.auto": "Pläne werden automatisch durchlaufen · auf einen Punkt klicken zum Halten",
  "spec.cycle.held": "Gehalten · einen anderen Plan klicken zum Vergleichen, läuft in wenigen Sekunden weiter",

  /* Compression visualization */
  "section.compression.eyebrow": "Verdichtung",
  "section.compression.number": "01",
  "section.compression.title.a": "Von",
  "section.compression.title.b": "zwei Stunden",
  "section.compression.title.c": "auf eine Kaffeepause.",
  "section.compression.subtitle":
    "Lange Audioinhalte sind reichhaltig — aber langsam. Hubly verwandelt dichte Transkripte in strukturierte Erkenntnisse, die du wirklich überfliegen kannst.",
  "section.compression.in.label": "Eingabe",
  "section.compression.out.label": "Ausgabe",
  "section.compression.in.value": "2 h 14 min",
  "section.compression.out.value": "47 s Lesezeit",
  "section.compression.note": "Verlustfrei beim Inhalt, gnadenlos beim Füllmaterial.",
  "compression.chapters.intro": "Intro",
  "compression.chapters.framework": "Framework",
  "compression.chapters.case_study": "Fallstudie",
  "compression.chapters.qa": "Q&A",
  "compression.chapters.closing": "Abschluss",
  "compression.input.note1": "Rohtranskript · 22.418 Wörter",
  "compression.input.note2": "Rauschen · Füllwörter · Wiederholungen",
  "compression.connector.compress": "verdichten",
  "compression.connector.ratio": "Verhältnis · 168×",

  /* Live preview card on the hero */
  "preview.live_label": "Live-Vorschau · 02:14:08",
  "preview.status_ready": "bereit",
  "preview.title.a": "Wie Frameworks",
  "preview.title.b": "Produktivität auffressen",
  "preview.subtitle.a": "Der Gast argumentiert, dass",
  "preview.subtitle.b": "Lerngeschwindigkeit",
  "preview.subtitle.c":
    "die Output-Geschwindigkeit schlägt — und teilt die vierstufige Schleife, die er bei neuen Mitarbeitern einsetzt.",
  "preview.chapters.intro": "Einleitung",
  "preview.chapters.framework": "Das Framework",
  "preview.chapters.case_study": "Fallstudie: Skalierung",
  "preview.chapters.closing": "Schlussgedanken",
  "preview.topics.product": "Produkt",
  "preview.topics.strategy": "Strategie",
  "preview.topics.ai": "KI",
  "preview.topics.iteration": "Iteration",
  "preview.topics.frameworks": "Frameworks",
  "preview.badge_ai_native": "KI-nativ",
  "preview.footer": "Erstellt in 4,2 s · 12 Kapitel · 8 Kernaussagen",

  /* Hero stats band (full-width row under the hero) */
  "stats_band.in.tag": "Eingabe",
  "stats_band.in.value": "2 h 14 min",
  "stats_band.in.label": "durchschnittliche Podcast-Länge",
  "stats_band.out.tag": "Ausgabe",
  "stats_band.out.value": "47 s",
  "stats_band.out.label": "um die ganze Zusammenfassung zu lesen",
  "stats_band.detected.tag": "Erkannt",
  "stats_band.detected.value": "12",
  "stats_band.detected.label": "Kapitel · 8 Kernaussagen",

  /* CTA banner above the footer */
  "cta.eyebrow": "Bereit · jetzt verdichten",
  "cta.title.a": "Hör auf zu schauen.",
  "cta.title.b": "Fang an zu",
  "cta.title.c": "wissen.",
  "cta.body":
    "Füg eine YouTube-URL ein. Erhalte in Sekunden eine strukturierte, mehrsprachige Zusammenfassung. Die ersten zwei Stunden gratis — keine Kreditkarte nötig.",
  "cta.button": "Kostenlos starten",
  "cta.button_logged": "Dashboard öffnen",

  /* Usage strip on the home page */
  "usage_strip.signed_in_as": "Angemeldet als",

  /* How it works */
  "section.how.eyebrow": "So funktioniert's",
  "section.how.title": "Von URL zu Erkenntnis in drei Schritten",
  "section.how.title.prefix": "Von URL zu Erkenntnis in",
  "section.how.title.accent": "drei",
  "section.how.title.suffix": "Schritten",
  "section.how.s1.badge": "01 — Eingabe",
  "section.how.s2.badge": "02 — Verarbeitung",
  "section.how.s3.badge": "03 — Ausgabe",
  "section.how.s1.title": "Link einfügen",
  "section.how.s1.body":
    "Füg eine beliebige YouTube-URL ein. Wir prüfen sie, holen die Metadaten und bereiten das Transkript vor.",
  "section.how.s2.title": "Die KI verarbeitet den Inhalt",
  "section.how.s2.body":
    "Lange Transkripte werden in Abschnitte zerlegt, schrittweise zusammengefasst und in eine strukturierte Ausgabe zusammengeführt.",
  "section.how.s3.title": "Lesen, kopieren, teilen",
  "section.how.s3.body":
    "Du erhältst eine reichhaltige Zusammenfassung mit Kapiteln, Zitaten und To-dos. Exportiere sie als Markdown.",

  /* Use cases */
  "section.usecases.eyebrow": "Anwendungsfälle",
  "section.usecases.title": "Gemacht für lange Inhalte",
  "section.usecases.title.prefix": "Gemacht für",
  "section.usecases.title.accent": "lange",
  "section.usecases.title.suffix": "Inhalte",
  "section.usecases.podcasts.title": "Podcasts",
  "section.usecases.podcasts.body":
    "Hol dreistündige Interviews in fünf Minuten nach — ohne Nuancen zu verlieren.",
  "section.usecases.tutorials.title": "Tutorials",
  "section.usecases.tutorials.body":
    "Extrahiere Schritt-für-Schritt-Anleitungen, Code-Verweise und Kapitel-Zeitstempel.",
  "section.usecases.interviews.title": "Interviews",
  "section.usecases.interviews.body":
    "Hol die stärksten Zitate und Kernargumente jedes Sprechers heraus.",
  "section.usecases.talks.title": "Vorträge & Kurse",
  "section.usecases.talks.body":
    "Verwandle Vorlesungen in Lernnotizen, FAQs und umsetzbare To-dos.",

  /* Features */
  "section.features.eyebrow": "Features",
  "section.features.title": "Alles, was du brauchst, um schneller zu lernen",
  "section.features.title.prefix": "Alles, was du brauchst, um",
  "section.features.title.accent": "schneller zu lernen.",
  "section.features.f1.title": "Strukturierte JSON-Ausgabe",
  "section.features.f1.body":
    "Verlässliches Schema mit Kapiteln, Zitaten, To-dos und FAQs.",
  "section.features.f2.title": "Smartes Chunking",
  "section.features.f2.body":
    "Bewältigt 2-Stunden-Videos durch schrittweises Zusammenfassen und anschließendes Zusammenführen.",
  "section.features.f3.title": "Mehrsprachig",
  "section.features.f3.body":
    "Von Anfang an i18n-fähig. Zusammenfassungen in der Sprache deiner Leser.",
  "section.features.f4.title": "SEO- & KI-bereit",
  "section.features.f4.body":
    "Schema.org, Sitemap, llms.txt — auffindbar für Menschen und Agenten.",
  "section.features.f5.title": "Blitzschnell",
  "section.features.f5.body":
    "Gestreamte Antworten, Edge-freundliche Routen, keine blockierende UI.",
  "section.features.f6.title": "Datenschutzbewusst",
  "section.features.f6.body":
    "Wir speichern keine Transkripte, außer du sicherst sie ausdrücklich.",

  /* FAQ */
  "section.faq.eyebrow": "FAQ",
  "section.faq.title": "Fragen, beantwortet",
  "section.faq.title.prefix": "Fragen,",
  "section.faq.title.accent": "beantwortet.",
  "section.faq.subtitle": "Kurz, direkt, kein Marketing-Blabla.",
  "section.faq.q1": "Welche Videos werden unterstützt?",
  "section.faq.a1":
    "Jedes öffentliche YouTube-Video mit verfügbaren Untertiteln — automatisch oder manuell erstellt — einschließlich Podcasts, Interviews, Tutorials und Vorträgen.",
  "section.faq.q2": "Wie lang dürfen die Videos sein?",
  "section.faq.a2":
    "Wir verarbeiten regelmäßig 2-Stunden-Podcasts. Der kostenlose Tarif deckt insgesamt bis zu 2 Stunden; bezahlte Tarife bis zu 100 Stunden pro Monat.",
  "section.faq.q3": "Werden meine Daten gespeichert?",
  "section.faq.a3":
    "Transkripte werden im Speicher verarbeitet. Wir behalten nur Zusammenfassungen, die du ausdrücklich in deinem Konto sicherst.",
  "section.faq.q4": "Kann ich die Zusammenfassung exportieren?",
  "section.faq.a4":
    "Ja — als Markdown kopieren oder die .md-Datei herunterladen. PDF- und Notion-Export stehen auf der Roadmap.",
  "section.faq.q5": "Welche Sprachen werden unterstützt?",
  "section.faq.a5":
    "Die Oberfläche ist auf Englisch und Spanisch verfügbar. Zusammenfassungen können in der Originalsprache des Videos erstellt werden.",

  /* Testimonials */
  "section.testimonials.eyebrow": "Stimmen aus der Community",
  "section.testimonials.number": "04",
  "section.testimonials.title": "Gemacht für Menschen, die wirklich auf Play drücken.",
  "section.testimonials.title.prefix": "Gemacht für Menschen, die",
  "section.testimonials.title.accent": "wirklich auf Play drücken.",
  "t1.quote":
    "Ich habe drei Produktivitäts-Apps gekündigt. Das hier ist die einzige, die ich jeden Morgen öffne.",
  "t1.author": "Maya R.",
  "t1.role": "Produkt, Linear",
  "t2.quote":
    "Endlich ein Summarizer, der das Quellmaterial respektiert. Die Zitate sind echt, die Kernaussagen kein Geschwafel.",
  "t2.author": "Daniel V.",
  "t2.role": "Forscher",
  "t3.quote":
    "Zweistündige Lex-Folge → zwölf Kapitel in 4 Sekunden. Mein Arbeitsweg ist jetzt 200 % nützlicher.",
  "t3.author": "Nadia K.",
  "t3.role": "Eng. Manager, Stripe",
};
