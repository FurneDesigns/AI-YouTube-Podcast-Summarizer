/**
 * IT — faqs strings.
 */
export const faqs: Record<string, string> = {
  /* Hero */
  "faqs.eyebrow": "Domande frequenti",
  "faqs.number": "F · 01",
  "faqs.title.a": "Ogni domanda,",
  "faqs.title.b": "rispose",
  "faqs.title.c": ".",
  "faqs.subtitle":
    "Cosa fa Hubly, quanto costa, cosa succede ai tuoi dati e come l'hub AI si inserisce nel tuo flusso di lavoro. Breve, diretto, senza fronzoli di marketing.",
  "faqs.search.placeholder": "Cerca nelle domande frequenti...",
  "faqs.search.hint": "Premere · per mettere a fuoco",
  "faqs.empty": "Nessuna domanda corrisponde ancora a quella ricerca: prova con meno parole.",

  /* Category labels (also used by the side jump-nav) */
  "faqs.cat.general": "Generale",
  "faqs.cat.tools": "Strumenti e funzionalità",
  "faqs.cat.pricing": "Prezzi e fatturazione",
  "faqs.cat.account": "Conto e dati",
  "faqs.cat.languages": "Lingue e traduzione",
  "faqs.cat.limits": "Limiti e prestazioni",

  /* General */
  "faqs.general.q1": "Cos'è Hubly?",
  "faqs.general.a1":
    "Hubly è un hub di strumenti AI di primo livello editoriale. Uno spazio di lavoro, un piano e una raccolta crescente di strumenti AI per riassumere video e podcast, trascrivere audio, generare note, schemi, punti chiave, riepiloghi di ricerca, scrivere bozze e creare immagini.",
  "faqs.general.q2": "Per chi è?",
  "faqs.general.a2":
    "Persone curiose che consumano contenuti di lunga durata e li desiderano strutturati: creatori, ricercatori, studenti, product manager, podcaster e scrittori. Se passi ore a guardare video, leggere PDF o prendere appunti, Hubly comprime il lavoro in pochi minuti.",
  "faqs.general.q3": "Devo installare qualcosa?",
  "faqs.general.a3":
    "No. Hubly viene eseguito nel browser: nessuna estensione, nessuna app desktop, nessuna chiave API. Apri uno strumento, incolla il tuo input, ottieni un output strutturato.",
  "faqs.general.q4": "Esiste un livello gratuito?",
  "faqs.general.a4":
    "SÌ. I visitatori anonimi ricevono un video gratuito di 45 minuti per provare il riepilogo di YouTube senza registrarsi. Gli account gratuiti aggiungono un limite massimo di 2 ore di minuti video più token e immagini per il resto del toolkit.",
  "faqs.general.q5": "Perché si chiama Hubly?",
  "faqs.general.a5":
    "Perché è un hub: tutti gli strumenti di intelligenza artificiale che altrimenti spargeresti in cinque schede risiedono qui, sullo stesso piano, nello stesso spazio di lavoro, con la stessa cronologia di utilizzo.",

  /* Tools & features */
  "faqs.tools.q1": "Quali strumenti sono attivi oggi?",
  "faqs.tools.a1":
    "Il riepilogo video di YouTube è completamente attivo: incolla qualsiasi URL pubblico di YouTube e ottieni un riepilogo editoriale strutturato con capitoli, citazioni, concetti chiave, azioni, domande frequenti, definizioni, conclusioni e parole chiave. Traduci in oltre 12 lingue ed esporta sottotitoli SRT/VTT/TXT.",
  "faqs.tools.q2": "E gli altri strumenti?",
  "faqs.tools.a2":
    "Il generatore di trascrizioni, i riepiloghi di testo e PDF, le note AI, l'estrattore di punti chiave, il generatore di profili di contenuto, lo strumento di riepilogo della ricerca, l'assistente di scrittura AI e il generatore di contenuti multimediali AI verranno progressivamente distribuiti. Ogni strumento ha una pagina di destinazione con un'iscrizione alla lista d'attesa.",
  "faqs.tools.q3": "Cosa include il riepilogo di YouTube?",
  "faqs.tools.a3":
    "Riepiloghi brevi e dettagliati, punti salienti, capitoli con timestamp, citazioni importanti (con relatore quando rilevato), azioni, argomenti, domande frequenti, sequenza temporale, concetti chiave, definizioni, conclusioni e parole chiave.",
  "faqs.tools.q4": "Posso salvare i miei riepiloghi?",
  "faqs.tools.a4":
    "Sì: i riepiloghi salvati sono visibili nella tua dashboard con la trascrizione segmentata completa e le eventuali traduzioni generate. I nuovi riepiloghi vengono visualizzati nella cronologia senza aggiornare la pagina.",
  "faqs.tools.q5": "Posso esportare il riepilogo?",
  "faqs.tools.a5":
    "SÌ. Copia qualsiasi singola sezione come Markdown, scarica il documento completo o esporta la trascrizione come sottotitoli SRT, VTT o TXT. L'esportazione di PDF e Notion è sulla tabella di marcia.",
  "faqs.tools.q6": "Hubly supporta i podcast?",
  "faqs.tools.a6":
    "Qualsiasi podcast ospitato su YouTube funziona oggi. Il generatore di trascrizioni autonomo (disponibile a breve) accetterà caricamenti audio diretti.",

  /* Pricing & billing */
  "faqs.pricing.q1": "Come funzionano i prezzi?",
  "faqs.pricing.a1":
    "Ogni piano include ogni strumento. Ciò che è in scala è il volume, misurato su tre metri: minuti video (strumenti video + audio), token (testo + strumenti di conoscenza) e immagini (il generatore multimediale).",
  "faqs.pricing.q2": "Quanto costano i piani?",
  "faqs.pricing.a2":
    "Gratuito 0€ con limite di durata di 2 ore. Starter € 9/mese con 10 ore di video più token e immagini. Pro €19/mese con 30 ore: il piano consigliato. Business €49/mese con 100 ore.",
  "faqs.pricing.q3": "Posso annullare in qualsiasi momento?",
  "faqs.pricing.a3":
    "Sì: annulla dal pulsante Gestisci piano della dashboard. Mantieni l'accesso fino alla fine del periodo di fatturazione corrente; non conserviamo nulla quando te ne vai.",
  "faqs.pricing.q4": "Esiste una politica di rimborso?",
  "faqs.pricing.a4":
    "Se qualcosa è rotto o non hai potuto utilizzare ciò che hai pagato, scrivi a hello@hubly.app entro 14 giorni e ti rimborseremo. Preferiamo rimborsare un cliente in buona fede piuttosto che discutere.",
  "faqs.pricing.q5": "Le tasse sono incluse?",
  "faqs.pricing.a5":
    "Stripe gestisce le tasse. I clienti dell'UE visualizzano l'IVA corretta per il loro Paese al momento del pagamento; i clienti extra UE vedono il prezzo indicato.",
  "faqs.pricing.q6": "Offrite prezzi per team o aziendali?",
  "faqs.pricing.a6":
    "Il piano aziendale copre la maggior parte dei team. Per volumi maggiori, integrazioni personalizzate o fatturazione fatturata, scrivi a hello@hubly.app.",

  /* Account & data */
  "faqs.account.q1": "Ho bisogno di un account per provare Hubly?",
  "faqs.account.a1":
    "No. Il primo video (fino a 45 minuti) è gratuito senza account. Iscriviti per salvare riepiloghi, tradurli e utilizzare il resto del toolkit.",
  "faqs.account.q2": "Come mi iscrivo?",
  "faqs.account.a2":
    "E-mail e password: nessun SSO, nessun tracciamento di terze parti. Conferma tramite il link magico che ti inviamo e sei dentro.",
  "faqs.account.q3": "Dove vengono archiviati i miei dati?",
  "faqs.account.a3":
    "Le trascrizioni vengono elaborate in memoria per impostazione predefinita: non le conserviamo. Quando scegli di salvare un riepilogo, persistiamo l'output strutturato, la trascrizione segmentata e tutte le traduzioni generate, in un database Postgres ospitato nell'UE.",
  "faqs.account.q4": "Posso eliminare il mio account?",
  "faqs.account.a4":
    "Sì, dalla dashboard o inviando un'e-mail a hello@hubly.app. L'eliminazione del tuo account rimuove ogni riepilogo, trascrizione, traduzione e record di fatturazione salvati che conserviamo per te.",
  "faqs.account.q5": "Addestrate modelli di intelligenza artificiale sui miei contenuti?",
  "faqs.account.a5":
    "No. Non addestriamo alcun modello sugli input degli utenti o sui riepiloghi salvati. Le chiamate AI sono stateless: vanno al modello e ritornano.",

  /* Languages & translation */
  "faqs.lang.q1": "Quali lingue dell'interfaccia utente sono supportate?",
  "faqs.lang.a1":
    "Inglese e spagnolo oggi. L'interfaccia si trova sotto /en e /es con il corretto hreflang in modo che Google indicizzi ciascuna lingua su un URL distinto.",
  "faqs.lang.q2": "In quali lingue posso tradurre i riassunti?",
  "faqs.lang.a2":
    "Dodici e oltre: inglese, spagnolo, francese, tedesco, italiano, portoghese, giapponese, coreano, cinese, russo, arabo e hindi. La traduzione è su richiesta da qualsiasi riepilogo salvato.",
  "faqs.lang.q3": "La traduzione è accurata?",
  "faqs.lang.a3":
    "Traduciamo l'output strutturato e la trascrizione completa con un modello AI di frontiera. La qualità è di livello professionale per le principali lingue; per le coppie di nicchia una revisione umana può comunque essere d'aiuto.",
  "faqs.lang.q4": "Le traduzioni hanno costi aggiuntivi?",
  "faqs.lang.a4":
    "No, le traduzioni nascono dallo stesso piano. Ogni lingua tradotta viene memorizzata nella cache del riepilogo salvato in modo da non pagare (in token) due volte per la stessa lingua.",

  /* Limits & performance */
  "faqs.limits.q1": "Quali video sono supportati?",
  "faqs.limits.a1":
    "Qualsiasi video pubblico di YouTube: guarda, youtube.be, cortometraggi e moduli incorporati. I sottotitoli aiutano (funzionano anche quelli generati automaticamente), ma se sono disabilitati trascriviamo l'audio con Whisper.",
  "faqs.limits.q2": "Quanto possono durare i video?",
  "faqs.limits.a2":
    "Elaboriamo regolarmente podcast di 2 ore. I video lunghi vengono suddivisi in blocchi, riepilogati progressivamente e uniti. Il limite pratico corrisponde ai minuti mensili del tuo piano.",
  "faqs.limits.q3": "Perché non posso riassumere questo video?",
  "faqs.limits.a3":
    "I motivi più comuni sono: un errore di battitura nell'URL, un video privato/con limiti di età, sottotitoli disabilitati dall'utente che ha caricato il video o un temporaneo intoppo dell'IA. Riprova: se continua a fallire, scrivici.",
  "faqs.limits.q4": "Quanto è veloce?",
  "faqs.limits.a4":
    "La maggior parte dei podcast di 2 ore vengono realizzati in meno di un minuto. Le risposte vengono trasmesse man mano che vengono generate, così puoi iniziare a leggere immediatamente.",
  "faqs.limits.q5": "Cosa succede quando raggiungo il limite del mio piano?",
  "faqs.limits.a5":
    "L'utilizzo viene controllato prima di qualsiasi chiamata AI, quindi non ti verrà mai addebitato alcun costo per una richiesta che non hai potuto completare. Ti chiederemo di eseguire l'upgrade o di attendere il successivo ripristino della fatturazione.",
  "faqs.limits.q6": "Hubly è disponibile in tutto il mondo?",
  "faqs.limits.a6": "Sì, ovunque tu possa raggiungere hubly.app, puoi usarlo.",

  /* CTA at the bottom */
  "faqs.cta.eyebrow": "Ancora curioso",
  "faqs.cta.title.a": "Non ho trovato il tuo",
  "faqs.cta.title.b": "rispondere?",
  "faqs.cta.body":
    "Rispondiamo ad ogni email entro un giorno lavorativo. Raccontaci cosa stai cercando di fare e ti aiuteremo.",
  "faqs.cta.contact": "Contattaci",
  "faqs.cta.docs": "Leggi la guida",
};
