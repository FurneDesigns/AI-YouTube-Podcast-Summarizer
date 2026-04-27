/**
 * ES — /contact, /privacy y /terms.
 */
export const legal: Record<string, string> = {
  "contact.eyebrow": "Contacto",
  "contact.number": "C · 01",
  "contact.title.a": "Di",
  "contact.title.b": "hola",
  "contact.title.c": ". Leemos todo.",
  "contact.subtitle":
    "Sea un bug, una idea de feature, una colaboración o solo un mensaje amable — tienes el atajo bandeja-a-bandeja debajo.",

  "contact.channels.label": "Canales",
  "contact.channel.email": "Email",
  "contact.channel.twitter": "X / Twitter",
  "contact.channel.github": "GitHub",
  "contact.channel.status": "Estado",
  "contact.channel.status.value": "Todo operativo",

  "contact.hours.title": "Horario",
  "contact.hours.body":
    "Somos un equipo pequeño en Europa. Solemos responder en un día laborable, a menudo antes.",
  "contact.hours.window": "Lun–Vie · 09:00–18:00 CET",

  "contact.form.topic": "Tema",
  "contact.form.topic.general": "General",
  "contact.form.topic.sales": "Ventas / precios",
  "contact.form.topic.bug": "Reportar bug",
  "contact.form.topic.feature": "Solicitud de feature",
  "contact.form.topic.press": "Prensa",
  "contact.form.field.name": "Nombre",
  "contact.form.field.email": "Email",
  "contact.form.field.message": "Mensaje",
  "contact.form.placeholder.name": "Ada Lovelace",
  "contact.form.placeholder.email": "ada@ejemplo.com",
  "contact.form.placeholder.message":
    "Cuéntanos qué construyes, qué se rompió o qué te gustaría que Scripty pudiera hacer…",
  "contact.form.reply_within": "◦ Respondemos en 24 horas",
  "contact.form.cta": "Enviar mensaje",
  "contact.form.cta.sending": "Enviando…",

  "contact.success.title": "Mensaje enviado.",
  "contact.success.body":
    "Gracias {name}. Tenemos tu mensaje y te responderemos a {email} en un día laborable.",
  "contact.success.cta": "Enviar otro",

  "contact.error.send":
    "No pudimos enviar el mensaje. Inténtalo otra vez o escribe directo a hello@scripty.app.",

  "privacy.eyebrow": "Privacidad",
  "privacy.number": "L · 01",
  "privacy.title.a": "Tus datos, en",
  "privacy.title.b": "lenguaje claro.",
  "privacy.subtitle":
    "Sin dark patterns, sin compartir datos por sorpresa, sin tracking más allá de lo necesario para mantener el servicio.",
  "privacy.updated": "2026-04-27",

  "privacy.intro":
    "Esta política explica qué datos recoge Scripty cuando usas nuestro Resumidor de YouTube y Podcasts con IA, por qué los recogemos, dónde viven y cómo pedirnos que los eliminemos. Si algo no queda claro, escribe a {emailLink} y te responderá una persona.",

  "privacy.h.collect": "Qué recogemos",
  "privacy.collect.account":
    "Datos de cuenta — email, contraseña hasheada (o token de magic link), nombre visible. Se usan para autenticarte.",
  "privacy.collect.usage":
    "Datos de uso — minutos de vídeo procesados, asociados a tu cuenta. Se usan para aplicar los límites del plan y facturar correctamente.",
  "privacy.collect.summaries":
    "Resúmenes guardados — solo los resúmenes que decides guardar. Los transcripts se procesan en memoria y no se persisten salvo que los guardes.",
  "privacy.collect.logs":
    "Logs operacionales — estado de las peticiones, códigos de error, datos de timing anónimos. Se conservan 30 días para debugging.",

  "privacy.h.dont_collect": "Lo que no recogemos",
  "privacy.dont.tracking": "No te trackeamos por la web.",
  "privacy.dont.sell": "No vendemos tus datos, jamás.",
  "privacy.dont.transcripts":
    "No guardamos el transcript bruto de cada vídeo que resumes.",
  "privacy.dont.train":
    "No entrenamos modelos con tus resúmenes guardados.",

  "privacy.h.where": "Dónde viven los datos",
  "privacy.where.body":
    "Scripty corre en Vercel y usa una base de datos Postgres gestionada (regiones en Europa y Norteamérica). Stripe gestiona los datos de facturación; nunca vemos tu número de tarjeta completo. La inferencia de IA se hace vía la API de OpenAI según su política de uso de datos.",

  "privacy.h.rights": "Tus derechos",
  "privacy.rights.body":
    "Puedes pedir una copia de todos tus datos, corregir cualquier cosa errónea o pedirnos eliminar tu cuenta cuando quieras. Escribe a {emailLink} y actuaremos en 30 días. Si estás en la UE/Reino Unido tienes derechos GDPR; si estás en California aplican los derechos CCPA.",

  "privacy.h.cookies": "Cookies",
  "privacy.cookies.body":
    "Usamos un puñado de cookies propias para autenticación y para recordar tu idioma. No usamos cookies de publicidad de terceros.",

  "privacy.h.changes": "Cambios en esta política",
  "privacy.changes.body":
    "Cuando hacemos cambios materiales, actualizamos la fecha al inicio de esta página y avisamos por email a los titulares de cuenta. Las versiones anteriores se guardan a petición.",

  "privacy.quote":
    "La privacidad en Scripty es un principio del producto, no una casilla.",

  "terms.eyebrow": "Términos",
  "terms.number": "L · 02",
  "terms.title.a": "La",
  "terms.title.b": "versión corta.",
  "terms.title.c": "Sé buena gente.",
  "terms.subtitle":
    "Al usar Scripty aceptas estos términos. Son cortos a propósito. El equipo legal hizo su parte, pero los mantuvimos legibles.",
  "terms.updated": "2026-04-27",

  "terms.h.service": "1. El servicio",
  "terms.service.body":
    "Scripty (“nosotros”) provee un servicio de resúmenes de YouTube y Podcasts con IA disponible en {siteLink}. Podemos mejorar, cambiar o discontinuar funciones en cualquier momento, y avisaremos con margen razonable si retiramos algo que uses activamente.",

  "terms.h.account": "2. Tu cuenta",
  "terms.account.body":
    "Eres responsable de mantener tus credenciales a salvo y de la actividad bajo tu cuenta. Avísanos en {emailLink} si sospechas que han sido comprometidas.",

  "terms.h.use": "3. Uso aceptable",
  "terms.use.b1":
    "No uses Scripty para violar derechos de autor, acosar a otros o procesar contenido al que no tengas derecho de acceso.",
  "terms.use.b2":
    "No intentes saltarte los límites del plan ni hacer scraping al servicio.",
  "terms.use.b3":
    "No intentes hacer ingeniería inversa del pipeline de IA para redistribuirlo como clon.",
  "terms.use.body":
    "Podemos suspender cuentas que violen estas reglas.",

  "terms.h.billing": "4. Facturación",
  "terms.billing.b1":
    "Plan Free: sin coste, tope de 2 horas totales de vídeo.",
  "terms.billing.b2":
    "Los planes de pago se renuevan mensualmente. Puedes cancelar cuando quieras — el acceso continúa hasta el final del periodo actual.",
  "terms.billing.b3":
    "No cobramos automáticamente si superas el plan; te preguntamos primero.",
  "terms.billing.b4":
    "Los clientes en la UE se facturan en euros; el IVA se añade cuando aplica.",

  "terms.h.refunds": "5. Reembolsos",
  "terms.refunds.body":
    "Dentro de los 14 días tras una suscripción de pago, escribe a {emailLink} para un reembolso completo — sin justificarlo. Después de eso no reembolsamos el periodo actual, pero la cancelación detiene los futuros cobros.",

  "terms.h.ip": "6. Contenido y propiedad intelectual",
  "terms.ip.body":
    "Mantienes la propiedad total de los vídeos que nos pasas y de los resúmenes que generamos para ti. Conservamos la propiedad del producto, marca y código de Scripty.",

  "terms.h.warranty": "7. Garantía y responsabilidad",
  "terms.warranty.body":
    "Scripty se ofrece “tal cual”. El resumen de IA es la salida de un modelo y puede contener errores — no lo uses como única fuente para decisiones legales, médicas o críticas de seguridad. Nuestra responsabilidad total por cualquier reclamación se limita al importe que nos hayas pagado en los últimos 12 meses.",

  "terms.h.termination": "8. Cancelación",
  "terms.termination.body":
    "Puedes eliminar tu cuenta cuando quieras desde ajustes o escribiéndonos. Podemos cancelar cuentas que violen estos términos; te avisaremos del motivo y te daremos la opción de exportar tus resúmenes primero.",

  "terms.h.law": "9. Ley aplicable",
  "terms.law.body":
    "Estos términos se rigen por la legislación española. Las disputas se someten a los tribunales de Barcelona, salvo que la ley local de consumo te dé derechos más fuertes.",

  "terms.h.contact": "10. Contacto",
  "terms.contact.body":
    "¿Dudas sobre estos términos? Escribe a {emailLink}.",

  "terms.tldr":
    "TL;DR — sé buena gente, paga si usas funciones de pago y haremos todo lo razonablemente posible para mantener Scripty genial.",

  "legal.last_updated": "Última actualización",
};
