/**
 * ES — Docs page strings (guía de usuario, no técnica).
 */
export const docs: Record<string, string> = {
  "docs.eyebrow": "Guía de usuario",
  "docs.number": "G · 01",
  "docs.title.a": "Cómo usar",
  "docs.title.b": "Hubly",
  "docs.title.c": ".",
  "docs.subtitle":
    "Una guía rápida — desde tu primer resumen hasta traducir, exportar subtítulos y gestionar tu plan. Sin código, sin instalación.",

  "docs.toc.heading": "En esta guía",
  "docs.toc.welcome": "Qué es Hubly",
  "docs.toc.tools": "El toolkit",
  "docs.toc.youtube_group": "Resumidor de YouTube",
  "docs.toc.firstrun": "Tu primer resumen",
  "docs.toc.reading": "Cómo leer el resumen",
  "docs.toc.translate": "Tradúcelo",
  "docs.toc.subtitles": "Exporta subtítulos",
  "docs.toc.tips": "Consejos y solución de problemas",
  "docs.toc.save": "Guarda y organiza",
  "docs.toc.plans": "Planes y límites",
  "docs.toc.upcoming": "Próximamente",

  "docs.try.title": "Sáltate la lectura",
  "docs.try.body":
    "Crea tu cuenta gratis y verás de qué habla esta guía en segundos.",
  "docs.try.cta": "Empezar gratis",
  "docs.try.cta_logged": "Abrir dashboard",

  /* Sección: Bienvenida */
  "docs.welcome.title": "Qué es Hubly",
  "docs.welcome.intro":
    "Hubly es un workspace de IA que convierte contenido largo en algo que sí puedes ojear. La herramienta principal es el resumidor de vídeos de YouTube — pega un podcast, una entrevista, un tutorial o una charla y obtén un resumen editorial estructurado en segundos.",
  "docs.welcome.toolkit":
    "Forma parte de un toolkit en crecimiento que comparte el mismo hub: generador de transcripciones, resumidores de texto y PDF, generador de notas, extractor de ideas clave, generador de outlines, resúmenes de investigación, asistente de escritura IA, generador de medios IA y más. Todos los planes incluyen todas las herramientas.",
  "docs.welcome.point1":
    "Sin instalaciones, sin extensiones, sin claves de API.",
  "docs.welcome.point2":
    "Funciona con cualquier vídeo público de YouTube — podcasts, cursos, charlas, entrevistas, tutoriales.",
  "docs.welcome.point3":
    "La salida es editorial, no un muro de texto: capítulos, citas, conceptos clave, acciones, FAQ.",

  /* Sección: Toolkit */
  "docs.tools.title": "El toolkit",
  "docs.tools.intro":
    "Hubly es un hub de herramientas IA en crecimiento que comparte un mismo workspace, un mismo plan y los mismos medidores de uso. Hoy el resumidor de vídeos de YouTube está totalmente activo; el resto son páginas de aterrizaje con lista de espera y se irán activando progresivamente. Todo lo que guardes en cualquier herramienta aparece en el mismo dashboard.",
  "docs.tools.badge.live": "Activa",
  "docs.tools.badge.soon": "Pronto",
  "docs.tools.cta.open": "Abrir",
  "docs.tools.cta.landing": "Ver landing",
  "docs.tools.live.heading": "Activas ya",
  "docs.tools.youtube.title": "Resumidor de YouTube",
  "docs.tools.youtube.body":
    "La herramienta principal. Pega cualquier URL pública de YouTube y obtén un resumen editorial estructurado con capítulos, citas, conceptos clave, acciones, FAQ, definiciones, conclusiones y palabras clave. Traduce a 12+ idiomas y exporta subtítulos SRT/VTT/TXT.",
  "docs.tools.upcoming.heading": "Próximamente",
  "docs.tools.transcript.title": "Generador de transcripciones",
  "docs.tools.transcript.body":
    "Transcripciones precisas con etiquetas de ponente desde cualquier vídeo o audio — usa tu medidor de minutos, igual que la herramienta de YouTube.",
  "docs.tools.text.title": "Resumidor de texto",
  "docs.tools.text.body":
    "Comprime artículos, posts y texto largo en un resumen estructurado con las mismas secciones editoriales que la herramienta de YouTube.",
  "docs.tools.pdf.title": "Resumidor de PDF",
  "docs.tools.pdf.body":
    "Suelta un PDF — paper, ebook, informe — y obtén capítulos, conceptos clave y acciones que sí puedes ojear.",
  "docs.tools.notes.title": "Generador de notas IA",
  "docs.tools.notes.body":
    "Convierte cualquier fuente (vídeo, PDF o texto) en notas estilo Cornell o outline listas para pegar en Notion, Obsidian o donde sea.",
  "docs.tools.keypoints.title": "Extractor de ideas clave",
  "docs.tools.keypoints.body":
    "Saca los puntos y argumentos más fuertes de cualquier contenido. Ideal cuando solo quieres lo esencial, no el resumen completo.",
  "docs.tools.outline.title": "Generador de outlines",
  "docs.tools.outline.body":
    "Outlines jerárquicos para artículos, vídeos, cursos y presentaciones. Úsalo para planificar contenido antes de escribir una sola palabra.",
  "docs.tools.research.title": "Resúmenes de investigación",
  "docs.tools.research.body":
    "Resúmenes estilo académico: metodología, hallazgos, limitaciones, citas. Pensado para papers, tesis y revisiones de literatura.",
  "docs.tools.writing.title": "Asistente de escritura IA",
  "docs.tools.writing.body":
    "Borradores, reescrituras, cambios de tono y edición de estructura — un copiloto de escritura afinado al estilo editorial del resto del hub.",
  "docs.tools.media.title": "Generador de medios IA",
  "docs.tools.media.body":
    "Genera imágenes y assets visuales a partir de prompts. La única herramienta del medidor de imágenes — las demás van por minutos o tokens.",
  "docs.tools.signup":
    "¿Quieres saber cuándo se activa alguna? La página de cada herramienta tiene un campo de lista de espera — deja tu email y te avisamos cuando se publique.",

  /* Sección: Primer uso */
  "docs.firstrun.title": "Tu primer resumen",
  "docs.firstrun.intro":
    "Tres pasos. Para el primero ni siquiera necesitas cuenta.",
  "docs.firstrun.s1.title": "1. Pega una URL de YouTube",
  "docs.firstrun.s1.body":
    "En la home o en la página de la herramienta de YouTube, suelta cualquier enlace público — formato watch, youtu.be, shorts o embed. Hubly los acepta todos.",
  "docs.firstrun.s2.title": "2. Espera unos segundos",
  "docs.firstrun.s2.body":
    "Obtenemos el transcript, dividimos los contenidos largos en partes, los resumimos progresivamente y unimos todo en un único documento estructurado. La mayoría de podcasts de 2 horas están listos en menos de un minuto.",
  "docs.firstrun.s3.title": "3. Lee, traduce, exporta, guarda",
  "docs.firstrun.s3.body":
    "El resultado aparece en un layout editorial limpio con capítulos y citas. Desde ahí puedes traducirlo, exportar subtítulos o guardarlo en tu dashboard para más tarde.",
  "docs.firstrun.note":
    "Los visitantes anónimos tienen un vídeo gratis de hasta 45 minutos para probarlo. Después te pedimos crear una cuenta — el plan Free da 2 horas en total y los planes de pago dan más.",

  /* Sección: Cómo leer el resumen */
  "docs.reading.title": "Cómo leer el resumen",
  "docs.reading.intro":
    "Todos los resúmenes siguen la misma estructura editorial. Puedes leerlo entero o saltar a la sección que te interese.",
  "docs.reading.short.title": "Resumen corto",
  "docs.reading.short.body":
    "La versión de un párrafo. La forma más rápida de saber si vale la pena leer el resto.",
  "docs.reading.detailed.title": "Resumen detallado",
  "docs.reading.detailed.body":
    "La versión larga, en varios párrafos, que conserva nombres, cifras y argumentos — lo que pasarías a alguien que no puede ver el vídeo.",
  "docs.reading.takeaways.title": "Ideas clave",
  "docs.reading.takeaways.body":
    "Entre 5 y 10 puntos con lo más fuerte. Úsalas como TL;DR.",
  "docs.reading.chapters.title": "Capítulos",
  "docs.reading.chapters.body":
    "Cada capítulo tiene un timestamp, un título corto y su propio resumen. Haz click en un timestamp para ir a ese momento del vídeo.",
  "docs.reading.quotes.title": "Citas importantes",
  "docs.reading.quotes.body":
    "Citas reales del transcript con el ponente (cuando podemos detectarlo) y un timestamp.",
  "docs.reading.actions.title": "Acciones",
  "docs.reading.actions.body":
    "Cosas que puedes hacer a partir del contenido — prácticas, cortas y escaneables.",
  "docs.reading.concepts.title": "Conceptos clave y definiciones",
  "docs.reading.concepts.body":
    "Los términos técnicos o recurrentes que usan los ponentes, con una definición de una línea cada uno. Ideal para tutoriales y charlas de investigación.",
  "docs.reading.timeline.title": "Línea de tiempo",
  "docs.reading.timeline.body":
    "Una tabla cronológica con los momentos más relevantes — útil en entrevistas largas donde los capítulos se quedan cortos.",
  "docs.reading.faq.title": "FAQ",
  "docs.reading.faq.body":
    "Preguntas frecuentes generadas a partir del contenido. Las respuestas se basan en el transcript, no se inventan.",
  "docs.reading.copy":
    "Cada sección tiene un botón de copiar para que cojas solo la parte que necesitas — sin tener que copiar el documento entero.",

  /* Sección: Traducir */
  "docs.translate.title": "Tradúcelo",
  "docs.translate.intro":
    "Hubly traduce el resumen completo Y la transcripción a 12+ idiomas a demanda.",
  "docs.translate.how":
    "Abre un resumen, pulsa el botón Traducir y elige idioma. Traducimos todo — resumen corto y detallado, capítulos, citas, acciones, conceptos clave, FAQ y la propia transcripción — y guardamos el resultado en tu resumen para que no pagues dos veces por el mismo idioma.",
  "docs.translate.langs":
    "Idiomas soportados: inglés, español, francés, alemán, italiano, portugués, japonés, coreano, chino, ruso, árabe e hindi.",
  "docs.translate.tip":
    "Las traducciones se cachean. La primera petición tarda unos segundos; volver a un idioma ya traducido es instantáneo.",

  /* Sección: Subtítulos */
  "docs.subtitles.title": "Exporta subtítulos",
  "docs.subtitles.intro":
    "¿Necesitas subtítulos para un vídeo que vas a editar o republicar? Hubly exporta la transcripción completa en SRT, VTT o TXT.",
  "docs.subtitles.formats.title": "Tres formatos",
  "docs.subtitles.formats.srt":
    "SRT — el formato universal, funciona en Premiere, DaVinci, Final Cut, CapCut y casi cualquier reproductor.",
  "docs.subtitles.formats.vtt":
    "VTT — el estándar web, usado por las etiquetas HTML5 <track> y por YouTube.",
  "docs.subtitles.formats.txt":
    "TXT — texto plano, sin timestamps, perfecto para entradas de blog o prompts de IA.",
  "docs.subtitles.coverage":
    "Los subtítulos cubren toda la transcripción sin importar la duración. Cuando no hay timing fino disponible, Hubly distribuye los timestamps en cues cortos para que el archivo encaje a lo largo de todo el vídeo.",
  "docs.subtitles.translated":
    "¿Ya tradujiste el resumen? Puedes exportar los subtítulos en el idioma traducido también.",

  /* Sección: Guardar */
  "docs.save.title": "Guarda y organiza",
  "docs.save.intro":
    "Cuando creas una cuenta (gratis), cada resumen que guardas aparece en tu dashboard.",
  "docs.save.dashboard":
    "El dashboard es un directorio de herramientas: elige una en el sidebar para filtrar, o quédate en la vista hub para ver tu actividad reciente entre todas las herramientas. Cada herramienta tiene su propio medidor de uso para que siempre sepas cuánto te queda.",
  "docs.save.history":
    "Los nuevos resúmenes aparecen en tu historial sin recargar la página — pulsa Resumir y mira cómo crece la lista.",
  "docs.save.privacy":
    "Hubly solo guarda los resúmenes que tú decides guardar. Las transcripciones se procesan en memoria por defecto. Cuando guardas, conservamos el resumen, la transcripción segmentada y las traducciones que generes.",

  /* Sección: Planes */
  "docs.plans.title": "Planes y límites",
  "docs.plans.intro":
    "Un modelo simple: todos los planes incluyen todas las herramientas del hub. Lo que escala es el volumen — medido con tres medidores.",
  "docs.plans.meters.title": "Los tres medidores",
  "docs.plans.meters.video":
    "Minutos — para herramientas de vídeo y audio (resumidor de YouTube, generador de transcripciones).",
  "docs.plans.meters.text":
    "Tokens — para todas las herramientas de texto y conocimiento (resumidor de texto y PDF, notas, ideas clave, outlines, investigación, asistente de escritura).",
  "docs.plans.meters.images":
    "Imágenes — para el generador de medios IA.",
  "docs.plans.tiers.title": "Los planes",
  "docs.plans.tiers.anon":
    "Anónimo — 1 vídeo, 45 minutos en total. Para probar antes de registrarte.",
  "docs.plans.tiers.free":
    "Free — 2 horas de vídeo, 50k tokens, 10 imágenes. Cap de por vida.",
  "docs.plans.tiers.starter":
    "Starter (€9/mes) — 10 horas de vídeo, 500k tokens, 50 imágenes.",
  "docs.plans.tiers.pro":
    "Pro (€19/mes) — 30 horas de vídeo, 2M tokens, 200 imágenes. El plan recomendado.",
  "docs.plans.tiers.business":
    "Business (€49/mes) — 100 horas de vídeo, 8M tokens, 800 imágenes.",
  "docs.plans.upgrade":
    "Sube o baja de plan en cualquier momento desde el botón Gestionar plan del dashboard. Stripe se encarga de la facturación — misma tarjeta, impuestos incluidos, cancela cuando quieras.",

  /* Sección: Próximamente */
  "docs.upcoming.title": "Próximamente",
  "docs.upcoming.intro":
    "El resto del toolkit se irá activando progresivamente. Hasta entonces, su página en el catálogo actúa como landing de lista de espera — mismo estilo editorial, con un formulario de email para que seas el primero en saberlo.",
  "docs.upcoming.flow.title": "Cómo van a funcionar",
  "docs.upcoming.flow.body":
    "Cada nueva herramienta seguirá el mismo patrón que el resumidor de YouTube: suelta tu input (enlace, texto o archivo), mira cómo lo procesa la IA, lee la salida editorial estructurada, traduce o exporta y guárdalo en tu dashboard. Lo que aprendas con la herramienta de YouTube se traslada a cada lanzamiento nuevo.",
  "docs.upcoming.meters.title": "Qué medidor usa cada herramienta",
  "docs.upcoming.meters.body":
    "Las herramientas de vídeo y audio van contra tu medidor de minutos; las de texto y conocimiento contra tu medidor de tokens; el generador de medios IA contra tu cuota de imágenes. La tarjeta de plan en el dashboard muestra el medidor de la herramienta abierta en cada momento.",
  "docs.upcoming.notify":
    "Suscríbete en la landing de cualquier herramienta o sube a un plan de pago ahora — los usuarios de pago tendrán acceso anticipado cuando cada herramienta se publique.",

  /* Sección: Consejos */
  "docs.tips.title": "Consejos y solución de problemas",
  "docs.tips.captions.title": "Asegúrate de que el vídeo tenga subtítulos",
  "docs.tips.captions.body":
    "Hubly funciona mejor con vídeos que tengan subtítulos — los subtítulos automáticos de YouTube cuentan. Si el creador los desactivó, recurrimos a transcribir el audio, lo que tarda más.",
  "docs.tips.long.title": "Para vídeos muy largos",
  "docs.tips.long.body":
    "Funciona desde podcasts de 2 horas hasta congresos de 4 horas. Los vídeos largos se trocean, se resumen progresivamente y se fusionan — no pierdes los matices, solo el relleno.",
  "docs.tips.private.title": "Vídeos privados o con restricción de edad",
  "docs.tips.private.body":
    "Hubly solo procesa vídeos públicos. Los no listados con el enlace funcionan; los privados y los restringidos por edad no.",
  "docs.tips.errors.title": "Si algo falla",
  "docs.tips.errors.body":
    "Los motivos más comunes son: una errata en la URL, subtítulos desactivados, un vídeo extremadamente largo que excede el límite de tu plan o una caída temporal de la IA. Reintenta — y si sigue fallando, escríbenos a hello@hubly.app.",
  "docs.tips.contact.a": "¿Sigues atascado?",
  "docs.tips.contact.link": "Escríbenos",
  "docs.tips.contact.b":
    "— respondemos cada mensaje en menos de un día laborable.",
};
