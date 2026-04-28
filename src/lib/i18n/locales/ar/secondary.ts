/**
 * AR — secondary strings.
 */
export const secondary: Record<string, string> = {
  /* Verify page */
  "verify.success.title.a": "البريد الإلكتروني",
  "verify.success.title.b": "مؤكد.",
  "verify.success.body.prefix": "أنت جاهز تمامًا،",
  "verify.success.body.suffix":
    ". الساعتان المجانيتان للتلخيص جاهزتان.",
  "verify.error.invalid.title": "هذا الرابط غير صالح.",
  "verify.error.invalid.body":
    "ربما انتهت صلاحية الرابط (الروابط تدوم 7 أيام) أو تم استخدامه من قبل. قم بتسجيل الدخول لترسل لنفسك واحدة جديدة.",
  "verify.error.unknown.title": "لم نتمكن من التحقق من هذا البريد الإلكتروني.",
  "verify.error.unknown.body":
    "هذا الحساب لم يعد موجودا أو تغير بريده الإلكتروني. حاول تسجيل الدخول لتحديث الرابط.",
  "verify.resend": "إعادة إرسال التأكيد",
  "verify.resend.sending": "جارٍ الإرسال…",
  "verify.resend.sent": "تم إرسال البريد الإلكتروني",
  "verify.signin_retry": "قم بتسجيل الدخول لإعادة المحاولة",

  /* Welcome modal (post-signup) */
  "welcome.badge": "مرحبا بكم على متن الطائرة",
  "welcome.title.prefix": "شكرا،",
  "welcome.body":
    "خطوة أخيرة. لقد أرسلنا إليك للتو رابطًا سحريًا عبر البريد الإلكتروني - انقر فوقه لتأكيد عنوانك وفتح ملخصاتك المجانية لمدة ساعتين.",
  "welcome.didnt_get": "لم تحصل عليه؟",
  "welcome.didnt_get.body":
    "تحقق من الرسائل غير المرغوب فيها، أو اطلب منا إعادة إرسال البريد الإلكتروني. الروابط الأخيرة 7 أيام.",
  "welcome.cta": "حصلت عليه",

  /* Verified modal */
  "verified.badge": "كل شيء جاهز",
  "verified.title.a": "البريد الإلكتروني",
  "verified.title.b": "مؤكد",
  "verified.body.prefix": "أنت جاهز تمامًا،",
  "verified.body.suffix":
    ". ساعتان مجانيتان من التلخيص جاهزتان - الصق أي عنوان URL على YouTube وسنقوم بالباقي.",
  "verified.cta.try": "جرب الملخص",
  "verified.cta.stay": "ابق هنا",

  /* Locked dashboard */
  "locked.eyebrow": "الحساب معلق",
  "locked.title.prefix": "خطوة أخيرة،",
  "locked.body":
    "يتم قفل لوحة المعلومات والاستخدام وسجل الملخص حتى تقوم بتأكيد بريدك الإلكتروني. لقد أرسلنا رابطًا سحريًا إلى العنوان أدناه — يؤدي النقر عليه إلى فتح كل شيء.",
  "locked.sent_to": "أرسلت إلى",
  "locked.note": "◦ الرابط صالح لمدة 7 أيام · تحقق من البريد العشوائي إذا كان مفقودًا",
  "locked.steps.s1.title": "افتح صندوق الوارد الخاص بك",
  "locked.steps.s1.body":
    "أرسلنا الرابط إلى العنوان أدناه. تحقق من البريد العشوائي إذا كنت لا تراه.",
  "locked.steps.s2.title": "انقر فوق \"تأكيد بريدي الإلكتروني\"",
  "locked.steps.s2.body":
    "اضغط على الرابط السحري الموجود في البريد الإلكتروني ويثبت أنك تمتلك العنوان.",
  "locked.steps.s3.title": "أعود هنا",
  "locked.steps.s3.body":
    "سيتم فتح لوحة التحكم والاستخدام والسجل تلقائيًا.",

  /* Verify banner (in dashboard before verification) */
  "verify_banner.title": "لم يتم التحقق من البريد الإلكتروني بعد",
  "verify_banner.body.prefix": "لقد أرسلنا رابط التأكيد إلى",
  "verify_banner.body.suffix": ". انقر فوقه لفتح كل شيء.",

  /* Upgrade modal (rate limit) */
  "upgrade.badge": "تم الوصول إلى الحد",
  "upgrade.title.a": "الوقت ل",
  "upgrade.title.b": "المستوى الأعلى",
  "upgrade.body.prefix": "لقد استخدمت الخاص بك",
  "upgrade.body.suffix": " بدل. قم بالترقية لمواصلة التلخيص دون انقطاع.",
  "upgrade.cta.see": "انظر الخطط",
  "upgrade.cta.later": "ربما في وقت لاحق",
  "upgrade.over.prefix": "هذا",
  "upgrade.over.middle": "الفيديو سوف يضعك في",
  "upgrade.over.suffix": "على خطتك.",
  "upgrade.plans.title": "اختر خطة واستمر",
  "upgrade.plan.upgrade": "ترقية",
  "upgrade.plan.redirecting": "إعادة التوجيه...",
  "upgrade.plan.current": "الخطة الحالية",
  "upgrade.plan.popular": "شعبية",
  "upgrade.plan.hours.starter": "10 ساعات / شهر",
  "upgrade.plan.hours.pro": "30 ساعة / شهر",
  "upgrade.plan.hours.business": "100 ساعة / شهر",

  /* Anonymous (pre-signup) gate modal */
  "anon.badge.duration": "حد 45 دقيقة",
  "anon.badge.quota": "الملخص المجاني المستخدم",
  "anon.title.duration.a": "تنبيه - هذا أ",
  "anon.title.duration.b": "واحدة طويلة",
  "anon.title.quota.a": "لقد استخدمت الخاص بك",
  "anon.title.quota.b": "ملخص مجاني",
  "anon.body.duration.prefix": "هذا الفيديو هو",
  "anon.body.duration.middle": "طويل. بدون حساب، نضع حدًا أقصى للملخصات المجانية في",
  "anon.body.duration.suffix": "لكل فيديو.",
  "anon.body.quota":
    "لقد استخدمت بالفعل ملخصًا مجانيًا واحدًا. قم بإنشاء حساب مجاني وستحصل على ساعتين من الفيديو كل شهر - بالإضافة إلى سجل محفوظ لكل ملخص.",
  "anon.free.eyebrow": "حساب مجاني",
  "anon.free.title.a": "ساعتان / شهر،",
  "anon.free.title.b": "على المنزل",
  "anon.free.bullet.hours": "ساعتين من ملخصات الفيديو كل شهر، دون الحاجة إلى بطاقة",
  "anon.free.bullet.history": "تم حفظ جميع ملخصاتك وتنظيمها حسب المشروع",
  "anon.free.bullet.translate": "ترجمة وتصدير ومشاركة في 12 لغة",
  "anon.cta.later": "ربما في وقت لاحق",
  "anon.cta.signup": "إنشاء حساب مجاني",

  /* Manage-billing modal (paying users) */
  "billing.badge": "إدارة الخطة",
  "billing.title.a": "الخاص بك",
  "billing.title.b": "خطة",
  "billing.body.renews": "يتم التجديد تلقائيًا",
  "billing.body.canceling.prefix": "تظل خطتك نشطة حتى",
  "billing.body.canceling.suffix": ". بعد ذلك ستنتقل إلى Free.",
  "billing.cancel.cta": "إلغاء الاشتراك",
  "billing.cancel.confirm": "هل أنت متأكد؟ يمكنك الاحتفاظ بالوصول حتى نهاية الفترة.",
  "billing.cancel.confirm.yes": "نعم، قم بالإلغاء في نهاية الفترة",
  "billing.cancel.confirm.no": "احتفظ بخطتي",
  "billing.cancel.pending": "جارٍ الإلغاء…",
  "billing.resume.cta": "استئناف الاشتراك",
  "billing.resume.pending": "جارٍ الاستئناف…",
  "billing.payment.cta": "تحديث طريقة الدفع",
  "billing.plans.title": "خطة التبديل",
  "billing.close": "إغلاق",

  /* Upgrade success banner */
  "upgrade.success.title": "تمت ترقية الخطة",
  "upgrade.success.body.with_plan":
    "مرحبًا بك في {الخطة}. الحدود الشهرية الجديدة نشطة.",
  "upgrade.success.body.generic":
    "خطتك الجديدة نشطة. تم فتح الحدود الشهرية الأعلى.",
};
