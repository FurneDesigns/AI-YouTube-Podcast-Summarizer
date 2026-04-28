/**
 * JA — product strings.
 */
export const product: Record<string, string> = {
  /* Hero */
  "product.eyebrow": "製品",
  "product.number": "P・01",
  "product.title.a": "どうやって",
  "product.title.b": "謙虚に",
  "product.title.c": "ビデオを～に変える",
  "product.title.d": "構造化された洞察。",
  "product.subtitle":
    "URL から JSON への 6 つのステップ。各ステップは高速で検証され、置き換え可能です。全体像は次のとおりです。",

  /* Pipeline (P · 01 cards) */
  "product.pipeline.s1.title": "URL → ビデオID",
  "product.pipeline.s1.body":
    "あらゆる YouTube URL フォーム (watch、youtu.be、shorts、embed) を受け入れ、videoId をミリ秒単位で抽出します。",
  "product.pipeline.s2.title": "トランスクリプトの取得",
  "product.pipeline.s2.body":
    "キャプションが利用可能な場合は、キャプションを直接取得します。トランスクリプトはありませんか？明らかな間違いを明らかにするので、推測が残されることはありません。",
  "product.pipeline.s3.title": "スマートチャンキング",
  "product.pipeline.s3.body":
    "長いトランスクリプトは文の境界で最大 12,000 文字のチャンクに分割されるため、モデルのコンテキスト内にうまく収まります。",
  "product.pipeline.s4.title": "部分的な要約",
  "product.pipeline.s4.body":
    "各チャンクは、名前、数値、フレームワーク、引数を保持する、綿密な事実に基づく高密度のダイジェストを取得します。",
  "product.pipeline.s5.title": "最終マージ",
  "product.pipeline.s5.body":
    "ダイジェストは、単一の JSON モード呼び出しで、タイトル、概要、章、引用、アクション アイテム、FAQ などの構造化された応答にマージされます。",
  "product.pipeline.s6.title": "検証",
  "product.pipeline.s6.body":
    "すべての応答は、UI に到達する前に Zod スキーマに対して検証されます。不正な AI 出力が漏洩することはありません。",

  /* Output anatomy (P · 02) */
  "product.anatomy.eyebrow": "P · 02 — 出力の構造",
  "product.anatomy.title.a": "1 つ",
  "product.anatomy.title.b": "予測可能な",
  "product.anatomy.title.c": "JSON 形式。",

  "product.schema.title.hint": "動画のパンチの効いたタイトル",
  "product.schema.shortSummary.hint": "2 ～ 3 文のエレベーター ピッチ",
  "product.schema.detailedSummary.hint": "200～400 ワードの豊富な要約",
  "product.schema.keyTakeaways.hint": "5 ～ 8 つの重要なポイント",
  "product.schema.chapters.hint": "タイトル、タイムスタンプ、概要",
  "product.schema.importantQuotes.hint": "テキスト + スピーカー + タイムスタンプ",
  "product.schema.actionItems.hint": "具体的に取り組むべきこと",
  "product.schema.topics.hint": "単一フレーズのタグ",
  "product.schema.faq.hint": "ソースに基づいた Q&A ペア",

  /* Features bento (P · 03) */
  "product.features.eyebrow": "P・03 — 人間工学に基づいて構築",
  "product.features.title.a": "小さなこと",
  "product.features.title.b": "合計する",
  "product.features.title.c": "。",

  /* CTA strip */
  "product.cta.badge": "数秒で準備完了",
  "product.cta.title.a": "ポッドキャストで試してみてください",
  "product.cta.title.b": "延期すること。",
  "product.cta.body": "最初の 2 時間のビデオは無料です。カードは必要ありません。",
  "product.cta.button": "無料でお試しください",

  /* /ai-tools/youtube-video-summarizer のログイン済みユーザー向けショートカット。 */
  "yt.signedin.eyebrow": "ログイン中",
  "yt.signedin.title.a": "ワークスペースの",
  "yt.signedin.title.b": "準備",
  "yt.signedin.title.c": "ができました。",
  "yt.signedin.subtitle":
    "ダッシュボード内で YouTube ツールを開き、要約・翻訳・プロジェクトへの保存・履歴の閲覧をすべて 1 か所で行えます。",
  "yt.signedin.cta": "YouTube ツールを開く",
  "yt.signedin.hint": "履歴 · プロジェクト · 翻訳を含む",
};
