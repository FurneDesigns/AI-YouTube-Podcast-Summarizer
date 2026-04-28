/**
 * RU — auth strings.
 */
export const auth: Record<string, string> = {
  /* Sign in */
  "auth.signin.title": "С возвращением.",
  "auth.signin.subtitle":
    "Войдите, чтобы сохранить историю резюме и открыть платные тарифы.",
  "auth.signin.cta": "Войти",
  "auth.signin.no_account": "Ещё нет аккаунта?",
  "auth.signin.create": "Создать",
  "auth.signin.title.welcome": "С",
  "auth.signin.title.back": "возвращением.",
  "auth.signin.eyebrow": "Вход",

  /* Sign up */
  "auth.signup.title": "Создайте аккаунт.",
  "auth.signup.subtitle":
    "Два часа резюмирования бесплатно. Карта не нужна.",
  "auth.signup.cta": "Создать аккаунт",
  "auth.signup.have_account": "Уже есть аккаунт?",
  "auth.signup.signin": "Войти",
  "auth.signup.title.make": "Создать",
  "auth.signup.title.free": "бесплатный",
  "auth.signup.title.account": "аккаунт.",
  "auth.signup.eyebrow": "Создать аккаунт",
  "auth.shell.v1": "2 часа резюмирования бесплатно",
  "auth.shell.v2": "Экспорт в Markdown · многоязычность",
  "auth.shell.v3": "Карта не требуется для старта",

  /* Fields */
  "auth.field.name": "Имя",
  "auth.field.email": "Email",
  "auth.field.password": "Пароль",
  "auth.field.password_current": "Текущий пароль",
  "auth.field.password_new": "Новый пароль",
  "auth.field.password_new_confirm": "Подтвердите новый пароль",

  /* Errors */
  "auth.error.invalid_credentials": "Email или пароль неверны.",
  "auth.error.email_taken": "Аккаунт с таким email уже существует.",
  "auth.error.weak_password": "Пароль должен содержать не менее 8 символов.",
  "auth.error.invalid_email": "Пожалуйста, введите корректный email.",
  "auth.error.required": "Все поля обязательны.",
  "auth.error.password_mismatch": "Новые пароли не совпадают.",
  "auth.error.password_same": "Новый пароль должен отличаться от текущего.",

  /* Account menu */
  "auth.signout": "Выйти",
  "auth.dashboard": "Панель",
  "auth.account": "Аккаунт",
  "auth.profile": "Профиль",

  /* Profile page */
  "profile.title": "Ваш профиль",
  "profile.subtitle":
    "Обновите аккаунт, измените пароль и выберите язык интерфейса.",
  "profile.eyebrow": "Аккаунт",

  "profile.section.account": "Аккаунт",
  "profile.section.account.subtitle":
    "Ваше имя и email — видны только вам.",
  "profile.account.email_locked":
    "Смена email пока не самообслуживаемая — напишите в поддержку, если нужно.",
  "profile.account.member_since": "С нами с",
  "profile.account.email_verified": "Email подтверждён",
  "profile.account.email_verified_yes": "Подтверждён",
  "profile.account.email_verified_no": "Ещё не подтверждён",

  "profile.section.password": "Сменить пароль",
  "profile.section.password.subtitle":
    "Выберите пароль не менее 8 символов. Мы выйдем со всех других устройств.",
  "profile.password.cta": "Обновить пароль",
  "profile.password.success": "Пароль обновлён. Берегите себя.",

  "profile.section.preferences": "Настройки",
  "profile.section.preferences.subtitle":
    "Выберите язык интерфейса. AI-резюме генерируются на языке исходного видео.",
  "profile.preferences.cta": "Сохранить настройки",
  "profile.preferences.success": "Настройки сохранены.",

  "profile.section.danger": "Опасная зона",
  "profile.section.danger.subtitle":
    "Удаление аккаунта необратимо. Все резюме, проекты и записи об использовании будут удалены.",
  "profile.danger.delete": "Удалить аккаунт",
  "profile.danger.confirm.title": "Удалить ваш аккаунт?",
  "profile.danger.confirm.body":
    "Это безвозвратно удаляет ваши данные — резюме, проекты, записи об использовании — из Hubly. Зарегистрироваться снова можно в любой момент, но история не восстановится.",
  "profile.danger.confirm.cta": "Да, удалить всё",
};
