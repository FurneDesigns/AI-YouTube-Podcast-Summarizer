/**
 * JA — dashboard strings.
 */
export const dashboard: Record<string, string> = {
  "dashboard.eyebrow": "ダッシュボード",
  "dashboard.greeting.prefix": "こんにちは",
  "dashboard.greeting.suffix": "さん。",
  "dashboard.subtitle":
    "あなたのアカウント、プラン、これまで要約したすべてを表示しています。",
  "dashboard.cta.new": "新しい要約",

  "dashboard.plan.eyebrow": "現在のプラン",
  "dashboard.plan.scope.total": "永続",
  "dashboard.plan.scope.monthly": "月次",
  "dashboard.plan.free_desc": "Freeプラン · 合計2時間の要約",
  "dashboard.plan.cta.upgrade": "アップグレード",
  "dashboard.plan.cta.manage": "プラン管理",

  "dashboard.stats.summaries": "要約",
  "dashboard.stats.summaries.hint": "履歴に保存済み",
  "dashboard.stats.summaries.hint.empty": "最初の要約を実行",
  "dashboard.stats.video_processed": "処理済み動画",
  "dashboard.stats.video_processed.hint.empty": "まだなし",
  "dashboard.stats.minutes_short": "分（合計）",
  "dashboard.stats.time_saved": "節約された時間",
  "dashboard.stats.time_saved.hint": "動画を最後まで観た場合との比較",
  "dashboard.stats.time_saved.hint.empty": "動画を要約すると表示されます",
  "dashboard.stats.top_lang": "最多言語",
  "dashboard.stats.top_lang.hint.empty": "要約を実行すると表示されます",
  "dashboard.stats.minutes": "節約された分数",
  "dashboard.stats.account": "アカウント",

  /* Meter labels (plan card) */
  "meter.label.video": "動画＆音声",
  "meter.label.tokens": "テキスト生成",
  "meter.label.images": "AIメディア",
  "meter.unit.video": "h:mm:ss",
  "meter.unit.tokens": "トークン",
  "meter.unit.images": "画像",
  "meter.scope.total": "永続",
  "meter.scope.monthly": "月次",
  "meter.left": "残り",

  /* Activity log (hub D·03) */
  "dashboard.activity.label": "アクティビティ",
  "dashboard.activity.title.a": "最近の",
  "dashboard.activity.title.b": "アクション",
  "dashboard.activity.action.summarized": "要約しました：",
  "dashboard.activity.empty":
    "まだアクティビティはありません。上のツールを選んで開始してください。",

  /* Per-context stat hints */
  "dashboard.stats.hub.summaries.hint": "今月{thisMonth}件",
  "dashboard.stats.hub.words": "処理した語数",
  "dashboard.stats.hub.words.hint": "トランスクリプトから抽出",
  "dashboard.stats.hub.words.empty": "要約すれば、すぐに積み上がります",
  "dashboard.stats.hub.languages": "言語",
  "dashboard.stats.hub.languages.hint": "扱ったソース言語",
  "dashboard.stats.hub.languages.empty": "初日から多言語対応",
  "dashboard.stats.hub.tools_used": "使用ツール",
  "dashboard.stats.hub.tools_used.hint": "履歴全体",
  "dashboard.stats.hub.tools_used.empty": "ツールを試して開始",
  "dashboard.stats.hub.member_since": "登録日",
  "dashboard.stats.hub.member_since.hint": "ハブへようこそ",
  "dashboard.stats.tool.usage_label": "クォータ",
  "dashboard.stats.tool.usage_hint": "{plan}プランで",
  "dashboard.stats.tool.status": "ステータス",
  "dashboard.stats.tool.status.live": "稼働中",
  "dashboard.stats.tool.status.stub": "近日公開",
  "dashboard.stats.tool.section_eyebrow": "ツール",

  /* Hub directory */
  "dashboard.hub.eyebrow": "ツール",
  "dashboard.hub.title.a": "ツールを選んで",
  "dashboard.hub.title.b": "始めましょう",
  "dashboard.hub.subtitle":
    "どのツールも同じプランで動作。いつでも切り替え可能 — 作業はすべて1か所に集約されます。",
  "dashboard.hub.section.label": "あなたのハブ",
  "dashboard.hub.open": "開く",

  "dashboard.start.eyebrow": "要約を開始",
  "dashboard.start.title.a": "",
  "dashboard.start.title.b": "YouTube",
  "dashboard.start.title.c": "のURLを貼り付け。",

  "dashboard.history.eyebrow": "履歴",
  "dashboard.history.title": "あなたの要約。",
  "dashboard.history.empty": "保存された要約はまだありません。",
  "dashboard.history.empty.cta": "最初の要約を試す",
  "dashboard.history.empty.archive": "アーカイブはまだ空です。",
  "dashboard.history.empty.search": "条件に一致する要約はありません。",

  "dashboard.filter.search.placeholder": "タイトル、要約、トピックで検索…",
  "dashboard.filter.archive": "アーカイブ",
  "dashboard.filter.label": "フィルター",
  "dashboard.filter.all": "すべて",
  "dashboard.filter.unfiled": "未分類",

  "dashboard.project.new": "新しいプロジェクト",
  "dashboard.project.placeholder": "プロジェクト名…",
  "dashboard.project.create": "作成",
  "dashboard.project.delete.title": "このプロジェクトを削除しますか？",
  "dashboard.project.delete.body":
    "プロジェクト内の要約は未分類に移動されます — 削除はされません。",

  "dashboard.summary.aria.actions": "カードのアクション",
  "dashboard.summary.move": "プロジェクトに移動",
  "dashboard.summary.archive": "アーカイブ",
  "dashboard.summary.unarchive": "アーカイブから復元",
  "dashboard.summary.delete": "削除",
  "dashboard.summary.delete.title": "この要約を削除しますか？",
  "dashboard.summary.delete.body":
    "この操作は元に戻せません。トランスクリプトとAI出力がアカウントから削除されます。",
  "dashboard.summary.no_projects":
    "プロジェクトはまだありません — フィルターバーから作成してください。",

  "dashboard.summary.view": "完全な要約を表示",
  "dashboard.summary.hide": "詳細を隠す",
  "dashboard.summary.archived": "アーカイブ済み",
};
