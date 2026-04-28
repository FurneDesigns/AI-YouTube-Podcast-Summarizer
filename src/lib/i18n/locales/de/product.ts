/**
 * DE — product strings.
 */
export const product: Record<string, string> = {
  /* Hero */
  "product.eyebrow": "Produkt",
  "product.number": "P · 01",
  "product.title.a": "Wie",
  "product.title.b": "Hubly",
  "product.title.c": "Video in",
  "product.title.d": "strukturierte Erkenntnis verwandelt.",
  "product.subtitle":
    "Sechs Schritte von URL zu JSON. Jeder Schritt ist schnell, validiert und austauschbar. Hier ist das ganze Bild.",

  /* Pipeline (P · 01 cards) */
  "product.pipeline.s1.title": "URL → videoId",
  "product.pipeline.s1.body":
    "Wir akzeptieren jede YouTube-URL-Form (watch, youtu.be, shorts, embed) und extrahieren die videoId in Millisekunden.",
  "product.pipeline.s2.title": "Transkript abrufen",
  "product.pipeline.s2.body":
    "Wenn Untertitel verfügbar sind, holen wir sie direkt. Kein Transkript? Wir zeigen einen klaren Fehler — du wirst nie im Unklaren gelassen.",
  "product.pipeline.s3.title": "Smartes Chunking",
  "product.pipeline.s3.body":
    "Lange Transkripte werden an Satzgrenzen in ~12k-Zeichen-Abschnitte zerlegt, sodass wir gut innerhalb des Modellkontexts bleiben.",
  "product.pipeline.s4.title": "Teilzusammenfassungen",
  "product.pipeline.s4.body":
    "Jeder Abschnitt erhält eine dichte, sachliche Verdichtung, die Namen, Zahlen, Frameworks und Argumente bewahrt — kein Geschwafel.",
  "product.pipeline.s5.title": "Finale Zusammenführung",
  "product.pipeline.s5.body":
    "Verdichtungen werden in einem einzigen JSON-Mode-Aufruf zu einer strukturierten Antwort zusammengeführt — Titel, Zusammenfassung, Kapitel, Zitate, To-dos, FAQ.",
  "product.pipeline.s6.title": "Validierung",
  "product.pipeline.s6.body":
    "Jede Antwort wird gegen ein Zod-Schema validiert, bevor sie die UI erreicht. Keine fehlerhafte KI-Ausgabe rutscht je durch.",

  /* Output anatomy (P · 02) */
  "product.anatomy.eyebrow": "P · 02 — Anatomie der Ausgabe",
  "product.anatomy.title.a": "Eine",
  "product.anatomy.title.b": "vorhersagbare",
  "product.anatomy.title.c": "JSON-Struktur.",

  "product.schema.title.hint": "Knackiger Titel für das Video",
  "product.schema.shortSummary.hint": "Zwei- bis dreisätziger Elevator-Pitch",
  "product.schema.detailedSummary.hint": "200–400 Wörter umfangreiche Zusammenfassung",
  "product.schema.keyTakeaways.hint": "Fünf bis acht starke Kernaussagen",
  "product.schema.chapters.hint": "Titel, Zeitstempel, Zusammenfassung",
  "product.schema.importantQuotes.hint": "Text + Sprecher + Zeitstempel",
  "product.schema.actionItems.hint": "Konkrete Dinge zum Umsetzen",
  "product.schema.topics.hint": "Einzelphrasen-Tags",
  "product.schema.faq.hint": "F&A-Paare, verankert in der Quelle",

  /* Features bento (P · 03) */
  "product.features.eyebrow": "P · 03 — Gebaut für Ergonomie",
  "product.features.title.a": "Kleine Dinge, die",
  "product.features.title.b": "sich summieren",
  "product.features.title.c": ".",

  /* CTA strip */
  "product.cta.badge": "Bereit in Sekunden",
  "product.cta.title.a": "Probier es an einem Podcast aus, den du aufgeschoben",
  "product.cta.title.b": "hast.",
  "product.cta.body": "Die ersten zwei Stunden Video gratis. Keine Karte nötig.",
  "product.cta.button": "Kostenlos testen",

  /* Verknüpfung für angemeldete Benutzer auf /ai-tools/youtube-video-summarizer. */
  "yt.signedin.eyebrow": "Sie sind angemeldet",
  "yt.signedin.title.a": "Ihr Arbeitsbereich ist",
  "yt.signedin.title.b": "bereit",
  "yt.signedin.title.c": ".",
  "yt.signedin.subtitle":
    "Öffnen Sie das YouTube-Tool in Ihrem Dashboard, um zusammenzufassen, zu übersetzen, in einem Projekt zu speichern und Ihren Verlauf zu durchsuchen — alles an einem Ort.",
  "yt.signedin.cta": "YouTube-Tool öffnen",
  "yt.signedin.hint": "Inklusive Verlauf · Projekte · Übersetzungen",
};
