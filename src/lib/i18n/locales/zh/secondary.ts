/**
 * ZH — secondary strings.
 */
export const secondary: Record<string, string> = {
  /* Verify page */
  "verify.success.title.a": "邮箱",
  "verify.success.title.b": "已确认。",
  "verify.success.body.prefix": "一切就绪，",
  "verify.success.body.suffix":
    "。你的两小时免费摘要额度已就绪。",
  "verify.error.invalid.title": "该链接无效。",
  "verify.error.invalid.body":
    "链接可能已过期（链接有效期 7 天）或已被使用。请登录以重新发送一份新链接。",
  "verify.error.unknown.title": "我们无法验证该邮箱。",
  "verify.error.unknown.body":
    "该账号已不存在或邮箱已更改。请尝试登录以刷新链接。",
  "verify.resend": "重新发送确认",
  "verify.resend.sending": "发送中…",
  "verify.resend.sent": "邮件已发送",
  "verify.signin_retry": "登录重试",

  /* Welcome modal (post-signup) */
  "welcome.badge": "欢迎加入",
  "welcome.title.prefix": "感谢，",
  "welcome.body":
    "最后一步。我们刚刚发送了一封含魔法链接的邮件——点击它确认你的邮箱并解锁两小时免费摘要额度。",
  "welcome.didnt_get": "没收到？",
  "welcome.didnt_get.body":
    "请检查垃圾邮件，或让我们重新发送。链接有效期 7 天。",
  "welcome.cta": "知道了",

  /* Verified modal */
  "verified.badge": "全部就绪",
  "verified.title.a": "邮箱",
  "verified.title.b": "已确认",
  "verified.body.prefix": "一切就绪，",
  "verified.body.suffix":
    "。你的两小时免费摘要额度已就绪——粘贴任意 YouTube 链接，剩下的交给我们。",
  "verified.cta.try": "试一份摘要",
  "verified.cta.stay": "留在这里",

  /* Locked dashboard */
  "locked.eyebrow": "账户暂停",
  "locked.title.prefix": "最后一步，",
  "locked.body":
    "在确认邮箱前，仪表盘、用量和摘要历史都会被锁定。我们已向下方地址发送了魔法链接——点击它即可全部解锁。",
  "locked.sent_to": "已发送至",
  "locked.note": "◦ 链接有效 7 天 · 没收到请检查垃圾邮件",
  "locked.steps.s1.title": "打开收件箱",
  "locked.steps.s1.body":
    "我们已将链接发送至下方地址。如果没看到请检查垃圾邮件。",
  "locked.steps.s2.title": "点击「确认我的邮箱」",
  "locked.steps.s2.body":
    "点击邮件中的魔法链接，证明你拥有该邮箱。",
  "locked.steps.s3.title": "回到这里",
  "locked.steps.s3.body":
    "你的仪表盘、用量和历史会自动解锁。",

  /* Verify banner (in dashboard before verification) */
  "verify_banner.title": "邮箱尚未验证",
  "verify_banner.body.prefix": "我们已发送确认链接至",
  "verify_banner.body.suffix": "。点击它以解锁全部功能。",

  /* Upgrade modal (rate limit) */
  "upgrade.badge": "已达上限",
  "upgrade.title.a": "是时候",
  "upgrade.title.b": "升级了",
  "upgrade.body.prefix": "你已用完",
  "upgrade.body.suffix": "额度。升级即可继续不间断地总结。",
  "upgrade.cta.see": "查看套餐",
  "upgrade.cta.later": "稍后再说",
  "upgrade.over.prefix": "这个",
  "upgrade.over.middle": "视频会让你超出套餐",
  "upgrade.over.suffix": "。",
  "upgrade.plans.title": "选择一个套餐继续",
  "upgrade.plan.upgrade": "升级",
  "upgrade.plan.redirecting": "跳转中…",
  "upgrade.plan.current": "当前套餐",
  "upgrade.plan.popular": "热门",
  "upgrade.plan.hours.starter": "每月 10 小时",
  "upgrade.plan.hours.pro": "每月 30 小时",
  "upgrade.plan.hours.business": "每月 100 小时",

  /* Anonymous (pre-signup) gate modal */
  "anon.badge.duration": "45 分钟限制",
  "anon.badge.quota": "已使用免费摘要",
  "anon.title.duration.a": "提醒——这是一份",
  "anon.title.duration.b": "长视频",
  "anon.title.quota.a": "你已用完",
  "anon.title.quota.b": "免费摘要",
  "anon.body.duration.prefix": "这个视频时长",
  "anon.body.duration.middle": "。未注册账号时，免费摘要每个视频上限为",
  "anon.body.duration.suffix": "。",
  "anon.body.quota":
    "你已使用了一次免费摘要。创建免费账号，每月可获得 2 小时视频额度——并保留每份摘要的历史。",
  "anon.free.eyebrow": "免费账号",
  "anon.free.title.a": "每月 2 小时，",
  "anon.free.title.b": "免费赠送",
  "anon.free.bullet.hours": "每月 2 小时视频摘要，无需信用卡",
  "anon.free.bullet.history": "保存所有摘要，按项目整理",
  "anon.free.bullet.translate": "12 种语言的翻译、导出与分享",
  "anon.cta.later": "稍后再说",
  "anon.cta.signup": "创建免费账号",

  /* Manage-billing modal (paying users) */
  "billing.badge": "管理套餐",
  "billing.title.a": "你的",
  "billing.title.b": "套餐",
  "billing.body.renews": "自动续订时间",
  "billing.body.canceling.prefix": "你的套餐保持有效至",
  "billing.body.canceling.suffix": "。之后将切换至 Free。",
  "billing.cancel.cta": "取消订阅",
  "billing.cancel.confirm": "确定吗？你在周期结束前仍可使用。",
  "billing.cancel.confirm.yes": "确定，在周期末取消",
  "billing.cancel.confirm.no": "保留我的套餐",
  "billing.cancel.pending": "取消中…",
  "billing.resume.cta": "恢复订阅",
  "billing.resume.pending": "恢复中…",
  "billing.payment.cta": "更新支付方式",
  "billing.plans.title": "切换套餐",
  "billing.close": "关闭",

  /* Upgrade success banner */
  "upgrade.success.title": "套餐已升级",
  "upgrade.success.body.with_plan":
    "欢迎来到 {plan}。新的月度限额已生效。",
  "upgrade.success.body.generic":
    "新套餐已生效。更高的月度限额已解锁。",
};
