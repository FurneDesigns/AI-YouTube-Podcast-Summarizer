/**
 * AR — dashboard strings.
 */
export const dashboard: Record<string, string> = {
  "dashboard.eyebrow": "لوحة القيادة",
  "dashboard.greeting.prefix": "مهلا",
  "dashboard.greeting.suffix": ".",
  "dashboard.subtitle":
    "إليك حسابك وخطتك وكل ما لخصته.",
  "dashboard.cta.new": "ملخص جديد",

  "dashboard.plan.eyebrow": "الخطة الحالية",
  "dashboard.plan.scope.total": "مدى الحياة",
  "dashboard.plan.scope.monthly": "شهريا",
  "dashboard.plan.free_desc": "طبقة مجانية · إجمالي ساعتين من التلخيص",
  "dashboard.plan.cta.upgrade": "ترقية",
  "dashboard.plan.cta.manage": "إدارة الخطة",

  "dashboard.stats.summaries": "ملخصات",
  "dashboard.stats.summaries.hint": "تم الحفظ عبر تاريخك",
  "dashboard.stats.summaries.hint.empty": "قم بتشغيل الملخص الأول",
  "dashboard.stats.video_processed": "تمت معالجة الفيديو",
  "dashboard.stats.video_processed.hint.empty": "لا شيء بعد",
  "dashboard.stats.minutes_short": "الحد الأدنى الإجمالي",
  "dashboard.stats.time_saved": "تم حفظ الوقت",
  "dashboard.stats.time_saved.hint": "مقابل مشاهدة كل فيديو بالطول الكامل",
  "dashboard.stats.time_saved.hint.empty": "بمجرد تلخيص الفيديو",
  "dashboard.stats.top_lang": "أعلى اللغة",
  "dashboard.stats.top_lang.hint.empty": "تشغيل ملخص لرؤيته",
  "dashboard.stats.minutes": "تم حفظ الدقائق",
  "dashboard.stats.account": "الحساب",

  /* Meter labels (plan card) */
  "meter.label.video": "الفيديو والصوت",
  "meter.label.tokens": "توليد النص",
  "meter.label.images": "وسائط الذكاء الاصطناعي",
  "meter.unit.video": "ح:د:ثث",
  "meter.unit.tokens": "الرموز",
  "meter.unit.images": "الصور",
  "meter.scope.total": "عمر",
  "meter.scope.monthly": "شهريا",
  "meter.left": "اليسار",

  /* Activity log (hub D·03) */
  "dashboard.activity.label": "النشاط",
  "dashboard.activity.title.a": "الأخيرة",
  "dashboard.activity.title.b": "التحركات",
  "dashboard.activity.action.summarized": "تلخيص",
  "dashboard.activity.empty":
    "لا يوجد نشاط بعد. اختر أداة أعلاه للبدء.",

  /* Per-context stat hints */
  "dashboard.stats.hub.summaries.hint": "{هذا الشهر} هذا الشهر",
  "dashboard.stats.hub.words": "الكلمات هضمها",
  "dashboard.stats.hub.words.hint": "انسحبت من النصوص",
  "dashboard.stats.hub.words.empty": "بمجرد التلخيص، فإنه يضيف بسرعة",
  "dashboard.stats.hub.languages": "اللغات",
  "dashboard.stats.hub.languages.hint": "اللغات المصدر التي تعاملت معها",
  "dashboard.stats.hub.languages.empty": "متعدد اللغات من اليوم الأول",
  "dashboard.stats.hub.tools_used": "الأدوات المستخدمة",
  "dashboard.stats.hub.tools_used.hint": "عبر تاريخك",
  "dashboard.stats.hub.tools_used.empty": "جرب أداة للبدء",
  "dashboard.stats.hub.member_since": "عضو منذ",
  "dashboard.stats.hub.member_since.hint": "مرحبا بكم في المحور",
  "dashboard.stats.tool.usage_label": "الحصة النسبية",
  "dashboard.stats.tool.usage_hint": "على خطة {plan}.",
  "dashboard.stats.tool.status": "الحالة",
  "dashboard.stats.tool.status.live": "عش الآن",
  "dashboard.stats.tool.status.stub": "على الطريق",
  "dashboard.stats.tool.section_eyebrow": "أداة",

  /* Hub directory */
  "dashboard.hub.eyebrow": "أدوات",
  "dashboard.hub.title.a": "اختر أداة ل",
  "dashboard.hub.title.b": "انطلق",
  "dashboard.hub.subtitle":
    "كل أداة تعمل على نفس الخطة. قم بالتبديل في أي وقت — يبقى عملك في مكان واحد.",
  "dashboard.hub.section.label": "المحور الخاص بك",
  "dashboard.hub.open": "مفتوح",

  "dashboard.start.eyebrow": "ابدأ بالملخص",
  "dashboard.start.title.a": "لصق أ",
  "dashboard.start.title.b": "يوتيوب",
  "dashboard.start.title.c": "عنوان URL.",

  "dashboard.history.eyebrow": "التاريخ",
  "dashboard.history.title": "ملخصاتك.",
  "dashboard.history.empty": "لم تقم بحفظ أي ملخصات حتى الآن.",
  "dashboard.history.empty.cta": "جرب ملخصك الأول",
  "dashboard.history.empty.archive": "لم يتم أرشفة أي شيء حتى الآن.",
  "dashboard.history.empty.search": "لا توجد ملخصات تتطابق مع عوامل التصفية الخاصة بك.",

  "dashboard.filter.search.placeholder": "البحث في العنوان والملخص والموضوعات...",
  "dashboard.filter.archive": "أرشيف",
  "dashboard.filter.label": "تصفية",
  "dashboard.filter.all": "الكل",
  "dashboard.filter.unfiled": "غير مصنف",

  "dashboard.project.new": "مشروع جديد",
  "dashboard.project.placeholder": "اسم المشروع…",
  "dashboard.project.create": "إنشاء",
  "dashboard.project.delete.title": "هل تريد حذف هذا المشروع؟",
  "dashboard.project.delete.body":
    "سيتم نقل الملخصات الموجودة داخل هذا المشروع إلى Unfiled، ولن يتم حذفها.",

  "dashboard.summary.aria.actions": "إجراءات البطاقة",
  "dashboard.summary.move": "الانتقال إلى المشروع",
  "dashboard.summary.archive": "أرشيف",
  "dashboard.summary.unarchive": "استعادة من الأرشيف",
  "dashboard.summary.delete": "حذف",
  "dashboard.summary.delete.title": "هل تريد حذف هذا الملخص؟",
  "dashboard.summary.delete.body":
    "هذا دائم. ستتم إزالة النص ومخرجات الذكاء الاصطناعي من حسابك.",
  "dashboard.summary.no_projects":
    "لا توجد مشاريع حتى الآن — أنشئ واحدًا من شريط التصفية.",

  "dashboard.summary.view": "عرض الملخص الكامل",
  "dashboard.summary.hide": "إخفاء التفاصيل",
  "dashboard.summary.archived": "مؤرشف",
};
