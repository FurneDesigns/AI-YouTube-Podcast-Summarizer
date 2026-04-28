/**
 * NL — legal strings.
 */
export const legal: Record<string, string> = {
  /* ====================== /contact ====================== */
  "contact.eyebrow": "Contacteer",
  "contact.number": "C · 01",
  "contact.title.a": "Zeg",
  "contact.title.b": "hallo",
  "contact.title.c": ". Wij lezen alles.",
  "contact.subtitle":
    "Of het nu een bug, een functie-idee, een partnerschap of gewoon een vriendelijke opmerking is: hieronder vindt u de snelkoppeling van uw inbox naar inbox.",

  "contact.channels.label": "Kanalen",
  "contact.channel.email": "E-mail",
  "contact.channel.twitter": "X / Twitter",
  "contact.channel.github": "GitHub",
  "contact.channel.status": "Status",
  "contact.channel.status.value": "Alle systemen normaal",

  "contact.hours.title": "Kantooruren",
  "contact.hours.body":
    "We zijn een klein team in Europa. Reacties zijn doorgaans binnen een werkdag terug, vaak sneller.",
  "contact.hours.window": "Ma–Vr · 09:00–18:00 CET",

  /* Form */
  "contact.form.topic": "Onderwerp",
  "contact.form.topic.general": "Algemeen",
  "contact.form.topic.sales": "Verkoop / prijsstelling",
  "contact.form.topic.bug": "Bugrapport",
  "contact.form.topic.feature": "Functieverzoek",
  "contact.form.topic.press": "Druk op",
  "contact.form.field.name": "Naam",
  "contact.form.field.email": "E-mail",
  "contact.form.field.message": "Bericht",
  "contact.form.placeholder.name": "Ada Lovelace",
  "contact.form.placeholder.email": "ada@voorbeeld.com",
  "contact.form.placeholder.message":
    "Vertel ons wat je aan het bouwen bent, wat er kapot is gegaan of wat je zou willen dat Hubly kon doen...",
  "contact.form.reply_within": "◦ Wij antwoorden binnen 24 uur",
  "contact.form.cta": "Bericht verzenden",
  "contact.form.cta.sending": "Verzenden…",

  "contact.success.title": "Bericht verzonden.",
  "contact.success.body":
    "Bedankt {naam}. We hebben uw bericht ontvangen en zullen binnen één werkdag op {email} reageren.",
  "contact.success.cta": "Stuur er nog een",

  "contact.error.send": "Kan het bericht niet verzenden. Probeer het opnieuw of e-mail rechtstreeks hello@hubly.app.",

  /* ====================== /privacy ====================== */
  "privacy.eyebrow": "Privacy",
  "privacy.number": "L · 01",
  "privacy.title.a": "Uw gegevens, binnen",
  "privacy.title.b": "gewoon Engels.",
  "privacy.subtitle":
    "Geen duistere patronen, geen verrassende gegevensuitwisseling, geen tracking die verder gaat dan wat we nodig hebben om de lichten aan te houden.",
  "privacy.updated": "27-04-2026",

  "privacy.intro":
    "In dit beleid wordt uitgelegd welke gegevens Hubly verzamelt wanneer u onze AI YouTube & Podcast Summarizer gebruikt, waarom we deze verzamelen, waar deze zich bevindt en hoe u ons kunt vragen deze te verwijderen. Als iets hieronder onduidelijk is, kunt u een e-mail sturen naar {emailLink}, waarna iemand zal antwoorden.",

  "privacy.h.collect": "Wat we verzamelen",
  "privacy.collect.account":
    "Accountgegevens: e-mailadres, gehasht wachtwoord (of Magic-Link-token), weergavenaam. Wordt gebruikt om u te authenticeren.",
  "privacy.collect.usage":
    "Gebruiksgegevens: verwerkte minuten video, gekoppeld aan uw account. Wordt gebruikt om planlimieten af ​​te dwingen en correct te factureren.",
  "privacy.collect.summaries":
    "Opgeslagen samenvattingen: alleen de samenvattingen die u expliciet opslaat. Afschriften worden in het geheugen verwerkt en blijven niet bewaard, tenzij u ze opslaat.",
  "privacy.collect.logs":
    "Operationele logs – verzoekstatus, foutcodes, geanonimiseerde timinggegevens. 30 dagen bewaard voor foutopsporing.",

  "privacy.h.dont_collect": "Wat we niet verzamelen",
  "privacy.dont.tracking": "We volgen u niet via internet.",
  "privacy.dont.sell": "Wij verkopen uw gegevens nooit.",
  "privacy.dont.transcripts":
    "We slaan niet het onbewerkte transcript op van elke video die je samenvat.",
  "privacy.dont.train": "We trainen geen modellen op basis van uw opgeslagen samenvattingen.",

  "privacy.h.where": "Waar de gegevens leven",
  "privacy.where.body":
    "Hubly draait op Vercel en maakt gebruik van een beheerde Postgres-database (regio's in Europa en Noord-Amerika). Stripe verwerkt factuurgegevens; wij zien nooit uw volledige kaartnummer. AI-inferentie wordt uitgevoerd via de OpenAI API volgens het gegevensgebruiksbeleid van OpenAI.",

  "privacy.h.rights": "Jouw rechten",
  "privacy.rights.body":
    "U kunt op elk gewenst moment een kopie van al uw gegevens opvragen, eventuele fouten corrigeren of ons vragen uw account te verwijderen. Stuur een e-mail naar {emailLink} en we ondernemen binnen 30 dagen actie. Als u zich in de EU/VK bevindt, heeft u AVG-rechten; als u zich in Californië bevindt, zijn CCPA-rechten van toepassing.",

  "privacy.h.cookies": "Koekjes",
  "privacy.cookies.body":
    "We gebruiken een klein aantal first-party cookies voor authenticatie en het onthouden van uw taalvoorkeur. Wij gebruiken geen advertentiecookies van derden.",

  "privacy.h.changes": "Wijzigingen in dit beleid",
  "privacy.changes.body":
    "Wanneer we materiële wijzigingen aanbrengen, zullen we de datum bovenaan deze pagina vermelden en accounthouders een e-mail sturen. Oudere versies worden op verzoek bewaard.",

  "privacy.quote":
    "Privacy bij Hubly is een productprincipe, geen selectievakje.",

  /* ====================== /terms ====================== */
  "terms.eyebrow": "Voorwaarden",
  "terms.number": "L · 02",
  "terms.title.a": "De",
  "terms.title.b": "korte versie.",
  "terms.title.c": "Wees uitstekend.",
  "terms.subtitle":
    "Door Hubly te gebruiken, gaat u akkoord met deze voorwaarden. Ze komen doelbewust tekort. Het juridische team kreeg hun deel, maar we hielden het leesbaar.",
  "terms.updated": "27-04-2026",

  "terms.h.service": "1. De dienst",
  "terms.service.body":
    "Hubly (“wij”, “ons”) biedt een AI-samenvattingsservice voor YouTube en podcasts die beschikbaar is op {siteLink}. We kunnen functies op elk moment verbeteren, wijzigen of stopzetten, en zullen u binnen een redelijke termijn op de hoogte stellen wanneer we alles verwijderen dat u actief gebruikt.",

  "terms.h.account": "2. Uw account",
  "terms.account.body":
    "U bent verantwoordelijk voor het veilig houden van uw inloggegevens en voor alle activiteiten onder uw account. Vertel het ons op {emailLink} als u een compromis vermoedt.",

  "terms.h.use": "3. Acceptabel gebruik",
  "terms.use.b1":
    "Gebruik Hubly niet om auteursrechten te schenden, anderen lastig te vallen of inhoud te verwerken waarvoor u geen recht heeft.",
  "terms.use.b2":
    "Probeer de abonnementslimieten niet te omzeilen of de service te schrappen.",
  "terms.use.b3":
    "Probeer de AI-pijplijn niet te reverse-engineeren om deze opnieuw te distribueren als een kloonproduct.",
  "terms.use.body":
    "We kunnen accounts opschorten die deze regels schenden.",

  "terms.h.billing": "4. Facturering",
  "terms.billing.b1":
    "Gratis abonnement: gratis, met een maximale videoduur van in totaal 2 uur.",
  "terms.billing.b2":
    "Betaalde abonnementen worden maandelijks verlengd. Je kunt op elk moment opzeggen; de toegang loopt door tot het einde van de huidige periode.",
  "terms.billing.b3":
    "We brengen niet automatisch kosten in rekening als uw verbruik het abonnement overschrijdt; wij vragen het eerst.",
  "terms.billing.b4":
    "EU-klanten worden gefactureerd in euro's; Waar van toepassing wordt BTW toegevoegd.",

  "terms.h.refunds": "5. Terugbetalingen",
  "terms.refunds.body":
    "Stuur binnen 14 dagen na een betaald abonnement een e-mail naar {emailLink} voor een volledige terugbetaling. U hoeft dit niet te rechtvaardigen. Daarna betalen we de huidige periode niet meer terug, maar bij annulering worden toekomstige kosten stopgezet.",

  "terms.h.ip": "6. Inhoud en IP",
  "terms.ip.body":
    "U behoudt de volledige eigendom van de video's waarnaar u ons verwijst en de samenvattingen die wij voor u maken. Wij behouden het eigendom van het Hubly-product, het merk en de code.",

  "terms.h.warranty": "7. Garantie & aansprakelijkheid",
  "terms.warranty.body":
    "Hubly wordt geleverd “zoals het is”. De AI-samenvatting is een modeluitvoer en kan fouten bevatten. Gebruik deze niet als enige bron voor juridische, medische of veiligheidskritieke beslissingen. Onze totale aansprakelijkheid voor eventuele claims is beperkt tot het bedrag dat u ons in de voorgaande 12 maanden heeft betaald.",

  "terms.h.termination": "8. Beëindiging",
  "terms.termination.body":
    "U kunt uw account op elk gewenst moment verwijderen via de instellingen of door ons een e-mail te sturen. We kunnen accounts beëindigen die deze voorwaarden schenden; we laten u weten waarom en geven u de kans om eerst uw samenvattingen te exporteren.",

  "terms.h.law": "9. Toepasselijk recht",
  "terms.law.body":
    "Op deze voorwaarden is het Spaanse recht van toepassing. Geschillen zijn onderworpen aan de rechtbanken van Barcelona, ​​tenzij de lokale consumentenwetgeving u sterkere rechten geeft.",

  "terms.h.contact": "10. Contactpersoon",
  "terms.contact.body":
    "Vragen over deze voorwaarden? Schrijf naar {emailLink}.",

  "terms.tldr":
    "TL;DR — wees een goede burger, betaal als je betaalde functies gebruikt, en we zullen alles doen wat redelijkerwijs mogelijk is om Hubly geweldig te houden.",

  /* Shared */
  "legal.last_updated": "Laatst bijgewerkt",
};
