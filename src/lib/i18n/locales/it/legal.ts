/**
 * IT — legal strings.
 */
export const legal: Record<string, string> = {
  /* ====================== /contact ====================== */
  "contact.eyebrow": "Contatto",
  "contact.number": "C·01",
  "contact.title.a": "Dillo",
  "contact.title.b": "ciao",
  "contact.title.c": ". Leggiamo tutto.",
  "contact.subtitle":
    "Che si tratti di un bug, di un'idea per una funzionalità, di una partnership o semplicemente di una nota gentile, il collegamento da casella di posta a casella di posta è riportato di seguito.",

  "contact.channels.label": "Canali",
  "contact.channel.email": "E-mail",
  "contact.channel.twitter": "X/Twitter",
  "contact.channel.github": "GitHub",
  "contact.channel.status": "Stato",
  "contact.channel.status.value": "Tutti i sistemi normali",

  "contact.hours.title": "Orari d'ufficio",
  "contact.hours.body":
    "Siamo una piccola squadra in Europa. Le risposte arrivano generalmente entro un giorno lavorativo, spesso più velocemente.",
  "contact.hours.window": "Lun-ven · 09:00-18:00 CET",

  /* Form */
  "contact.form.topic": "Argomento",
  "contact.form.topic.general": "Generale",
  "contact.form.topic.sales": "Vendite/prezzi",
  "contact.form.topic.bug": "Segnalazione di bug",
  "contact.form.topic.feature": "Richiesta di funzionalità",
  "contact.form.topic.press": "Premere",
  "contact.form.field.name": "Nome",
  "contact.form.field.email": "E-mail",
  "contact.form.field.message": "Messaggio",
  "contact.form.placeholder.name": "Ada Lovelace",
  "contact.form.placeholder.email": "ada@esempio.com",
  "contact.form.placeholder.message":
    "Raccontaci cosa stai costruendo, cosa si è rotto o cosa vorresti che Hubly potesse fare...",
  "contact.form.reply_within": "◦ Rispondiamo entro 24 ore",
  "contact.form.cta": "Invia messaggio",
  "contact.form.cta.sending": "Invio…",

  "contact.success.title": "Messaggio inviato.",
  "contact.success.body":
    "Grazie {nome}. Abbiamo ricevuto il tuo messaggio e risponderemo a {email} entro un giorno lavorativo.",
  "contact.success.cta": "Mandane un altro",

  "contact.error.send": "Impossibile inviare il messaggio. Riprova o invia direttamente un'e-mail a hello@hubly.app.",

  /* ====================== /privacy ====================== */
  "privacy.eyebrow": "Privacy",
  "privacy.number": "L · 01",
  "privacy.title.a": "I tuoi dati, in",
  "privacy.title.b": "inglese semplice.",
  "privacy.subtitle":
    "Nessuno schema oscuro, nessuna condivisione di dati a sorpresa, nessun tracciamento oltre ciò di cui abbiamo bisogno per tenere le luci accese.",
  "privacy.updated": "2026-04-27",

  "privacy.intro":
    "Questa politica spiega quali dati raccoglie Hubly quando usi il nostro AI YouTube & Podcast Summarizer, perché li raccogliamo, dove risiedono e come chiederci di eliminarli. Se qualcosa di seguito non è chiaro, invia un'e-mail a {emailLink} e un essere umano ti risponderà.",

  "privacy.h.collect": "Cosa raccogliamo",
  "privacy.collect.account":
    "Dati dell'account: e-mail, password con hash (o token magic-link), nome visualizzato. Utilizzato per autenticarti.",
  "privacy.collect.usage":
    "Dati di utilizzo: minuti di video elaborati, legati al tuo account. Utilizzato per applicare i limiti del piano e fatturare correttamente.",
  "privacy.collect.summaries":
    "Riepiloghi salvati: solo i riepiloghi salvati esplicitamente. Le trascrizioni vengono elaborate in memoria e non vengono rese persistenti a meno che non vengano salvate.",
  "privacy.collect.logs":
    "Registri operativi: stato della richiesta, codici di errore, dati temporali anonimizzati. Conservato per 30 giorni per il debug.",

  "privacy.h.dont_collect": "Ciò che non raccogliamo",
  "privacy.dont.tracking": "Non ti tracciamo sul Web.",
  "privacy.dont.sell": "Non vendiamo i tuoi dati, mai.",
  "privacy.dont.transcripts":
    "Non memorizziamo la trascrizione grezza di ogni video che riassumi.",
  "privacy.dont.train": "Non addestriamo i modelli sui riepiloghi salvati.",

  "privacy.h.where": "Dove vivono i dati",
  "privacy.where.body":
    "Hubly funziona su Vercel e utilizza un database Postgres gestito (regioni in Europa e Nord America). Stripe gestisce i dati di fatturazione; non vediamo mai il numero completo della tua carta. L'inferenza dell'intelligenza artificiale viene eseguita tramite l'API OpenAI secondo la politica di utilizzo dei dati di OpenAI.",

  "privacy.h.rights": "I tuoi diritti",
  "privacy.rights.body":
    "Puoi richiedere una copia di tutti i tuoi dati, correggere eventuali errori o chiederci di eliminare il tuo account in qualsiasi momento. Invia un'email a {emailLink} e agiremo entro 30 giorni. Se risiedi nell'UE/Regno Unito, hai i diritti GDPR; se ti trovi in ​​California, si applicano i diritti CCPA.",

  "privacy.h.cookies": "Biscotti",
  "privacy.cookies.body":
    "Utilizziamo un numero limitato di cookie proprietari per l'autenticazione e per ricordare la tua preferenza di lingua. Non utilizziamo cookie pubblicitari di terze parti.",

  "privacy.h.changes": "Modifiche a questa politica",
  "privacy.changes.body":
    "Quando apportiamo modifiche sostanziali, incrementeremo la data nella parte superiore di questa pagina e indicheremo i titolari degli account e-mail. Le versioni precedenti vengono conservate su richiesta.",

  "privacy.quote":
    "La privacy in Hubly è un principio del prodotto, non una casella di controllo.",

  /* ====================== /terms ====================== */
  "terms.eyebrow": "Termini",
  "terms.number": "L·02",
  "terms.title.a": "Il",
  "terms.title.b": "versione breve.",
  "terms.title.c": "Sii eccellente.",
  "terms.subtitle":
    "Utilizzando Hubly accetti questi termini. Sono a corto di scopo. Il team legale ha avuto la sua parte, ma noi l'abbiamo mantenuta leggibile.",
  "terms.updated": "2026-04-27",

  "terms.h.service": "1. Il servizio",
  "terms.service.body":
    "Hubly (\"noi\", \"noi\") fornisce un servizio di riepilogo AI YouTube e Podcast disponibile su {siteLink}. Potremmo migliorare, modificare o interrompere le funzionalità in qualsiasi momento e forniremo un preavviso ragionevole quando rimuoveremo qualsiasi cosa utilizzi attivamente.",

  "terms.h.account": "2. Il tuo conto",
  "terms.account.body":
    "Sei responsabile della sicurezza delle tue credenziali e di qualsiasi attività svolta nel tuo account. Segnalacelo a {emailLink} se sospetti una compromissione.",

  "terms.h.use": "3. Uso accettabile",
  "terms.use.b1":
    "Non utilizzare Hubly per violare il copyright, molestare altri o elaborare contenuti a cui non hai il diritto di accedere.",
  "terms.use.b2":
    "Non cercare di aggirare i limiti del piano o di eliminare il servizio.",
  "terms.use.b3":
    "Non tentare di decodificare la pipeline dell'intelligenza artificiale per ridistribuirla come prodotto clone.",
  "terms.use.body":
    "Possiamo sospendere gli account che violano queste regole.",

  "terms.h.billing": "4. Fatturazione",
  "terms.billing.b1":
    "Piano gratuito: nessun costo, limitato a 2 ore di durata video totale.",
  "terms.billing.b2":
    "I piani a pagamento si rinnovano mensilmente. Puoi annullare in qualsiasi momento: l'accesso continua fino alla fine del periodo corrente.",
  "terms.billing.b3":
    "Non effettuiamo addebiti automatici se l'utilizzo supera il piano; chiediamo prima.",
  "terms.billing.b4":
    "I clienti dell'UE vengono fatturati in euro; L'IVA viene aggiunta ove applicabile.",

  "terms.h.refunds": "5. Rimborsi",
  "terms.refunds.body":
    "Entro 14 giorni dall'abbonamento a pagamento, invia un'e-mail a {emailLink} per un rimborso completo, senza bisogno di giustificarlo. Successivamente non rimborsiamo il periodo corrente ma la cancellazione interrompe gli addebiti futuri.",

  "terms.h.ip": "6. Contenuto e proprietà intellettuale",
  "terms.ip.body":
    "Mantieni la piena proprietà dei video che ci indichi e dei riepiloghi che generiamo per te. Manteniamo la proprietà del prodotto, del marchio e del codice Hubly.",

  "terms.h.warranty": "7. Garanzia e responsabilità",
  "terms.warranty.body":
    "Hubly viene fornito \"così com'è\". Il riepilogo AI è un output del modello e potrebbe contenere errori: non utilizzarlo come unica fonte per decisioni legali, mediche o critiche per la sicurezza. La nostra responsabilità totale per qualsiasi reclamo è limitata all'importo pagato nei 12 mesi precedenti.",

  "terms.h.termination": "8. Risoluzione",
  "terms.termination.body":
    "Puoi eliminare il tuo account in qualsiasi momento dalle impostazioni o inviandoci un'e-mail. Possiamo chiudere gli account che violano questi termini; ti faremo sapere il motivo e ti daremo prima la possibilità di esportare i tuoi riepiloghi.",

  "terms.h.law": "9. Legge applicabile",
  "terms.law.body":
    "Questi termini sono regolati dalle leggi della Spagna. Le controversie sono soggette ai tribunali di Barcellona, ​​a meno che la legge locale sui consumatori non ti conferisca diritti più forti.",

  "terms.h.contact": "10. Contatto",
  "terms.contact.body":
    "Domande su questi termini? Scrivi a {emailLink}.",

  "terms.tldr":
    "TL;DR: sii un buon cittadino, paga se utilizzi funzionalità a pagamento e faremo tutto il possibile per mantenere Hubly eccezionale.",

  /* Shared */
  "legal.last_updated": "Ultimo aggiornamento",
};
