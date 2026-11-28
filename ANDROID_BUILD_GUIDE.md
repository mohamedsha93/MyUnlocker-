# دليل بناء وتثبيت تطبيق الأندرويد الأصلي (Native Java + XML) — GSM Elite Hub

تم بناء مشروع أندرويد أصلي بالكامل بلغة **Java** وواجهات **XML** بدون WebView، يشمل:
- شاشة بداية متحركة (`SplashActivity` + `activity_splash.xml`).
- شاشة تسجيل دخول وإنشاء حساب بتصميم مستقل ومخصص (`AuthActivity` + `activity_auth.xml`).
- واجهات أصلية مع أزرار تفاعلية وقوائم مخصصة (`ListView` + `BaseAdapter`) للخدمات، الطلبات، المحفظة، والدعم الفني (`772654542`).

---

## الطريقة 1: بناء APK و AAB تلقائياً عبر GitHub Actions

1. احفظ التعديلات في مستودعك على **GitHub** عبر **Save to GitHub**.
2. افتح تبويب **Actions** في المستودع واختر **Build Native Android APK & Google Play AAB**.
3. بعد اكتمال البناء (يبدأ تلقائياً عند الرفع على `main` أو عند الضغط على **Run workflow**)، ستجد في قسم **Artifacts**:
   - **GSM-Elite-Debug-APK**: ملف `.apk` جاهز للتثبيت المباشر على هواتف أندرويد.
   - **GSM-Elite-PlayStore-AAB**: حزمة `.aab` للنشر على **Google Play Store**.
   - **GSM-Elite-Release-APK**: نسخة الإصدار `.apk`.

---

## الطريقة 2: التثبيت المباشر بالكابل (USB Debugging) عبر Android Studio

1. افتح برنامج **Android Studio** واختر **Open** ثم حدد مجلد `android`.
2. وصّل هاتف الأندرويد بعد تفعيل **USB Debugging** واضغط **Run (▶)** للتثبيت الفوري على الهاتف.
3. لتصدير نسخة المتجر: `Build > Generate Signed Bundle / APK > Android App Bundle`.
