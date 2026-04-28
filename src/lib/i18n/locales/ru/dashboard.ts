/**
 * RU — dashboard strings.
 */
export const dashboard: Record<string, string> = {
  "dashboard.eyebrow": "Панель",
  "dashboard.greeting.prefix": "Привет",
  "dashboard.greeting.suffix": ".",
  "dashboard.subtitle":
    "Здесь ваш аккаунт, ваш тариф и всё, что вы резюмировали.",
  "dashboard.cta.new": "Новое резюме",

  "dashboard.plan.eyebrow": "Текущий тариф",
  "dashboard.plan.scope.total": "Пожизненно",
  "dashboard.plan.scope.monthly": "Ежемесячно",
  "dashboard.plan.free_desc": "Бесплатный тариф · 2 часа резюмирования всего",
  "dashboard.plan.cta.upgrade": "Повысить",
  "dashboard.plan.cta.manage": "Управление тарифом",

  "dashboard.stats.summaries": "Резюме",
  "dashboard.stats.summaries.hint": "Сохранено в истории",
  "dashboard.stats.summaries.hint.empty": "Запустите первое резюме",
  "dashboard.stats.video_processed": "Обработано видео",
  "dashboard.stats.video_processed.hint.empty": "Пока ничего",
  "dashboard.stats.minutes_short": "мин всего",
  "dashboard.stats.time_saved": "Сэкономлено времени",
  "dashboard.stats.time_saved.hint": "по сравнению с просмотром каждого видео целиком",
  "dashboard.stats.time_saved.hint.empty": "Как только вы резюмируете видео",
  "dashboard.stats.top_lang": "Главный язык",
  "dashboard.stats.top_lang.hint.empty": "Запустите резюме, чтобы увидеть",
  "dashboard.stats.minutes": "Сэкономлено минут",
  "dashboard.stats.account": "Аккаунт",

  /* Meter labels (plan card) */
  "meter.label.video": "Видео и аудио",
  "meter.label.tokens": "Генерация текста",
  "meter.label.images": "AI-медиа",
  "meter.unit.video": "ч:мм:сс",
  "meter.unit.tokens": "токенов",
  "meter.unit.images": "изображений",
  "meter.scope.total": "пожизненно",
  "meter.scope.monthly": "ежемесячно",
  "meter.left": "осталось",

  /* Activity log (hub D·03) */
  "dashboard.activity.label": "Активность",
  "dashboard.activity.title.a": "Недавние",
  "dashboard.activity.title.b": "действия",
  "dashboard.activity.action.summarized": "Резюмировано",
  "dashboard.activity.empty":
    "Активности пока нет. Выберите инструмент выше, чтобы начать.",

  /* Per-context stat hints */
  "dashboard.stats.hub.summaries.hint": "{thisMonth} в этом месяце",
  "dashboard.stats.hub.words": "Переварено слов",
  "dashboard.stats.hub.words.hint": "Извлечено из транскриптов",
  "dashboard.stats.hub.words.empty": "Как только вы начнёте резюмировать, счёт пойдёт быстро",
  "dashboard.stats.hub.languages": "Языки",
  "dashboard.stats.hub.languages.hint": "Языки источников, с которыми вы работали",
  "dashboard.stats.hub.languages.empty": "Многоязычно с первого дня",
  "dashboard.stats.hub.tools_used": "Использовано инструментов",
  "dashboard.stats.hub.tools_used.hint": "За всю историю",
  "dashboard.stats.hub.tools_used.empty": "Попробуйте инструмент, чтобы начать",
  "dashboard.stats.hub.member_since": "С нами с",
  "dashboard.stats.hub.member_since.hint": "Добро пожаловать в хаб",
  "dashboard.stats.tool.usage_label": "Квота",
  "dashboard.stats.tool.usage_hint": "На тарифе {plan}",
  "dashboard.stats.tool.status": "Статус",
  "dashboard.stats.tool.status.live": "Доступно сейчас",
  "dashboard.stats.tool.status.stub": "В разработке",
  "dashboard.stats.tool.section_eyebrow": "Инструмент",

  /* Hub directory */
  "dashboard.hub.eyebrow": "Инструменты",
  "dashboard.hub.title.a": "Выберите инструмент,",
  "dashboard.hub.title.b": "чтобы начать",
  "dashboard.hub.subtitle":
    "Все инструменты работают на одном тарифе. Переключайтесь в любой момент — ваша работа остаётся в одном месте.",
  "dashboard.hub.section.label": "Ваш хаб",
  "dashboard.hub.open": "Открыть",

  "dashboard.start.eyebrow": "Запустить резюме",
  "dashboard.start.title.a": "Вставьте",
  "dashboard.start.title.b": "YouTube",
  "dashboard.start.title.c": "URL.",

  "dashboard.history.eyebrow": "История",
  "dashboard.history.title": "Ваши резюме.",
  "dashboard.history.empty": "Вы ещё не сохранили ни одного резюме.",
  "dashboard.history.empty.cta": "Попробовать первое резюме",
  "dashboard.history.empty.archive": "В архиве пока ничего нет.",
  "dashboard.history.empty.search": "Ни одно резюме не подходит под фильтры.",

  "dashboard.filter.search.placeholder": "Поиск по заголовку, резюме, темам…",
  "dashboard.filter.archive": "Архив",
  "dashboard.filter.label": "Фильтр",
  "dashboard.filter.all": "Все",
  "dashboard.filter.unfiled": "Без проекта",

  "dashboard.project.new": "Новый проект",
  "dashboard.project.placeholder": "Название проекта…",
  "dashboard.project.create": "Создать",
  "dashboard.project.delete.title": "Удалить этот проект?",
  "dashboard.project.delete.body":
    "Резюме внутри этого проекта будут перемещены в «Без проекта» — они не будут удалены.",

  "dashboard.summary.aria.actions": "Действия с карточкой",
  "dashboard.summary.move": "Переместить в проект",
  "dashboard.summary.archive": "Архивировать",
  "dashboard.summary.unarchive": "Восстановить из архива",
  "dashboard.summary.delete": "Удалить",
  "dashboard.summary.delete.title": "Удалить это резюме?",
  "dashboard.summary.delete.body":
    "Это безвозвратно. Транскрипт и AI-вывод будут удалены из вашего аккаунта.",
  "dashboard.summary.no_projects":
    "Проектов пока нет — создайте проект на панели фильтров.",

  "dashboard.summary.view": "Посмотреть полное резюме",
  "dashboard.summary.hide": "Скрыть детали",
  "dashboard.summary.archived": "В архиве",
};
