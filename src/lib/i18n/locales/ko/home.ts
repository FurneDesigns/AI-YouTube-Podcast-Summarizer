/**
 * KO — home strings.
 */
export const home: Record<string, string> = {
  /* Hero */
  "hero.eyebrow": "최첨단 AI 기반",
  "hero.title.line1": "수 시간의 영상을",
  "hero.title.line2": "몇 분의 인사이트로",
  "hero.title.line2.a": "몇 분의",
  "hero.title.line2.b": "분량",
  "hero.title.line2.c": "의",
  "hero.title.line2.d": "인사이트로.",
  "hero.subtitle":
    "팟캐스트, 인터뷰, 튜토리얼, 강연 등 어떤 YouTube URL이든 붙여 넣으세요. 구조화된 요약, 핵심 요점, 챕터, 인용구 및 실행 항목을 몇 초 만에 받아볼 수 있습니다.",
  "hero.cta.start": "시작하려면 URL을 붙여넣으세요",
  "hero.input.placeholder": "YouTube URL을 붙여넣으세요…",
  "hero.input.cta": "요약하기",
  "hero.trust": "Notion, Vercel, Stripe, Loom 등 호기심 많은 분들이 사용 중입니다.",

  /* Sample chips */
  "samples.try": "샘플 사용해 보기",
  "samples.podcast.label": "팟캐스트",
  "samples.podcast.title": "Lex × Andrej Karpathy",
  "samples.tutorial.label": "튜토리얼",
  "samples.tutorial.title": "Next.js로 만들기",
  "samples.interview.label": "인터뷰",
  "samples.interview.title": "Steve Jobs · 1995",

  /* Hero stats band */
  "stats.in.label": "오디오 시간",
  "stats.in.value": "12,840",
  "stats.summaries.label": "생성된 요약",
  "stats.summaries.value": "94,217",
  "stats.languages.label": "언어",
  "stats.languages.value": "23",
  "stats.rating.label": "평균 평점",
  "stats.rating.value": "4.9",

  /* Hub spec (home-only). */
  "section.spec.eyebrow": "허브 작동 방식",
  "section.spec.number": "01",
  "section.spec.title.a": "하나의 워크스페이스.",
  "section.spec.title.b": "세 개의 미터.",
  "section.spec.title.c": "할당량 다툼 없음.",
  "section.spec.subtitle":
    "대부분의 AI 번들은 모든 도구를 하나의 크레딧 풀에 욱여넣어 — 팟캐스트 하나가 에세이 예산을 다 잡아먹습니다. Hubly는 사용량을 세 가지 직교 미터(동영상 분, 텍스트 토큰, 생성 이미지)로 나눕니다. 한 번만 플랜을 고르세요; 각 도구는 알맞은 미터에서 차감됩니다.",
  "section.spec.note": "하나의 구독. 세 개의 미터. 열 개의 도구. 열두 개의 언어.",

  "spec.meter.video.label": "동영상 미터",
  "spec.meter.video.unit": "분",
  "spec.meter.video.tools": "YouTube · 팟캐스트 · 트랜스크립트",
  "spec.meter.video.copy": "소스 길이에 비례해 사용합니다. 30분짜리 인터뷰와 30분짜리 강의는 동일한 비용 — 러닝타임만이 유일한 변수입니다.",

  "spec.meter.tokens.label": "텍스트 미터",
  "spec.meter.tokens.unit": "토큰",
  "spec.meter.tokens.tools": "PDF · 노트 · 개요 · 리서치 · 글쓰기",
  "spec.meter.tokens.copy": "입력 + 출력 토큰을 계산합니다. 4페이지 브리프와 40페이지 덱이 같은 양동이에서 차감됩니다 — 실제 처리된 단어 양에 비례합니다.",

  "spec.meter.images.label": "미디어 미터",
  "spec.meter.images.unit": "이미지",
  "spec.meter.images.tools": "생성 · 편집 · 업스케일",
  "spec.meter.images.copy": "생성된 에셋마다 카운트. 플랜 내라면 프롬프트별 추가 요금 없이 마음에 드는 결과를 얻을 때까지 자유롭게 반복할 수 있습니다.",

  "spec.tools.label": "운영 중 또는 출시 예정 도구",
  "spec.langs.label": "첫날부터 지원되는 출력 언어",
  "spec.langs.value": "12",
  "spec.tools.value": "10",
  "spec.plans.label": "모든 플랜이 모든 도구 사용 가능",
  "spec.plans.value": "4",

  "spec.cycle.auto": "플랜 자동 순환 중 · 점을 클릭하면 고정됩니다",
  "spec.cycle.held": "고정됨 · 다른 플랜을 클릭하면 비교, 잠시 후 자동 재개",

  /* Compression visualization */
  "section.compression.eyebrow": "압축",
  "section.compression.number": "01",
  "section.compression.title.a": "두 시간을",
  "section.compression.title.b": "두 시간",
  "section.compression.title.c": "커피 한 잔의 시간으로.",
  "section.compression.subtitle":
    "긴 형식의 오디오는 풍부하지만 시간이 많이 걸립니다. Hubly는 빽빽한 자막을 실제로 훑어볼 수 있는 구조화된 인사이트로 바꿔줍니다.",
  "section.compression.in.label": "입력",
  "section.compression.out.label": "출력",
  "section.compression.in.value": "2시간 14분",
  "section.compression.out.value": "47초 분량",
  "section.compression.note": "인사이트는 그대로, 군더더기는 가차없이.",
  "compression.chapters.intro": "도입",
  "compression.chapters.framework": "프레임워크",
  "compression.chapters.case_study": "사례 연구",
  "compression.chapters.qa": "Q&A",
  "compression.chapters.closing": "마무리",
  "compression.input.note1": "원본 자막 · 22,418단어",
  "compression.input.note2": "잡음 · 군더더기 · 반복",
  "compression.connector.compress": "압축",
  "compression.connector.ratio": "비율 · 168×",

  /* Live preview card on the hero */
  "preview.live_label": "실시간 미리보기 · 02:14:08",
  "preview.status_ready": "준비됨",
  "preview.title.a": "프레임워크가",
  "preview.title.b": "생산성을 잡아먹는 방식",
  "preview.subtitle.a": "게스트는 다음을 주장합니다:",
  "preview.subtitle.b": "학습 속도",
  "preview.subtitle.c":
    "가 산출 속도를 능가하며, 신입에게 사용하는 4단계 루프를 공유합니다.",
  "preview.chapters.intro": "소개",
  "preview.chapters.framework": "프레임워크",
  "preview.chapters.case_study": "사례 연구: 확장",
  "preview.chapters.closing": "마무리 생각",
  "preview.topics.product": "제품",
  "preview.topics.strategy": "전략",
  "preview.topics.ai": "AI",
  "preview.topics.iteration": "반복",
  "preview.topics.frameworks": "프레임워크",
  "preview.badge_ai_native": "AI 네이티브",
  "preview.footer": "4.2초 만에 생성 · 12개 챕터 · 8개 핵심 요점",

  /* Hero stats band (full-width row under the hero) */
  "stats_band.in.tag": "입력",
  "stats_band.in.value": "2시간 14분",
  "stats_band.in.label": "평균 팟캐스트 길이",
  "stats_band.out.tag": "출력",
  "stats_band.out.value": "47초",
  "stats_band.out.label": "전체 요약 읽는 시간",
  "stats_band.detected.tag": "감지됨",
  "stats_band.detected.value": "12",
  "stats_band.detected.label": "챕터 · 8개 핵심 요점",

  /* CTA banner above the footer */
  "cta.eyebrow": "준비됐어요 · 압축 시작",
  "cta.title.a": "그만 보세요.",
  "cta.title.b": "이제",
  "cta.title.c": "알아가세요.",
  "cta.body":
    "YouTube URL을 붙여넣으세요. 몇 초 만에 다국어로 구조화된 요약을 받아보세요. 처음 2시간은 무료 — 신용카드 불필요.",
  "cta.button": "무료로 시작",
  "cta.button_logged": "대시보드 열기",

  /* Usage strip on the home page */
  "usage_strip.signed_in_as": "로그인 사용자",

  /* How it works */
  "section.how.eyebrow": "사용 방법",
  "section.how.title": "URL에서 인사이트까지 단 3단계",
  "section.how.title.prefix": "URL에서 인사이트까지",
  "section.how.title.accent": "3단계",
  "section.how.title.suffix": "면 충분",
  "section.how.s1.badge": "01 — 입력",
  "section.how.s2.badge": "02 — 처리",
  "section.how.s3.badge": "03 — 출력",
  "section.how.s1.title": "링크 붙여넣기",
  "section.how.s1.body":
    "어떤 YouTube URL이든 붙여넣으세요. 검증하고 메타데이터를 가져와 자막을 준비합니다.",
  "section.how.s2.title": "AI가 콘텐츠 처리",
  "section.how.s2.body":
    "긴 자막은 청크로 나누고 점진적으로 요약한 뒤 구조화된 결과로 병합합니다.",
  "section.how.s3.title": "읽고, 복사하고, 공유하세요",
  "section.how.s3.body":
    "챕터, 인용구, 실행 항목이 포함된 풍부한 요약을 받고 마크다운으로 내보내세요.",

  /* Use cases */
  "section.usecases.eyebrow": "활용 사례",
  "section.usecases.title": "긴 형식 콘텐츠를 위해 만들어졌습니다",
  "section.usecases.title.prefix": "다음을 위해 만들어졌습니다:",
  "section.usecases.title.accent": "긴 형식",
  "section.usecases.title.suffix": "콘텐츠",
  "section.usecases.podcasts.title": "팟캐스트",
  "section.usecases.podcasts.body":
    "3시간짜리 인터뷰를 5분 만에 따라잡으세요 — 디테일은 그대로.",
  "section.usecases.tutorials.title": "튜토리얼",
  "section.usecases.tutorials.body":
    "단계별 지침, 코드 참조, 챕터 타임스탬프를 추출합니다.",
  "section.usecases.interviews.title": "인터뷰",
  "section.usecases.interviews.body":
    "각 화자의 가장 강력한 인용구와 핵심 논점을 끌어냅니다.",
  "section.usecases.talks.title": "강연 & 강의",
  "section.usecases.talks.body":
    "강의를 학습 노트, FAQ, 실행 가능한 항목으로 변환합니다.",

  /* Features */
  "section.features.eyebrow": "기능",
  "section.features.title": "더 빠르게 배우는 데 필요한 모든 것",
  "section.features.title.prefix": "필요한 모든 것,",
  "section.features.title.accent": "더 빠르게 배우세요.",
  "section.features.f1.title": "구조화된 JSON 출력",
  "section.features.f1.body":
    "챕터, 인용구, 실행 항목, FAQ가 포함된 안정적인 스키마.",
  "section.features.f2.title": "스마트 청킹",
  "section.features.f2.body":
    "2시간짜리 영상도 점진적으로 요약하고 병합해 처리합니다.",
  "section.features.f3.title": "다국어 지원",
  "section.features.f3.body":
    "i18n 우선 설계. 독자의 언어로 요약을 제공합니다.",
  "section.features.f4.title": "SEO & AI 친화적",
  "section.features.f4.body":
    "Schema.org, 사이트맵, llms.txt — 사람과 에이전트 모두 발견 가능.",
  "section.features.f5.title": "번개처럼 빠름",
  "section.features.f5.body":
    "스트리밍 응답, 엣지 친화적 라우트, UI 차단 없음.",
  "section.features.f6.title": "프라이버시 중심",
  "section.features.f6.body":
    "명시적으로 저장하지 않는 한 자막을 보관하지 않습니다.",

  /* FAQ */
  "section.faq.eyebrow": "FAQ",
  "section.faq.title": "질문에 대한 답변",
  "section.faq.title.prefix": "질문에",
  "section.faq.title.accent": "답합니다.",
  "section.faq.subtitle": "짧고, 직접적이며, 마케팅 미사여구는 없습니다.",
  "section.faq.q1": "어떤 영상이 지원되나요?",
  "section.faq.a1":
    "팟캐스트, 인터뷰, 튜토리얼, 강연 등 자막(자동 생성 또는 사람이 만든)이 있는 모든 공개 YouTube 영상이 지원됩니다.",
  "section.faq.q2": "영상 길이는 얼마나 길 수 있나요?",
  "section.faq.a2":
    "보통 2시간짜리 팟캐스트를 처리합니다. 무료 플랜은 총 2시간까지, 유료 플랜은 월 100시간까지 가능합니다.",
  "section.faq.q3": "내 데이터가 저장되나요?",
  "section.faq.a3":
    "자막은 메모리에서 처리됩니다. 사용자가 명시적으로 계정에 저장한 요약만 보관합니다.",
  "section.faq.q4": "요약을 내보낼 수 있나요?",
  "section.faq.a4":
    "네 — 마크다운으로 복사하거나 .md 파일로 다운로드할 수 있습니다. PDF와 Notion 내보내기는 로드맵에 있습니다.",
  "section.faq.q5": "어떤 언어가 지원되나요?",
  "section.faq.a5":
    "인터페이스는 영어와 스페인어로 제공됩니다. 요약은 원본 영상의 언어로 생성할 수 있습니다.",

  /* Testimonials */
  "section.testimonials.eyebrow": "사용자의 말",
  "section.testimonials.number": "04",
  "section.testimonials.title": "실제로 재생 버튼을 누르는 분들을 위해 만들어졌습니다.",
  "section.testimonials.title.prefix": "다음과 같은 분들을 위해 만들어졌습니다:",
  "section.testimonials.title.accent": "실제로 재생 버튼을 누르는 분들.",
  "t1.quote":
    "생산성 앱 세 개를 해지했어요. 매일 아침 여는 유일한 도구입니다.",
  "t1.author": "Maya R.",
  "t1.role": "Product, Linear",
  "t2.quote":
    "드디어 원본 자료를 존중하는 요약기를 만났습니다. 인용구는 진짜고, 핵심 요점은 가볍지 않아요.",
  "t2.author": "Daniel V.",
  "t2.role": "연구원",
  "t3.quote":
    "2시간짜리 Lex 에피소드 → 4초 만에 12개 챕터. 출퇴근이 200% 더 유용해졌어요.",
  "t3.author": "Nadia K.",
  "t3.role": "Eng. Manager, Stripe",
};
