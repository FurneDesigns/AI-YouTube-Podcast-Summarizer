/**
 * AR — auth strings.
 */
export const auth: Record<string, string> = {
  /* Sign in */
  "auth.signin.title": "مرحبًا بعودتك.",
  "auth.signin.subtitle":
    "سجّل الدخول للاحتفاظ بسجلّ ملخّصاتك وفتح الباقات المدفوعة.",
  "auth.signin.cta": "تسجيل الدخول",
  "auth.signin.no_account": "لا تملك حسابًا بعد؟",
  "auth.signin.create": "أنشئ حسابًا",
  "auth.signin.title.welcome": "مرحبًا",
  "auth.signin.title.back": "بعودتك.",
  "auth.signin.eyebrow": "تسجيل الدخول",

  /* Sign up */
  "auth.signup.title": "أنشئ حسابك.",
  "auth.signup.subtitle":
    "ساعتان من التلخيص على حسابنا. لا حاجة لبطاقة.",
  "auth.signup.cta": "إنشاء حساب",
  "auth.signup.have_account": "تملك حسابًا بالفعل؟",
  "auth.signup.signin": "تسجيل الدخول",
  "auth.signup.title.make": "أنشئ",
  "auth.signup.title.free": "حسابًا",
  "auth.signup.title.account": "مجانيًا.",
  "auth.signup.eyebrow": "إنشاء حساب",
  "auth.shell.v1": "ساعتان من التلخيص مجانًا",
  "auth.shell.v2": "تصدير Markdown · متعدّد اللغات",
  "auth.shell.v3": "لا حاجة لبطاقة للبدء",

  /* Fields */
  "auth.field.name": "الاسم",
  "auth.field.email": "البريد الإلكتروني",
  "auth.field.password": "كلمة المرور",
  "auth.field.password_current": "كلمة المرور الحالية",
  "auth.field.password_new": "كلمة المرور الجديدة",
  "auth.field.password_new_confirm": "تأكيد كلمة المرور الجديدة",

  /* Errors */
  "auth.error.invalid_credentials": "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
  "auth.error.email_taken": "يوجد حساب بالفعل بهذا البريد الإلكتروني.",
  "auth.error.weak_password": "يجب أن تتكوّن كلمة المرور من 8 أحرف على الأقل.",
  "auth.error.invalid_email": "يُرجى إدخال بريد إلكتروني صالح.",
  "auth.error.required": "جميع الحقول مطلوبة.",
  "auth.error.password_mismatch": "كلمتا المرور الجديدتان غير متطابقتين.",
  "auth.error.password_same": "يجب أن تكون كلمة المرور الجديدة مختلفة عن الحالية.",

  /* Account menu */
  "auth.signout": "تسجيل الخروج",
  "auth.dashboard": "لوحة التحكّم",
  "auth.account": "الحساب",
  "auth.profile": "الملف الشخصي",

  /* Profile page */
  "profile.title": "ملفّك الشخصي",
  "profile.subtitle":
    "حدّث حسابك، وغيّر كلمة المرور، واختر لغة الواجهة.",
  "profile.eyebrow": "الحساب",

  "profile.section.account": "الحساب",
  "profile.section.account.subtitle":
    "اسمك وبريدك الإلكتروني — مرئيّان لك فقط.",
  "profile.account.email_locked":
    "تغيير البريد الإلكتروني غير متاح ذاتيًا بعد — راسل الدعم إذا احتجت ذلك.",
  "profile.account.member_since": "عضو منذ",
  "profile.account.email_verified": "البريد الإلكتروني مؤكَّد",
  "profile.account.email_verified_yes": "مؤكَّد",
  "profile.account.email_verified_no": "غير مؤكَّد بعد",

  "profile.section.password": "تغيير كلمة المرور",
  "profile.section.password.subtitle":
    "اختر شيئًا لا يقلّ عن 8 أحرف. سنُسجّل خروجك من الأجهزة الأخرى.",
  "profile.password.cta": "تحديث كلمة المرور",
  "profile.password.success": "تمّ تحديث كلمة المرور. ابقَ آمنًا.",

  "profile.section.preferences": "التفضيلات",
  "profile.section.preferences.subtitle":
    "اختر لغة الواجهة. تُولَّد ملخّصات الذكاء الاصطناعي بلغة الفيديو الأصلية.",
  "profile.preferences.cta": "حفظ التفضيلات",
  "profile.preferences.success": "تمّ حفظ التفضيلات.",

  "profile.section.danger": "منطقة الخطر",
  "profile.section.danger.subtitle":
    "حذف حسابك دائم. تُحذف جميع الملخّصات والمشاريع وسجلّات الاستخدام.",
  "profile.danger.delete": "حذف الحساب",
  "profile.danger.confirm.title": "هل تريد حذف حسابك؟",
  "profile.danger.confirm.body":
    "يؤدّي هذا إلى حذف بياناتك بشكل دائم — الملخّصات والمشاريع وسجلّات الاستخدام — من Hubly. يمكنك التسجيل مجدّدًا في أيّ وقت، لكن لن تتمّ استعادة السجلّ.",
  "profile.danger.confirm.cta": "نعم، احذف كلّ شيء",
};
