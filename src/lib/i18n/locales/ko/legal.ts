/**
 * KO — legal strings.
 */
export const legal: Record<string, string> = {
  /* ====================== /contact ====================== */
  "contact.eyebrow": "문의",
  "contact.number": "C · 01",
  "contact.title.a": "안녕하세요라고",
  "contact.title.b": "인사",
  "contact.title.c": "해 주세요. 모두 읽습니다.",
  "contact.subtitle":
    "버그, 기능 아이디어, 파트너십 또는 따뜻한 메시지 — 어떤 내용이든 아래 받은 편지함으로 직접 연결됩니다.",

  "contact.channels.label": "채널",
  "contact.channel.email": "이메일",
  "contact.channel.twitter": "X / Twitter",
  "contact.channel.github": "GitHub",
  "contact.channel.status": "상태",
  "contact.channel.status.value": "모든 시스템 정상",

  "contact.hours.title": "운영 시간",
  "contact.hours.body":
    "유럽의 작은 팀입니다. 보통 1영업일 이내, 종종 더 빠르게 회신합니다.",
  "contact.hours.window": "월–금 · 09:00–18:00 CET",

  /* Form */
  "contact.form.topic": "주제",
  "contact.form.topic.general": "일반",
  "contact.form.topic.sales": "영업 / 가격",
  "contact.form.topic.bug": "버그 신고",
  "contact.form.topic.feature": "기능 요청",
  "contact.form.topic.press": "언론",
  "contact.form.field.name": "이름",
  "contact.form.field.email": "이메일",
  "contact.form.field.message": "메시지",
  "contact.form.placeholder.name": "Ada Lovelace",
  "contact.form.placeholder.email": "ada@example.com",
  "contact.form.placeholder.message":
    "무엇을 만들고 계신지, 무엇이 고장났는지, Hubly가 무엇을 할 수 있길 바라시는지 알려주세요…",
  "contact.form.reply_within": "◦ 24시간 이내 회신",
  "contact.form.cta": "메시지 보내기",
  "contact.form.cta.sending": "보내는 중…",

  "contact.success.title": "메시지가 전송되었습니다.",
  "contact.success.body":
    "{name}님 감사합니다. 메시지를 받았으며 1영업일 이내에 {email}로 회신하겠습니다.",
  "contact.success.cta": "다른 메시지 보내기",

  "contact.error.send": "메시지를 보낼 수 없습니다. 다시 시도하거나 hello@hubly.app으로 직접 이메일을 보내주세요.",

  /* ====================== /privacy ====================== */
  "privacy.eyebrow": "개인정보",
  "privacy.number": "L · 01",
  "privacy.title.a": "당신의 데이터,",
  "privacy.title.b": "쉬운 말로.",
  "privacy.subtitle":
    "다크 패턴, 예상치 못한 데이터 공유, 운영에 필요 없는 추적은 없습니다.",
  "privacy.updated": "2026-04-27",

  "privacy.intro":
    "이 정책은 Hubly의 AI YouTube & 팟캐스트 요약기를 사용할 때 어떤 데이터를 수집하고, 왜 수집하며, 어디에 보관하고, 삭제를 요청하는 방법을 설명합니다. 불분명한 부분이 있다면 {emailLink}로 이메일을 보내주시면 사람이 답변합니다.",

  "privacy.h.collect": "수집하는 정보",
  "privacy.collect.account":
    "계정 데이터 — 이메일, 해시된 비밀번호(또는 매직 링크 토큰), 표시 이름. 인증에 사용됩니다.",
  "privacy.collect.usage":
    "사용 데이터 — 처리된 영상 분량과 계정 연결. 플랜 한도 적용 및 정확한 청구를 위해 사용됩니다.",
  "privacy.collect.summaries":
    "저장된 요약 — 사용자가 명시적으로 저장한 요약만. 자막은 메모리에서 처리되며 저장하지 않는 한 보관되지 않습니다.",
  "privacy.collect.logs":
    "운영 로그 — 요청 상태, 오류 코드, 익명화된 타이밍 데이터. 디버깅을 위해 30일간 보관됩니다.",

  "privacy.h.dont_collect": "수집하지 않는 정보",
  "privacy.dont.tracking": "웹 전반에 걸쳐 추적하지 않습니다.",
  "privacy.dont.sell": "데이터를 판매하지 않습니다, 절대로.",
  "privacy.dont.transcripts":
    "요약하는 모든 영상의 원본 자막을 저장하지 않습니다.",
  "privacy.dont.train": "저장된 요약으로 모델을 학습시키지 않습니다.",

  "privacy.h.where": "데이터 보관 위치",
  "privacy.where.body":
    "Hubly는 Vercel에서 실행되며 관리형 Postgres 데이터베이스(유럽 및 북미 지역)를 사용합니다. Stripe가 결제 데이터를 처리하며, 카드 전체 번호는 저희가 보지 않습니다. AI 추론은 OpenAI의 데이터 사용 정책에 따라 OpenAI API를 통해 수행됩니다.",

  "privacy.h.rights": "권리",
  "privacy.rights.body":
    "모든 데이터 사본을 요청하거나, 잘못된 정보를 수정하거나, 언제든 계정 삭제를 요청할 수 있습니다. {emailLink}로 이메일을 보내시면 30일 이내에 처리합니다. EU/UK 거주자는 GDPR 권리, 캘리포니아 거주자는 CCPA 권리가 적용됩니다.",

  "privacy.h.cookies": "쿠키",
  "privacy.cookies.body":
    "인증과 언어 환경설정을 기억하기 위해 소수의 1차 쿠키를 사용합니다. 제3자 광고 쿠키는 사용하지 않습니다.",

  "privacy.h.changes": "정책 변경",
  "privacy.changes.body":
    "중요한 변경이 있을 때는 이 페이지 상단의 날짜를 갱신하고 계정 보유자에게 이메일로 알립니다. 이전 버전은 요청 시 보관됩니다.",

  "privacy.quote":
    "Hubly에서 개인정보 보호는 체크박스가 아닌 제품 원칙입니다.",

  /* ====================== /terms ====================== */
  "terms.eyebrow": "약관",
  "terms.number": "L · 02",
  "terms.title.a": "짧은",
  "terms.title.b": "버전입니다.",
  "terms.title.c": "훌륭하게 행동하세요.",
  "terms.subtitle":
    "Hubly를 사용함으로써 이 약관에 동의합니다. 의도적으로 짧게 만들었습니다. 법무팀이 손을 댔지만 읽기 쉽게 유지했습니다.",
  "terms.updated": "2026-04-27",

  "terms.h.service": "1. 서비스",
  "terms.service.body":
    "Hubly(“당사”, “우리”)는 {siteLink}에서 제공되는 AI YouTube & 팟캐스트 요약 서비스를 운영합니다. 언제든 기능을 개선, 변경, 중단할 수 있으며, 적극적으로 사용 중인 항목을 제거할 때는 합리적인 사전 통지를 합니다.",

  "terms.h.account": "2. 계정",
  "terms.account.body":
    "자격 증명을 안전하게 보관하고 계정에서 발생하는 모든 활동에 책임을 지셔야 합니다. 침해가 의심되면 {emailLink}로 알려주세요.",

  "terms.h.use": "3. 사용 정책",
  "terms.use.b1":
    "Hubly를 사용해 저작권을 침해하거나, 타인을 괴롭히거나, 접근 권한이 없는 콘텐츠를 처리하지 마세요.",
  "terms.use.b2":
    "플랜 한도를 우회하거나 서비스를 스크래핑하지 마세요.",
  "terms.use.b3":
    "AI 파이프라인을 리버스 엔지니어링하여 복제 제품으로 재배포하려 하지 마세요.",
  "terms.use.body":
    "이 규칙을 위반하는 계정은 정지될 수 있습니다.",

  "terms.h.billing": "4. 결제",
  "terms.billing.b1":
    "무료 플랜: 무료, 총 영상 시간 2시간 한도.",
  "terms.billing.b2":
    "유료 플랜은 매월 갱신됩니다. 언제든 취소 가능 — 현재 결제 주기 종료까지 액세스가 유지됩니다.",
  "terms.billing.b3":
    "사용량이 플랜을 초과해도 자동 청구하지 않습니다 — 먼저 묻습니다.",
  "terms.billing.b4":
    "EU 고객은 유로로 청구되며, 해당 지역에 따라 VAT가 추가됩니다.",

  "terms.h.refunds": "5. 환불",
  "terms.refunds.body":
    "유료 구독 후 14일 이내에 {emailLink}로 이메일을 보내시면 전액 환불해 드립니다 — 사유 설명 불필요. 그 이후에는 현재 결제 주기 환불은 어렵지만 취소하면 향후 청구가 중단됩니다.",

  "terms.h.ip": "6. 콘텐츠 & 지적재산권",
  "terms.ip.body":
    "사용자가 가리키는 영상과 우리가 생성한 요약의 전체 소유권은 사용자에게 있습니다. 우리는 Hubly 제품, 브랜드, 코드의 소유권을 유지합니다.",

  "terms.h.warranty": "7. 보증 & 책임",
  "terms.warranty.body":
    "Hubly는 “있는 그대로” 제공됩니다. AI 요약은 모델 출력이며 오류가 있을 수 있습니다 — 법적, 의료, 안전 결정의 유일한 출처로 사용하지 마세요. 모든 청구에 대한 총 책임은 지난 12개월간 지불한 금액으로 제한됩니다.",

  "terms.h.termination": "8. 해지",
  "terms.termination.body":
    "언제든 설정에서 또는 이메일로 계정을 삭제할 수 있습니다. 약관을 위반하는 계정은 해지될 수 있으며, 사유를 알리고 먼저 요약을 내보낼 기회를 드립니다.",

  "terms.h.law": "9. 준거법",
  "terms.law.body":
    "이 약관은 스페인 법률에 따릅니다. 분쟁은 바르셀로나 법원의 관할이며, 현지 소비자법이 더 강한 권리를 부여하는 경우는 예외입니다.",

  "terms.h.contact": "10. 문의",
  "terms.contact.body":
    "이 약관에 대한 질문이 있으신가요? {emailLink}로 문의해 주세요.",

  "terms.tldr":
    "요약 — 좋은 시민이 되어 주시고, 유료 기능을 사용한다면 결제해 주세요. 우리는 Hubly를 훌륭하게 유지하기 위해 합리적으로 할 수 있는 모든 것을 하겠습니다.",

  /* Shared */
  "legal.last_updated": "최종 업데이트",
};
