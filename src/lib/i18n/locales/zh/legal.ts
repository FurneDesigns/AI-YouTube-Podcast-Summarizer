/**
 * ZH — legal strings.
 */
export const legal: Record<string, string> = {
  /* ====================== /contact ====================== */
  "contact.eyebrow": "联系方式",
  "contact.number": "C·01",
  "contact.title.a": "说",
  "contact.title.b": "嗨",
  "contact.title.c": "。我们阅读了所有内容。",
  "contact.subtitle":
    "无论是错误、功能创意、合作伙伴关系还是只是善意的留言 - 您的收件箱到收件箱的快捷方式如下。",

  "contact.channels.label": "渠道",
  "contact.channel.email": "电子邮件",
  "contact.channel.twitter": "X/推特",
  "contact.channel.github": "GitHub",
  "contact.channel.status": "状态",
  "contact.channel.status.value": "各系统正常",

  "contact.hours.title": "办公时间",
  "contact.hours.body":
    "我们是欧洲的一个小团队。回复通常会在一个工作日内回复，而且速度往往更快。",
  "contact.hours.window": "周一至周五 · 09:00–18:00（欧洲中部时间）",

  /* Form */
  "contact.form.topic": "主题",
  "contact.form.topic.general": "一般",
  "contact.form.topic.sales": "销售/定价",
  "contact.form.topic.bug": "错误报告",
  "contact.form.topic.feature": "功能请求",
  "contact.form.topic.press": "新闻",
  "contact.form.field.name": "名称",
  "contact.form.field.email": "电子邮件",
  "contact.form.field.message": "留言",
  "contact.form.placeholder.name": "艾达·洛夫莱斯",
  "contact.form.placeholder.email": "ada@example.com",
  "contact.form.placeholder.message":
    "告诉我们您正在构建什么、损坏了什么，或者您希望 Hubly 能够做什么……",
  "contact.form.reply_within": "◦ 我们会在 24 小时内回复",
  "contact.form.cta": "发送消息",
  "contact.form.cta.sending": "正在发送...",

  "contact.success.title": "消息已发送。",
  "contact.success.body":
    "谢谢{name}。我们已收到您的消息，并将在一个工作日内回复{email}。",
  "contact.success.cta": "再发送一个",

  "contact.error.send": "无法发送消息。请重试或直接发送电子邮件至 hello@hubly.app。",

  /* ====================== /privacy ====================== */
  "privacy.eyebrow": "隐私",
  "privacy.number": "升·01",
  "privacy.title.a": "您的数据，在",
  "privacy.title.b": "简单的英语。",
  "privacy.subtitle":
    "没有黑暗模式，没有令人惊讶的数据共享，没有超出我们保持灯亮着所需的跟踪。",
  "privacy.updated": "2026-04-27",

  "privacy.intro":
    "本政策解释了当您使用我们的 AI YouTube 和 Podcast Summarizer 时 Hubly 会收集哪些数据、我们收集这些数据的原因、这些数据的存储位置以及如何要求我们删除这些数据。如果以下任何内容不清楚，请发送电子邮件至 {emailLink}，会有人回复。",

  "privacy.h.collect": "我们收集什么",
  "privacy.collect.account":
    "帐户数据 — 电子邮件、散列密码（或 magic-link 令牌）、显示名称。用于验证您的身份。",
  "privacy.collect.usage":
    "使用数据 — 处理的视频分钟数，与您的帐户关联。用于执行计划限制并正确计费。",
  "privacy.collect.summaries":
    "已保存的摘要 - 仅您明确保存的摘要。转录本在内存中进行处理，除非您保存它们，否则不会持久保存。",
  "privacy.collect.logs":
    "操作日志——请求状态、错误代码、匿名计时数据。保留30天用于调试。",

  "privacy.h.dont_collect": "我们不收集什么",
  "privacy.dont.tracking": "我们不会通过网络跟踪您。",
  "privacy.dont.sell": "我们永远不会出售您的数据。",
  "privacy.dont.transcripts":
    "我们不会存储您总结的每个视频的原始文字记录。",
  "privacy.dont.train": "我们不会根据您保存的摘要来训练模型。",

  "privacy.h.where": "数据所在的地方",
  "privacy.where.body":
    "Hubly 在 Vercel 上运行并使用托管 Postgres 数据库（欧洲和北美区域）。 Stripe 处理计费数据；我们永远不会看到您的完整卡号。 AI 推理是根据 OpenAI 的数据使用政策通过 OpenAI API 执行的。",

  "privacy.h.rights": "您的权利",
  "privacy.rights.body":
    "您可以随时请求所有数据的副本、更正任何错误或要求我们删除您的帐户。发送电子邮件至 {emailLink}，我们将在 30 天内采取行动。如果您位于欧盟/英国，则您拥有 GDPR 权利；如果您位于加利福尼亚州，则适用 CCPA 权利。",

  "privacy.h.cookies": "饼干",
  "privacy.cookies.body":
    "我们使用少量第一方 cookie 进行身份验证并记住您的语言偏好。我们不使用第三方广告 cookie。",

  "privacy.h.changes": "本政策的变更",
  "privacy.changes.body":
    "当我们进行重大更改时，我们会更改此页面顶部的日期和电子邮件帐户持有人。旧版本可根据要求保留。",

  "privacy.quote":
    "Hubly 的隐私是一项产品原则，而不是一个复选框。",

  /* ====================== /terms ====================== */
  "terms.eyebrow": "条款",
  "terms.number": "升·02",
  "terms.title.a": "的",
  "terms.title.b": "简短版本。",
  "terms.title.c": "要优秀。",
  "terms.subtitle":
    "使用 Hubly 即表示您同意这些条款。他们是故意短缺的。法律团队得到了他们的意见，但我们保持了可读性。",
  "terms.updated": "2026-04-27",

  "terms.h.service": "1、服务",
  "terms.service.body":
    "Hubly（“我们”）在 {siteLink} 上提供 AI YouTube 和播客摘要服务。我们可能随时改进、更改或终止功能，并会在删除您主动使用的任何内容时发出合理通知。",

  "terms.h.account": "2.您的账户",
  "terms.account.body":
    "您有责任保证您的凭据安全以及您帐户下的任何活动。如果您怀疑遭到泄露，请通过 {emailLink} 告诉我们。",

  "terms.h.use": "3. 可接受的用途",
  "terms.use.b1":
    "请勿使用 Hubly 侵犯版权、骚扰他人或处理您无权访问的内容。",
  "terms.use.b2":
    "不要尝试绕过计划限制或取消服务。",
  "terms.use.b3":
    "不要尝试对人工智能管道进行逆向工程，将其作为克隆产品重新分发。",
  "terms.use.body":
    "我们可以暂停违反这些规则的帐户。",

  "terms.h.billing": "4. 计费",
  "terms.billing.b1":
    "免费计划：免费，视频总时长上限为 2 小时。",
  "terms.billing.b2":
    "付费计划每月更新一次。您可以随时取消 - 访问权限将持续到当前期间结束。",
  "terms.billing.b3":
    "如果您的使用量超出计划，我们不会自动收费；我们先问。",
  "terms.billing.b4":
    "欧盟客户以欧元计费；在适用的情况下会添加增值税。",

  "terms.h.refunds": "5. 退款",
  "terms.refunds.body":
    "付费订阅后 14 天内，请发送电子邮件至 {emailLink} 以获得全额退款 - 无需证明其合理性。此后，我们不会退还当前期间的费用，但取消会停止未来的费用。",

  "terms.h.ip": "6. 内容与知识产权",
  "terms.ip.body":
    "您对您向我们提供的视频以及我们为您生成的摘要拥有完全所有权。我们保留 Hubly 产品、品牌和代码的所有权。",

  "terms.h.warranty": "7. 保证和责任",
  "terms.warranty.body":
    "Hubly 按“原样”提供。 AI 摘要是模型输出，可能包含错误 - 请不要将其用作法律、医疗或安全关键决策的唯一来源。我们对任何索赔的总责任仅限于您在过去 12 个月内向我们支付的金额。",

  "terms.h.termination": "8. 终止",
  "terms.termination.body":
    "您可以随时通过设置或发送电子邮件给我们来删除您的帐户。我们可以终止违反这些条款的帐户；我们会让您知道原因，并让您有机会先导出您的摘要。",

  "terms.h.law": "9. 适用法律",
  "terms.law.body":
    "这些条款受西班牙法律管辖。除非当地消费者法赋予您更强的权利，否则争议将由巴塞罗那法院审理。",

  "terms.h.contact": "10. 联系方式",
  "terms.contact.body":
    "对这些条款有疑问吗？写信给{emailLink}。",

  "terms.tldr":
    "TL;DR — 做一个好公民，如果您使用付费功能就付费，我们将尽一切努力让 Hubly 保持卓越。",

  /* Shared */
  "legal.last_updated": "最后更新",
};
