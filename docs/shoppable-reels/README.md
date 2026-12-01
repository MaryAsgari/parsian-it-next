# Parsian Shoppable Reels — صفحهٔ محصول (Parsian Interactive Labs)

مسیر: `/fa/plugins/shoppable-reels/`
وضعیت: پیاده‌سازی شده، **منتشر نشده**. پرداخت واقعی بدون تأیید فعال نشود.

## ساختار

| بخش | فایل |
|---|---|
| تنظیمات محصول (قیمت، قابلیت‌ها، دمو، FAQ، رسانه، UTM) | `src/config/products/shoppable-reels.ts` |
| رجیستری محصولات Labs (برای محصولات بعدی) | `src/config/products/index.ts` |
| صفحهٔ اصلی محصول | `src/app/[locale]/plugins/shoppable-reels/page.tsx` |
| صفحهٔ پرداخت / خرید موفق | `.../shoppable-reels/checkout/[plan]/page.tsx`، `.../success/page.tsx` |
| اجزای صفحه | `src/components/labs/shoppable-reels/*` |
| اجزای مشترک Labs (پرداخت، خرید موفق) و استایل | `src/components/labs/PluginCheckout.tsx`، `PluginSuccess.tsx`، `labs.css` |
| APIها | `src/app/api/plugins/{checkout,verify,download,order-access,lead}/route.ts` |
| منطق سرور (سفارش، مجوز، توکن، ایمیل) | `src/lib/plugins/*` |
| رویدادهای تحلیلی و UTM | `src/lib/analytics.ts` |
| پرامپت رایگان | `public/downloads/parsian-shoppable-reels-starter-prompt.md` |
| تصویر اشتراک‌گذاری | `public/og/shoppable-reels.png` |
| فایل‌های نصبی (خصوصی) | `private/plugins/*.zip` |

## راه‌اندازی

1. `npx prisma generate` (و روی سرور `bash setup-prisma.sh`)؛ دو مدل جدید `PluginOrder` و `PluginLead` اضافه شده‌اند. MongoDB نیاز به migration ندارد.
2. متغیرهای محیطی (همان متغیرهای فروشگاه کتاب):
   - `NEXTPAY_API_KEY`، `SHOP_DOWNLOAD_SECRET`، `NEXT_PUBLIC_SITE_URL`
   - `SMTP_HOST`، `SMTP_PORT`، `SMTP_USER`، `SMTP_PASS`، `CONTACT_EMAIL`
   - `DATABASE_URL`
   - اختیاری: `PLUGIN_PRICE_REELS_BASIC`، `PLUGIN_PRICE_REELS_PRO`، `PLUGIN_PRICE_REELS_CUSTOM_FROM`، `PLUGIN_RENEWAL_PERCENT`
     (قیمت نمایش‌داده‌شده در صفحهٔ اصلی هنگام build ثابت می‌شود؛ بعد از تغییر این متغیرها دوباره build بگیرید. صفحهٔ پرداخت همیشه مبلغ زندهٔ سرور را نشان می‌دهد.)
3. فایل‌های نصبی را در `private/plugins/` روی سرور قرار دهید:
   `parsian-shoppable-reels-basic.zip`، `parsian-shoppable-reels-pro.zip`
4. رسانه‌های دمو را در `public/labs/shoppable-reels/` بگذارید و مسیرها را در `DEMO_REELS` و `GALLERY` وارد کنید.
   ویدئو: MP4 (H.264)، عمودی ۹:۱۶، ۷۲۰×۱۲۸۰، کمتر از ۲ مگابایت، با پوستر JPG/WebP.

## جریان خرید

1. انتخاب پلن → `/fa/plugins/shoppable-reels/checkout/{basic|pro}/`
2. `POST /api/plugins/checkout` → سفارش `pending` در دیتابیس → توکن NextPay → انتقال به درگاه
3. بازگشت به `GET /api/plugins/verify` → مبلغ از سفارش ذخیره‌شده خوانده و با NextPay تأیید می‌شود
4. سفارش `paid` + کلید مجوز (`PSR-XXXX-XXXX-XXXX-XXXX`) + تاریخ پایان به‌روزرسانی/پشتیبانی
5. ایمیل خریدار (لینک ۷ روزه) و ایمیل مدیر
6. صفحهٔ خرید موفق: کلید مجوز، دانلود با توکن امضاشده (`/api/plugins/download`)
7. دسترسی دوباره: فرم «قبلاً خرید کرده‌ای؟» با شمارهٔ سفارش + ایمیل

بازخوانی دوبارهٔ verify مجوز جدید نمی‌سازد. اگر دیتابیس در دسترس نباشد، سفارش در حافظهٔ سرور نگه داشته می‌شود
(مثل فروشگاه کتاب) و جزئیات کامل به ایمیل مدیر می‌رود؛ با ری‌استارت سرور، دسترسی دوباره فقط از دیتابیس ممکن است.

## لینک‌های کمپین

| کانال | آدرس |
|---|---|
| اینستاگرام ریلز | `/fa/plugins/shoppable-reels/?utm_source=instagram&utm_medium=reels&utm_campaign=shoppable-reels` |
| دایرکت خودکار اینستاگرام | `...?utm_source=instagram&utm_medium=dm&utm_campaign=shoppable-reels` |
| کانال تلگرام | `...?utm_source=telegram&utm_medium=channel&utm_campaign=shoppable-reels` |
| ارگانیک | بدون پارامتر |

## رویدادهای تحلیلی

به `window.dataLayer` (GTM) و `gtag` (در صورت وجود) ارسال می‌شوند، با `channel` و پارامترهای UTM:
`landing_view`، `demo_opened`، `reel_played`، `product_selected`، `demo_add_to_cart`، `plan_selected`،
`checkout_started`، `purchase_success`، `free_prompt_downloaded`، `custom_inquiry_submitted`.
هیچ نام، ایمیل یا تلفنی در رویدادها نیست. سایت هنوز GTM/GA ندارد؛ پس از نصب، رویدادها خودکار دریافت می‌شوند.

## تطبیق با افزونهٔ واقعی (Parsian Shoppable Video 1.1.0)

بررسی‌شده از روی کد ZIP (SHA256 `7047c8c0…8647`):

| ادعای صفحه | وضعیت در کد |
|---|---|
| اتصال به ووکامرس و افزودن به سبد از داخل ریلز | ✅ AJAX با nonce؛ محصول ساده مستقیم، متغیر → صفحهٔ محصول، ناموجود/پیش‌نویس رد |
| چهار چیدمان | ✅ carousel، grid، stories، floating |
| برندینگ | ✅ رنگ اصلی در تنظیمات + کنترل‌های استایل المنتور |
| بدون المنتور | ✅ کد کوتاه `[parsian_shoppable_video]` |
| پلیر کامل، lazy، reduced-motion، save-data | ✅ |
| آمار تعامل | ❌ در کد نیست → در صفحه «به‌زودی» |
| کلید مجوز | ❌ افزونه کلیدی بررسی نمی‌کند → در صفحه فقط «شناسهٔ خرید برای پشتیبانی/به‌روزرسانی» |
| به‌روزرسانی خودکار | ❌ ندارد → به‌روزرسانی با دانلود دوباره از «دسترسی به سفارش» |
| تفاوت نسخهٔ پایه و حرفه‌ای | ❌ یک افزونه است؛ تفکیک پلن‌ها تصمیم تجاری لازم دارد |

ویدئوهای دمو همان شش کلیپ Pexels داخل افزونه‌اند (`public/labs/shoppable-reels/SOURCES.md`).

## پیش از انتشار

- [ ] تطبیق `FEATURES`، `PLANS[].features` و `COMPARISON` با کد واقعی افزونه (ZIP)
- [ ] تأیید نهایی قیمت‌ها و سیاست تمدید ۳۰٪
- [ ] بارگذاری ویدئو، پوستر و تصویر محصولات دمو + گالری
- [ ] قرار دادن فایل‌های نصبی در `private/plugins/`
- [ ] یک خرید آزمایشی با مبلغ کم روی درگاه واقعی
- [ ] نصب GTM یا GA4 در صورت نیاز
- [ ] افزودن لینک صفحه به منو/فوتر سایت
