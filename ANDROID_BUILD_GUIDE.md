# دليل بناء وتثبيت تطبيق أندرويد (APK / Google Play AAB) — GSM Elite Hub

تم تجهيز مشروع الأندرويد الأصلي الكامل داخل مجلد `android/` باستخدام **Capacitor**، مع إعداد البناء السحابي التلقائي عبر **GitHub Actions**.

---

## الطريقة 1: استخراج ملف APK و AAB تلقائياً عبر GitHub (بدون تثبيت أي برامج)

1. ارفع هذا المشروع إلى مستودع على **GitHub**.
2. افتح تبويب **Actions** في مستودعك على GitHub، ثم اختر **Build Android APK & Google Play AAB**.
3. اضغط **Run workflow** (أو عند أي `push` على `main`):
   - يمكنك إدخال رابط الخادم الفعلي في خانة `api_base_url` (مثلاً رابط موقعك المنشور).
   - عند انتهاء التشغيل (حوالي دقيقتين)، افتح النتيجة وحمّل من قسم **Artifacts**:
     - **GSM-Elite-Debug-APK**: ملف `.apk` جاهز للتثبيت المباشر على هواتف أندرويد.
     - **GSM-Elite-PlayStore-AAB**: حزمة `.aab` المخصصة للرفع على **Google Play Console**.
     - **GSM-Elite-Release-APK**: نسخة الإصدار `.apk`.

### لتوقيع نسخة Google Play تلقائياً (اختياري)
أضف هذه الأسرار في إعدادات مستودع GitHub (`Settings > Secrets and variables > Actions`):
- `ANDROID_KEYSTORE_BASE64`: ملف الـ Keystore محولاً إلى Base64.
- `ANDROID_KEYSTORE_PASSWORD`: كلمة مرور الـ Keystore.
- `ANDROID_KEY_ALIAS`: اسم الـ Alias.
- `ANDROID_KEY_PASSWORD`: كلمة مرور المفتاح.

---

## الطريقة 2: التثبيت المباشر بالكيبل (USB Debugging) عبر Android Studio

1. افتح برنامج **Android Studio** على جهازك، واختر **Open** ثم حدد مجلد `android` داخل المشروع.
2. فعّل **خيارات المطور (Developer Options)** و**تصحيح أخطاء USB (USB Debugging)** في هاتفك الأندرويد وصله بالكمبيوتر عبر كابل USB.
3. اضغط زر **Run (▶)** في Android Studio لتثبيت التطبيق وتشغيله مباشرة على هاتفك.
4. أو لتصدير ملف للتوزيع:
   - **APK للتجربة/المشاركة**: `Build > Build Bundle(s) / APK(s) > Build APK(s)`
   - **AAB لمتجر Google Play**: `Build > Generate Signed Bundle / APK > Android App Bundle`

---

## تحديث ملفات التطبيق بعد أي تعديل في الواجهة

بعد تعديل أي كود في الويب، نفّذ الأمر التالي لمزامنة التغييرات داخل مشروع الأندرويد:

```bash
npm run cap:sync
```
