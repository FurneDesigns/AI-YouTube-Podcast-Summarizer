/**
 * ZH — auth strings.
 */
export const auth: Record<string, string> = {
  /* Sign in */
  "auth.signin.title": "欢迎回来。",
  "auth.signin.subtitle":
    "登录以保留你的摘要历史并解锁付费套餐。",
  "auth.signin.cta": "登录",
  "auth.signin.no_account": "还没有账号？",
  "auth.signin.create": "创建一个",
  "auth.signin.title.welcome": "欢迎",
  "auth.signin.title.back": "回来。",
  "auth.signin.eyebrow": "登录",

  /* Sign up */
  "auth.signup.title": "创建你的账号。",
  "auth.signup.subtitle":
    "送你两小时的免费摘要额度。无需信用卡。",
  "auth.signup.cta": "创建账号",
  "auth.signup.have_account": "已经有账号了？",
  "auth.signup.signin": "登录",
  "auth.signup.title.make": "创建一个",
  "auth.signup.title.free": "免费",
  "auth.signup.title.account": "账号。",
  "auth.signup.eyebrow": "创建账号",
  "auth.shell.v1": "免费 2 小时摘要额度",
  "auth.shell.v2": "Markdown 导出 · 多语言",
  "auth.shell.v3": "上手无需信用卡",

  /* Fields */
  "auth.field.name": "姓名",
  "auth.field.email": "邮箱",
  "auth.field.password": "密码",
  "auth.field.password_current": "当前密码",
  "auth.field.password_new": "新密码",
  "auth.field.password_new_confirm": "确认新密码",

  /* Errors */
  "auth.error.invalid_credentials": "邮箱或密码不正确。",
  "auth.error.email_taken": "该邮箱已注册。",
  "auth.error.weak_password": "密码至少为 8 个字符。",
  "auth.error.invalid_email": "请输入有效的邮箱。",
  "auth.error.required": "所有字段都是必填项。",
  "auth.error.password_mismatch": "两次输入的新密码不一致。",
  "auth.error.password_same": "新密码必须与当前密码不同。",

  /* Account menu */
  "auth.signout": "退出登录",
  "auth.dashboard": "仪表盘",
  "auth.account": "账户",
  "auth.profile": "个人资料",

  /* Profile page */
  "profile.title": "你的个人资料",
  "profile.subtitle":
    "更新账户信息、修改密码并选择界面语言。",
  "profile.eyebrow": "账户",

  "profile.section.account": "账户",
  "profile.section.account.subtitle":
    "你的姓名和邮箱——仅你自己可见。",
  "profile.account.email_locked":
    "邮箱修改尚未自助开放——如有需要请联系支持。",
  "profile.account.member_since": "加入时间",
  "profile.account.email_verified": "邮箱已验证",
  "profile.account.email_verified_yes": "已验证",
  "profile.account.email_verified_no": "尚未验证",

  "profile.section.password": "修改密码",
  "profile.section.password.subtitle":
    "请选择至少 8 个字符的密码。我们会让其他设备退出登录。",
  "profile.password.cta": "更新密码",
  "profile.password.success": "密码已更新。注意账号安全。",

  "profile.section.preferences": "偏好设置",
  "profile.section.preferences.subtitle":
    "选择界面语言。AI 摘要会以源视频的语言生成。",
  "profile.preferences.cta": "保存偏好",
  "profile.preferences.success": "偏好已保存。",

  "profile.section.danger": "危险区域",
  "profile.section.danger.subtitle":
    "删除账号是永久性的。所有摘要、项目和使用记录都会被移除。",
  "profile.danger.delete": "删除账号",
  "profile.danger.confirm.title": "删除你的账号？",
  "profile.danger.confirm.body":
    "这将永久从 Hubly 移除你的数据——摘要、项目、使用记录。你随时可以重新注册，但历史无法恢复。",
  "profile.danger.confirm.cta": "确定，全部删除",
};
