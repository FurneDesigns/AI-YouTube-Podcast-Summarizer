/**
 * KO — secondary strings.
 */
export const secondary: Record<string, string> = {
  /* Verify page */
  "verify.success.title.a": "이메일",
  "verify.success.title.b": "확인 완료.",
  "verify.success.body.prefix": "모든 준비가 끝났습니다,",
  "verify.success.body.suffix":
    "님. 무료 2시간 요약이 준비되었습니다.",
  "verify.error.invalid.title": "이 링크는 유효하지 않습니다.",
  "verify.error.invalid.body":
    "링크가 만료되었거나(7일간 유효) 이미 사용되었을 수 있습니다. 로그인하여 새 링크를 받아보세요.",
  "verify.error.unknown.title": "이 이메일을 인증할 수 없습니다.",
  "verify.error.unknown.body":
    "이 계정이 더 이상 존재하지 않거나 이메일이 변경되었습니다. 로그인하여 링크를 새로 고치세요.",
  "verify.resend": "확인 메일 재전송",
  "verify.resend.sending": "보내는 중…",
  "verify.resend.sent": "이메일을 보냈습니다",
  "verify.signin_retry": "다시 시도하려면 로그인",

  /* Welcome modal (post-signup) */
  "welcome.badge": "환영합니다",
  "welcome.title.prefix": "감사합니다,",
  "welcome.body":
    "마지막 단계입니다. 매직 링크가 포함된 이메일을 방금 보냈습니다 — 클릭하여 주소를 확인하고 무료 2시간 요약을 잠금 해제하세요.",
  "welcome.didnt_get": "받지 못하셨나요?",
  "welcome.didnt_get.body":
    "스팸함을 확인하거나 이메일을 다시 보내드릴 수 있습니다. 링크는 7일간 유효합니다.",
  "welcome.cta": "확인",

  /* Verified modal */
  "verified.badge": "준비 완료",
  "verified.title.a": "이메일",
  "verified.title.b": "확인됨",
  "verified.body.prefix": "모든 준비가 끝났습니다,",
  "verified.body.suffix":
    "님. 무료 2시간 요약이 준비되었습니다 — 어떤 YouTube URL이든 붙여넣으면 나머지는 저희가 처리합니다.",
  "verified.cta.try": "요약 시도",
  "verified.cta.stay": "여기 머무르기",

  /* Locked dashboard */
  "locked.eyebrow": "계정 보류 중",
  "locked.title.prefix": "마지막 단계,",
  "locked.body":
    "이메일을 확인하기 전까지 대시보드, 사용량, 요약 기록이 잠겨 있습니다. 아래 주소로 매직 링크를 보냈으니, 클릭하면 모든 것이 잠금 해제됩니다.",
  "locked.sent_to": "보낸 곳",
  "locked.note": "◦ 링크 7일간 유효 · 보이지 않으면 스팸함 확인",
  "locked.steps.s1.title": "받은 편지함 열기",
  "locked.steps.s1.body":
    "아래 주소로 링크를 보냈습니다. 보이지 않으면 스팸함을 확인하세요.",
  "locked.steps.s2.title": "“이메일 확인” 클릭",
  "locked.steps.s2.body":
    "이메일의 매직 링크를 누르면 주소 소유 확인이 완료됩니다.",
  "locked.steps.s3.title": "여기로 돌아오기",
  "locked.steps.s3.body":
    "대시보드, 사용량, 기록이 자동으로 잠금 해제됩니다.",

  /* Verify banner (in dashboard before verification) */
  "verify_banner.title": "이메일 미인증",
  "verify_banner.body.prefix": "다음 주소로 확인 링크를 보냈습니다:",
  "verify_banner.body.suffix": ". 클릭하여 모두 잠금 해제하세요.",

  /* Upgrade modal (rate limit) */
  "upgrade.badge": "한도 도달",
  "upgrade.title.a": "이제",
  "upgrade.title.b": "레벨업할 시간",
  "upgrade.body.prefix": "사용 가능한",
  "upgrade.body.suffix": " 한도를 모두 사용했습니다. 업그레이드하여 중단 없이 요약을 계속하세요.",
  "upgrade.cta.see": "플랜 보기",
  "upgrade.cta.later": "나중에",
  "upgrade.over.prefix": "이",
  "upgrade.over.middle": "영상은 다음을 초과합니다:",
  "upgrade.over.suffix": "플랜 한도.",
  "upgrade.plans.title": "플랜을 선택하고 계속하세요",
  "upgrade.plan.upgrade": "업그레이드",
  "upgrade.plan.redirecting": "리디렉션 중…",
  "upgrade.plan.current": "현재 플랜",
  "upgrade.plan.popular": "인기",
  "upgrade.plan.hours.starter": "월 10시간",
  "upgrade.plan.hours.pro": "월 30시간",
  "upgrade.plan.hours.business": "월 100시간",

  /* Anonymous (pre-signup) gate modal */
  "anon.badge.duration": "45분 한도",
  "anon.badge.quota": "무료 요약 사용됨",
  "anon.title.duration.a": "참고하세요 — 이건",
  "anon.title.duration.b": "긴 영상이에요",
  "anon.title.quota.a": "이미 사용했습니다:",
  "anon.title.quota.b": "무료 요약",
  "anon.body.duration.prefix": "이 영상의 길이는",
  "anon.body.duration.middle": "입니다. 계정 없이는 영상당 무료 요약을 다음으로 제한합니다:",
  "anon.body.duration.suffix": ".",
  "anon.body.quota":
    "단 한 번의 무료 요약을 이미 사용했습니다. 무료 계정을 만들면 매월 2시간의 영상과 모든 요약이 저장된 기록을 받을 수 있습니다.",
  "anon.free.eyebrow": "무료 계정",
  "anon.free.title.a": "월 2시간,",
  "anon.free.title.b": "무료로 제공",
  "anon.free.bullet.hours": "매월 2시간의 영상 요약, 카드 등록 불필요",
  "anon.free.bullet.history": "모든 요약을 프로젝트별로 저장 및 정리",
  "anon.free.bullet.translate": "12개 언어로 번역, 내보내기, 공유",
  "anon.cta.later": "나중에",
  "anon.cta.signup": "무료 계정 만들기",

  /* Manage-billing modal (paying users) */
  "billing.badge": "플랜 관리",
  "billing.title.a": "내",
  "billing.title.b": "플랜",
  "billing.body.renews": "다음 날짜에 자동 갱신됩니다:",
  "billing.body.canceling.prefix": "플랜은 다음 날짜까지 유지됩니다:",
  "billing.body.canceling.suffix": ". 그 후에는 Free로 전환됩니다.",
  "billing.cancel.cta": "구독 취소",
  "billing.cancel.confirm": "확실하신가요? 결제 주기 종료까지 계속 사용 가능합니다.",
  "billing.cancel.confirm.yes": "네, 결제 주기 종료 시 취소",
  "billing.cancel.confirm.no": "플랜 유지",
  "billing.cancel.pending": "취소 중…",
  "billing.resume.cta": "구독 재개",
  "billing.resume.pending": "재개 중…",
  "billing.payment.cta": "결제 수단 업데이트",
  "billing.plans.title": "플랜 변경",
  "billing.close": "닫기",

  /* Upgrade success banner */
  "upgrade.success.title": "플랜 업그레이드됨",
  "upgrade.success.body.with_plan":
    "{plan}에 오신 것을 환영합니다. 새 월별 한도가 활성화되었습니다.",
  "upgrade.success.body.generic":
    "새 플랜이 활성화되었습니다. 더 높은 월별 한도가 잠금 해제되었습니다.",
};
