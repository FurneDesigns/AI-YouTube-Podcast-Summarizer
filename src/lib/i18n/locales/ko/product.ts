/**
 * KO — product strings.
 */
export const product: Record<string, string> = {
  /* Hero */
  "product.eyebrow": "제품",
  "product.number": "P · 01",
  "product.title.a": "어떻게",
  "product.title.b": "Hubly",
  "product.title.c": "가 영상을",
  "product.title.d": "구조화된 인사이트로 만드나요.",
  "product.subtitle":
    "URL에서 JSON까지 6단계. 각 단계는 빠르고, 검증되며, 교체 가능합니다. 전체 그림을 보세요.",

  /* Pipeline (P · 01 cards) */
  "product.pipeline.s1.title": "URL → videoId",
  "product.pipeline.s1.body":
    "모든 형태의 YouTube URL(watch, youtu.be, shorts, embed)을 받아 밀리초 단위로 videoId를 추출합니다.",
  "product.pipeline.s2.title": "자막 가져오기",
  "product.pipeline.s2.body":
    "자막이 있으면 직접 가져옵니다. 자막이 없다면? 명확한 오류를 표시해 추측할 필요가 없습니다.",
  "product.pipeline.s3.title": "스마트 청킹",
  "product.pipeline.s3.body":
    "긴 자막은 문장 경계에서 약 12k 문자 청크로 분할되어 모델 컨텍스트 내에서 처리됩니다.",
  "product.pipeline.s4.title": "부분 요약",
  "product.pipeline.s4.body":
    "각 청크는 이름, 숫자, 프레임워크, 논점을 보존하는 밀도 높은 사실 기반 요약을 받습니다 — 군더더기 없음.",
  "product.pipeline.s5.title": "최종 병합",
  "product.pipeline.s5.body":
    "요약은 단일 JSON 모드 호출로 병합되어 제목, 요약, 챕터, 인용구, 실행 항목, FAQ가 포함된 구조화된 응답이 됩니다.",
  "product.pipeline.s6.title": "검증",
  "product.pipeline.s6.body":
    "모든 응답은 UI에 도달하기 전에 Zod 스키마로 검증됩니다. 잘못된 형식의 AI 출력은 절대 통과하지 못합니다.",

  /* Output anatomy (P · 02) */
  "product.anatomy.eyebrow": "P · 02 — 출력 구조",
  "product.anatomy.title.a": "하나의",
  "product.anatomy.title.b": "예측 가능한",
  "product.anatomy.title.c": "JSON 형태.",

  "product.schema.title.hint": "영상에 대한 임팩트 있는 제목",
  "product.schema.shortSummary.hint": "2~3문장의 엘리베이터 피치",
  "product.schema.detailedSummary.hint": "200~400 단어의 풍부한 요약",
  "product.schema.keyTakeaways.hint": "5~8개의 강력한 핵심 요점",
  "product.schema.chapters.hint": "제목, 타임스탬프, 요약",
  "product.schema.importantQuotes.hint": "텍스트 + 화자 + 타임스탬프",
  "product.schema.actionItems.hint": "실행할 수 있는 구체적인 항목",
  "product.schema.topics.hint": "단일 구절 태그",
  "product.schema.faq.hint": "원본에 근거한 Q&A 쌍",

  /* Features bento (P · 03) */
  "product.features.eyebrow": "P · 03 — 사용성을 위한 설계",
  "product.features.title.a": "작은 것들이",
  "product.features.title.b": "쌓여서",
  "product.features.title.c": ".",

  /* CTA strip */
  "product.cta.badge": "몇 초 안에 준비",
  "product.cta.title.a": "미루던 팟캐스트에서",
  "product.cta.title.b": "시도해 보세요.",
  "product.cta.body": "처음 2시간의 영상은 무료. 카드 등록 불필요.",
  "product.cta.button": "무료로 시도",

  /* /ai-tools/youtube-video-summarizer 로그인 사용자 단축키. */
  "yt.signedin.eyebrow": "로그인됨",
  "yt.signedin.title.a": "워크스페이스가",
  "yt.signedin.title.b": "준비",
  "yt.signedin.title.c": "되었습니다.",
  "yt.signedin.subtitle":
    "대시보드에서 YouTube 도구를 열어 요약, 번역, 프로젝트 저장, 기록 탐색을 한 곳에서 처리하세요.",
  "yt.signedin.cta": "YouTube 도구 열기",
  "yt.signedin.hint": "기록 · 프로젝트 · 번역 포함",
};
