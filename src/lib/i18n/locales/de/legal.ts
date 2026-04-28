/**
 * DE — legal strings.
 */
export const legal: Record<string, string> = {
  /* ====================== /contact ====================== */
  "contact.eyebrow": "Kontakt",
  "contact.number": "C · 01",
  "contact.title.a": "Sag mal",
  "contact.title.b": "Hallo",
  "contact.title.c": ". Wir lesen alles.",
  "contact.subtitle":
    "Ob es sich um einen Fehler, eine Feature-Idee, eine Partnerschaft oder einfach nur um eine nette Nachricht handelt – Ihre Verknüpfung von Posteingang zu Posteingang finden Sie unten.",

  "contact.channels.label": "Kanäle",
  "contact.channel.email": "E-Mail",
  "contact.channel.twitter": "X / Twitter",
  "contact.channel.github": "GitHub",
  "contact.channel.status": "Status",
  "contact.channel.status.value": "Alle Systeme normal",

  "contact.hours.title": "Bürozeiten",
  "contact.hours.body":
    "Wir sind ein kleines Team in Europa. Antworten erhalten Sie in der Regel innerhalb eines Arbeitstages, oft auch schneller.",
  "contact.hours.window": "Mo–Fr · 09:00–18:00 Uhr MEZ",

  /* Form */
  "contact.form.topic": "Thema",
  "contact.form.topic.general": "Allgemein",
  "contact.form.topic.sales": "Verkauf / Preisgestaltung",
  "contact.form.topic.bug": "Fehlerbericht",
  "contact.form.topic.feature": "Funktionsanfrage",
  "contact.form.topic.press": "Drücken Sie",
  "contact.form.field.name": "Name",
  "contact.form.field.email": "E-Mail",
  "contact.form.field.message": "Nachricht",
  "contact.form.placeholder.name": "Ada Lovelace",
  "contact.form.placeholder.email": "ada@example.com",
  "contact.form.placeholder.message":
    "Sagen Sie uns, was Sie bauen, was kaputt gegangen ist oder was Hubly Ihrer Meinung nach tun könnte …",
  "contact.form.reply_within": "◦ Wir antworten innerhalb von 24 Stunden",
  "contact.form.cta": "Nachricht senden",
  "contact.form.cta.sending": "Senden…",

  "contact.success.title": "Nachricht gesendet.",
  "contact.success.body":
    "Danke {Name}. Wir haben Ihre Nachricht erhalten und werden innerhalb eines Arbeitstages auf {email} antworten.",
  "contact.success.cta": "Schicken Sie noch einen",

  "contact.error.send": "Die Nachricht konnte nicht gesendet werden. Versuchen Sie es erneut oder senden Sie direkt eine E-Mail an hello@hubly.app.",

  /* ====================== /privacy ====================== */
  "privacy.eyebrow": "Privatsphäre",
  "privacy.number": "L · 01",
  "privacy.title.a": "Ihre Daten, in",
  "privacy.title.b": "einfaches Englisch.",
  "privacy.subtitle":
    "Keine dunklen Muster, kein überraschender Datenaustausch, keine Nachverfolgung, die über das hinausgeht, was wir brauchen, um die Lichter am Laufen zu halten.",
  "privacy.updated": "27.04.2026",

  "privacy.intro":
    "In dieser Richtlinie wird erläutert, welche Daten Hubly erfasst, wenn Sie unseren AI YouTube & Podcast Summarizer nutzen, warum wir sie erfassen, wo sie gespeichert sind und wie Sie uns auffordern können, sie zu löschen. Wenn unten etwas unklar ist, senden Sie eine E-Mail an {emailLink} und ein Mitarbeiter wird Ihnen antworten.",

  "privacy.h.collect": "Was wir sammeln",
  "privacy.collect.account":
    "Kontodaten – E-Mail, gehashtes Passwort (oder Magic-Link-Token), Anzeigename. Wird verwendet, um Sie zu authentifizieren.",
  "privacy.collect.usage":
    "Nutzungsdaten – verarbeitete Videominuten, verknüpft mit Ihrem Konto. Wird verwendet, um Plangrenzen durchzusetzen und korrekt abzurechnen.",
  "privacy.collect.summaries":
    "Gespeicherte Zusammenfassungen – nur die Zusammenfassungen, die Sie explizit speichern. Transkripte werden im Speicher verarbeitet und bleiben nicht erhalten, es sei denn, Sie speichern sie.",
  "privacy.collect.logs":
    "Betriebsprotokolle – Anforderungsstatus, Fehlercodes, anonymisierte Zeitdaten. 30 Tage lang zum Debuggen aufbewahrt.",

  "privacy.h.dont_collect": "Was wir nicht sammeln",
  "privacy.dont.tracking": "Wir verfolgen Sie nicht im Internet.",
  "privacy.dont.sell": "Wir verkaufen Ihre Daten niemals.",
  "privacy.dont.transcripts":
    "Wir speichern nicht das Rohtranskript jedes Videos, das Sie zusammenfassen.",
  "privacy.dont.train": "Wir trainieren keine Modelle anhand Ihrer gespeicherten Zusammenfassungen.",

  "privacy.h.where": "Wo die Daten leben",
  "privacy.where.body":
    "Hubly läuft auf Vercel und nutzt eine verwaltete Postgres-Datenbank (Regionen in Europa und Nordamerika). Stripe verarbeitet Rechnungsdaten; Wir sehen nie Ihre vollständige Kartennummer. Die KI-Inferenz wird über die OpenAI-API gemäß der Datennutzungsrichtlinie von OpenAI durchgeführt.",

  "privacy.h.rights": "Ihre Rechte",
  "privacy.rights.body":
    "Sie können jederzeit eine Kopie aller Ihrer Daten anfordern, Fehler korrigieren oder uns bitten, Ihr Konto zu löschen. Senden Sie eine E-Mail an {emailLink} und wir werden innerhalb von 30 Tagen reagieren. Wenn Sie in der EU/im Vereinigten Königreich ansässig sind, haben Sie DSGVO-Rechte; Wenn Sie sich in Kalifornien befinden, gelten die CCPA-Rechte.",

  "privacy.h.cookies": "Kekse",
  "privacy.cookies.body":
    "Wir verwenden eine kleine Anzahl Erstanbieter-Cookies zur Authentifizierung und zur Speicherung Ihrer Sprachpräferenz. Wir verwenden keine Werbecookies von Drittanbietern.",

  "privacy.h.changes": "Änderungen an dieser Richtlinie",
  "privacy.changes.body":
    "Wenn wir wesentliche Änderungen vornehmen, erhöhen wir das Datum oben auf dieser Seite und die E-Mail-Adresse der Kontoinhaber. Ältere Versionen werden auf Anfrage aufbewahrt.",

  "privacy.quote":
    "Datenschutz ist bei Hubly ein Produktprinzip und kein Kontrollkästchen.",

  /* ====================== /terms ====================== */
  "terms.eyebrow": "Bedingungen",
  "terms.number": "L · 02",
  "terms.title.a": "Die",
  "terms.title.b": "kurze Version.",
  "terms.title.c": "Seien Sie ausgezeichnet.",
  "terms.subtitle":
    "Durch die Nutzung von Hubly stimmen Sie diesen Bedingungen zu. Sie sind absichtlich kurz. Die Rechtsabteilung hat ihren Anteil bekommen, aber wir haben dafür gesorgt, dass es lesbar bleibt.",
  "terms.updated": "27.04.2026",

  "terms.h.service": "1. Der Dienst",
  "terms.service.body":
    "Hubly („wir“, „uns“) bietet einen KI-Zusammenfassungsdienst für YouTube und Podcasts an, der unter {siteLink} verfügbar ist. Wir können Funktionen jederzeit verbessern, ändern oder einstellen und werden Sie mit einer angemessenen Frist benachrichtigen, wenn wir etwas entfernen, das Sie aktiv nutzen.",

  "terms.h.account": "2. Ihr Konto",
  "terms.account.body":
    "Sie sind für die Sicherheit Ihrer Anmeldedaten und für alle Aktivitäten unter Ihrem Konto verantwortlich. Teilen Sie uns unter {emailLink} mit, wenn Sie den Verdacht einer Kompromittierung haben.",

  "terms.h.use": "3. Akzeptable Verwendung",
  "terms.use.b1":
    "Verwenden Sie Hubly nicht, um Urheberrechte zu verletzen, andere zu belästigen oder Inhalte zu verarbeiten, auf die Sie nicht zugreifen dürfen.",
  "terms.use.b2":
    "Versuchen Sie nicht, Plangrenzen zu umgehen oder den Service zu kürzen.",
  "terms.use.b3":
    "Versuchen Sie nicht, die KI-Pipeline zurückzuentwickeln, um sie als Klonprodukt weiterzuverbreiten.",
  "terms.use.body":
    "Wir können Konten sperren, die gegen diese Regeln verstoßen.",

  "terms.h.billing": "4. Abrechnung",
  "terms.billing.b1":
    "Kostenloser Plan: kostenlos, begrenzt auf insgesamt 2 Stunden Videodauer.",
  "terms.billing.b2":
    "Bezahlte Pläne verlängern sich monatlich. Sie können jederzeit kündigen – der Zugriff bleibt bis zum Ende des aktuellen Zeitraums bestehen.",
  "terms.billing.b3":
    "Wir berechnen nicht automatisch, wenn Ihre Nutzung den Plan überschreitet; wir fragen zuerst.",
  "terms.billing.b4":
    "EU-Kunden werden in Euro abgerechnet; Gegebenenfalls kommt die Mehrwertsteuer hinzu.",

  "terms.h.refunds": "5. Rückerstattungen",
  "terms.refunds.body":
    "Senden Sie innerhalb von 14 Tagen nach Abschluss eines kostenpflichtigen Abonnements eine E-Mail an {emailLink}, um eine vollständige Rückerstattung zu erhalten – eine Begründung ist nicht erforderlich. Danach erstatten wir den aktuellen Zeitraum nicht mehr, aber bei einer Stornierung werden künftige Gebühren nicht mehr erhoben.",

  "terms.h.ip": "6. Inhalt und IP",
  "terms.ip.body":
    "Sie behalten das volle Eigentum an den Videos, auf die Sie uns verweisen, und an den Zusammenfassungen, die wir für Sie erstellen. Wir behalten das Eigentum an dem Produkt, der Marke und dem Code von Hubly.",

  "terms.h.warranty": "7. Gewährleistung & Haftung",
  "terms.warranty.body":
    "Hubly wird „wie besehen“ bereitgestellt. Die KI-Zusammenfassung ist eine Modellausgabe und kann Fehler enthalten. Bitte verwenden Sie sie nicht als alleinige Quelle für rechtliche, medizinische oder sicherheitskritische Entscheidungen. Unsere Gesamthaftung für jeden Anspruch ist auf den Betrag beschränkt, den Sie uns in den letzten 12 Monaten gezahlt haben.",

  "terms.h.termination": "8. Kündigung",
  "terms.termination.body":
    "Sie können Ihr Konto jederzeit in den Einstellungen oder per E-Mail an uns löschen. Wir können Konten kündigen, die gegen diese Bedingungen verstoßen; Wir teilen Ihnen den Grund dafür mit und geben Ihnen die Möglichkeit, Ihre Zusammenfassungen zunächst zu exportieren.",

  "terms.h.law": "9. Anwendbares Recht",
  "terms.law.body":
    "Diese Bedingungen unterliegen den Gesetzen Spaniens. Für Streitigkeiten sind die Gerichte von Barcelona zuständig, es sei denn, das örtliche Verbraucherrecht gewährt Ihnen stärkere Rechte.",

  "terms.h.contact": "10. Kontakt",
  "terms.contact.body":
    "Fragen zu diesen Begriffen? Schreiben Sie an {emailLink}.",

  "terms.tldr":
    "TL;DR – seien Sie ein guter Bürger, zahlen Sie, wenn Sie kostenpflichtige Funktionen nutzen, und wir werden alles tun, was wir vernünftigerweise tun können, um Hubly großartig zu halten.",

  /* Shared */
  "legal.last_updated": "Zuletzt aktualisiert",
};
