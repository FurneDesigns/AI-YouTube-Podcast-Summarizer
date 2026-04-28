/**
 * PT — product page (/product) strings.
 */
export const product: Record<string, string> = {
  /* Hero */
  "product.eyebrow": "Produto",
  "product.number": "P · 01",
  "product.title.a": "Como",
  "product.title.b": "a Hubly",
  "product.title.c": "transforma vídeo em",
  "product.title.d": "insight estruturado.",
  "product.subtitle":
    "Seis passos desde o URL até ao JSON. Cada passo é rápido, validado e substituível. Aqui está o quadro completo.",

  /* Pipeline (P · 01 cards) */
  "product.pipeline.s1.title": "URL → videoId",
  "product.pipeline.s1.body":
    "Aceitamos qualquer formato de URL do YouTube (watch, youtu.be, shorts, embed) e extraímos o videoId em milissegundos.",
  "product.pipeline.s2.title": "Obtenção do transcript",
  "product.pipeline.s2.body":
    "Se houver legendas, vamos buscá-las diretamente. Não existe transcript? Mostramos um erro claro para nunca ficares na dúvida.",
  "product.pipeline.s3.title": "Chunking inteligente",
  "product.pipeline.s3.body":
    "Os transcripts longos são divididos em frases, em blocos de cerca de 12k caracteres, para ficarmos bem dentro do contexto do modelo.",
  "product.pipeline.s4.title": "Resumos parciais",
  "product.pipeline.s4.body":
    "Cada bloco gera um resumo factual e denso que preserva nomes, números, frameworks e argumentos — sem enchimento.",
  "product.pipeline.s5.title": "Fusão final",
  "product.pipeline.s5.body":
    "Os resumos são fundidos numa única chamada em modo JSON, com a resposta estruturada — título, resumo, capítulos, citações, ações e FAQ.",
  "product.pipeline.s6.title": "Validação",
  "product.pipeline.s6.body":
    "Cada resposta é validada contra um esquema Zod antes de chegar à UI. Nunca passa uma saída de IA mal formada.",

  /* Output anatomy (P · 02) */
  "product.anatomy.eyebrow": "P · 02 — Anatomia da saída",
  "product.anatomy.title.a": "Uma",
  "product.anatomy.title.b": "forma JSON",
  "product.anatomy.title.c": "previsível.",

  "product.schema.title.hint": "Título forte para o vídeo",
  "product.schema.shortSummary.hint": "Pitch de duas a três frases",
  "product.schema.detailedSummary.hint": "Resumo rico de 200–400 palavras",
  "product.schema.keyTakeaways.hint": "Cinco a oito conclusões fortes",
  "product.schema.chapters.hint": "Título, timestamp, resumo",
  "product.schema.importantQuotes.hint": "Texto + orador + timestamp",
  "product.schema.actionItems.hint": "Coisas concretas para agir",
  "product.schema.topics.hint": "Tags de uma só frase",
  "product.schema.faq.hint": "Pares de Q&A ancorados na fonte",

  /* Features bento (P · 03) */
  "product.features.eyebrow": "P · 03 — Feito para ergonomia",
  "product.features.title.a": "Pequenas coisas que",
  "product.features.title.b": "se somam",
  "product.features.title.c": ".",

  /* CTA strip */
  "product.cta.badge": "Pronto em segundos",
  "product.cta.title.a": "Experimenta com esse podcast que tens",
  "product.cta.title.b": "andado a adiar.",
  "product.cta.body": "Grátis durante as primeiras duas horas de vídeo. Sem cartão.",
  "product.cta.button": "Experimentar grátis",

  /* Atalho para utilizadores autenticados em /ai-tools/youtube-video-summarizer. */
  "yt.signedin.eyebrow": "Sessão iniciada",
  "yt.signedin.title.a": "O teu workspace está",
  "yt.signedin.title.b": "pronto",
  "yt.signedin.title.c": ".",
  "yt.signedin.subtitle":
    "Abre a ferramenta do YouTube no teu dashboard para resumir, traduzir, guardar num projeto e consultar o histórico — tudo no mesmo sítio.",
  "yt.signedin.cta": "Abrir a ferramenta do YouTube",
  "yt.signedin.hint": "Inclui histórico · projetos · traduções",
};
