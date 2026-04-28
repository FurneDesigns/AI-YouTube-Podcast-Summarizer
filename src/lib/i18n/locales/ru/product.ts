/**
 * RU — product strings.
 */
export const product: Record<string, string> = {
  /* Hero */
  "product.eyebrow": "Продукт",
  "product.number": "П · 01",
  "product.title.a": "Как",
  "product.title.b": "покорно",
  "product.title.c": "превращает видео в",
  "product.title.d": "структурированное понимание.",
  "product.subtitle":
    "Шесть шагов от URL к JSON. Каждый шаг быстр, проверен и заменяем. Вот полная картина.",

  /* Pipeline (P · 01 cards) */
  "product.pipeline.s1.title": "URL → идентификатор видео",
  "product.pipeline.s1.body":
    "Мы принимаем любую форму URL-адреса YouTube (просмотр, youtu.be, шорты, встраивание) и извлекаем идентификатор видео за миллисекунды.",
  "product.pipeline.s2.title": "Получение стенограммы",
  "product.pipeline.s2.body":
    "Если подписи доступны, мы извлекаем их напрямую. Нет стенограммы? Мы выявили явную ошибку, поэтому вам никогда не придется гадать.",
  "product.pipeline.s3.title": "Умное разбиение на части",
  "product.pipeline.s3.body":
    "Длинные транскрипты разбиваются по границам предложений на фрагменты длиной примерно по 12 тыс. символов, поэтому мы остаемся в рамках контекста модели.",
  "product.pipeline.s4.title": "Частичные резюме",
  "product.pipeline.s4.body":
    "Каждый фрагмент получает плотный фактический дайджест, в котором сохраняются имена, цифры, структуры и аргументы — без лишнего мусора.",
  "product.pipeline.s5.title": "Окончательное слияние",
  "product.pipeline.s5.body":
    "Дайджесты объединяются одним вызовом в режиме JSON в структурированный ответ — заголовок, резюме, главы, цитаты, действия, часто задаваемые вопросы.",
  "product.pipeline.s6.title": "Валидация",
  "product.pipeline.s6.body":
    "Каждый ответ проверяется на соответствие схеме Zod перед попаданием в пользовательский интерфейс. Ни один искаженный вывод ИИ никогда не просачивается.",

  /* Output anatomy (P · 02) */
  "product.anatomy.eyebrow": "P · 02 — Структура выходного сигнала",
  "product.anatomy.title.a": "Один",
  "product.anatomy.title.b": "предсказуемый",
  "product.anatomy.title.c": "Форма JSON.",

  "product.schema.title.hint": "Яркое название к видео",
  "product.schema.shortSummary.hint": "Презентация в лифте из двух-трех предложений",
  "product.schema.detailedSummary.hint": "Краткое содержание объемом 200–400 слов",
  "product.schema.keyTakeaways.hint": "Пять-восемь важных выводов",
  "product.schema.chapters.hint": "Название, временная метка, резюме",
  "product.schema.importantQuotes.hint": "Текст + динамик + отметка времени",
  "product.schema.actionItems.hint": "Конкретные вещи, над которыми стоит действовать",
  "product.schema.topics.hint": "Однофразовые теги",
  "product.schema.faq.hint": "Пары вопросов и ответов, основанные на источнике",

  /* Features bento (P · 03) */
  "product.features.eyebrow": "P · 03 — Создан для эргономики",
  "product.features.title.a": "Маленькие вещи, которые",
  "product.features.title.b": "складывать",
  "product.features.title.c": ".",

  /* CTA strip */
  "product.cta.badge": "Готово за секунды",
  "product.cta.title.a": "Попробуйте это на подкасте, который вы посещали",
  "product.cta.title.b": "откладывание.",
  "product.cta.body": "Бесплатно первые два часа видео. Никакая карта не нужна.",
  "product.cta.button": "Попробуйте бесплатно",

  /* Ярлык для авторизованных пользователей на /ai-tools/youtube-video-summarizer. */
  "yt.signedin.eyebrow": "Вы вошли",
  "yt.signedin.title.a": "Ваше рабочее пространство",
  "yt.signedin.title.b": "готово",
  "yt.signedin.title.c": ".",
  "yt.signedin.subtitle":
    "Откройте инструмент YouTube в панели управления, чтобы делать резюме, переводить, сохранять в проект и просматривать историю — всё в одном месте.",
  "yt.signedin.cta": "Открыть инструмент YouTube",
  "yt.signedin.hint": "Включая историю · проекты · переводы",
};
