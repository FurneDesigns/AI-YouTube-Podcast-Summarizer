/**
 * FR — legal strings.
 */
export const legal: Record<string, string> = {
  /* ====================== /contact ====================== */
  "contact.eyebrow": "Contacter",
  "contact.number": "C · 01",
  "contact.title.a": "Dis",
  "contact.title.b": "salut",
  "contact.title.c": ". Nous lisons tout.",
  "contact.subtitle":
    "Qu'il s'agisse d'un bug, d'une idée de fonctionnalité, d'un partenariat ou simplement d'une note aimable, votre raccourci de boîte de réception à boîte de réception se trouve ci-dessous.",

  "contact.channels.label": "Canaux",
  "contact.channel.email": "Courriel",
  "contact.channel.twitter": "X/Twitter",
  "contact.channel.github": "GitHub",
  "contact.channel.status": "Statut",
  "contact.channel.status.value": "Tous les systèmes sont normaux",

  "contact.hours.title": "Horaires de bureau",
  "contact.hours.body":
    "Nous sommes une petite équipe en Europe. Les réponses arrivent généralement sous un jour ouvrable, souvent plus rapidement.",
  "contact.hours.window": "Du lundi au vendredi · 09h00-18h00 CET",

  /* Form */
  "contact.form.topic": "Sujet",
  "contact.form.topic.general": "Général",
  "contact.form.topic.sales": "Ventes/tarification",
  "contact.form.topic.bug": "Rapport de bug",
  "contact.form.topic.feature": "Demande de fonctionnalité",
  "contact.form.topic.press": "Presse",
  "contact.form.field.name": "Nom",
  "contact.form.field.email": "Courriel",
  "contact.form.field.message": "Message",
  "contact.form.placeholder.name": "Ada Lovelace",
  "contact.form.placeholder.email": "ada@exemple.com",
  "contact.form.placeholder.message":
    "Dites-nous ce que vous construisez, ce qui est cassé ou ce que vous souhaiteriez que Hubly puisse faire…",
  "contact.form.reply_within": "◦ Nous répondons sous 24 heures",
  "contact.form.cta": "Envoyer un message",
  "contact.form.cta.sending": "Envoi…",

  "contact.success.title": "Message envoyé.",
  "contact.success.body":
    "Merci {nom}. Nous avons reçu votre message et vous répondrons à {email} dans un délai d'un jour ouvrable.",
  "contact.success.cta": "En envoyer un autre",

  "contact.error.send": "Impossible d'envoyer le message. Réessayez ou envoyez un e-mail directement à hello@hubly.app.",

  /* ====================== /privacy ====================== */
  "privacy.eyebrow": "Confidentialité",
  "privacy.number": "L · 01",
  "privacy.title.a": "Vos données, dans",
  "privacy.title.b": "Anglais simple.",
  "privacy.subtitle":
    "Pas de motifs sombres, pas de partage de données surprise, pas de suivi au-delà de ce dont nous avons besoin pour garder les lumières allumées.",
  "privacy.updated": "2026-04-27",

  "privacy.intro":
    "Cette politique explique quelles données Hubly collecte lorsque vous utilisez notre AI YouTube & Podcast Summarizer, pourquoi nous les collectons, où elles se trouvent et comment nous demander de les supprimer. Si quelque chose ci-dessous n'est pas clair, envoyez un e-mail à {emailLink} et un humain vous répondra.",

  "privacy.h.collect": "Ce que nous collectons",
  "privacy.collect.account":
    "Données du compte : e-mail, mot de passe haché (ou jeton de lien magique), nom d'affichage. Utilisé pour vous authentifier.",
  "privacy.collect.usage":
    "Données d'utilisation : minutes de vidéo traitées, liées à votre compte. Utilisé pour appliquer les limites du forfait et facturer correctement.",
  "privacy.collect.summaries":
    "Résumés enregistrés : uniquement les résumés que vous enregistrez explicitement. Les transcriptions sont traitées en mémoire et ne sont conservées que si vous les enregistrez.",
  "privacy.collect.logs":
    "Journaux opérationnels : état des demandes, codes d'erreur, données de synchronisation anonymisées. Conservé pendant 30 jours pour le débogage.",

  "privacy.h.dont_collect": "Ce que nous ne collectons pas",
  "privacy.dont.tracking": "Nous ne vous suivons pas sur le Web.",
  "privacy.dont.sell": "Nous ne vendons jamais vos données.",
  "privacy.dont.transcripts":
    "Nous ne stockons pas la transcription brute de chaque vidéo que vous résumez.",
  "privacy.dont.train": "Nous ne formons pas de modèles sur vos résumés enregistrés.",

  "privacy.h.where": "Où résident les données",
  "privacy.where.body":
    "Hubly fonctionne sur Vercel et utilise une base de données Postgres gérée (régions d'Europe et d'Amérique du Nord). Stripe gère les données de facturation ; nous ne voyons jamais votre numéro de carte complet. L'inférence IA est effectuée via l'API OpenAI conformément à la politique d'utilisation des données d'OpenAI.",

  "privacy.h.rights": "Vos droits",
  "privacy.rights.body":
    "Vous pouvez demander une copie de toutes vos données, corriger tout ce qui ne va pas ou nous demander de supprimer votre compte à tout moment. Envoyez un e-mail à {emailLink} et nous agirons dans les 30 jours. Si vous résidez dans l'UE/au Royaume-Uni, vous disposez des droits du RGPD ; si vous êtes en Californie, les droits CCPA s'appliquent.",

  "privacy.h.cookies": "Biscuits",
  "privacy.cookies.body":
    "Nous utilisons un petit nombre de cookies propriétaires pour l'authentification et mémoriser votre préférence linguistique. Nous n'utilisons pas de cookies publicitaires tiers.",

  "privacy.h.changes": "Modifications de cette politique",
  "privacy.changes.body":
    "Lorsque nous apporterons des modifications importantes, nous augmenterons la date en haut de cette page et enverrons les titulaires de compte par courrier électronique. Les anciennes versions sont conservées sur demande.",

  "privacy.quote":
    "La confidentialité chez Hubly est un principe de produit, pas une case à cocher.",

  /* ====================== /terms ====================== */
  "terms.eyebrow": "Conditions",
  "terms.number": "L · 02",
  "terms.title.a": "Le",
  "terms.title.b": "version courte.",
  "terms.title.c": "Soyez excellent.",
  "terms.subtitle":
    "En utilisant Hubly, vous acceptez ces conditions. Ils sont volontairement petits. L'équipe juridique a eu sa part, mais nous l'avons gardé lisible.",
  "terms.updated": "2026-04-27",

  "terms.h.service": "1. La prestation",
  "terms.service.body":
    "Hubly (« nous », « notre ») fournit un service de synthèse AI YouTube et Podcast disponible sur {siteLink}. Nous pouvons améliorer, modifier ou interrompre des fonctionnalités à tout moment, et vous donnerons un préavis raisonnable lorsque nous supprimerons tout ce que vous utilisez activement.",

  "terms.h.account": "2. Votre compte",
  "terms.account.body":
    "Vous êtes responsable de la sécurité de vos informations d’identification et de toute activité effectuée sur votre compte. Dites-nous à {emailLink} si vous soupçonnez une compromission.",

  "terms.h.use": "3. Utilisation acceptable",
  "terms.use.b1":
    "N'utilisez pas Hubly pour violer les droits d'auteur, harceler autrui ou traiter du contenu auquel vous n'avez pas le droit d'accéder.",
  "terms.use.b2":
    "N’essayez pas de contourner les limites du forfait ou de supprimer le service.",
  "terms.use.b3":
    "N'essayez pas de procéder à une ingénierie inverse du pipeline d'IA pour le redistribuer en tant que produit clone.",
  "terms.use.body":
    "Nous pouvons suspendre les comptes qui enfreignent ces règles.",

  "terms.h.billing": "4. Facturation",
  "terms.billing.b1":
    "Forfait gratuit : gratuit, plafonné à 2 heures de durée totale de vidéo.",
  "terms.billing.b2":
    "Les forfaits payants se renouvellent mensuellement. Vous pouvez annuler à tout moment – ​​l’accès continue jusqu’à la fin de la période en cours.",
  "terms.billing.b3":
    "Nous ne facturons pas automatiquement si votre utilisation dépasse le forfait ; nous demandons d'abord.",
  "terms.billing.b4":
    "Les clients de l'UE sont facturés en euros ; La TVA est ajoutée le cas échéant.",

  "terms.h.refunds": "5. Remboursements",
  "terms.refunds.body":
    "Dans les 14 jours suivant un abonnement payant, envoyez un e-mail à {emailLink} pour un remboursement complet, sans avoir à le justifier. Après cela, nous ne remboursons pas la période en cours mais l'annulation met fin aux frais futurs.",

  "terms.h.ip": "6. Contenu et propriété intellectuelle",
  "terms.ip.body":
    "Vous conservez l'entière propriété des vidéos que vous nous pointez et des résumés que nous générons pour vous. Nous conservons la propriété du produit, de la marque et du code Hubly.",

  "terms.h.warranty": "7. Garantie et responsabilité",
  "terms.warranty.body":
    "Hubly est fourni « tel quel ». Le résumé de l’IA est une sortie de modèle et peut contenir des erreurs. Veuillez ne pas l’utiliser comme source unique pour des décisions juridiques, médicales ou critiques pour la sécurité. Notre responsabilité totale pour toute réclamation est limitée au montant que vous nous avez payé au cours des 12 mois précédents.",

  "terms.h.termination": "8. Résiliation",
  "terms.termination.body":
    "Vous pouvez supprimer votre compte à tout moment depuis les paramètres ou en nous envoyant un e-mail. Nous pouvons résilier les comptes qui violent ces conditions ; nous vous ferons savoir pourquoi et vous donnerons la possibilité d’exporter d’abord vos résumés.",

  "terms.h.law": "9. Loi applicable",
  "terms.law.body":
    "Ces conditions sont régies par les lois espagnoles. Les litiges sont soumis aux tribunaux de Barcelone, à moins que le droit local de la consommation ne vous accorde des droits plus forts.",

  "terms.h.contact": "10. Contacter",
  "terms.contact.body":
    "Des questions sur ces termes ? Écrivez à {emailLink}.",

  "terms.tldr":
    "TL;DR – soyez un bon citoyen, payez si vous utilisez des fonctionnalités payantes, et nous ferons tout notre possible pour que Hubly reste excellent.",

  /* Shared */
  "legal.last_updated": "Dernière mise à jour",
};
