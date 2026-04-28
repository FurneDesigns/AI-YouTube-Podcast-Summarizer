/**
 * AR — product strings.
 */
export const product: Record<string, string> = {
  /* Hero */
  "product.eyebrow": "المنتج",
  "product.number": "ف · 01",
  "product.title.a": "كيف",
  "product.title.b": "بشجاعة",
  "product.title.c": "يحول الفيديو إلى",
  "product.title.d": "البصيرة المنظمة.",
  "product.subtitle":
    "ست خطوات من URL إلى JSON. كل خطوة سريعة، والتحقق من صحتها وقابلة للاستبدال. ها هي الصورة الكاملة.",

  /* Pipeline (P · 01 cards) */
  "product.pipeline.s1.title": "عنوان URL → معرف الفيديو",
  "product.pipeline.s1.body":
    "نحن نقبل أي نموذج عنوان URL على YouTube (مشاهدة، youtu.be، شورتات، تضمين) ونستخرج معرف الفيديو بالمللي ثانية.",
  "product.pipeline.s2.title": "جلب النص",
  "product.pipeline.s2.body":
    "إذا كانت التسميات التوضيحية متاحة فإننا نسحبها مباشرة. لا نسخة؟ لقد نعرض خطأً واضحًا حتى لا تترك مجالًا للتخمين أبدًا.",
  "product.pipeline.s3.title": "تقطيع ذكي",
  "product.pipeline.s3.body":
    "يتم تقسيم النصوص الطويلة عند حدود الجملة إلى أجزاء مكونة من 12 ألف حرف تقريبًا حتى نبقى جيدًا ضمن سياق النموذج.",
  "product.pipeline.s4.title": "ملخصات جزئية",
  "product.pipeline.s4.body":
    "يحصل كل جزء على ملخص واقعي كثيف يحافظ على الأسماء والأرقام والأطر والوسائط - بدون زغب.",
  "product.pipeline.s5.title": "الدمج النهائي",
  "product.pipeline.s5.body":
    "يتم دمج الملخصات في استدعاء وضع JSON واحد في استجابة منظمة - العنوان والملخص والفصول والاقتباسات وعناصر العمل والأسئلة الشائعة.",
  "product.pipeline.s6.title": "التحقق من الصحة",
  "product.pipeline.s6.body":
    "يتم التحقق من صحة كل استجابة وفقًا لمخطط Zod قبل الوصول إلى واجهة المستخدم. لا يتسرب أي مخرج مشوه للذكاء الاصطناعي على الإطلاق.",

  /* Output anatomy (P · 02) */
  "product.anatomy.eyebrow": "ف · 02 — تشريح الإخراج",
  "product.anatomy.title.a": "واحد",
  "product.anatomy.title.b": "يمكن التنبؤ به",
  "product.anatomy.title.c": "شكل جيسون.",

  "product.schema.title.hint": "عنوان قاس للفيديو",
  "product.schema.shortSummary.hint": "الملعب المصعد من جملتين إلى ثلاث جمل",
  "product.schema.detailedSummary.hint": "ملخص غني بـ 200-400 كلمة",
  "product.schema.keyTakeaways.hint": "خمسة إلى ثمانية الوجبات السريعة القوية",
  "product.schema.chapters.hint": "العنوان، الطابع الزمني، ملخص",
  "product.schema.importantQuotes.hint": "نص + مكبر صوت + طابع زمني",
  "product.schema.actionItems.hint": "أشياء ملموسة للعمل عليها",
  "product.schema.topics.hint": "علامات عبارة واحدة",
  "product.schema.faq.hint": "أزواج أسئلة وأجوبة ترتكز على المصدر",

  /* Features bento (P · 03) */
  "product.features.eyebrow": "P · 03 — مصمم لبيئة العمل",
  "product.features.title.a": "الأشياء الصغيرة التي",
  "product.features.title.b": "أضف ما يصل",
  "product.features.title.c": ".",

  /* CTA strip */
  "product.cta.badge": "جاهزة في ثوان",
  "product.cta.title.a": "جربه على البودكاست الذي زرته",
  "product.cta.title.b": "تأجيل.",
  "product.cta.body": "مجانًا لأول ساعتين من الفيديو. لا حاجة للبطاقة.",
  "product.cta.button": "جرب مجانًا",

  /* اختصار للمستخدمين المسجلين في /ai-tools/youtube-video-summarizer. */
  "yt.signedin.eyebrow": "تم تسجيل الدخول",
  "yt.signedin.title.a": "مساحة العمل الخاصة بك",
  "yt.signedin.title.b": "جاهزة",
  "yt.signedin.title.c": ".",
  "yt.signedin.subtitle":
    "افتح أداة يوتيوب من لوحة التحكم لتلخيص الفيديوهات وترجمتها وحفظها في مشروع وتصفح السجل — كل ذلك في مكان واحد.",
  "yt.signedin.cta": "افتح أداة يوتيوب",
  "yt.signedin.hint": "يتضمن السجل · المشاريع · الترجمات",
};
