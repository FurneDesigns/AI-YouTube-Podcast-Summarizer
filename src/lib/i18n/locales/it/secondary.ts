/**
 * IT — secondary strings.
 */
export const secondary: Record<string, string> = {
  /* Verify page */
  "verify.success.title.a": "Email",
  "verify.success.title.b": "confermata.",
  "verify.success.body.prefix": "Tutto pronto,",
  "verify.success.body.suffix":
    ". Le tue due ore gratis di riassunti sono attive.",
  "verify.error.invalid.title": "Quel link non è valido.",
  "verify.error.invalid.body":
    "Il link può essere scaduto (i link durano 7 giorni) o essere già stato usato. Accedi per fartene mandare uno nuovo.",
  "verify.error.unknown.title": "Non siamo riusciti a verificare quell'email.",
  "verify.error.unknown.body":
    "Questo account non esiste più o la sua email è cambiata. Prova ad accedere per ricaricare il link.",
  "verify.resend": "Rinvia conferma",
  "verify.resend.sending": "Invio in corso…",
  "verify.resend.sent": "Email inviata",
  "verify.signin_retry": "Accedi per riprovare",

  /* Welcome modal (post-signup) */
  "welcome.badge": "Benvenuto a bordo",
  "welcome.title.prefix": "Grazie,",
  "welcome.body":
    "Un ultimo passo. Ti abbiamo appena inviato una mail con un magic link — cliccalo per confermare il tuo indirizzo e sbloccare le tue due ore gratis di riassunti.",
  "welcome.didnt_get": "Non l'hai ricevuta?",
  "welcome.didnt_get.body":
    "Controlla lo spam o chiedici di rinviarla. I link durano 7 giorni.",
  "welcome.cta": "Capito",

  /* Verified modal */
  "verified.badge": "Tutto pronto",
  "verified.title.a": "Email",
  "verified.title.b": "confermata",
  "verified.body.prefix": "Tutto pronto,",
  "verified.body.suffix":
    ". Le tue due ore gratis di riassunti sono attive — incolla qualsiasi URL di YouTube e pensiamo noi al resto.",
  "verified.cta.try": "Prova un riassunto",
  "verified.cta.stay": "Resta qui",

  /* Locked dashboard */
  "locked.eyebrow": "Account in sospeso",
  "locked.title.prefix": "Un ultimo passo,",
  "locked.body":
    "La tua dashboard, l'utilizzo e la cronologia dei riassunti sono bloccati finché non confermi la tua email. Abbiamo inviato un magic link all'indirizzo qui sotto — cliccarlo sblocca tutto.",
  "locked.sent_to": "inviato a",
  "locked.note": "◦ Link valido 7 giorni · controlla lo spam se non lo trovi",
  "locked.steps.s1.title": "Apri la tua casella",
  "locked.steps.s1.body":
    "Abbiamo inviato il link all'indirizzo qui sotto. Controlla lo spam se non lo vedi.",
  "locked.steps.s2.title": "Clicca \"Conferma la mia email\"",
  "locked.steps.s2.body":
    "Apre il magic link nell'email e dimostra che possiedi l'indirizzo.",
  "locked.steps.s3.title": "Torna qui",
  "locked.steps.s3.body":
    "La dashboard, l'utilizzo e la cronologia si sbloccano automaticamente.",

  /* Verify banner (in dashboard before verification) */
  "verify_banner.title": "Email non ancora verificata",
  "verify_banner.body.prefix": "Abbiamo inviato un link di conferma a",
  "verify_banner.body.suffix": ". Cliccalo per sbloccare tutto.",

  /* Upgrade modal (rate limit) */
  "upgrade.badge": "Limite raggiunto",
  "upgrade.title.a": "È ora di",
  "upgrade.title.b": "salire di livello",
  "upgrade.body.prefix": "Hai usato il tuo",
  "upgrade.body.suffix": " disponibile. Fai upgrade per continuare a riassumere senza interruzioni.",
  "upgrade.cta.see": "Vedi i piani",
  "upgrade.cta.later": "Magari dopo",
  "upgrade.over.prefix": "Questo",
  "upgrade.over.middle": "video ti porterebbe a",
  "upgrade.over.suffix": "oltre il tuo piano.",
  "upgrade.plans.title": "Scegli un piano e continua",
  "upgrade.plan.upgrade": "Fai upgrade",
  "upgrade.plan.redirecting": "Reindirizzamento…",
  "upgrade.plan.current": "Piano attuale",
  "upgrade.plan.popular": "Popolare",
  "upgrade.plan.hours.starter": "10 h / mese",
  "upgrade.plan.hours.pro": "30 h / mese",
  "upgrade.plan.hours.business": "100 h / mese",

  /* Anonymous (pre-signup) gate modal */
  "anon.badge.duration": "Limite 45 min",
  "anon.badge.quota": "Riassunto gratuito usato",
  "anon.title.duration.a": "Attenzione — è un video",
  "anon.title.duration.b": "lungo",
  "anon.title.quota.a": "Hai usato il tuo",
  "anon.title.quota.b": "riassunto gratuito",
  "anon.body.duration.prefix": "Questo video è",
  "anon.body.duration.middle": "lungo. Senza un account limitiamo i riassunti gratuiti a",
  "anon.body.duration.suffix": " per video.",
  "anon.body.quota":
    "Hai già usato il tuo riassunto gratuito. Crea un account gratuito e avrai 2 ore di video al mese — più una cronologia salvata di ogni riassunto.",
  "anon.free.eyebrow": "Account gratuito",
  "anon.free.title.a": "2 ore / mese,",
  "anon.free.title.b": "offerte da noi",
  "anon.free.bullet.hours": "2 ore di riassunti video al mese, nessuna carta richiesta",
  "anon.free.bullet.history": "Tutti i tuoi riassunti salvati, organizzati per progetto",
  "anon.free.bullet.translate": "Traduci, esporta e condividi in 12 lingue",
  "anon.cta.later": "Magari dopo",
  "anon.cta.signup": "Crea account gratuito",

  /* Manage-billing modal (paying users) */
  "billing.badge": "Gestisci piano",
  "billing.title.a": "Il tuo",
  "billing.title.b": "piano",
  "billing.body.renews": "Si rinnova automaticamente il",
  "billing.body.canceling.prefix": "Il tuo piano resta attivo fino al",
  "billing.body.canceling.suffix": ". Dopo passerai al piano Free.",
  "billing.cancel.cta": "Annulla abbonamento",
  "billing.cancel.confirm": "Sei sicuro? Mantieni l'accesso fino a fine periodo.",
  "billing.cancel.confirm.yes": "Sì, annulla a fine periodo",
  "billing.cancel.confirm.no": "Mantieni il mio piano",
  "billing.cancel.pending": "Annullamento…",
  "billing.resume.cta": "Riprendi abbonamento",
  "billing.resume.pending": "Ripresa…",
  "billing.payment.cta": "Aggiorna metodo di pagamento",
  "billing.plans.title": "Cambia piano",
  "billing.close": "Chiudi",

  /* Upgrade success banner */
  "upgrade.success.title": "Piano aggiornato",
  "upgrade.success.body.with_plan":
    "Benvenuto in {plan}. I nuovi limiti mensili sono attivi.",
  "upgrade.success.body.generic":
    "Il tuo nuovo piano è attivo. Limiti mensili più alti sbloccati.",
};
