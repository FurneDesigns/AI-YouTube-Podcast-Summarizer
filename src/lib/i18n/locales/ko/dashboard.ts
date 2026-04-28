/**
 * KO — dashboard strings.
 */
export const dashboard: Record<string, string> = {
  "dashboard.eyebrow": "대시보드",
  "dashboard.greeting.prefix": "안녕하세요",
  "dashboard.greeting.suffix": "님.",
  "dashboard.subtitle":
    "여기에 계정, 플랜, 요약하신 모든 내용이 있습니다.",
  "dashboard.cta.new": "새 요약",

  "dashboard.plan.eyebrow": "현재 플랜",
  "dashboard.plan.scope.total": "평생",
  "dashboard.plan.scope.monthly": "월간",
  "dashboard.plan.free_desc": "Free 등급 · 총 2시간 요약",
  "dashboard.plan.cta.upgrade": "업그레이드",
  "dashboard.plan.cta.manage": "플랜 관리",

  "dashboard.stats.summaries": "요약",
  "dashboard.stats.summaries.hint": "기록에 저장됨",
  "dashboard.stats.summaries.hint.empty": "첫 요약을 실행해 보세요",
  "dashboard.stats.video_processed": "처리된 영상",
  "dashboard.stats.video_processed.hint.empty": "아직 없음",
  "dashboard.stats.minutes_short": "총 분",
  "dashboard.stats.time_saved": "절약된 시간",
  "dashboard.stats.time_saved.hint": "모든 영상을 끝까지 시청하는 것 대비",
  "dashboard.stats.time_saved.hint.empty": "영상 요약 시 표시됩니다",
  "dashboard.stats.top_lang": "주요 언어",
  "dashboard.stats.top_lang.hint.empty": "요약을 실행하면 표시됩니다",
  "dashboard.stats.minutes": "절약된 시간(분)",
  "dashboard.stats.account": "계정",

  /* Meter labels (plan card) */
  "meter.label.video": "비디오 & 오디오",
  "meter.label.tokens": "텍스트 생성",
  "meter.label.images": "AI 미디어",
  "meter.unit.video": "h:mm:ss",
  "meter.unit.tokens": "토큰",
  "meter.unit.images": "이미지",
  "meter.scope.total": "평생",
  "meter.scope.monthly": "월간",
  "meter.left": "남음",

  /* Activity log (hub D·03) */
  "dashboard.activity.label": "활동",
  "dashboard.activity.title.a": "최근",
  "dashboard.activity.title.b": "활동",
  "dashboard.activity.action.summarized": "요약함",
  "dashboard.activity.empty":
    "아직 활동이 없습니다. 위에서 도구를 선택해 시작하세요.",

  /* Per-context stat hints */
  "dashboard.stats.hub.summaries.hint": "이번 달 {thisMonth}개",
  "dashboard.stats.hub.words": "처리된 단어 수",
  "dashboard.stats.hub.words.hint": "자막에서 추출됨",
  "dashboard.stats.hub.words.empty": "요약을 시작하면 빠르게 쌓입니다",
  "dashboard.stats.hub.languages": "언어",
  "dashboard.stats.hub.languages.hint": "처리한 원본 언어",
  "dashboard.stats.hub.languages.empty": "처음부터 다국어 지원",
  "dashboard.stats.hub.tools_used": "사용한 도구",
  "dashboard.stats.hub.tools_used.hint": "기록 전체에서",
  "dashboard.stats.hub.tools_used.empty": "도구를 사용해 시작하세요",
  "dashboard.stats.hub.member_since": "가입일",
  "dashboard.stats.hub.member_since.hint": "허브에 오신 것을 환영합니다",
  "dashboard.stats.tool.usage_label": "할당량",
  "dashboard.stats.tool.usage_hint": "{plan} 플랜",
  "dashboard.stats.tool.status": "상태",
  "dashboard.stats.tool.status.live": "지금 사용 가능",
  "dashboard.stats.tool.status.stub": "준비 중",
  "dashboard.stats.tool.section_eyebrow": "도구",

  /* Hub directory */
  "dashboard.hub.eyebrow": "도구",
  "dashboard.hub.title.a": "도구를 선택해",
  "dashboard.hub.title.b": "시작하세요",
  "dashboard.hub.subtitle":
    "모든 도구가 같은 플랜으로 작동합니다. 언제든 전환하세요 — 작업물은 한 곳에 보관됩니다.",
  "dashboard.hub.section.label": "내 허브",
  "dashboard.hub.open": "열기",

  "dashboard.start.eyebrow": "요약 시작",
  "dashboard.start.title.a": "다음을 붙여넣으세요:",
  "dashboard.start.title.b": "YouTube",
  "dashboard.start.title.c": "URL.",

  "dashboard.history.eyebrow": "기록",
  "dashboard.history.title": "내 요약.",
  "dashboard.history.empty": "아직 저장된 요약이 없습니다.",
  "dashboard.history.empty.cta": "첫 요약을 시도해 보세요",
  "dashboard.history.empty.archive": "아직 보관된 항목이 없습니다.",
  "dashboard.history.empty.search": "필터와 일치하는 요약이 없습니다.",

  "dashboard.filter.search.placeholder": "제목, 요약, 주제로 검색…",
  "dashboard.filter.archive": "보관함",
  "dashboard.filter.label": "필터",
  "dashboard.filter.all": "전체",
  "dashboard.filter.unfiled": "미분류",

  "dashboard.project.new": "새 프로젝트",
  "dashboard.project.placeholder": "프로젝트 이름…",
  "dashboard.project.create": "만들기",
  "dashboard.project.delete.title": "이 프로젝트를 삭제하시겠습니까?",
  "dashboard.project.delete.body":
    "이 프로젝트 내의 요약은 미분류로 이동되며 삭제되지 않습니다.",

  "dashboard.summary.aria.actions": "카드 작업",
  "dashboard.summary.move": "프로젝트로 이동",
  "dashboard.summary.archive": "보관",
  "dashboard.summary.unarchive": "보관함에서 복원",
  "dashboard.summary.delete": "삭제",
  "dashboard.summary.delete.title": "이 요약을 삭제하시겠습니까?",
  "dashboard.summary.delete.body":
    "이 작업은 영구적입니다. 자막과 AI 출력이 계정에서 제거됩니다.",
  "dashboard.summary.no_projects":
    "아직 프로젝트가 없습니다 — 필터 바에서 만들어 보세요.",

  "dashboard.summary.view": "전체 요약 보기",
  "dashboard.summary.hide": "세부 정보 숨기기",
  "dashboard.summary.archived": "보관됨",
};
