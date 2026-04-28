/**
 * FR — product strings.
 */
export const product: Record<string, string> = {
  /* Hero */
  "product.eyebrow": "Produit",
  "product.number": "P · 01",
  "product.title.a": "Comment",
  "product.title.b": "Hubly",
  "product.title.c": "transforme la vidéo en",
  "product.title.d": "insight structuré.",
  "product.subtitle":
    "Six étapes de l’URL au JSON. Chaque étape est rapide, validée et remplaçable. Voici tout le tableau.",

  /* Pipeline (P · 01 cards) */
  "product.pipeline.s1.title": "URL → videoId",
  "product.pipeline.s1.body":
    "Nous acceptons toutes les formes d’URL YouTube (watch, youtu.be, shorts, embed) et extrayons le videoId en quelques millisecondes.",
  "product.pipeline.s2.title": "Récupération de la transcription",
  "product.pipeline.s2.body":
    "Si les sous-titres existent, on les récupère directement. Pas de transcription ? On affiche une erreur claire pour ne jamais vous laisser dans le flou.",
  "product.pipeline.s3.title": "Découpage intelligent",
  "product.pipeline.s3.body":
    "Les longues transcriptions sont découpées aux frontières de phrase en chunks d’environ 12 k caractères pour rester bien dans le contexte du modèle.",
  "product.pipeline.s4.title": "Résumés partiels",
  "product.pipeline.s4.body":
    "Chaque chunk reçoit un digest factuel dense qui préserve noms, chiffres, cadres et arguments — sans superflu.",
  "product.pipeline.s5.title": "Fusion finale",
  "product.pipeline.s5.body":
    "Les digests sont fusionnés en un seul appel en mode JSON pour produire une réponse structurée — titre, résumé, chapitres, citations, actions, FAQ.",
  "product.pipeline.s6.title": "Validation",
  "product.pipeline.s6.body":
    "Chaque réponse est validée avec un schéma Zod avant d’atteindre l’UI. Aucune sortie IA mal formée ne passe.",

  /* Output anatomy (P · 02) */
  "product.anatomy.eyebrow": "P · 02 — Anatomie de la sortie",
  "product.anatomy.title.a": "Une",
  "product.anatomy.title.b": "forme JSON",
  "product.anatomy.title.c": "prévisible.",

  "product.schema.title.hint": "Titre percutant pour la vidéo",
  "product.schema.shortSummary.hint": "Pitch d’ascenseur en deux ou trois phrases",
  "product.schema.detailedSummary.hint": "Résumé riche de 200 à 400 mots",
  "product.schema.keyTakeaways.hint": "Cinq à huit points forts",
  "product.schema.chapters.hint": "Titre, timestamp, résumé",
  "product.schema.importantQuotes.hint": "Texte + intervenant + timestamp",
  "product.schema.actionItems.hint": "Choses concrètes à mettre en action",
  "product.schema.topics.hint": "Tags d’une seule expression",
  "product.schema.faq.hint": "Paires Q/R ancrées dans la source",

  /* Features bento (P · 03) */
  "product.features.eyebrow": "P · 03 — Conçu pour l’ergonomie",
  "product.features.title.a": "De petites choses qui",
  "product.features.title.b": "s’additionnent",
  "product.features.title.c": ".",

  /* CTA strip */
  "product.cta.badge": "Prêt en quelques secondes",
  "product.cta.title.a": "Essayez-le sur un podcast que vous",
  "product.cta.title.b": "remettez à plus tard.",
  "product.cta.body": "Gratuit pour les deux premières heures de vidéo. Aucune carte requise.",
  "product.cta.button": "Essayer gratuitement",

  /* Raccourci pour utilisateurs connectés sur /ai-tools/youtube-video-summarizer. */
  "yt.signedin.eyebrow": "Vous êtes connecté",
  "yt.signedin.title.a": "Votre espace de travail est",
  "yt.signedin.title.b": "prêt",
  "yt.signedin.title.c": ".",
  "yt.signedin.subtitle":
    "Ouvrez l'outil YouTube depuis votre tableau de bord pour résumer, traduire, enregistrer dans un projet et parcourir votre historique — le tout au même endroit.",
  "yt.signedin.cta": "Ouvrir l'outil YouTube",
  "yt.signedin.hint": "Inclut historique · projets · traductions",
};
