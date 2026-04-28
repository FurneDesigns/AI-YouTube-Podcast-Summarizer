/**
 * DE — secondary strings.
 */
export const secondary: Record<string, string> = {
  /* Verify page */
  "verify.success.title.a": "E-Mail",
  "verify.success.title.b": "bestätigt.",
  "verify.success.body.prefix": "Alles bereit,",
  "verify.success.body.suffix":
    ". Deine zwei kostenlosen Stunden Zusammenfassung warten auf dich.",
  "verify.error.invalid.title": "Dieser Link ist nicht gültig.",
  "verify.error.invalid.body":
    "Der Link ist möglicherweise abgelaufen (Links gelten 7 Tage) oder wurde bereits verwendet. Melde dich an, um dir einen neuen schicken zu lassen.",
  "verify.error.unknown.title": "Wir konnten diese E-Mail nicht bestätigen.",
  "verify.error.unknown.body":
    "Dieses Konto existiert nicht mehr oder seine E-Mail wurde geändert. Versuch dich anzumelden, um einen neuen Link zu erhalten.",
  "verify.resend": "Bestätigung erneut senden",
  "verify.resend.sending": "Wird gesendet…",
  "verify.resend.sent": "E-Mail gesendet",
  "verify.signin_retry": "Anmelden, um es erneut zu versuchen",

  /* Welcome modal (post-signup) */
  "welcome.badge": "Willkommen an Bord",
  "welcome.title.prefix": "Danke,",
  "welcome.body":
    "Ein letzter Schritt. Wir haben dir gerade einen Magic-Link geschickt — klick ihn, um deine Adresse zu bestätigen und deine zwei kostenlosen Stunden freizuschalten.",
  "welcome.didnt_get": "Nicht erhalten?",
  "welcome.didnt_get.body":
    "Schau im Spam-Ordner nach oder lass uns die E-Mail erneut senden. Links gelten 7 Tage.",
  "welcome.cta": "Verstanden",

  /* Verified modal */
  "verified.badge": "Alles bereit",
  "verified.title.a": "E-Mail",
  "verified.title.b": "bestätigt",
  "verified.body.prefix": "Alles bereit,",
  "verified.body.suffix":
    ". Deine zwei kostenlosen Stunden Zusammenfassung warten — füg eine YouTube-URL ein und wir erledigen den Rest.",
  "verified.cta.try": "Zusammenfassung ausprobieren",
  "verified.cta.stay": "Hier bleiben",

  /* Locked dashboard */
  "locked.eyebrow": "Konto auf Halt",
  "locked.title.prefix": "Ein letzter Schritt,",
  "locked.body":
    "Dein Dashboard, deine Nutzung und dein Zusammenfassungsverlauf sind gesperrt, bis du deine E-Mail bestätigst. Wir haben einen Magic-Link an die unten stehende Adresse gesendet — ein Klick schaltet alles frei.",
  "locked.sent_to": "gesendet an",
  "locked.note": "◦ Link 7 Tage gültig · prüf den Spam-Ordner, falls er fehlt",
  "locked.steps.s1.title": "Öffne dein Postfach",
  "locked.steps.s1.body":
    "Wir haben den Link an die unten stehende Adresse gesendet. Schau im Spam-Ordner nach, falls er nicht da ist.",
  "locked.steps.s2.title": "Klicke „E-Mail bestätigen“",
  "locked.steps.s2.body":
    "Folge dem Magic-Link in der E-Mail und beweise, dass die Adresse dir gehört.",
  "locked.steps.s3.title": "Komm zurück hierher",
  "locked.steps.s3.body":
    "Dein Dashboard, deine Nutzung und dein Verlauf werden automatisch entsperrt.",

  /* Verify banner (in dashboard before verification) */
  "verify_banner.title": "E-Mail noch nicht bestätigt",
  "verify_banner.body.prefix": "Wir haben einen Bestätigungslink an",
  "verify_banner.body.suffix": " gesendet. Klick ihn, um alles freizuschalten.",

  /* Upgrade modal (rate limit) */
  "upgrade.badge": "Limit erreicht",
  "upgrade.title.a": "Zeit für ein",
  "upgrade.title.b": "Upgrade",
  "upgrade.body.prefix": "Du hast dein",
  "upgrade.body.suffix": " Kontingent aufgebraucht. Upgrade, um nahtlos weiter zusammenzufassen.",
  "upgrade.cta.see": "Tarife ansehen",
  "upgrade.cta.later": "Vielleicht später",
  "upgrade.over.prefix": "Dieses",
  "upgrade.over.middle": "Video würde dich",
  "upgrade.over.suffix": "über deinen Tarif bringen.",
  "upgrade.plans.title": "Wähle einen Tarif und mach weiter",
  "upgrade.plan.upgrade": "Upgrade",
  "upgrade.plan.redirecting": "Weiterleitung…",
  "upgrade.plan.current": "Aktueller Tarif",
  "upgrade.plan.popular": "Beliebt",
  "upgrade.plan.hours.starter": "10 h / Monat",
  "upgrade.plan.hours.pro": "30 h / Monat",
  "upgrade.plan.hours.business": "100 h / Monat",

  /* Anonymous (pre-signup) gate modal */
  "anon.badge.duration": "45-Min.-Limit",
  "anon.badge.quota": "Kostenlose Zusammenfassung verbraucht",
  "anon.title.duration.a": "Achtung — das ist ein",
  "anon.title.duration.b": "langes Video",
  "anon.title.quota.a": "Du hast deine",
  "anon.title.quota.b": "kostenlose Zusammenfassung verbraucht",
  "anon.body.duration.prefix": "Dieses Video ist",
  "anon.body.duration.middle": "lang. Ohne Konto begrenzen wir kostenlose Zusammenfassungen auf",
  "anon.body.duration.suffix": " pro Video.",
  "anon.body.quota":
    "Du hast deine kostenlose Zusammenfassung bereits genutzt. Erstelle ein kostenloses Konto und du erhältst jeden Monat 2 Stunden Video — plus einen gespeicherten Verlauf jeder Zusammenfassung.",
  "anon.free.eyebrow": "Kostenloses Konto",
  "anon.free.title.a": "2 Stunden / Monat,",
  "anon.free.title.b": "aufs Haus",
  "anon.free.bullet.hours": "2 Stunden Video-Zusammenfassungen jeden Monat, keine Karte nötig",
  "anon.free.bullet.history": "Alle deine Zusammenfassungen gespeichert, nach Projekt sortiert",
  "anon.free.bullet.translate": "Übersetzen, exportieren und teilen in 12 Sprachen",
  "anon.cta.later": "Vielleicht später",
  "anon.cta.signup": "Kostenloses Konto erstellen",

  /* Manage-billing modal (paying users) */
  "billing.badge": "Tarif verwalten",
  "billing.title.a": "Dein",
  "billing.title.b": "Tarif",
  "billing.body.renews": "Verlängert sich automatisch am",
  "billing.body.canceling.prefix": "Dein Tarif bleibt aktiv bis",
  "billing.body.canceling.suffix": ". Danach wechselst du zu Free.",
  "billing.cancel.cta": "Abo kündigen",
  "billing.cancel.confirm": "Bist du sicher? Du behältst den Zugang bis zum Ende des Zeitraums.",
  "billing.cancel.confirm.yes": "Ja, zum Periodenende kündigen",
  "billing.cancel.confirm.no": "Tarif behalten",
  "billing.cancel.pending": "Wird gekündigt…",
  "billing.resume.cta": "Abo fortsetzen",
  "billing.resume.pending": "Wird fortgesetzt…",
  "billing.payment.cta": "Zahlungsmethode aktualisieren",
  "billing.plans.title": "Tarif wechseln",
  "billing.close": "Schließen",

  /* Upgrade success banner */
  "upgrade.success.title": "Tarif geändert",
  "upgrade.success.body.with_plan":
    "Willkommen bei {plan}. Neue monatliche Limits sind aktiv.",
  "upgrade.success.body.generic":
    "Dein neuer Tarif ist aktiv. Höhere monatliche Limits freigeschaltet.",
};
