/**
 * IT — product strings.
 */
export const product: Record<string, string> = {
  /* Hero */
  "product.eyebrow": "Prodotto",
  "product.number": "P·01",
  "product.title.a": "Come",
  "product.title.b": "Hubly",
  "product.title.c": "trasforma il video in",
  "product.title.d": "intuizione strutturata.",
  "product.subtitle":
    "Sei passaggi dall'URL a JSON. Ogni passaggio è veloce, validato e sostituibile. Ecco il quadro completo.",

  /* Pipeline (P · 01 cards) */
  "product.pipeline.s1.title": "URL → ID video",
  "product.pipeline.s1.body":
    "Accettiamo qualsiasi formato URL di YouTube (guarda, youtu.be, shorts, incorpora) ed estraiamo l'ID video in millisecondi.",
  "product.pipeline.s2.title": "Recupero della trascrizione",
  "product.pipeline.s2.body":
    "Se le didascalie sono disponibili, le estraiamo direttamente. Nessuna trascrizione? Emergiamo un errore chiaro in modo che tu non rimanga mai a indovinare.",
  "product.pipeline.s3.title": "Spezzatura intelligente",
  "product.pipeline.s3.body":
    "Le trascrizioni lunghe sono divise ai limiti della frase in blocchi di circa 12k caratteri in modo da rimanere ben all'interno del contesto del modello.",
  "product.pipeline.s4.title": "Sintesi parziali",
  "product.pipeline.s4.body":
    "Ogni pezzo riceve un denso riassunto dei fatti che preserva nomi, numeri, strutture e argomenti, senza fronzoli.",
  "product.pipeline.s5.title": "Unione finale",
  "product.pipeline.s5.body":
    "I digest vengono uniti in un'unica chiamata in modalità JSON in una risposta strutturata: titolo, riepilogo, capitoli, citazioni, azioni, domande frequenti.",
  "product.pipeline.s6.title": "Validazione",
  "product.pipeline.s6.body":
    "Ogni risposta viene convalidata rispetto a uno schema Zod prima di raggiungere l'interfaccia utente. Nessun output dell'IA malformato viene mai filtrato.",

  /* Output anatomy (P · 02) */
  "product.anatomy.eyebrow": "P · 02 — Anatomia dell'output",
  "product.anatomy.title.a": "Uno",
  "product.anatomy.title.b": "prevedibile",
  "product.anatomy.title.c": "Forma JSON.",

  "product.schema.title.hint": "Titolo incisivo per il video",
  "product.schema.shortSummary.hint": "Elevator pitch da due a tre frasi",
  "product.schema.detailedSummary.hint": "Riepilogo ricco di 200-400 parole",
  "product.schema.keyTakeaways.hint": "Da cinque a otto punti forti",
  "product.schema.chapters.hint": "Titolo, timestamp, riepilogo",
  "product.schema.importantQuotes.hint": "Testo + altoparlante + timestamp",
  "product.schema.actionItems.hint": "Cose concrete su cui agire",
  "product.schema.topics.hint": "Tag a frase singola",
  "product.schema.faq.hint": "Coppie di domande e risposte ancorate alla fonte",

  /* Features bento (P · 03) */
  "product.features.eyebrow": "P · 03 — Costruito per l'ergonomia",
  "product.features.title.a": "Piccole cose che",
  "product.features.title.b": "sommare",
  "product.features.title.c": ".",

  /* CTA strip */
  "product.cta.badge": "Pronto in pochi secondi",
  "product.cta.title.a": "Provalo su un podcast a cui sei stato",
  "product.cta.title.b": "rinviare.",
  "product.cta.body": "Gratuito per le prime due ore di video. Nessuna carta necessaria.",
  "product.cta.button": "Prova gratis",

  /* Scorciatoia per utenti loggati su /ai-tools/youtube-video-summarizer. */
  "yt.signedin.eyebrow": "Hai effettuato l'accesso",
  "yt.signedin.title.a": "Il tuo workspace è",
  "yt.signedin.title.b": "pronto",
  "yt.signedin.title.c": ".",
  "yt.signedin.subtitle":
    "Apri lo strumento YouTube nel tuo dashboard per riassumere, tradurre, salvare in un progetto e consultare la cronologia — tutto in un unico posto.",
  "yt.signedin.cta": "Apri lo strumento YouTube",
  "yt.signedin.hint": "Include cronologia · progetti · traduzioni",
};
