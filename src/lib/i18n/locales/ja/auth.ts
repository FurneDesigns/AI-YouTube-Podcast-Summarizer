/**
 * JA — auth strings.
 */
export const auth: Record<string, string> = {
  /* Sign in */
  "auth.signin.title": "おかえりなさい。",
  "auth.signin.subtitle":
    "ログインして要約履歴を保持し、有料プランの機能をアンロックしましょう。",
  "auth.signin.cta": "ログイン",
  "auth.signin.no_account": "アカウントをお持ちでない方は？",
  "auth.signin.create": "作成する",
  "auth.signin.title.welcome": "おかえり",
  "auth.signin.title.back": "なさい。",
  "auth.signin.eyebrow": "ログイン",

  /* Sign up */
  "auth.signup.title": "アカウントを作成。",
  "auth.signup.subtitle":
    "2時間分の要約は無料。カード登録は不要です。",
  "auth.signup.cta": "アカウント作成",
  "auth.signup.have_account": "すでにアカウントをお持ちですか？",
  "auth.signup.signin": "ログイン",
  "auth.signup.title.make": "",
  "auth.signup.title.free": "無料",
  "auth.signup.title.account": "アカウントを作成。",
  "auth.signup.eyebrow": "アカウント作成",
  "auth.shell.v1": "2時間分の要約が無料",
  "auth.shell.v2": "Markdownエクスポート · 多言語対応",
  "auth.shell.v3": "開始時にカード登録は不要",

  /* Fields */
  "auth.field.name": "名前",
  "auth.field.email": "メールアドレス",
  "auth.field.password": "パスワード",
  "auth.field.password_current": "現在のパスワード",
  "auth.field.password_new": "新しいパスワード",
  "auth.field.password_new_confirm": "新しいパスワードの確認",

  /* Errors */
  "auth.error.invalid_credentials": "メールアドレスまたはパスワードが正しくありません。",
  "auth.error.email_taken": "このメールアドレスのアカウントはすでに存在します。",
  "auth.error.weak_password": "パスワードは8文字以上である必要があります。",
  "auth.error.invalid_email": "有効なメールアドレスを入力してください。",
  "auth.error.required": "すべての項目が必須です。",
  "auth.error.password_mismatch": "新しいパスワードが一致しません。",
  "auth.error.password_same": "新しいパスワードは現在のものと異なる必要があります。",

  /* Account menu */
  "auth.signout": "ログアウト",
  "auth.dashboard": "ダッシュボード",
  "auth.account": "アカウント",
  "auth.profile": "プロフィール",

  /* Profile page */
  "profile.title": "プロフィール",
  "profile.subtitle":
    "アカウントの更新、パスワードの変更、UI言語の選択ができます。",
  "profile.eyebrow": "アカウント",

  "profile.section.account": "アカウント",
  "profile.section.account.subtitle":
    "あなたの名前とメールアドレス — あなたにのみ表示されます。",
  "profile.account.email_locked":
    "メールアドレスの自己変更にはまだ対応していません — 必要な場合はサポートまでご連絡ください。",
  "profile.account.member_since": "登録日",
  "profile.account.email_verified": "メール確認済み",
  "profile.account.email_verified_yes": "確認済み",
  "profile.account.email_verified_no": "未確認",

  "profile.section.password": "パスワードの変更",
  "profile.section.password.subtitle":
    "8文字以上のものを選んでください。他のデバイスからはログアウトされます。",
  "profile.password.cta": "パスワードを更新",
  "profile.password.success": "パスワードを更新しました。安全にお使いください。",

  "profile.section.preferences": "環境設定",
  "profile.section.preferences.subtitle":
    "UI言語を選択してください。AI要約は元動画の言語で生成されます。",
  "profile.preferences.cta": "設定を保存",
  "profile.preferences.success": "設定を保存しました。",

  "profile.section.danger": "危険ゾーン",
  "profile.section.danger.subtitle":
    "アカウントの削除は元に戻せません。すべての要約、プロジェクト、利用記録が削除されます。",
  "profile.danger.delete": "アカウントを削除",
  "profile.danger.confirm.title": "アカウントを削除しますか？",
  "profile.danger.confirm.body":
    "Hublyからあなたのデータ（要約、プロジェクト、利用記録）を完全に削除します。再度サインアップは可能ですが、履歴は復元されません。",
  "profile.danger.confirm.cta": "はい、すべて削除する",
};
