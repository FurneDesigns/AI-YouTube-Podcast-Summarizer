/**
 * JA — secondary strings.
 */
export const secondary: Record<string, string> = {
  /* Verify page */
  "verify.success.title.a": "電子メール",
  "verify.success.title.b": "確認されました。",
  "verify.success.body.prefix": "準備は完了です。",
  "verify.success.body.suffix":
    "。 2 時間の無料要約の準備が整いました。",
  "verify.error.invalid.title": "そのリンクは無効です。",
  "verify.error.invalid.body":
    "リンクの有効期限が切れているか (リンクの有効期間は 7 日間)、または以前に使用されていた可能性があります。サインインして自分に新しいメッセージを送信してください。",
  "verify.error.unknown.title": "そのメールを確認できませんでした。",
  "verify.error.unknown.body":
    "このアカウントはもう存在しないか、メールアドレスが変更されています。サインインしてリンクを更新してみてください。",
  "verify.resend": "再送信確認",
  "verify.resend.sending": "送信中…",
  "verify.resend.sent": "メールを送信しました",
  "verify.signin_retry": "サインインして再試行してください",

  /* Welcome modal (post-signup) */
  "welcome.badge": "ようこそ",
  "welcome.title.prefix": "ありがとう、",
  "welcome.body":
    "最後のステップです。マジック リンクを電子メールで送信しました。クリックするとアドレスが確認され、2 時間の無料要約のロックが解除されます。",
  "welcome.didnt_get": "分かりませんでしたか？",
  "welcome.didnt_get.body":
    "スパムを確認するか、メールを再送信してください。リンクの有効期限は 7 日間です。",
  "welcome.cta": "分かりました",

  /* Verified modal */
  "verified.badge": "準備完了",
  "verified.title.a": "電子メール",
  "verified.title.b": "確認された",
  "verified.body.prefix": "準備は完了です。",
  "verified.body.suffix":
    "。 2 時間の無料要約の準備が整いました。任意の YouTube URL を貼り付けるだけで、残りの作業は私たちが行います。",
  "verified.cta.try": "要約してみる",
  "verified.cta.stay": "ここにいてください",

  /* Locked dashboard */
  "locked.eyebrow": "アカウントが保留中",
  "locked.title.prefix": "最後のステップ、",
  "locked.body":
    "メールを確認するまで、ダッシュボード、使用状況、概要履歴はロックされます。以下のアドレスにマジック リンクを送信しました。クリックするとすべてのロックが解除されます。",
  "locked.sent_to": "に送信されました",
  "locked.note": "◦ リンクは 7 日間有効です。リンクがない場合はスパムを確認してください",
  "locked.steps.s1.title": "受信箱を開きます",
  "locked.steps.s1.body":
    "以下のアドレスにリンクを送信しました。スパムが表示されない場合はチェックしてください。",
  "locked.steps.s2.title": "「メールを確認する」をクリックします",
  "locked.steps.s2.body":
    "電子メール内のマジック リンクをクリックすると、アドレスの所有者であることが証明されます。",
  "locked.steps.s3.title": "ここに戻ってきて",
  "locked.steps.s3.body":
    "ダッシュボード、使用状況、履歴のロックは自動的に解除されます。",

  /* Verify banner (in dashboard before verification) */
  "verify_banner.title": "メールはまだ認証されていません",
  "verify_banner.body.prefix": "確認リンクを送信しました",
  "verify_banner.body.suffix": "。それをクリックしてすべてのロックを解除します。",

  /* Upgrade modal (rate limit) */
  "upgrade.badge": "限界に達しました",
  "upgrade.title.a": "までの時間",
  "upgrade.title.b": "レベルアップ",
  "upgrade.body.prefix": "あなたはあなたの",
  "upgrade.body.suffix": " 手当。アップグレードすると、中断することなく要約を続けることができます。",
  "upgrade.cta.see": "プランを見る",
  "upgrade.cta.later": "たぶん後で",
  "upgrade.over.prefix": "これ",
  "upgrade.over.middle": "ビデオを見ると、",
  "upgrade.over.suffix": "あなたの計画を超えて。",
  "upgrade.plans.title": "プランを選んで続けましょう",
  "upgrade.plan.upgrade": "アップグレード",
  "upgrade.plan.redirecting": "リダイレクト中…",
  "upgrade.plan.current": "現在の計画",
  "upgrade.plan.popular": "人気のある",
  "upgrade.plan.hours.starter": "10時間/月",
  "upgrade.plan.hours.pro": "30時間/月",
  "upgrade.plan.hours.business": "100時間/月",

  /* Anonymous (pre-signup) gate modal */
  "anon.badge.duration": "45分制限",
  "anon.badge.quota": "無料の概要を使用しました",
  "anon.title.duration.a": "注意してください — それは",
  "anon.title.duration.b": "長いもの",
  "anon.title.quota.a": "あなたはあなたのものを使いました",
  "anon.title.quota.b": "無料まとめ",
  "anon.body.duration.prefix": "このビデオは",
  "anon.body.duration.middle": "長い。アカウントがない場合、無料概要の上限は次のとおりです。",
  "anon.body.duration.suffix": "ビデオごとに。",
  "anon.body.quota":
    "あなたはすでに 1 つの無料概要を使用しました。無料のアカウントを作成すると、毎月 2 時間のビデオを入手できるほか、すべての概要の履歴も保存されます。",
  "anon.free.eyebrow": "無料アカウント",
  "anon.free.title.a": "2時間/月、",
  "anon.free.title.b": "家の上で",
  "anon.free.bullet.hours": "毎月 2 時間の概要ビデオ、カードは不要",
  "anon.free.bullet.history": "すべてのサマリーがプロジェクトごとに整理されて保存されます",
  "anon.free.bullet.translate": "12 か国語で翻訳、エクスポート、共有",
  "anon.cta.later": "たぶん後で",
  "anon.cta.signup": "無料アカウントを作成する",

  /* Manage-billing modal (paying users) */
  "billing.badge": "計画を管理する",
  "billing.title.a": "あなたの",
  "billing.title.b": "計画",
  "billing.body.renews": "自動的に更新されます",
  "billing.body.canceling.prefix": "プランは次の期限まで有効です。",
  "billing.body.canceling.suffix": "。その後、無料に移行します。",
  "billing.cancel.cta": "サブスクリプションをキャンセルする",
  "billing.cancel.confirm": "よろしいですか？期間が終了するまでアクセスを維持できます。",
  "billing.cancel.confirm.yes": "はい、期間終了時にキャンセルします",
  "billing.cancel.confirm.no": "私の計画を守ってください",
  "billing.cancel.pending": "キャンセル中…",
  "billing.resume.cta": "サブスクリプションを再開する",
  "billing.resume.pending": "再開中…",
  "billing.payment.cta": "支払い方法を更新する",
  "billing.plans.title": "プランの切り替え",
  "billing.close": "閉じる",

  /* Upgrade success banner */
  "upgrade.success.title": "プランがアップグレードされました",
  "upgrade.success.body.with_plan":
    "{プラン} へようこそ。新しい月次制限が有効になります。",
  "upgrade.success.body.generic":
    "新しいプランは有効です。より高い月間制限のロックが解除されました。",
};
