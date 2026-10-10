# پارسیان آی‌تی — شورت‌لیست ۶ شات (Teaser ~۴۰ ثانیه)
## برای Runway Gen-4 / Kling 2.0 — شروع سریع

> منبع کامل: `parsian_it_film_prompts.md`  
> این نسخه فقط شات‌هایی است که در AI video بهتر جواب می‌دهند (بدون مونتاژ سریع و بدون متن روی صفحه).

---

## قبل از هر شات — این بلوک را اول پرامپت بچسبانید

```
Cinematic commercial quality, ARRI Alexa 35, anamorphic lens, 4K HDR,
shallow depth of field, warm amber-teal color grade,
natural lighting, real people, real environments,
Apple/Tesla/Microsoft brand film aesthetic,
no CGI, no holograms, no stock footage feel,
photorealistic, editorial grade, 24fps cinematic
```

---

## ترتیب پیشنهادی و مدت

| # | شات | مدت | نقش در تیزر |
|---|-----|-----|-------------|
| 1 | Cursor | 5s | قلاب — سکوت بصری |
| 2 | آشوب دفتر | 5s | مشکل — پیچیدگی |
| 3 | ورود تیم به دفتر | 5s | معرفی پارسیان |
| 4 | توسعه‌دهندگان | 8s | ساخت محصول |
| 5 | داشبورد CRM | 8s | نتیجه کسب‌وکار |
| 6 | تیم — فیناله | 10s | انسان + اعتماد |

**جمع: ~۴۱ ثانیه** (+ لوگو در پست‌پروداکشن)

---

## شات ۱ — باز شدن (۵ ثانیه)

**Runway/Kling:** Camera `Static` · Motion `Subtle` · Ratio `16:9`

```
[GLOBAL STYLE]

Extreme close-up of a single blinking text cursor on a dark matte screen.
Dead silence visual metaphor. The cursor pulses slowly, rhythmically.
Black background. Ultra sharp focus on the cursor, everything else void.
Macro lens, cinema black, minimal. Duration 5 seconds.
```

**VO (اختیاری):** *"Every day, millions of decisions shape the future of businesses."*

---

## شات ۲ — آشوب: اکسل و فشار کاری (۵ ثانیه)

**Runway/Kling:** Camera `Slow dolly in` · Motion `Subtle` · Ratio `16:9`

```
[GLOBAL STYLE]

Medium shot of a stressed logistics manager surrounded by printed
spreadsheets and sticky notes at a cluttered desk late at night.
Fluorescent office lighting, exhausted expression, multiple phone screens
with unanswered messages. Papers stacked high. Dark, moody atmosphere.
Slow dolly push-in. Handheld, slightly underexposed, tension in the frame.
Duration 5 seconds.
```

**VO:** *"Growth is exciting. Until complexity becomes the obstacle."*

---

## شات ۳ — دفتر پارسیان، صبح (۵ ثانیه)

**Runway/Kling:** Camera `Push-in` · Motion `Subtle` · Ratio `16:9` · FPS `60→24 slow-mo`

```
[GLOBAL STYLE]

Cinematic exterior shot of a modern tech office building at sunrise.
Glass facade reflecting golden morning light. A small team of professionals
walking through the entrance with purpose — laptop bags, coffee cups,
focused expressions. Slow motion feel. Warm golden hour light.
Wide establishing shot then slow push-in. Professional, aspirational, authentic.
Duration 5 seconds.
```

**VO:** *"We turn complexity into systems. And systems into growth."*

---

## شات ۴ — تیم در حال توسعه (۸ ثانیه)

**Runway/Kling:** Camera `Slow pan` · Motion `Subtle` · Ratio `16:9`

```
[GLOBAL STYLE]

Cinematic medium shot of two software engineers at standing desks with
dual monitors showing VS Code with real code. One typing rapidly,
one reviewing a pull request on screen. Modern office, natural window light,
plants in background. Shallow depth of field, warm teal-amber grade.
Slow pan across the workspace. Real code on screens, not fake UI.
Duration 8 seconds.
```

**VO:** *"We don't sell software. We engineer solutions."*

---

## شات ۵ — CRM و کنترل کسب‌وکار (۸ ثانیه)

**Runway/Kling:** Camera `Dolly in on screen` · Motion `Subtle` · Ratio `16:9`  
> **نکته:** اگر متن روی مانیتور غلط تولید شد، در Runway از **Image-to-Video** با اسکرین‌شات واقعی داشبورد شروع کنید.

```
[GLOBAL STYLE]

Cinematic desk shot: business executive reviews a CRM analytics dashboard
on a large ultrawide monitor. Customer pipeline, revenue charts, task lists.
Glass-walled modern office, city view in background. Evening light.
The executive clicks through reports with decisiveness.
Sense of control, scale, and business intelligence. Real interface, no hologram.
Duration 8 seconds.
```

**VO:** *"From startups to enterprise organizations."*

---

## شات ۶ — تیم کامل — فیناله (۱۰ ثانیه)

**Runway/Kling:** Camera `Slow push-in wide to medium` · Motion `Subtle` · Ratio `16:9`

```
[GLOBAL STYLE]

Cinematic wide shot: a diverse tech team standing together in a modern office.
Natural confidence, not stiff posing. Engineers, designers, project managers
looking toward camera. Large background screens showing live project dashboards.
Warm professional lighting, shallow depth of field on faces.
Slow push-in from wide to medium. Authentic, human, accomplished.
Duration 10 seconds.
```

**VO:** *"We build technology that moves businesses forward."*

---

## لوگو — پست‌پروداکشن (۸ ثانیه)

این شات را در AI نسازید؛ در **After Effects / CapCut / Premiere**:

- پس‌زمینه مشکی
- لوگوی پارسیان آی‌تی (سفید)
- خطوط متن:
  - PARSIAN IT
  - SOFTWARE · AI · MOBILE · CRM
  - parsianitco.com

---

## تنظیمات سریع Runway Gen-4

| نوع صحنه | Motion | Camera |
|----------|--------|--------|
| Cursor، دفتر، CRM | Subtle | Static / Slow dolly |
| ورود تیم، فیناله | Subtle | Push-in |
| آشوب دفتر | Subtle | Handheld feel |

- Resolution: **1920×1080** (یا 4K اگر اعتبار کافی دارید)
- Extend: اگر ۵ ثانیه کم بود، **+۴s** با همان پرامپت

---

## تنظیمات سریع Kling 2.0

- **Professional / Cinematic** mode
- **Creativity:** 0.4–0.5 (برای صحنه‌های دفتر و تیم — واقعی‌تر)
- **Creativity:** 0.6 (فقط برای شات شهر/درون if اضافه کردید)
- از **Image-to-Video** برای شات ۴ و ۵ اگر صفحه‌نمایش مهم است

---

## VO کوتاه فارسی (جایگزین)

| زمان | متن |
|------|-----|
| 0:05 | «هر روز، تصمیم‌های کوچک آینده کسب‌وکارها را می‌سازند.» |
| 0:15 | «رشد هیجان‌انگیز است — تا وقتی پیچیدگی مانع شود.» |
| 0:25 | «ما پیچیدگی را به سیستم، و سیستم را به رشد تبدیل می‌کنیم.» |
| 0:38 | «ما نرم‌افزار نمی‌فروشیم — راه‌حل مهندسی می‌کنیم.» |
| 0:52 | «فناوری‌ای می‌سازیم که کسب‌وکار را جلو ببرد.» |

---

## چک‌لیست قبل از Export

- [ ] همه کلیپ‌ها گرید رنگ یکسان (amber-teal)
- [ ] بدون دست‌های عجیب / چهره‌های نیمه‌کاره
- [ ] شات ۵: متن مانیتور قابل قبول یا جایگزین با اسکرین‌شات
- [ ] صدا: VO + موزیک piano ملایم (۶۰ BPM → ۸۵ BPM → ۶۰ BPM)
- [ ] لوگو و URL در پایان

---

*parsianitco.com — Film Shortlist v1.0*
