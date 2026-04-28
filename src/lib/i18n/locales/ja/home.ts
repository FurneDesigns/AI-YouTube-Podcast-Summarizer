/**
 * JA — home strings.
 */
export const home: Record<string, string> = {
  /* Hero */
  "hero.eyebrow": "最先端のAIで動作",
  "hero.title.line1": "何時間もの動画を",
  "hero.title.line2": "数分の洞察に変える",
  "hero.title.line2.a": "を",
  "hero.title.line2.b": "数分の",
  "hero.title.line2.c": "の",
  "hero.title.line2.d": "洞察に。",
  "hero.subtitle":
    "YouTubeのURLを貼り付けるだけ — ポッドキャスト、インタビュー、チュートリアル、講演など — 構造化された要約、重要なポイント、チャプター、引用、アクションアイテムを数秒で取得できます。",
  "hero.cta.start": "URLを貼り付けて開始",
  "hero.input.placeholder": "YouTubeのURLを貼り付け…",
  "hero.input.cta": "要約する",
  "hero.trust": "Notion、Vercel、Stripe、Loomなどの好奇心旺盛な人々に利用されています。",

  /* Sample chips */
  "samples.try": "サンプルを試す",
  "samples.podcast.label": "ポッドキャスト",
  "samples.podcast.title": "Lex × Andrej Karpathy",
  "samples.tutorial.label": "チュートリアル",
  "samples.tutorial.title": "Next.jsで作る",
  "samples.interview.label": "インタビュー",
  "samples.interview.title": "Steve Jobs · 1995",

  /* Hero stats band */
  "stats.in.label": "音声時間",
  "stats.in.value": "12,840",
  "stats.summaries.label": "要約数",
  "stats.summaries.value": "94,217",
  "stats.languages.label": "言語",
  "stats.languages.value": "23",
  "stats.rating.label": "平均評価",
  "stats.rating.value": "4.9",

  /* Hub spec (home-only). */
  "section.spec.eyebrow": "ハブの仕組み",
  "section.spec.number": "01",
  "section.spec.title.a": "ひとつのワークスペース。",
  "section.spec.title.b": "3つのメーター。",
  "section.spec.title.c": "クレジット争いなし。",
  "section.spec.subtitle":
    "ほとんどの AI バンドルはすべてのツールを単一のクレジットプールに詰め込みます — するとポッドキャストがエッセイの予算を食い尽くしてしまいます。Hubly は使用量を3つの直交するメーター(動画分、テキストトークン、生成画像)に分けます。プランは1回だけ選び、各ツールは適切なメーターから消費します。",
  "section.spec.note": "ひとつのサブスク。3つのメーター。10のツール。12の言語。",

  "spec.meter.video.label": "動画メーター",
  "spec.meter.video.unit": "分",
  "spec.meter.video.tools": "YouTube · ポッドキャスト · 文字起こし",
  "spec.meter.video.copy": "ソースの長さに比例して消費します。30分のインタビューと30分の講義は同じ消費 — 長さだけが唯一のつまみです。",

  "spec.meter.tokens.label": "テキストメーター",
  "spec.meter.tokens.unit": "トークン",
  "spec.meter.tokens.tools": "PDF · ノート · アウトライン · リサーチ · 執筆",
  "spec.meter.tokens.copy": "入力 + 出力のトークンを計上。4ページのブリーフと40ページのデックは同じバケットから — 実際に動かした言葉に比例します。",

  "spec.meter.images.label": "メディアメーター",
  "spec.meter.images.unit": "画像",
  "spec.meter.images.tools": "生成 · 編集 · アップスケール",
  "spec.meter.images.copy": "生成されるアセットを1つずつ計上。プラン内であればプロンプトごとの追加料金なしに、納得できるまで自由にイテレーションできます。",

  "spec.tools.label": "稼働中または準備中のツール",
  "spec.langs.label": "初日から使える出力言語",
  "spec.langs.value": "12",
  "spec.tools.value": "10",
  "spec.plans.label": "プラン、すべてのツールに対応",
  "spec.plans.value": "4",

  "spec.cycle.auto": "プランを自動でローテーション中 · ドットをクリックして固定",
  "spec.cycle.held": "固定中 · 別のプランをクリックして比較、数秒で再開します",

  /* Compression visualization */
  "section.compression.eyebrow": "圧縮",
  "section.compression.number": "01",
  "section.compression.title.a": "",
  "section.compression.title.b": "2時間",
  "section.compression.title.c": "から、コーヒーブレイク1回分へ。",
  "section.compression.subtitle":
    "長尺の音声は中身が濃い — でも時間がかかります。Hublyは膨大なトランスクリプトを、本当にスキャンできる構造化された洞察に変えます。",
  "section.compression.in.label": "入力",
  "section.compression.out.label": "出力",
  "section.compression.in.value": "2時間14分",
  "section.compression.out.value": "47秒で読める",
  "section.compression.note": "洞察は損なわず、無駄は徹底的に削ぎ落とす。",
  "compression.chapters.intro": "イントロ",
  "compression.chapters.framework": "フレームワーク",
  "compression.chapters.case_study": "ケーススタディ",
  "compression.chapters.qa": "Q&A",
  "compression.chapters.closing": "クロージング",
  "compression.input.note1": "生のトランスクリプト · 22,418語",
  "compression.input.note2": "ノイズ · 冗長 · 繰り返し",
  "compression.connector.compress": "圧縮",
  "compression.connector.ratio": "比率 · 168×",

  /* Live preview card on the hero */
  "preview.live_label": "ライブプレビュー · 02:14:08",
  "preview.status_ready": "準備完了",
  "preview.title.a": "フレームワークが",
  "preview.title.b": "生産性を奪う仕組み",
  "preview.subtitle.a": "ゲストは、",
  "preview.subtitle.b": "学習速度",
  "preview.subtitle.c":
    "がアウトプット速度に勝ると主張し、新メンバーに用いる4ステップのループを共有しています。",
  "preview.chapters.intro": "イントロダクション",
  "preview.chapters.framework": "フレームワーク",
  "preview.chapters.case_study": "ケーススタディ：スケーリング",
  "preview.chapters.closing": "まとめ",
  "preview.topics.product": "プロダクト",
  "preview.topics.strategy": "戦略",
  "preview.topics.ai": "AI",
  "preview.topics.iteration": "反復",
  "preview.topics.frameworks": "フレームワーク",
  "preview.badge_ai_native": "AIネイティブ",
  "preview.footer": "4.2秒で生成 · 12チャプター · 8つのポイント",

  /* Hero stats band (full-width row under the hero) */
  "stats_band.in.tag": "入力",
  "stats_band.in.value": "2時間14分",
  "stats_band.in.label": "ポッドキャストの平均長",
  "stats_band.out.tag": "出力",
  "stats_band.out.value": "47秒",
  "stats_band.out.label": "要約全体を読む時間",
  "stats_band.detected.tag": "検出",
  "stats_band.detected.value": "12",
  "stats_band.detected.label": "チャプター · 8つのポイント",

  /* CTA banner above the footer */
  "cta.eyebrow": "準備完了 · 圧縮しよう",
  "cta.title.a": "視聴をやめて。",
  "cta.title.b": "知ることを",
  "cta.title.c": "始めよう。",
  "cta.body":
    "YouTubeのURLを貼り付けるだけ。構造化された多言語の要約を数秒で取得。最初の2時間は無料 — クレジットカード不要。",
  "cta.button": "無料で始める",
  "cta.button_logged": "ダッシュボードを開く",

  /* Usage strip on the home page */
  "usage_strip.signed_in_as": "ログイン中：",

  /* How it works */
  "section.how.eyebrow": "使い方",
  "section.how.title": "URLから洞察まで、3ステップで",
  "section.how.title.prefix": "URLから洞察まで、",
  "section.how.title.accent": "3",
  "section.how.title.suffix": "ステップで",
  "section.how.s1.badge": "01 — 入力",
  "section.how.s2.badge": "02 — 処理",
  "section.how.s3.badge": "03 — 出力",
  "section.how.s1.title": "リンクを貼り付け",
  "section.how.s1.body":
    "任意のYouTube URLを入力。検証してメタデータを取得し、トランスクリプトを準備します。",
  "section.how.s2.title": "AIがコンテンツを処理",
  "section.how.s2.body":
    "長いトランスクリプトはチャンクに分割し、段階的に要約してから構造化された出力にマージします。",
  "section.how.s3.title": "読む、コピー、共有",
  "section.how.s3.body":
    "チャプター、引用、アクションアイテムを含む豊かな要約を取得。Markdownでエクスポートできます。",

  /* Use cases */
  "section.usecases.eyebrow": "ユースケース",
  "section.usecases.title": "長尺コンテンツのために設計",
  "section.usecases.title.prefix": "",
  "section.usecases.title.accent": "長尺",
  "section.usecases.title.suffix": "コンテンツのために設計",
  "section.usecases.podcasts.title": "ポッドキャスト",
  "section.usecases.podcasts.body":
    "3時間のインタビューをニュアンスを失わずに5分で把握。",
  "section.usecases.tutorials.title": "チュートリアル",
  "section.usecases.tutorials.body":
    "ステップバイステップの手順、コードリファレンス、チャプターのタイムスタンプを抽出。",
  "section.usecases.interviews.title": "インタビュー",
  "section.usecases.interviews.body":
    "各話者の最も印象的な引用と重要な主張を浮かび上がらせます。",
  "section.usecases.talks.title": "講演＆コース",
  "section.usecases.talks.body":
    "講義を学習ノート、FAQ、実行可能なアクションアイテムに変換。",

  /* Features */
  "section.features.eyebrow": "機能",
  "section.features.title": "より速く学ぶために必要なすべて",
  "section.features.title.prefix": "より速く学ぶために必要な",
  "section.features.title.accent": "すべて。",
  "section.features.f1.title": "構造化されたJSON出力",
  "section.features.f1.body":
    "チャプター、引用、アクションアイテム、FAQを含む信頼できるスキーマ。",
  "section.features.f2.title": "スマートチャンキング",
  "section.features.f2.body":
    "段階的に要約してマージすることで、2時間の動画にも対応。",
  "section.features.f3.title": "多言語対応",
  "section.features.f3.body":
    "i18nファースト設計。読者の言語で要約を提供。",
  "section.features.f4.title": "SEO・AI対応",
  "section.features.f4.body":
    "Schema.org、サイトマップ、llms.txt — 人間にもエージェントにも見つけやすく。",
  "section.features.f5.title": "高速",
  "section.features.f5.body":
    "ストリーミング応答、エッジ対応ルート、UIをブロックしない設計。",
  "section.features.f6.title": "プライバシー重視",
  "section.features.f6.body":
    "明示的に保存しない限り、トランスクリプトは保存しません。",

  /* FAQ */
  "section.faq.eyebrow": "FAQ",
  "section.faq.title": "質問にお答えします",
  "section.faq.title.prefix": "質問に",
  "section.faq.title.accent": "お答えします。",
  "section.faq.subtitle": "短く、率直に、マーケティングの誇張なし。",
  "section.faq.q1": "対応している動画は？",
  "section.faq.a1":
    "字幕（自動生成または人による）が利用可能な公開YouTube動画ならすべて — ポッドキャスト、インタビュー、チュートリアル、講演を含みます。",
  "section.faq.q2": "動画の長さに制限はありますか？",
  "section.faq.a2":
    "通常2時間のポッドキャストを処理しています。無料プランは合計2時間まで、有料プランは月100時間までカバーします。",
  "section.faq.q3": "データは保存されますか？",
  "section.faq.a3":
    "トランスクリプトはメモリ上で処理されます。アカウントに明示的に保存した要約のみを保持します。",
  "section.faq.q4": "要約をエクスポートできますか？",
  "section.faq.a4":
    "はい — Markdownとしてコピーするか、.mdファイルをダウンロードできます。PDFとNotionへのエクスポートはロードマップ上です。",
  "section.faq.q5": "対応言語は？",
  "section.faq.a5":
    "インターフェースは英語とスペイン語で利用可能です。要約は動画の元の言語で生成できます。",

  /* Testimonials */
  "section.testimonials.eyebrow": "ユーザーの声",
  "section.testimonials.number": "04",
  "section.testimonials.title": "実際に再生ボタンを押す人たちのために設計。",
  "section.testimonials.title.prefix": "実際に",
  "section.testimonials.title.accent": "再生ボタンを押す人たちのために設計。",
  "t1.quote":
    "3つの生産性アプリを解約しました。毎朝開くのはこれだけです。",
  "t1.author": "Maya R.",
  "t1.role": "プロダクト, Linear",
  "t2.quote":
    "ようやく、ソース素材を尊重する要約ツールに出会えました。引用は本物で、ポイントもふわふわしていません。",
  "t2.author": "Daniel V.",
  "t2.role": "リサーチャー",
  "t3.quote":
    "2時間のLexのエピソード → 12のチャプターを4秒で。通勤時間が200%有効になりました。",
  "t3.author": "Nadia K.",
  "t3.role": "エンジニアリングマネージャー, Stripe",
};
