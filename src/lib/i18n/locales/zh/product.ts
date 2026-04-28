/**
 * ZH — product strings.
 */
export const product: Record<string, string> = {
  /* Hero */
  "product.eyebrow": "产品展示",
  "product.number": "普·01",
  "product.title.a": "如何",
  "product.title.b": "胡布利",
  "product.title.c": "将视频变成",
  "product.title.d": "结构化的洞察力。",
  "product.subtitle":
    "从 URL 到 JSON 的六个步骤。每个步骤都是快速、经过验证且可替换的。这是完整的图片。",

  /* Pipeline (P · 01 cards) */
  "product.pipeline.s1.title": "网址 → 视频 ID",
  "product.pipeline.s1.body":
    "我们接受任何 YouTube URL 形式（watch、youtu.be、shorts、embed）并在几毫秒内提取 videoId。",
  "product.pipeline.s2.title": "成绩单获取",
  "product.pipeline.s2.body":
    "如果字幕可用，我们会直接提取它们。没有成绩单吗？我们会显示一个明显的错误，因此您永远不会猜测。",
  "product.pipeline.s3.title": "智能分块",
  "product.pipeline.s3.body":
    "长转录本在句子边界处被分割成约 12k 个字符的块，因此我们可以很好地保持在模型的上下文中。",
  "product.pipeline.s4.title": "部分总结",
  "product.pipeline.s4.body":
    "每个块都有一个密集的事实摘要，保留名称、数字、框架和论点——没有任何废话。",
  "product.pipeline.s5.title": "最终合并",
  "product.pipeline.s5.body":
    "摘要在单个 JSON 模式调用中合并为结构化响应 — 标题、摘要、章节、引言、操作项、常见问题解答。",
  "product.pipeline.s6.title": "验证",
  "product.pipeline.s6.body":
    "每个响应在到达 UI 之前都会根据 Zod 架构进行验证。任何畸形的人工智能输出都不会泄露。",

  /* Output anatomy (P · 02) */
  "product.anatomy.eyebrow": "P·02 — 输出结构",
  "product.anatomy.title.a": "一",
  "product.anatomy.title.b": "可预测的",
  "product.anatomy.title.c": "JSON 形状。",

  "product.schema.title.hint": "视频标题有力",
  "product.schema.shortSummary.hint": "两到三句话的电梯游说",
  "product.schema.detailedSummary.hint": "200–400 字的丰富摘要",
  "product.schema.keyTakeaways.hint": "五到八个强项",
  "product.schema.chapters.hint": "标题、时间戳、摘要",
  "product.schema.importantQuotes.hint": "文本+说话人+时间戳",
  "product.schema.actionItems.hint": "采取具体行动",
  "product.schema.topics.hint": "单短语标签",
  "product.schema.faq.hint": "扎根于源头的问答对",

  /* Features bento (P · 03) */
  "product.features.eyebrow": "P·03 — 专为人体工程学设计",
  "product.features.title.a": "小事",
  "product.features.title.b": "加起来",
  "product.features.title.c": "。",

  /* CTA strip */
  "product.cta.badge": "几秒钟内准备就绪",
  "product.cta.title.a": "在您曾经去过的播客上尝试一下",
  "product.cta.title.b": "推迟。",
  "product.cta.body": "视频前两小时免费。无需卡。",
  "product.cta.button": "免费试用",

  /* /ai-tools/youtube-video-summarizer 的已登录用户快捷方式。 */
  "yt.signedin.eyebrow": "已登录",
  "yt.signedin.title.a": "您的工作区已",
  "yt.signedin.title.b": "就绪",
  "yt.signedin.title.c": "。",
  "yt.signedin.subtitle":
    "在仪表板中打开 YouTube 工具,即可总结、翻译、保存到项目并浏览历史记录 — 全部集中在一个地方。",
  "yt.signedin.cta": "打开 YouTube 工具",
  "yt.signedin.hint": "包括历史记录 · 项目 · 翻译",
};
