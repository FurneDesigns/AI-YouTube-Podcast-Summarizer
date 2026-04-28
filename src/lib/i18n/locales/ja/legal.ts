/**
 * JA — legal strings.
 */
export const legal: Record<string, string> = {
  /* ====================== /contact ====================== */
  "contact.eyebrow": "お問い合わせ",
  "contact.number": "C・01",
  "contact.title.a": "言う",
  "contact.title.b": "こんにちは。",
  "contact.title.c": "。私たちはすべてを読みます。",
  "contact.subtitle":
    "それがバグであれ、機能のアイデアであれ、パートナーシップであれ、単なる親切なメモであれ、受信箱間のショートカットは以下にあります。",

  "contact.channels.label": "チャンネル",
  "contact.channel.email": "電子メール",
  "contact.channel.twitter": "X / ツイッター",
  "contact.channel.github": "GitHub",
  "contact.channel.status": "ステータス",
  "contact.channel.status.value": "すべてのシステムは正常です",

  "contact.hours.title": "オフィスアワー",
  "contact.hours.body":
    "私たちはヨーロッパの小さなチームです。通常、返信は営業日以内に返信されますが、それより早く返信されることもよくあります。",
  "contact.hours.window": "月曜～金曜 · 09:00～18:00 CET",

  /* Form */
  "contact.form.topic": "トピック",
  "contact.form.topic.general": "一般",
  "contact.form.topic.sales": "販売・価格設定",
  "contact.form.topic.bug": "バグレポート",
  "contact.form.topic.feature": "機能リクエスト",
  "contact.form.topic.press": "プレス",
  "contact.form.field.name": "名前",
  "contact.form.field.email": "電子メール",
  "contact.form.field.message": "メッセージ",
  "contact.form.placeholder.name": "エイダ・ラブレス",
  "contact.form.placeholder.email": "ada@example.com",
  "contact.form.placeholder.message":
    "あなたが構築しているもの、壊れたもの、またはHublyにできたらいいなと思っているものを教えてください...",
  "contact.form.reply_within": "◦ 24時間以内に返信いたします",
  "contact.form.cta": "メッセージを送信する",
  "contact.form.cta.sending": "送信中…",

  "contact.success.title": "メッセージが送信されました。",
  "contact.success.body":
    "ありがとう{名前}。メッセージを受け取りましたので、1 営業日以内に {email} にご返信いたします。",
  "contact.success.cta": "別のものを送信する",

  "contact.error.send": "メッセージを送信できませんでした。もう一度試すか、hello@hubly.app に直接メールしてください。",

  /* ====================== /privacy ====================== */
  "privacy.eyebrow": "プライバシー",
  "privacy.number": "L・01",
  "privacy.title.a": "あなたのデータ、",
  "privacy.title.b": "平易な英語。",
  "privacy.subtitle":
    "暗いパターン、予期せぬデータ共有、ライトを点灯し続けるために必要以上の追跡はありません。",
  "privacy.updated": "2026-04-27",

  "privacy.intro":
    "このポリシーでは、AI YouTube & Podcast Summarizer を使用するときに Hubly がどのようなデータを収集するのか、データを収集する理由、データの保存場所、削除の依頼方法について説明します。以下に不明な点がある場合は、{emailLink} に電子メールを送信してください。担当者が返信します。",

  "privacy.h.collect": "私たちが収集するもの",
  "privacy.collect.account":
    "アカウント データ — 電子メール、ハッシュ化されたパスワード (またはマジックリンク トークン)、表示名。あなたを認証するために使用されます。",
  "privacy.collect.usage":
    "使用状況データ — アカウントに関連付けられた、処理されたビデオの分数。プラン制限を強制し、正しく請求するために使用されます。",
  "privacy.collect.summaries":
    "保存された概要 — 明示的に保存した概要のみ。トランスクリプトはメモリ内で処理され、保存しない限り保持されません。",
  "privacy.collect.logs":
    "操作ログ — リクエストステータス、エラーコード、匿名化されたタイミングデータ。デバッグのために 30 日間保持されます。",

  "privacy.h.dont_collect": "収集しないもの",
  "privacy.dont.tracking": "ウェブ上であなたを追跡することはありません。",
  "privacy.dont.sell": "私たちはあなたのデータを決して販売しません。",
  "privacy.dont.transcripts":
    "私たちは、あなたが要約したすべてのビデオの生のトランスクリプトを保存しません。",
  "privacy.dont.train": "保存された概要に基づいてモデルをトレーニングすることはありません。",

  "privacy.h.where": "データが存在する場所",
  "privacy.where.body":
    "Hubly は Vercel 上で実行され、マネージド Postgres データベース (ヨーロッパおよび北米のリージョン) を使用します。 Stripe は請求データを処理します。私たちはあなたの完全なカード番号を見ることはありません。 AI 推論は、OpenAI のデータ使用ポリシーに従って OpenAI API 経由で実行されます。",

  "privacy.h.rights": "あなたの権利",
  "privacy.rights.body":
    "すべてのデータのコピーをリクエストしたり、間違っている点を修正したり、アカウントを削除するよういつでもリクエストしたりできます。 {emailLink} にメールを送信してください。30 日以内に対応いたします。 EU/英国にお住まいの場合は、GDPR の権利があります。カリフォルニアにお住まいの場合は、CCPA の権利が適用されます。",

  "privacy.h.cookies": "クッキー",
  "privacy.cookies.body":
    "当社では、認証と言語設定の記憶のために少数のファーストパーティ Cookie を使用します。当社はサードパーティの広告 Cookie を使用しません。",

  "privacy.h.changes": "このポリシーの変更",
  "privacy.changes.body":
    "重大な変更を行う場合は、このページの上部に日付を表示し、アカウント所有者にメールを送信します。古いバージョンはリクエストに応じて保存されます。",

  "privacy.quote":
    "Hubly におけるプライバシーは製品原則であり、チェックボックスではありません。",

  /* ====================== /terms ====================== */
  "terms.eyebrow": "規約",
  "terms.number": "L・02",
  "terms.title.a": "の",
  "terms.title.b": "ショートバージョン。",
  "terms.title.c": "優秀になってください。",
  "terms.subtitle":
    "Hubly を使用すると、これらの規約に同意したことになります。わざと短くしているのです。法務チームにも取り分はありましたが、私たちはそれを読めるようにしておきました。",
  "terms.updated": "2026-04-27",

  "terms.h.service": "1.サービス",
  "terms.service.body":
    "Hubly (「当社」、「当社」) は、{siteLink} で利用できる AI YouTube およびポッドキャスト要約サービスを提供しています。当社はいつでも機能を改善、変更、または中止することができ、お客様が積極的に使用しているものを削除する場合には合理的な通知を行います。",

  "terms.h.account": "2.あなたのアカウント",
  "terms.account.body":
    "あなたは、自分の認証情報を安全に保管し、自分のアカウントでのあらゆるアクティビティに対して責任を負います。侵害の疑いがある場合は、{emailLink} までご連絡ください。",

  "terms.h.use": "3. 許容される使用方法",
  "terms.use.b1":
    "Hubly を使用して著作権を侵害したり、他人に嫌がらせをしたり、アクセスする権利のないコンテンツを処理したりしないでください。",
  "terms.use.b2":
    "プランの制限を回避したり、サービスをスクレイピングしようとしないでください。",
  "terms.use.b3":
    "AI パイプラインをリバース エンジニアリングしてクローン製品として再配布しようとしないでください。",
  "terms.use.body":
    "これらのルールに違反するアカウントを停止することができます。",

  "terms.h.billing": "4. 請求",
  "terms.billing.b1":
    "無料プラン: 料金はかかりません。ビデオの長さは合計 2 時間に制限されます。",
  "terms.billing.b2":
    "有料プランは毎月更新されます。いつでもキャンセルできます。アクセスは現在の期間が終了するまで継続します。",
  "terms.billing.b3":
    "使用量がプランを超えた場合でも自動請求は行われません。まず尋ねます。",
  "terms.billing.b4":
    "EU の顧客はユーロで請求されます。該当する場合、VAT が追加されます。",

  "terms.h.refunds": "5. 払い戻し",
  "terms.refunds.body":
    "有料サブスクリプションから 14 日以内に、{emailLink} にメールで全額返金してください。正当な理由は必要ありません。その後、現在の期間は返金されませんが、キャンセルすると今後の料金は停止されます。",

  "terms.h.ip": "6. コンテンツと IP",
  "terms.ip.body":
    "あなたは、あなたが私たちに紹介したビデオと私たちがあなたのために生成した要約の完全な所有権を保持します。当社は、Hubly の製品、ブランド、コードの所有権を保持します。",

  "terms.h.warranty": "7. 保証と責任",
  "terms.warranty.body":
    "Hubly は「現状のまま」提供されます。 AI 概要はモデル出力であり、エラーが含まれている可能性があります。法的、医療的、または安全性が重要な決定の唯一の情報源として使用しないでください。いかなる請求に対する当社の責任総額は、お客様が過去 12 か月間に当社に支払った金額に限定されます。",

  "terms.h.termination": "8. 終了",
  "terms.termination.body":
    "アカウントは、設定から、または電子メールで送信することで、いつでも削除できます。当社は、これらの規約に違反したアカウントを停止することができます。その理由をお知らせし、最初に概要をエクスポートする機会を与えます。",

  "terms.h.law": "9. 準拠法",
  "terms.law.body":
    "これらの規約はスペインの法律に準拠します。現地の消費者法によってより強力な権利が与えられない限り、紛争はバルセロナの裁判所に委ねられます。",

  "terms.h.contact": "10. 連絡先",
  "terms.contact.body":
    "これらの規約についてご質問がありますか? {emailLink} に送信してください。",

  "terms.tldr":
    "TL;DR — 善良な市民であり、有料機能を使用する場合は料金を支払います。Hubly を優れたものに保つために、私たちは合理的にできるすべてのことを行います。",

  /* Shared */
  "legal.last_updated": "最終更新日",
};
