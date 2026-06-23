# دیپلوی Parsian IT روی cPanel (Node.js)

## قبل از آپلود — روی کامپیوتر خودتان

```bash
npm run build:cpanel
```

این دستور:
1. پروژه را **لوکال** build می‌کند
2. پوشه آماده آپلود `cpanel-deploy/` را می‌سازد

> **روی سرور build نگیرید** — هاست اشتراکی برای build مناسب نیست.

---

## چه چیزهایی آپلود **نشود**

| حذف کنید | دلیل |
|-----------|------|
| `node_modules/` | روی سرور با `npm install` نصب می‌شود |
| `.git/` | لازم نیست |
| `.next/dev/` یا کش dev | فقط خروجی build لازم است |
| سورس توسعه (اگر از `cpanel-deploy/` استفاده می‌کنید) | داخل bundle نیست |

## چه چیزهایی **حتماً** بماند

- **`public/`** — تصاویر، ویدیو، favicon (حذف نکنید!)
- **`.next/`** — خروجی build
- **`private/`** — فایل PDF فروشگاه (اگر shop فعال است)

---

## روش پیشنهادی: پوشه `cpanel-deploy/`

1. محتوای **`cpanel-deploy/`** را ZIP کنید و در root اپ Node.js cPanel آپلود کنید
2. Extract کنید
3. در cPanel → **Setup Node.js App**:
   - **Application startup file:** `app.js`
   - **Node.js version:** 20 یا بالاتر
   - **Application mode:** Production
4. **Run NPM Install** (یا SSH):

```bash
source /home/USER/nodevenv/APP/20/bin/activate   # مسیر virtual env در cPanel
cd ~/APP_ROOT
npm install
```

5. متغیرهای محیطی را از `.env.example` در cPanel اضافه کنید
6. **Restart** اپلیکیشن

---

## روش جایگزین: آپلود کل پروژه

اگر کل repository را آپلود می‌کنید (بدون `node_modules` و `.git`):

1. لوکال: `npm run build`
2. آپلود: `app.js`, `package.json`, `.next/`, `public/`, `private/`, `messages/`, `next.config.ts`, …
3. روی سرور: `npm install` سپس Restart
4. Startup file: **`app.js`**

`app.js` ابتدا `.next/standalone/server.js` را اجرا می‌کند؛ اگر نبود از handler استاندارد Next.js استفاده می‌کند.

---

## دستورات ممنوع روی سرور

```bash
npm run dev      # ❌ هرگز
npm run build    # ❌ build فقط لوکال
```

---

## اسکریپت‌های npm

| دستور | کاربرد |
|--------|--------|
| `npm run dev` | فقط توسعه لوکال |
| `npm run build` | build لوکال + standalone |
| `npm run build:cpanel` | build + ساخت `cpanel-deploy/` |
| `npm start` | production (`node app.js`) |
| `npm run start:standalone` | تست standalone لوکال (نیاز به PORT) |

---

## عیب‌یابی

### خطای 503 (Service Unavailable)

یعنی **اپ Node.js اصلاً بالا نیامده** یا بلافاصله crash کرده. این چک‌لیست را انجام دهید:

1. **Node.js نسخه 20 یا 22** در cPanel انتخاب شده باشد (Next 16 روی Node 18 کار نمی‌کند).
2. **Startup file** دقیقاً `app.js` باشد.
3. **PORT را دستی در cPanel تنظیم نکنید** — پنل خودش set می‌کند.
4. **NODE_ENV=production** را در Environment Variables اضافه کنید.
5. **HOSTNAME را دستی set نکنید** — `app.js` خودش `0.0.0.0` می‌گذارد.
6. پوشه **`node_modules`** حتماً آپلود شده باشد (~46MB). اگر نبود، بعد از آپلود `npm install` بزنید.
7. پوشه‌های **`public/`** و **`.next/`** کامل آپلود شده باشند.
8. در cPanel → Node.js App → **View Logs** / Error Log را ببینید. پیام `[parsian-it] Missing ...` یعنی فایل ناقص آپلود شده.
9. بعد از هر تغییر: **Stop → Start** (نه فقط Reload).
10. اگر RAM کم است، متغیر `NODE_OPTIONS=--max-old-space-size=512` اضافه کنید.

**تست از SSH:**
```bash
source /home/USER/nodevenv/APP/20/bin/activate
cd ~/APP_ROOT
export NODE_ENV=production
export PORT=3001
node app.js
```
اگر `Ready` دیدید ولی سایت 503 است، مشکل از proxy cPanel است — با پشتیبانی هاست تماس بگیرید.

- **500 بعد از deploy:** لاگ Node.js در cPanel را ببینید؛ متغیرهای `.env` را چک کنید
- **استاتیک لود نمی‌شود:** پوشه `public/` آپلود شده باشد
