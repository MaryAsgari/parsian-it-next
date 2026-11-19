# دیپلوی خودکار parsianitco.com (GitLab CI → cPanel)

از این به بعد **هیچ زیپی دستی آپلود نمی‌شود**. هر push روی `main` در
`git.parsianitco.com/m.asgari/parsian-next-site` این مسیر را طی می‌کند:

```
lint ─► build (npm run build:cpanel روی Runner) ─► deploy ─► health check
                                                     │            │
                                                     │            └─ ناسالم؟ → rollback خودکار به نسخه قبل
                                                     └─ از طریق cPanel API (بدون نیاز به SSH)
```

## مراحل deploy (`scripts/deploy/cpanel-deploy.mjs`)
1. آپلود `release.tar.gz` به `~/parsian-releases/`
2. Extract در `~/parsian-releases/next-<زمان>-<sha>` و چک وجود `app.js`, `server.js`, `.next`, `node_modules`, `public`
3. کپی داده‌هایی که فقط روی سرور هستند از نسخه زنده به نسخه جدید:
   `private/books` (PDF کتاب‌ها)، `private/plugins` (ZIP افزونه‌ها)، `public/uploads/reviews` (آواتار نظرات)، `.htaccess`/`.env` اگر بود
4. جابه‌جایی پوشه‌ها با rename (چند میلی‌ثانیه): نسخه زنده → `prev-…`، نسخه جدید → app root
5. Restart پسنجر با `tmp/restart.txt`
6. Health check تا ۴ دقیقه: `/api/health/` باید `ok:true` و `build` = همین commit برگرداند، و `/fa/` باید 200 بدهد
7. اگر سالم نبود: نسخه جدید → `failed-…`، نسخه قبلی برمی‌گردد، pipeline قرمز می‌شود
8. نگه‌داشتن ۲ نسخه قبلی برای rollback (`KEEP_RELEASES`) و حذف بقیه

متغیرهای محیطی اپ (DATABASE_URL، SMTP، زیبال، …) همچنان در cPanel → Setup Node.js App هستند و دست نمی‌خورند.

## راه‌اندازی یک‌باره

### ۱) GitLab Runner
در `git.parsianitco.com` → پروژه → Settings → CI/CD → Runners باید یک Runner فعال (Docker executor) باشد.
اگر نیست، روی یک سرور لینوکسی (ترجیحاً همان سرور GitLab):
```bash
curl -L https://packages.gitlab.com/install/repositories/runner/gitlab-runner/script.deb.sh | sudo bash
sudo apt install gitlab-runner docker.io
sudo gitlab-runner register --url https://git.parsianitco.com --token <RUNNER_TOKEN> --executor docker --docker-image node:20-bookworm
```
Runner باید به `registry.npmjs.org`، `binaries.prisma.sh` (موتور Prisma) و پورت `2083` سرور cPanel دسترسی داشته باشد. حداقل ۴GB RAM برای build.

### ۲) توکن API در cPanel
cPanel → Security → **Manage API Tokens** → Create → نام: `gitlab-deploy`. توکن را فقط یک بار نشان می‌دهد.

### ۳) متغیرهای CI/CD (Settings → CI/CD → Variables، همه Protected، توکن Masked)
| نام | مثال |
|---|---|
| `CPANEL_HOST` | hostname سرور cPanel (بدون https) |
| `CPANEL_USER` | `parsian4` |
| `CPANEL_TOKEN` | توکن مرحله ۲ (Masked) |
| `CPANEL_APP_ROOT` | مسیر کامل Application root، مثل `/home/parsian4/parsianitco` |
| `SITE_URL` | `https://parsianitco.com` |
| `KEEP_RELEASES` | اختیاری، پیش‌فرض `2` (هر نسخه ~۳۰۰MB از فضای هاست) |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | اختیاری، برای هشدار |

### ۴) تست اتصال بدون تغییر چیزی
CI/CD → Pipelines → **Run pipeline** روی main با متغیر `CHECK_ONLY=1` → job `check-server` مسیرها، فایل‌های PDF/ZIP و سلامت سایت فعلی را گزارش می‌دهد.

### ۵) مانیتورینگ
CI/CD → Schedules → New: هر ۱۰ دقیقه (`*/10 * * * *`) روی main → job `uptime` سه بار سایت را چک می‌کند؛ اگر down بود pipeline قرمز می‌شود (ایمیل GitLab + تلگرام اگر تنظیم شده).
Crash خود اپ را Passenger با درخواست بعدی دوباره بالا می‌آورد.

## کارهای روزمره
- **دیپلوی:** فقط `git push origin main`
- **Rollback دستی:** در pipeline آخر، job `rollback` (▶) را بزنید — نسخه قبلی در چند ثانیه برمی‌گردد
- **دیدن نسخه زنده:** `https://parsianitco.com/api/health/` → فیلد `build`
- **لاگ اپ:** cPanel → Setup Node.js App → لاگ‌ها / `stderr.log` در app root

## بازیابی در شرایط اضطراری (بدون GitLab)
در cPanel → File Manager → `~/parsian-releases/` نسخه‌های `prev-…` هستند.
app root فعلی را rename کنید، پوشه `prev-…` مورد نظر را به نام app root rename کنید، و در cPanel → Setup Node.js App → **Restart**.
`state.json` همان پوشه تاریخچه نسخه‌ها را نگه می‌دارد.

## نکات
- روی سرور `npm run build` یا `npm run dev` نزنید؛ build فقط روی Runner انجام می‌شود.
- فایل‌های PDF کتاب و ZIP افزونه‌ها در git نیستند؛ فقط یک بار در `private/books` و `private/plugins` روی سرور بگذارید، deploy آن‌ها را منتقل می‌کند.
- اولین deploy نسخه زنده فعلی را با نام `prev-…-initial` نگه می‌دارد تا rollback ممکن باشد.
