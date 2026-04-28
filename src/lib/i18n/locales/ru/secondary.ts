/**
 * RU — secondary strings.
 */
export const secondary: Record<string, string> = {
  /* Verify page */
  "verify.success.title.a": "электронная почта",
  "verify.success.title.b": "подтверждено.",
  "verify.success.body.prefix": "У вас все готово,",
  "verify.success.body.suffix":
    ". Ваши два бесплатных часа подведения итогов готовы.",
  "verify.error.invalid.title": "Эта ссылка недействительна.",
  "verify.error.invalid.body":
    "Возможно, срок действия ссылки истек (ссылки действуют 7 дней) или она уже использовалась ранее. Войдите, чтобы отправить себе новое.",
  "verify.error.unknown.title": "Нам не удалось подтвердить этот адрес электронной почты.",
  "verify.error.unknown.body":
    "Эта учетная запись больше не существует, или ее адрес электронной почты изменился. Попробуйте войти, чтобы обновить ссылку.",
  "verify.resend": "Повторно отправить подтверждение",
  "verify.resend.sending": "Отправка…",
  "verify.resend.sent": "Письмо отправлено",
  "verify.signin_retry": "Войдите, чтобы повторить попытку",

  /* Welcome modal (post-signup) */
  "welcome.badge": "Добро пожаловать на борт",
  "welcome.title.prefix": "Спасибо,",
  "welcome.body":
    "Последний шаг. Мы только что отправили вам по электронной почте волшебную ссылку — нажмите на нее, чтобы подтвердить свой адрес и разблокировать бесплатные два часа обзоров.",
  "welcome.didnt_get": "Не понял?",
  "welcome.didnt_get.body":
    "Проверьте спам или попросите нас отправить письмо повторно. Ссылки действительны 7 дней.",
  "welcome.cta": "понял",

  /* Verified modal */
  "verified.badge": "Все готово",
  "verified.title.a": "электронная почта",
  "verified.title.b": "подтверждено",
  "verified.body.prefix": "У вас все готово,",
  "verified.body.suffix":
    ". Ваши два бесплатных часа подведения итогов готовы — вставьте любой URL-адрес YouTube, а мы сделаем все остальное.",
  "verified.cta.try": "Попробуйте резюме",
  "verified.cta.stay": "Оставайся здесь",

  /* Locked dashboard */
  "locked.eyebrow": "Аккаунт заблокирован",
  "locked.title.prefix": "Последний шаг,",
  "locked.body":
    "Ваша панель управления, история использования и сводная история заблокированы до тех пор, пока вы не подтвердите свой адрес электронной почты. Мы отправили волшебную ссылку на адрес ниже — нажатие на нее разблокирует все.",
  "locked.sent_to": "отправлено в",
  "locked.note": "◦ Ссылка действительна в течение 7 дней · проверьте спам, если он отсутствует",
  "locked.steps.s1.title": "Откройте свой почтовый ящик",
  "locked.steps.s1.body":
    "Мы отправили ссылку на адрес ниже. Проверьте спам, если вы его не видите.",
  "locked.steps.s2.title": "Нажмите «Подтвердить мой адрес электронной почты»",
  "locked.steps.s2.body":
    "Нажимаете на волшебную ссылку в электронном письме и доказываете, что адрес принадлежит вам.",
  "locked.steps.s3.title": "Вернись сюда",
  "locked.steps.s3.body":
    "Ваша панель управления, использование и история разблокируются автоматически.",

  /* Verify banner (in dashboard before verification) */
  "verify_banner.title": "Электронная почта еще не подтверждена",
  "verify_banner.body.prefix": "Мы отправили ссылку для подтверждения на",
  "verify_banner.body.suffix": ". Нажмите на нее, чтобы разблокировать все.",

  /* Upgrade modal (rate limit) */
  "upgrade.badge": "Достигнут лимит",
  "upgrade.title.a": "Время",
  "upgrade.title.b": "повысить уровень",
  "upgrade.body.prefix": "Вы использовали свой",
  "upgrade.body.suffix": " пособие. Обновите версию, чтобы подводить итоги без перерыва.",
  "upgrade.cta.see": "Посмотреть планы",
  "upgrade.cta.later": "Может быть, позже",
  "upgrade.over.prefix": "Это",
  "upgrade.over.middle": "видео поместит вас в",
  "upgrade.over.suffix": "над вашим планом.",
  "upgrade.plans.title": "Выберите план и продолжайте движение",
  "upgrade.plan.upgrade": "Обновление",
  "upgrade.plan.redirecting": "Перенаправление…",
  "upgrade.plan.current": "Текущий план",
  "upgrade.plan.popular": "Популярный",
  "upgrade.plan.hours.starter": "10 часов / месяц",
  "upgrade.plan.hours.pro": "30 часов / месяц",
  "upgrade.plan.hours.business": "100 ч/мес.",

  /* Anonymous (pre-signup) gate modal */
  "anon.badge.duration": "лимит 45 минут",
  "anon.badge.quota": "Использовано бесплатное резюме",
  "anon.title.duration.a": "Внимание — это",
  "anon.title.duration.b": "длинный",
  "anon.title.quota.a": "Вы использовали свой",
  "anon.title.quota.b": "бесплатное резюме",
  "anon.body.duration.prefix": "Это видео",
  "anon.body.duration.middle": "длинный. Без учетной записи мы ограничиваем бесплатные сводки на",
  "anon.body.duration.suffix": "за видео.",
  "anon.body.quota":
    "Вы уже использовали одно бесплатное резюме. Создайте бесплатную учетную запись, и вы будете получать 2 часа видео каждый месяц, а также сохраненную историю каждого резюме.",
  "anon.free.eyebrow": "Бесплатный аккаунт",
  "anon.free.title.a": "2 часа/месяц,",
  "anon.free.title.b": "в доме",
  "anon.free.bullet.hours": "2 часа видеообзоров каждый месяц, карта не нужна",
  "anon.free.bullet.history": "Все ваши сводки сохранены, упорядочены по проектам.",
  "anon.free.bullet.translate": "Переводите, экспортируйте и делитесь на 12 языках",
  "anon.cta.later": "Может быть, позже",
  "anon.cta.signup": "Создать бесплатную учетную запись",

  /* Manage-billing modal (paying users) */
  "billing.badge": "Управление планом",
  "billing.title.a": "Ваш",
  "billing.title.b": "план",
  "billing.body.renews": "Обновляется автоматически",
  "billing.body.canceling.prefix": "Ваш план остается активным до тех пор, пока",
  "billing.body.canceling.suffix": ". После этого вы перейдете в Free.",
  "billing.cancel.cta": "Отменить подписку",
  "billing.cancel.confirm": "Вы уверены? Вы сохраняете доступ до конца периода.",
  "billing.cancel.confirm.yes": "Да, отменить в конце периода",
  "billing.cancel.confirm.no": "Держи мой план",
  "billing.cancel.pending": "Отмена…",
  "billing.resume.cta": "Возобновить подписку",
  "billing.resume.pending": "Возобновление…",
  "billing.payment.cta": "Обновить способ оплаты",
  "billing.plans.title": "Сменить план",
  "billing.close": "Закрыть",

  /* Upgrade success banner */
  "upgrade.success.title": "План обновлен",
  "upgrade.success.body.with_plan":
    "Добро пожаловать в {plan}. Новые ежемесячные лимиты активны.",
  "upgrade.success.body.generic":
    "Ваш новый план активен. Разблокированы более высокие ежемесячные лимиты.",
};
