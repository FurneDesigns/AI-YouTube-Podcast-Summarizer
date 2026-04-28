/**
 * NL — product strings.
 */
export const product: Record<string, string> = {
  /* Hero */
  "product.eyebrow": "Product",
  "product.number": "P · 01",
  "product.title.a": "Hoe",
  "product.title.b": "Hubly",
  "product.title.c": "verandert video in",
  "product.title.d": "gestructureerd inzicht.",
  "product.subtitle":
    "Zes stappen van URL naar JSON. Elke stap is snel, gevalideerd en vervangbaar. Hier is het volledige beeld.",

  /* Pipeline (P · 01 cards) */
  "product.pipeline.s1.title": "URL → video-ID",
  "product.pipeline.s1.body":
    "We accepteren elk YouTube-URL-formulier (bekijken, youtube.be, shorts, embed) en extraheren de videoId in milliseconden.",
  "product.pipeline.s2.title": "Afschrift ophalen",
  "product.pipeline.s2.body":
    "Als er ondertitels beschikbaar zijn, halen we deze direct op. Geen transcriptie? We brengen een duidelijke fout aan het licht, zodat u nooit meer hoeft te raden.",
  "product.pipeline.s3.title": "Slim chunken",
  "product.pipeline.s3.body":
    "Lange transcripties worden bij de zinsgrenzen opgesplitst in brokken van ongeveer 12.000 tekens, zodat we ruim binnen de context van het model blijven.",
  "product.pipeline.s4.title": "Gedeeltelijke samenvattingen",
  "product.pipeline.s4.body":
    "Elk deel krijgt een dicht feitelijk overzicht waarin namen, cijfers, kaders en argumenten behouden blijven – geen pluisjes.",
  "product.pipeline.s5.title": "Laatste samenvoeging",
  "product.pipeline.s5.body":
    "Samenvattingen worden in één enkele JSON-modus-aanroep samengevoegd tot een gestructureerd antwoord: titel, samenvatting, hoofdstukken, citaten, actie-items, veelgestelde vragen.",
  "product.pipeline.s6.title": "Validatie",
  "product.pipeline.s6.body":
    "Elk antwoord wordt gevalideerd aan de hand van een Zod-schema voordat het de gebruikersinterface bereikt. Er lekt nooit een misvormde AI-uitvoer door.",

  /* Output anatomy (P · 02) */
  "product.anatomy.eyebrow": "P · 02 — Outputanatomie",
  "product.anatomy.title.a": "Eén",
  "product.anatomy.title.b": "voorspelbaar",
  "product.anatomy.title.c": "JSON-vorm.",

  "product.schema.title.hint": "Pittige titel voor de video",
  "product.schema.shortSummary.hint": "Een elevator pitch van twee tot drie zinnen",
  "product.schema.detailedSummary.hint": "Samenvatting van 200–400 woorden",
  "product.schema.keyTakeaways.hint": "Vijf tot acht sterke afhaalrestaurants",
  "product.schema.chapters.hint": "Titel, tijdstempel, samenvatting",
  "product.schema.importantQuotes.hint": "Tekst + spreker + tijdstempel",
  "product.schema.actionItems.hint": "Concrete zaken om naar te handelen",
  "product.schema.topics.hint": "Tags met één zin",
  "product.schema.faq.hint": "Vraag- en antwoordparen geworteld in de bron",

  /* Features bento (P · 03) */
  "product.features.eyebrow": "P · 03 — Gebouwd voor ergonomie",
  "product.features.title.a": "Kleine dingen dat",
  "product.features.title.b": "optellen",
  "product.features.title.c": ".",

  /* CTA strip */
  "product.cta.badge": "Klaar in enkele seconden",
  "product.cta.title.a": "Probeer het op een podcast waar je bent geweest",
  "product.cta.title.b": "uitstellen.",
  "product.cta.body": "Gratis voor de eerste twee uur video. Geen kaart nodig.",
  "product.cta.button": "Probeer gratis",

  /* Snelkoppeling voor ingelogde gebruikers op /ai-tools/youtube-video-summarizer. */
  "yt.signedin.eyebrow": "Je bent ingelogd",
  "yt.signedin.title.a": "Je workspace is",
  "yt.signedin.title.b": "klaar",
  "yt.signedin.title.c": ".",
  "yt.signedin.subtitle":
    "Open de YouTube-tool in je dashboard om samen te vatten, te vertalen, op te slaan in een project en je geschiedenis te bekijken — alles op één plek.",
  "yt.signedin.cta": "Open de YouTube-tool",
  "yt.signedin.hint": "Inclusief geschiedenis · projecten · vertalingen",
};
