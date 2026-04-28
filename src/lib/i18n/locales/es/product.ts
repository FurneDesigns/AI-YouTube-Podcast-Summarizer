/**
 * ES — Product page strings.
 */
export const product: Record<string, string> = {
  "product.eyebrow": "Producto",
  "product.number": "P · 01",
  "product.title.a": "Cómo",
  "product.title.b": "Hubly",
  "product.title.c": "convierte vídeo en",
  "product.title.d": "insight estructurado.",
  "product.subtitle":
    "Seis pasos desde la URL al JSON. Cada paso es rápido, validado y reemplazable. Aquí va la foto completa.",

  "product.pipeline.s1.title": "URL → videoId",
  "product.pipeline.s1.body":
    "Aceptamos cualquier formato de URL de YouTube (watch, youtu.be, shorts, embed) y extraemos el videoId en milisegundos.",
  "product.pipeline.s2.title": "Obtención del transcript",
  "product.pipeline.s2.body":
    "Si hay subtítulos los traemos directamente. ¿No hay transcript? Mostramos un error claro para que no te quedes adivinando.",
  "product.pipeline.s3.title": "Chunking inteligente",
  "product.pipeline.s3.body":
    "Los transcripts largos se dividen en frases en bloques de ~12k caracteres para mantenernos bien dentro del contexto del modelo.",
  "product.pipeline.s4.title": "Resúmenes parciales",
  "product.pipeline.s4.body":
    "Cada bloque genera un digest factual y denso que conserva nombres, cifras, frameworks y argumentos — sin relleno.",
  "product.pipeline.s5.title": "Fusión final",
  "product.pipeline.s5.body":
    "Los digests se fusionan en una llamada en modo JSON con la respuesta estructurada — título, resumen, capítulos, citas, acciones y FAQ.",
  "product.pipeline.s6.title": "Validación",
  "product.pipeline.s6.body":
    "Cada respuesta se valida contra un esquema Zod antes de llegar a la UI. Nunca se cuela una salida de IA mal formada.",

  "product.anatomy.eyebrow": "P · 02 — Anatomía de la salida",
  "product.anatomy.title.a": "Una",
  "product.anatomy.title.b": "forma JSON",
  "product.anatomy.title.c": "predecible.",

  "product.schema.title.hint": "Título potente para el vídeo",
  "product.schema.shortSummary.hint": "Pitch de dos o tres frases",
  "product.schema.detailedSummary.hint": "Resumen rico de 200–400 palabras",
  "product.schema.keyTakeaways.hint": "De cinco a ocho ideas potentes",
  "product.schema.chapters.hint": "Título, timestamp, resumen",
  "product.schema.importantQuotes.hint": "Texto + interlocutor + timestamp",
  "product.schema.actionItems.hint": "Cosas concretas para actuar",
  "product.schema.topics.hint": "Tags de una sola palabra/frase",
  "product.schema.faq.hint": "Pares de Q&A basados en la fuente",

  "product.features.eyebrow": "P · 03 — Diseñado con ergonomía",
  "product.features.title.a": "Detalles pequeños que",
  "product.features.title.b": "suman",
  "product.features.title.c": ".",

  "product.cta.badge": "Listo en segundos",
  "product.cta.title.a": "Prueba con ese podcast que llevas",
  "product.cta.title.b": "posponiendo.",
  "product.cta.body":
    "Gratis durante las primeras dos horas de vídeo. Sin tarjeta.",
  "product.cta.button": "Probar gratis",

  /* Atajo para usuarios logueados en /ai-tools/youtube-video-summarizer. */
  "yt.signedin.eyebrow": "Has iniciado sesión",
  "yt.signedin.title.a": "Tu workspace está",
  "yt.signedin.title.b": "listo",
  "yt.signedin.title.c": ".",
  "yt.signedin.subtitle":
    "Sáltate el input de demo. Abre la herramienta de YouTube dentro de tu dashboard para resumir, traducir, guardar en un proyecto y consultar tu historial — todo desde el mismo sitio.",
  "yt.signedin.cta": "Abrir la herramienta de YouTube",
  "yt.signedin.hint": "Incluye historial · proyectos · traducciones",
};
