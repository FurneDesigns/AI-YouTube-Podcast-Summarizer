/**
 * KO — auth strings.
 */
export const auth: Record<string, string> = {
  /* Sign in */
  "auth.signin.title": "다시 오신 것을 환영합니다.",
  "auth.signin.subtitle":
    "로그인하여 요약 기록을 보관하고 유료 플랜을 잠금 해제하세요.",
  "auth.signin.cta": "로그인",
  "auth.signin.no_account": "아직 계정이 없으신가요?",
  "auth.signin.create": "계정 만들기",
  "auth.signin.title.welcome": "환영합니다",
  "auth.signin.title.back": "다시 만나서 반가워요.",
  "auth.signin.eyebrow": "로그인",

  /* Sign up */
  "auth.signup.title": "계정을 만드세요.",
  "auth.signup.subtitle":
    "2시간의 요약을 무료로 제공합니다. 카드 등록 불필요.",
  "auth.signup.cta": "계정 만들기",
  "auth.signup.have_account": "이미 계정이 있으신가요?",
  "auth.signup.signin": "로그인",
  "auth.signup.title.make": "만들기",
  "auth.signup.title.free": "무료",
  "auth.signup.title.account": "계정.",
  "auth.signup.eyebrow": "계정 만들기",
  "auth.shell.v1": "2시간의 무료 요약",
  "auth.shell.v2": "마크다운 내보내기 · 다국어",
  "auth.shell.v3": "시작에 카드 등록 불필요",

  /* Fields */
  "auth.field.name": "이름",
  "auth.field.email": "이메일",
  "auth.field.password": "비밀번호",
  "auth.field.password_current": "현재 비밀번호",
  "auth.field.password_new": "새 비밀번호",
  "auth.field.password_new_confirm": "새 비밀번호 확인",

  /* Errors */
  "auth.error.invalid_credentials": "이메일 또는 비밀번호가 올바르지 않습니다.",
  "auth.error.email_taken": "해당 이메일로 이미 계정이 존재합니다.",
  "auth.error.weak_password": "비밀번호는 최소 8자 이상이어야 합니다.",
  "auth.error.invalid_email": "유효한 이메일을 입력해 주세요.",
  "auth.error.required": "모든 필드는 필수입니다.",
  "auth.error.password_mismatch": "새 비밀번호가 일치하지 않습니다.",
  "auth.error.password_same": "새 비밀번호는 현재 비밀번호와 달라야 합니다.",

  /* Account menu */
  "auth.signout": "로그아웃",
  "auth.dashboard": "대시보드",
  "auth.account": "계정",
  "auth.profile": "프로필",

  /* Profile page */
  "profile.title": "내 프로필",
  "profile.subtitle":
    "계정을 업데이트하고, 비밀번호를 변경하고, 인터페이스 언어를 선택하세요.",
  "profile.eyebrow": "계정",

  "profile.section.account": "계정",
  "profile.section.account.subtitle":
    "이름과 이메일 — 본인에게만 표시됩니다.",
  "profile.account.email_locked":
    "이메일 변경은 아직 셀프 서비스가 아닙니다 — 필요하시면 지원팀에 문의하세요.",
  "profile.account.member_since": "가입일",
  "profile.account.email_verified": "이메일 인증",
  "profile.account.email_verified_yes": "인증됨",
  "profile.account.email_verified_no": "아직 미인증",

  "profile.section.password": "비밀번호 변경",
  "profile.section.password.subtitle":
    "최소 8자 이상으로 설정하세요. 다른 기기에서 자동 로그아웃됩니다.",
  "profile.password.cta": "비밀번호 업데이트",
  "profile.password.success": "비밀번호가 업데이트되었습니다. 안전하게 사용하세요.",

  "profile.section.preferences": "환경설정",
  "profile.section.preferences.subtitle":
    "인터페이스 언어를 선택하세요. AI 요약은 원본 영상의 언어로 생성됩니다.",
  "profile.preferences.cta": "환경설정 저장",
  "profile.preferences.success": "환경설정이 저장되었습니다.",

  "profile.section.danger": "위험 구역",
  "profile.section.danger.subtitle":
    "계정 삭제는 영구적입니다. 모든 요약, 프로젝트, 사용 기록이 제거됩니다.",
  "profile.danger.delete": "계정 삭제",
  "profile.danger.confirm.title": "계정을 삭제하시겠습니까?",
  "profile.danger.confirm.body":
    "이는 Hubly에서 요약, 프로젝트, 사용 기록 등 모든 데이터를 영구적으로 제거합니다. 언제든 다시 가입할 수 있지만 기록은 복원되지 않습니다.",
  "profile.danger.confirm.cta": "네, 모두 삭제합니다",
};
