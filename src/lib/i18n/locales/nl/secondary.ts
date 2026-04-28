/**
 * NL — secondary strings.
 */
export const secondary: Record<string, string> = {
  /* Verify page */
  "verify.success.title.a": "E-mail",
  "verify.success.title.b": "bevestigd.",
  "verify.success.body.prefix": "Je bent er helemaal klaar voor,",
  "verify.success.body.suffix":
    ". Je twee gratis uur samenvatting zijn klaar.",
  "verify.error.invalid.title": "Die link is niet geldig.",
  "verify.error.invalid.body":
    "De link is mogelijk verlopen (links duren 7 dagen) of is eerder gebruikt. Meld u aan om uzelf een nieuwe te sturen.",
  "verify.error.unknown.title": "We konden die e-mail niet verifiëren.",
  "verify.error.unknown.body":
    "Dit account bestaat niet meer of het e-mailadres is gewijzigd. Probeer in te loggen om de link te vernieuwen.",
  "verify.resend": "Bevestiging opnieuw verzenden",
  "verify.resend.sending": "Verzenden…",
  "verify.resend.sent": "E-mail verzonden",
  "verify.signin_retry": "Log in om het opnieuw te proberen",

  /* Welcome modal (post-signup) */
  "welcome.badge": "Welkom aan boord",
  "welcome.title.prefix": "Bedankt,",
  "welcome.body":
    "Nog een laatste stap. We hebben u zojuist een e-mail gestuurd met een magische link: klik erop om uw adres te bevestigen en uw gratis twee uur aan samenvattingen te ontgrendelen.",
  "welcome.didnt_get": "Heb je het niet gekregen?",
  "welcome.didnt_get.body":
    "Controleer de spam of laat ons de e-mail opnieuw verzenden. Links duren 7 dagen.",
  "welcome.cta": "Ik heb het",

  /* Verified modal */
  "verified.badge": "Helemaal klaar",
  "verified.title.a": "E-mail",
  "verified.title.b": "bevestigd",
  "verified.body.prefix": "Je bent er helemaal klaar voor,",
  "verified.body.suffix":
    ". Je twee gratis uren samenvatting zijn klaar: plak een willekeurige YouTube-URL en wij doen de rest.",
  "verified.cta.try": "Probeer een samenvatting",
  "verified.cta.stay": "Blijf hier",

  /* Locked dashboard */
  "locked.eyebrow": "Rekening in de wacht",
  "locked.title.prefix": "Nog een laatste stap,",
  "locked.body":
    "Uw dashboard, gebruik en overzichtsgeschiedenis zijn vergrendeld totdat u uw e-mail bevestigt. We hebben een magische link naar het onderstaande adres gestuurd. Als je erop klikt, wordt alles ontgrendeld.",
  "locked.sent_to": "verzonden naar",
  "locked.note": "◦ Link 7 dagen geldig · controleer spam als deze ontbreekt",
  "locked.steps.s1.title": "Open je inbox",
  "locked.steps.s1.body":
    "Wij hebben de link naar onderstaand adres gestuurd. Controleer de spam als u deze niet ziet.",
  "locked.steps.s2.title": "Klik op “Bevestig mijn e-mail”",
  "locked.steps.s2.body":
    "Klikt op de magische link in de e-mail en bewijst dat u de eigenaar bent van het adres.",
  "locked.steps.s3.title": "Kom hier terug",
  "locked.steps.s3.body":
    "Uw dashboard, gebruik en geschiedenis worden automatisch ontgrendeld.",

  /* Verify banner (in dashboard before verification) */
  "verify_banner.title": "E-mailadres nog niet geverifieerd",
  "verify_banner.body.prefix": "We hebben een bevestigingslink gestuurd naar",
  "verify_banner.body.suffix": ". Klik erop om alles te ontgrendelen.",

  /* Upgrade modal (rate limit) */
  "upgrade.badge": "Limiet bereikt",
  "upgrade.title.a": "Tijd om",
  "upgrade.title.b": "niveau omhoog",
  "upgrade.body.prefix": "Je hebt je gebruikt",
  "upgrade.body.suffix": " toelage. Upgrade om zonder onderbrekingen te kunnen blijven samenvatten.",
  "upgrade.cta.see": "Zie plannen",
  "upgrade.cta.later": "Misschien later",
  "upgrade.over.prefix": "Dit",
  "upgrade.over.middle": "video zou je ertoe aanzetten",
  "upgrade.over.suffix": "boven je plan.",
  "upgrade.plans.title": "Kies een plan en ga door",
  "upgrade.plan.upgrade": "Upgraden",
  "upgrade.plan.redirecting": "Omleiden…",
  "upgrade.plan.current": "Huidig abonnement",
  "upgrade.plan.popular": "Populair",
  "upgrade.plan.hours.starter": "10 uur / maand",
  "upgrade.plan.hours.pro": "30 uur / maand",
  "upgrade.plan.hours.business": "100 uur / maand",

  /* Anonymous (pre-signup) gate modal */
  "anon.badge.duration": "Limiet van 45 minuten",
  "anon.badge.quota": "Gratis samenvatting gebruikt",
  "anon.title.duration.a": "Let op: dat is een",
  "anon.title.duration.b": "lange",
  "anon.title.quota.a": "Je hebt je gebruikt",
  "anon.title.quota.b": "gratis samenvatting",
  "anon.body.duration.prefix": "Deze video is",
  "anon.body.duration.middle": "lang. Zonder account beperken we gratis samenvattingen tot",
  "anon.body.duration.suffix": "per filmpje.",
  "anon.body.quota":
    "Je hebt je ene gratis samenvatting al gebruikt. Maak een gratis account aan en ontvang elke maand 2 uur video, plus een opgeslagen geschiedenis van elk overzicht.",
  "anon.free.eyebrow": "Gratis account",
  "anon.free.title.a": "2 uur / maand,",
  "anon.free.title.b": "op het huis",
  "anon.free.bullet.hours": "Elke maand 2 uur videooverzichten, geen kaart nodig",
  "anon.free.bullet.history": "Al uw samenvattingen opgeslagen, georganiseerd per project",
  "anon.free.bullet.translate": "Vertaal, exporteer en deel in 12 talen",
  "anon.cta.later": "Misschien later",
  "anon.cta.signup": "Maak een gratis account aan",

  /* Manage-billing modal (paying users) */
  "billing.badge": "Plan beheren",
  "billing.title.a": "Jouw",
  "billing.title.b": "plannen",
  "billing.body.renews": "Verlengt automatisch aan",
  "billing.body.canceling.prefix": "Je abonnement blijft actief tot",
  "billing.body.canceling.suffix": ". Daarna ga je naar Gratis.",
  "billing.cancel.cta": "Abonnement opzeggen",
  "billing.cancel.confirm": "Weet je het zeker? Je behoudt toegang tot het einde van de periode.",
  "billing.cancel.confirm.yes": "Ja, opzeggen aan het einde van de periode",
  "billing.cancel.confirm.no": "Houd mij aan mijn plan",
  "billing.cancel.pending": "Annuleren…",
  "billing.resume.cta": "Abonnement hervatten",
  "billing.resume.pending": "Hervatten…",
  "billing.payment.cta": "Betaalmethode bijwerken",
  "billing.plans.title": "Schakelplan",
  "billing.close": "Sluiten",

  /* Upgrade success banner */
  "upgrade.success.title": "Plan geüpgraded",
  "upgrade.success.body.with_plan":
    "Welkom bij {plan}. Er zijn nieuwe maandlimieten actief.",
  "upgrade.success.body.generic":
    "Uw nieuwe abonnement is actief. Hogere maandelijkse limieten ontgrendeld.",
};
