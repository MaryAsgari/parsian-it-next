# Parsian IT — Next.js Website

> **Quality is our business plan**

Premium multilingual website for Parsian IT Software Company.

## Tech Stack

- **Next.js 16** (App Router, Static Export)
- **TypeScript**
- **Tailwind CSS v4**
- **Inter** (English) + **IranYekanX** (Persian/Arabic)
- **Lucide React** icons
- Intersection Observer for reveal animations

## Languages

| Locale | Dir | Route |
|--------|-----|-------|
| فارسی (FA) | RTL | `/fa` |
| English (EN) | LTR | `/en` |
| العربية (AR) | RTL | `/ar` |

## Getting Started

```bash
npm install
npm run dev       # http://localhost:3000 → redirects to /fa
npm run build     # Static export to /out
```

## Folder Structure

```
src/
├── app/
│   ├── [locale]/         # FA / EN / AR routes
│   │   ├── page.tsx      # Home (all sections)
│   │   ├── about/
│   │   ├── portfolio/
│   │   ├── blog/
│   │   └── contact/
│   └── layout.tsx
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx    # Sticky navbar, lang switcher
│   │   └── Footer.tsx
│   ├── sections/home/
│   │   ├── Hero.tsx      # Video BG + autoplay + particles
│   │   ├── ServicesSection.tsx
│   │   ├── Portfolio.tsx
│   │   ├── TeamSection.tsx
│   │   └── ContactSection.tsx
│   └── shared/
│       └── RevealObserver.tsx
├── config/
│   └── site.ts           # Team data, portfolio items, brands
├── lib/
│   ├── i18n.ts           # Locale config
│   ├── messages.ts       # Message loader + t()
│   └── utils.ts          # cn()
messages/
├── fa.json               # Persian translations
├── en.json               # English translations
└── ar.json               # Arabic translations
public/
├── logo.png              # Transparent logo
├── video/hero.mp4        # Hero background video
├── team/                 # 21 team photos
└── portfolio/            # 17 project screenshots
```

## Color System (Purple Dream)

```
Background: #171626
Surface:    #232238
Primary:    #A78BFA
Secondary:  #7C3AED
Accent:     #C4B5FD
Text:       #F8FAFC
```

## Key Features

- ✅ Video hero background (autoplay, muted, loop)
- ✅ Slogan always in English: "Quality is our business plan"
- ✅ Project titles always in English brand names
- ✅ Trust strip: all English brand names
- ✅ 21 team members with real photos
- ✅ 17 portfolio projects with screenshots
- ✅ FA/EN/AR fully RTL/LTR
- ✅ Reveal animations on scroll
- ✅ Dark/Light mode ready
- ✅ SEO: metadata + JSON-LD

## IranYekanX Font

Place font files in `public/fonts/IranYekanX/`:
- `IranYekanX-Regular.woff2`
- `IranYekanX-Bold.woff2`
- `IranYekanX-ExtraBold.woff2`

Download: https://github.com/iraniYekan/IranYekanX

## Deploy

```bash
# Vercel (recommended)
vercel deploy

اجرا روی سی پنل
npm run prisma:generate
PORT=1875 npm run start
اگه بازم خطا داد یا اجرا نشد، این‌ها رو بفرست تا دقیق‌تر ببینم:
bashcat app.js | head -20
ls prisma