/**
 * FR — secondary strings.
 */
export const secondary: Record<string, string> = {
  /* Verify page */
  "verify.success.title.a": "E-mail",
  "verify.success.title.b": "confirmé.",
  "verify.success.body.prefix": "Tout est en ordre,",
  "verify.success.body.suffix":
    ". Vos deux heures de résumé gratuites sont prêtes.",
  "verify.error.invalid.title": "Ce lien n’est pas valide.",
  "verify.error.invalid.body":
    "Le lien a peut-être expiré (les liens durent 7 jours) ou il a déjà été utilisé. Connectez-vous pour vous en envoyer un nouveau.",
  "verify.error.unknown.title": "Nous n’avons pas pu vérifier cet e-mail.",
  "verify.error.unknown.body":
    "Ce compte n’existe plus ou son e-mail a changé. Essayez de vous connecter pour rafraîchir le lien.",
  "verify.resend": "Renvoyer la confirmation",
  "verify.resend.sending": "Envoi…",
  "verify.resend.sent": "E-mail envoyé",
  "verify.signin_retry": "Se connecter pour réessayer",

  /* Welcome modal (post-signup) */
  "welcome.badge": "Bienvenue à bord",
  "welcome.title.prefix": "Merci,",
  "welcome.body":
    "Une dernière étape. Nous venons de vous envoyer un lien magique par e-mail — cliquez dessus pour confirmer votre adresse et débloquer vos deux heures de résumés gratuites.",
  "welcome.didnt_get": "Pas reçu ?",
  "welcome.didnt_get.body":
    "Vérifiez les spams, ou demandez-nous de renvoyer l’e-mail. Les liens durent 7 jours.",
  "welcome.cta": "Compris",

  /* Verified modal */
  "verified.badge": "Tout est prêt",
  "verified.title.a": "E-mail",
  "verified.title.b": "confirmé",
  "verified.body.prefix": "Tout est en ordre,",
  "verified.body.suffix":
    ". Vos deux heures de résumés gratuites sont prêtes — collez n’importe quelle URL YouTube et on s’occupe du reste.",
  "verified.cta.try": "Essayer un résumé",
  "verified.cta.stay": "Rester ici",

  /* Locked dashboard */
  "locked.eyebrow": "Compte en attente",
  "locked.title.prefix": "Une dernière étape,",
  "locked.body":
    "Votre tableau de bord, votre usage et votre historique de résumés sont verrouillés jusqu’à confirmation de votre e-mail. Nous avons envoyé un lien magique à l’adresse ci-dessous — un clic suffit à tout déverrouiller.",
  "locked.sent_to": "envoyé à",
  "locked.note": "◦ Lien valide 7 jours · vérifiez les spams s’il manque",
  "locked.steps.s1.title": "Ouvrez votre boîte de réception",
  "locked.steps.s1.body":
    "Nous avons envoyé le lien à l’adresse ci-dessous. Vérifiez les spams si vous ne le voyez pas.",
  "locked.steps.s2.title": "Cliquez sur « Confirmer mon e-mail »",
  "locked.steps.s2.body":
    "Le clic sur le lien magique de l’e-mail prouve que l’adresse est bien la vôtre.",
  "locked.steps.s3.title": "Revenez ici",
  "locked.steps.s3.body":
    "Votre tableau de bord, votre usage et votre historique se déverrouilleront automatiquement.",

  /* Verify banner (in dashboard before verification) */
  "verify_banner.title": "E-mail pas encore vérifié",
  "verify_banner.body.prefix": "Nous avons envoyé un lien de confirmation à",
  "verify_banner.body.suffix": ". Cliquez dessus pour tout déverrouiller.",

  /* Upgrade modal (rate limit) */
  "upgrade.badge": "Limite atteinte",
  "upgrade.title.a": "Il est temps de",
  "upgrade.title.b": "monter en gamme",
  "upgrade.body.prefix": "Vous avez utilisé votre",
  "upgrade.body.suffix": " quota. Mettez à niveau pour continuer à résumer sans interruption.",
  "upgrade.cta.see": "Voir les formules",
  "upgrade.cta.later": "Peut-être plus tard",
  "upgrade.over.prefix": "Cette",
  "upgrade.over.middle": "vidéo vous mettrait à",
  "upgrade.over.suffix": "au-dessus de votre formule.",
  "upgrade.plans.title": "Choisissez une formule et continuez",
  "upgrade.plan.upgrade": "Mettre à niveau",
  "upgrade.plan.redirecting": "Redirection…",
  "upgrade.plan.current": "Formule actuelle",
  "upgrade.plan.popular": "Populaire",
  "upgrade.plan.hours.starter": "10 h / mois",
  "upgrade.plan.hours.pro": "30 h / mois",
  "upgrade.plan.hours.business": "100 h / mois",

  /* Anonymous (pre-signup) gate modal */
  "anon.badge.duration": "limite 45 min",
  "anon.badge.quota": "Résumé gratuit utilisé",
  "anon.title.duration.a": "Attention — c’est une",
  "anon.title.duration.b": "longue vidéo",
  "anon.title.quota.a": "Vous avez utilisé votre",
  "anon.title.quota.b": "résumé gratuit",
  "anon.body.duration.prefix": "Cette vidéo dure",
  "anon.body.duration.middle": ". Sans compte, nous limitons les résumés gratuits à",
  "anon.body.duration.suffix": " par vidéo.",
  "anon.body.quota":
    "Vous avez déjà utilisé votre résumé gratuit unique. Créez un compte gratuit et vous obtiendrez 2 heures de vidéo chaque mois — plus un historique enregistré de chaque résumé.",
  "anon.free.eyebrow": "Compte gratuit",
  "anon.free.title.a": "2 heures / mois,",
  "anon.free.title.b": "offertes",
  "anon.free.bullet.hours": "2 heures de résumés vidéo chaque mois, sans carte requise",
  "anon.free.bullet.history": "Tous vos résumés enregistrés, organisés par projet",
  "anon.free.bullet.translate": "Traduisez, exportez et partagez en 12 langues",
  "anon.cta.later": "Peut-être plus tard",
  "anon.cta.signup": "Créer un compte gratuit",

  /* Manage-billing modal (paying users) */
  "billing.badge": "Gérer la formule",
  "billing.title.a": "Votre",
  "billing.title.b": "formule",
  "billing.body.renews": "Se renouvelle automatiquement le",
  "billing.body.canceling.prefix": "Votre formule reste active jusqu’au",
  "billing.body.canceling.suffix": ". Après cela, vous passerez en Free.",
  "billing.cancel.cta": "Annuler l’abonnement",
  "billing.cancel.confirm": "Êtes-vous sûr ? Vous gardez l’accès jusqu’à la fin de la période.",
  "billing.cancel.confirm.yes": "Oui, annuler à la fin de la période",
  "billing.cancel.confirm.no": "Conserver ma formule",
  "billing.cancel.pending": "Annulation…",
  "billing.resume.cta": "Reprendre l’abonnement",
  "billing.resume.pending": "Reprise…",
  "billing.payment.cta": "Mettre à jour le moyen de paiement",
  "billing.plans.title": "Changer de formule",
  "billing.close": "Fermer",

  /* Upgrade success banner */
  "upgrade.success.title": "Formule mise à niveau",
  "upgrade.success.body.with_plan":
    "Bienvenue dans {plan}. Les nouvelles limites mensuelles sont actives.",
  "upgrade.success.body.generic":
    "Votre nouvelle formule est active. Limites mensuelles plus élevées débloquées.",
};
