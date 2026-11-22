# دیپلوی خودکار parsianitco.com (GitLab CI → سرور sahand)

هر push روی `main` در `git.parsianitco.com/m.asgari/parsian-next-site`:

```
build (npm ci + npm run build:cpanel)  ─►  deploy-local.sh  ─►  health check
         روی خود سرور sahand                      │                  │
                                                  │                  └─ ناسالم؟ → rollback خودکار
                                                  └─ جابه‌جایی پوشه + pm2 restart
```

## زیرساخت
| چیز | مقدار |
|---|---|
| سرور | sahand (پارس وب سرور، هاست NodeJs اروپا)، کاربر `parsian4` |
| اپ زنده | PM2 process `parsianitco.com` → `npm start` در `/home/parsian4/parsian`، پورت `1875` |
| Proxy | `~/public_html/.htaccess` → `http://127.0.0.1:1875` |
| Runner | `sahand-parsian4-shell` (shell executor، تگ `sahand`)، زیر PM2 با نام `gitlab-runner`، کانفیگ `~/.gitlab-runner/config.toml` |
| نسخه‌ها | `~/parsian-releases/` (`prev-*` برای rollback، `failed-*`، فایل `CURRENT`) |
| بعد از ریبوت | cron `@reboot pm2 resurrect` هم سایت و هم Runner را بالا می‌آورد |

## مراحل deploy (`scripts/deploy/deploy-local.sh`)
1. کپی بسته build شده به `~/parsian-releases/next-<زمان>-<sha>`
2. انتقال داده‌های فقط-سروری از نسخه زنده: `private/books`، `private/plugins`، `public/uploads/reviews`، `.env`، `.htaccess`
3. جابه‌جایی: `~/parsian` → `prev-…`، نسخه جدید → `~/parsian`، سپس `pm2 restart parsianitco.com`
4. Health check تا ۱۵۰ ثانیه: `http://127.0.0.1:1875/api/health/` باید `build` = همین commit بدهد و `https://parsianitco.com/fa/` باید 200 بدهد
5. ناسالم → نسخه جدید `failed-…` می‌شود، نسخه قبلی برمی‌گردد، pipeline قرمز
6. نگه‌داشتن ۳ نسخه قبلی (`KEEP_RELEASES`)

متغیرهای محیطی اپ در `~/parsian/.env` و در PM2 هستند و دست نمی‌خورند.

## کارهای روزمره
- **دیپلوی:** `git push origin main`
- **Rollback:** در آخرین pipeline روی job `rollback` ▶ بزنید (یا Run pipeline روی main با `ROLLBACK=1`)
- **نسخه زنده:** `https://parsianitco.com/api/health/` → `build`
- **لاگ اپ:** cPanel → Terminal → `pm2 logs parsianitco.com`
- **وضعیت Runner:** `pm2 ls` (باید `gitlab-runner` online باشد) یا GitLab → Settings → CI/CD → Runners
- **مانیتورینگ:** CI/CD → Schedules → هر ۱۰ دقیقه روی main (job `uptime`؛ اگر سایت down بود pm2 restart می‌کند و هشدار می‌دهد)
- **هشدار تلگرام (اختیاری):** متغیرهای `TELEGRAM_BOT_TOKEN` و `TELEGRAM_CHAT_ID` در CI/CD Variables

## بازیابی دستی (بدون GitLab)
cPanel → Terminal:
```bash
bash ~/gitlab-runner-work/builds/*/0/m.asgari/parsian-next-site/scripts/deploy/deploy-local.sh rollback
# یا کاملاً دستی:
mv ~/parsian ~/parsian-releases/broken-$(date +%s)
mv ~/parsian-releases/prev-<نسخه-سالم> ~/parsian
pm2 restart parsianitco.com
```

## نکات
- Build روی همین سرور با `nice` انجام می‌شود تا سایت‌های دیگر کند نشوند؛ همزمان فقط یک deploy اجرا می‌شود.
- فایل‌های PDF کتاب و ZIP افزونه‌ها در git نیستند؛ یک بار در `~/parsian/private/books` و `~/parsian/private/plugins` بگذارید، deploy آن‌ها را منتقل می‌کند.
- Runner اگر از کار افتاد: `pm2 restart gitlab-runner`.

## Push and deploy with one command

```bash
npm run ship                      # push the commits you already made, then wait until they are live
npm run ship -- -m "what changed" # commit every change first, then push and wait
npm run ship -- --no-wait         # push only
```

`scripts/deploy/push-and-deploy.mjs` pulls (rebase) from GitLab, pushes `main`, and polls
`https://parsianitco.com/api/health/` until it reports the pushed commit (up to 20 min,
`DEPLOY_TIMEOUT_MIN` to change). With `GITLAB_TOKEN` set (personal access token, `read_api`)
it also follows the pipeline and stops as soon as a job fails.
