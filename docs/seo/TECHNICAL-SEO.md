# Technical SEO

## Architecture (verified in code, 2026-12-15)
- Next.js 16.2.7 App Router, `output: 'standalone'`, `trailingSlash: true`, `images.unoptimized: true`. Built with webpack. Hosting: cPanel/Node (`app.js`, DEPLOY_CPANEL.md) behind Cloudflare.
- Locales: `/fa/` (default, RTL), `/en/`, `/ar/` (RTL). `src/middleware.ts` returns 404 for unknown first segments.
- Metadata: per-page `generateMetadata`; canonical + hreflang via `pageAlternates()` in `src/lib/content-i18n/server.ts` (x-default = `/en/`).
- JSON-LD: site graph in `src/lib/seo/site.ts` (Organization `#org`, WebSite); page helpers in `src/lib/seo-pages.ts`, `src/lib/seo/jsonld.ts`.
- OG images: `src/lib/seo/og.ts` → `public/og/default-{locale}.png`.
- `robots.ts`: allow all, disallow `/admin`, `/api`, `/review`. No AI-crawler blocks (GPTBot, ClaudeBot, PerplexityBot, Google-Extended all allowed).
- `sitemap.ts`: static paths × 3 locales, partial-locale pages (packages: en/ar), blog posts per written locale.
- `/llms.txt` → `src/app/llms-txt/route.ts`.
- Redirects (`next.config.ts`): www → apex 301; `/labs/*.html` sends `X-Robots-Tag: noindex, follow`.

## Open technical items
- `images.unoptimized: true`: no automatic resizing/AVIF. Check largest images on home/service pages; consider pre-sized WebP/AVIF in `public/` or enabling the optimizer if the host supports it.
- Home page loads three.js / GSAP / Lenis / video hero: measure LCP and INP on mobile before changing anything.
- Root redirect is 307 (temporary). A 301 to `/fa/` is the common choice for a fixed default locale; owner to decide (permanent redirects are cached by browsers).
- Cloudflare: confirm HTML caching rules, `cf-cache-status`, Bot Fight Mode not blocking Googlebot/Bingbot/AI crawlers.

## Verification
`npm run build && npx next start -p 3100` then `python3 scripts/seo-crawl.py http://localhost:3100 /tmp/seo` — reports status, lang, title, description, canonical, hreflang, robots, OG, H1 count, JSON-LD types, missing alt, broken internal links and orphans for every sitemap URL.
