# SEO Audit — Baseline (Session 1, 2026-12-15)

Scope: repository `main` at `65d96eb` (Next.js 16.2.7, App Router, `output: standalone`, fa/en/ar), built and crawled locally, plus a limited read of the live site.

## Method and limits
- **Code + local crawl (verified):** `npm run build` passes. A production server was started locally and every URL in `/sitemap.xml` (188 URLs) was fetched; head tags, JSON-LD, H1s, alt text, internal links and word counts were parsed (`scripts/seo-crawl.py`).
- **Live site (partial):** the cloud environment's network policy blocks `parsianitco.com`, so the live site could only be read once through a fetch tool (rendered text, no headers). Live HTTP headers, Cloudflare behaviour, real Core Web Vitals and indexation are **not verified**.
- **No GSC / GA4 / Ahrefs / Semrush data** was available. No rankings, volumes, traffic or backlink numbers appear in these docs unless marked with a source.

## Summary
The technical foundation is already strong (earlier SEO sprints are visible in git history: canonicals, hreflang, JSON-LD, breadcrumbs, OG images, llms.txt, www→apex 301). The biggest gaps are **commercial keyword coverage, keyword-to-URL targeting, brand/entity signals and measurement**, not crawlability.

| Check (188 sitemap URLs) | Result |
|---|---|
| HTTP status | 188 × 200 |
| `<html lang>` matches locale | 188 / 188 |
| Self-referencing canonical | 188 / 188 |
| hreflang (fa/en/ar + x-default=en) | 188 / 188 |
| Meta description present | 188 / 188 |
| Exactly one H1 | 188 / 188 |
| og:image | 188 / 188 |
| JSON-LD | 188 / 188 (Organization, WebSite, BreadcrumbList 179, FAQPage 95, SoftwareApplication 63, BlogPosting 36, Service 30, Article 30, Product 3, VideoObject 3) |
| `<img>` without alt | 0 |
| Internal links returning non-200 | 0 of 220 unique |
| Orphans (sitemap URL with no inbound link from another sitemap page) | 0 |
| Duplicate titles | 0 |
| Duplicate descriptions | 4 pages (fixed in this session) |
| Pages < 400 words | 2 (`/ar/contact/`, `/ar/shop/`, both utility pages) |

## Findings
| ID | URL | Problem | Evidence | Impact | Fix | Effort | Priority | Verify |
|---|---|---|---|---|---|---|---|---|
| A-01 | `/` | Redirect chain: `/` → 307 `/fa` → 308 `/fa/` | local `curl` | Crawl waste, diluted root signals | Redirect straight to `/fa/` (**done**, still 307). Decide 301 vs 307 (see NEXT-ACTIONS) | XS | P1 | `curl -I /` → one hop |
| A-02 | `/fa|en/web-design/`, `/fa|en/shop/` | Missing own description → inherited layout description, duplicated across 4 pages; no page OG | crawl | Weak snippets | Page descriptions + OG (**done**) | XS | P1 | crawl: 0 duplicate descriptions |
| A-03 | `/{l}/web-design/` | Page titled "طراحی وبسایت" (the #1 head term) but is a gallery of scroll-storytelling demos (≈570 words). Competes with `/fa/services/web-development/` and home | code + crawl | Intent mismatch, cannibalization for «طراحی سایت» | Retitle to what it is (**done**); make `/fa/services/web-development/` the «طراحی سایت» target | S | P1 | GSC query→page report after 4–6 weeks |
| A-04 | sitemap | Every static URL had `lastmod` = build time | `sitemap.ts` | Google ignores always-fresh lastmod | Removed for static pages; blog keeps real dates (**done**) | XS | P2 | `/sitemap.xml` |
| A-05 | whole site | No dedicated pages for high-value intents: طراحی سایت فروشگاهی، طراحی سایت شرکتی، قیمت/هزینه طراحی سایت، طراحی سایت تهران/قم، شرکت هوش مصنوعی، اتوماسیون کسب‌وکار، طراحی سایت چندزبانه، outsourcing | sitemap vs seed list | Large missed demand | New service pages (see KEYWORD-MAPPING.csv) | M–L | P1 | indexed + impressions in GSC |
| A-06 | `/fa/packages/` | Packages page exists in en/ar only; Persian (main market) 404 | crawl | Missed «قیمت طراحی سایت» intent | Persian packages page with real Toman prices (needs business input) | M | P1 | 200 + in sitemap |
| A-07 | Organization JSON-LD | `sameAs` lists only LinkedIn; no address beyond city; founder Person has no URL/sameAs | `src/lib/seo/site.ts` | Weak entity for Google/AI engines | Add verified profiles (Instagram, YouTube, LinkedIn of CEO, Google Business Profile) once confirmed | XS | P1 | Rich Results Test |
| A-08 | brand | Brand search for "parsianitco.com پارسیان آی‌تی" returned no own result in the (US) search index used | web search, 2026-12-15 | Low brand/entity visibility | Business listings, GBP, consistent NAP, PR | M | P1 | brand query in GSC |
| A-09 | CEO name | Spelled «مریم عسگری» (books, fa) and «مریم عسکری» (book description) | `src/config/books.ts` | Entity inconsistency (E-E-A-T, AI engines) | Pick one spelling site-wide (owner decision) | XS | P1 | grep |
| A-10 | `/fa/pricing/` | Title "قیمت محصولات Parsian Interactive Labs" — page is widget pricing, may be read as site pricing | crawl | Confusing for «قیمت طراحی سایت» | Rename to widgets pricing, link to packages | XS | P2 | — |
| A-11 | Core Web Vitals | Not measured (prod blocked from this environment; no CrUX/PSI access). Home uses three.js/GSAP/video hero | `package.json` | Unknown — likely LCP/INP risk on mobile | Run PSI + CrUX; audit hero JS | M | P1 | PSI field data |
| A-12 | analytics | `src/lib/analytics.ts` exists; GA4/GSC access not provided, so lead events and organic conversions can't be verified | code | Can't measure KPIs | Grant GSC + GA4 | — | P0 (measurement) | — |
| A-13 | blog | 11 posts per language, mostly 530–890 words, focused on CRM/AI/PM; no posts for web-design cluster | crawl | Thin topical authority for main cluster | Content calendar | M | P2 | — |
