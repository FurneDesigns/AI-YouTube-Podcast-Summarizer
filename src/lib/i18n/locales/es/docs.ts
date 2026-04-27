/**
 * ES — Docs page strings.
 */
export const docs: Record<string, string> = {
  "docs.eyebrow": "Documentación",
  "docs.number": "D · 01",
  "docs.title.a": "Construye con",
  "docs.title.b": "Scripty",
  "docs.title.c": ".",
  "docs.subtitle":
    "Un endpoint, un esquema, sin sorpresas. Todo lo que necesitas para llamar a la API o exponer tu propia integración.",

  "docs.toc.heading": "En esta página",
  "docs.toc.quickstart": "Inicio rápido",
  "docs.toc.endpoint": "Endpoint REST",
  "docs.toc.schema": "Esquema de salida",
  "docs.toc.errors": "Códigos de error",
  "docs.toc.discovery": "Archivos de descubrimiento IA",
  "docs.toc.limits": "Límites",

  "docs.try.title": "Pruébalo en vivo",
  "docs.try.body":
    "Pega una URL de YouTube en la home — sin clave, sin registro.",
  "docs.try.cta": "Abrir resumidor",

  "docs.quickstart.title": "Inicio rápido",
  "docs.quickstart.body.a":
    "La forma más rápida de obtener un resumen estructurado es",
  "docs.quickstart.body.link": "pegar una URL en la página principal",
  "docs.quickstart.body.b":
    ". Si prefieres llamar a la API directamente, envía un",
  "docs.quickstart.body.c": "a",
  "docs.quickstart.body.d":
    "con un body JSON que contenga la URL de YouTube.",

  "docs.endpoint.title": "Endpoint REST",
  "docs.endpoint.body":
    "Un único endpoint cubre todo el pipeline (parseo de URL, obtención del transcript, chunking, resumen con IA y validación).",
  "docs.endpoint.row.method": "Método",
  "docs.endpoint.row.path": "Ruta",
  "docs.endpoint.row.body_field": "Body",
  "docs.endpoint.row.response": "Respuesta",
  "docs.endpoint.row.runtime": "Runtime",
  "docs.endpoint.row.maxduration": "Duración máxima",

  "docs.schema.title": "Esquema de salida",
  "docs.schema.body":
    "Cuando todo va bien, el servidor devuelve un `SummarizeSuccess` validado contra un esquema Zod. El resumen siempre tiene la misma forma:",

  "docs.errors.title": "Códigos de error",
  "docs.errors.body":
    "Los errores siempre vuelven como JSON con un código `error` explícito y un mensaje legible:",
  "docs.errors.row.invalid_url":
    "La URL no parseó a un videoId de YouTube",
  "docs.errors.row.no_transcript":
    "Faltan los subtítulos o están desactivados",
  "docs.errors.row.ai_failure":
    "La llamada al modelo falló a media pipeline",
  "docs.errors.row.rate_limit":
    "El usuario superó el uso permitido por su plan",
  "docs.errors.row.unknown": "Inesperado — abre un ticket, por favor",

  "docs.discovery.title": "Archivos de descubrimiento IA",
  "docs.discovery.body":
    "Scripty expone manifiestos legibles por máquina para que otros agentes de IA descubran el servicio. Viven en la raíz del proyecto:",
  "docs.discovery.row.llms": "Descripción de capacidades en texto plano",
  "docs.discovery.row.profile":
    "Descriptor estructurado de capacidades",
  "docs.discovery.row.knowledge":
    "Cómo funciona el pipeline por dentro",
  "docs.discovery.row.services": "Servicios públicos + planes",

  "docs.limits.title": "Límites",
  "docs.limits.l1": "Free: 2 horas en total de vídeo.",
  "docs.limits.l2": "Starter: 10 horas / mes.",
  "docs.limits.l3": "Pro: 30 horas / mes.",
  "docs.limits.l4": "Business: 100 horas / mes.",
  "docs.limits.body.a": "Las comprobaciones de uso se ejecutan",
  "docs.limits.body.b": "antes",
  "docs.limits.body.c":
    "de la llamada a la IA, así que nunca te cobramos por una petición que no podías completar.",
};
