# SEO Changelog

## 2026-12-24 (3) — multilingual SEO post in English and Arabic (Phase 2, GCC)
- PR #15 merged (0ac5462): medical checklist post + Balad sameAs; GitLab push handled by the owner's push thread.
- `/en/blog/multilingual-website-seo/` and `/ar/blog/multilingual-website-seo/` added (same structure, FAQs and checklist as fa, localized links). hreflang fa/en/ar + x-default now on the post; multilingual service chip shows on all three languages; post listed in llms.txt (en section).
- Crawl: 217 URLs, all 200, 0 broken links, 0 orphans.

## 2026-12-24 (2) — medical cluster post, Balad
- Balad listing «دفتر پارسیان آی تی» (https://balad.ir/p/7dEqreIOAdqR1l, approved 2026-12-24) added to Organization sameAs and the footer icons.
- PR #14 live (verified: ar SEO page shows the facts box).
- New fa post `/fa/blog/medical-website-checklist/` («سایت پزشکی چه بخش‌هایی باید داشته باشد»): doctor and service pages, appointment request, address/maps (Neshan, Balad), doctor-reviewed articles (no cure promises, follow medical-ad rules), trust and privacy, speed. Summary table, 3 FAQs, prices from the owner's table. Linked from the medical service page (fa chip).
- Crawl: 215 URLs, all 200, 0 broken links, 0 orphans.

## 2026-12-24 — en/ar "at a glance" facts
- PR #13 live (verified 2026-12-24: /fa/services/medical-website-design/ renders with title, H1 and price box).
- `quick` facts added for en and ar on web-development, corporate, e-commerce, custom software, SEO, multilingual and medical pages (timelines, scope, languages). Values restate each page's own en/ar FAQs; no USD prices invented.

## 2026-12-22 — «طراحی سایت پزشکی» service page
- Owner: sitemap.xml submitted in Search Console and indexing requested for corporate-website-design, website-design-cost, about/maryam-askari, online-store-launch-checklist (2026-12-22). First GSC baseline around 2027-01-19.
- New `/{fa,en,ar}/services/medical-website-design/` (clinics, doctors, dentists). fa prices, times and base scope from the owner's pricing table (WordPress 30/65, custom 65/105 million Toman; up to 8 pages, 3 doctors, articles, appointment request form); online booking and patient panels scoped separately, as on /fa/packages/. en/ar without Toman prices.
- Linked from the «طراحی وبسایت» menu, web-development chips, footer (auto), /fa/packages/ and sitemap; price button to /fa/packages/ on fa.
- Crawl: 214 URLs, all 200, 0 broken links, 0 orphans.

## 2026-12-21 — author byline and comparison tables
- Owner confirmed she is the author/reviewer of the blog (B-25): every post shows «نویسنده: مریم عسکری» / "By Maryam Askari" linking to her profile page; BlogPosting `author` is the founder Person (@id #founder).
- Blog body supports tables ("| a | b |" rows). Comparison tables added to wordpress-or-custom-website (7 criteria) and online-store-launch-checklist (WooCommerce vs custom); figures from the owner's pricing doc. Both posts `updated` 2026-12-21.
- Live: PRs #7–#12 (build 6e5cddf3); GA4 G-TJWVJ8747T via GTM-K33BVLG5, key events generate_lead/click_whatsapp/click_phone, GA4 linked to Search Console.

## 2026-12-20 (6) — GA4 via GTM-K33BVLG5
- Site GTM ID switched to GTM-K33BVLG5 (the owner's container that holds GA4 G-TJWVJ8747T and the event tags).
- Home booking form now pushes `generate_lead` after confirmed receipt (no personal data). GTM lead trigger must use `generate_lead`.

## 2026-12-20 (5) — AEO: service "at a glance" facts
- PRs #8, #9, #10 merged on GitHub (owner: «تایید کن»). GitLab push blocked by a server error on git.parsianitco.com (owner fixing).
- Service pages can carry `quick` facts (price, time, scope) shown as a `<dl>` under the hero buttons, in plain HTML for answer engines. Added on fa for web-development, corporate, e-commerce, multilingual, custom software; values restate the existing FAQs (owner's pricing doc).

## 2026-12-20 (5) — International CRM sprint (English, review branch)
- `/en/services/crm-development/` refocused on B2B distributors: title, meta, H1, intro, 4 new standalone Q&As, synthetic quote-to-follow-up example, inline CRM discovery form with `generate_lead` only after confirmed receipt. Details and open items: CRM-GROWTH-SPRINT.md.
- English logistics and RingCentral guides link back to the service inside the body text.
- FA/AR CRM pages, canonicals and alternates unchanged.

## 2026-12-20 (4) — Google Tag Manager
- GTM-WXZGRLWJ installed site-wide on public pages (afterInteractive + noscript). GA4 is configured inside GTM by the owner; steps in ANALYTICS-SETUP.md.

## 2026-12-20 (3) — SEO/AEO/GEO/AIO/SXO pass
- Blog posts: "خلاصه / In short" answer box from the excerpt, table of contents with anchor ids when a post has 4+ subheadings, optional FAQ section with FAQPage JSON-LD, `dateModified` and `wordCount` in BlogPosting, OG modifiedTime.
- FAQs (3–4 each, matching the body) on website-design-cost, wordpress-or-custom-website, online-store-launch-checklist, multilingual-website-seo.
- /llms.txt: Persian section with Toman price ranges from /fa/packages/, fa services, fa posts, CEO page; en packages and CEO page in Company.
- AI-SEARCH-STRATEGY.md rewritten for the five areas; backlog B-25 to B-31; master plan points to it.

## 2026-12-20 (2) — multilingual cluster post
- PR #7 merged (owner: «ok ادامه بده»).
- New fa post `/fa/blog/multilingual-website-seo/` («سئوی سایت چندزبانه»): URL per language, two-way hreflang + x-default, self canonicals, per-market titles, RTL, sitemaps, real local content. Linked from the multilingual service page (fa chip) and to multilingual service, SEO services, packages, headless post.
- Crawl: 211 URLs, all 200, 0 broken links, 0 orphans.

## 2026-12-20 — e-commerce cluster post, related chips, performance follow-up
- New fa post `/fa/blog/online-store-launch-checklist/` («چک‌لیست راه‌اندازی فروشگاه اینترنتی»): products, photos, eNamad + payment gateway, shipping/returns, page copy, WooCommerce vs custom (prices from the owner's pricing doc), after launch. Links to the e-commerce service, /fa/packages/ and the two earlier web-design posts.
- Service `related` labels are now per-locale; a chip shows only where it has a label. E-commerce page gains chips (packages, multilingual, the checklist post on fa). Corporate page gains fa chips to the cost and WordPress-vs-custom posts.
- Performance follow-up in PERFORMANCE.md: no code change needed now.
- 2026-12-17: PR #5 (CEO page) and PR #6 (CV, founding year 1397 / 2018 site-wide) went live.
- Crawl: 210 URLs, all 200, 0 broken links, 0 orphans.

## 2026-12-17 (2) — PR #2 merged on GitHub; three new service pages
- PR #2 merged into GitHub `main` (owner: «همه رو انجام بده»). Deploy runs from the GitLab `main` on git.parsianitco.com (docs/DEPLOY-CICD.md), so the live site changes only when GitLab `main` receives these commits.
- New `/{fa,en,ar}/services/multilingual-website-design/` («طراحی سایت چندزبانه»), `/custom-software-development/` («طراحی نرم‌افزار اختصاصی»), `/ai-solutions/` («خدمات هوش مصنوعی» hub). Persian price FAQs only use the owner's pricing doc; en/ar have no Toman prices. Arabic copy reviewed by Claude (no native reviewer).
- Services can now list `related` pages (rendered as a "Related pages" chip row). Used to link web-development → e-commerce/multilingual/packages, AI agent → AI hub, CRM → custom software, AI hub → AI widgets.
- Crawl: 201 URLs, all 200, 0 broken links, 0 duplicate titles/descriptions.

## 2026-12-17 — «طراحی سایت» page and menu
- `/fa/services/web-development/`: title «طراحی سایت حرفه‌ای و اختصاصی؛ شرکتی و فروشگاهی», new description with starting price, 2 more deliverables (clinic, personal site), 5 new FAQs (price, corporate timeline, WordPress vs custom, SEO, support) from the owner's pricing doc. 8 FAQs in FAQPage JSON-LD; ~900 → ~1,185 words.
- «طراحی وبسایت» menu (all locales) now starts with the web-development service page and the packages/price page, before the scroll demos.
- `/pricing/` retitled to widget pricing (fa/en/ar) so it is not confused with website-design pricing.
- New service page `/{fa,en,ar}/services/ecommerce-website-development/` («طراحی سایت فروشگاهی» / E-commerce development / تصميم متجر إلكتروني): 6 deliverables, 6 fa FAQs with prices and timelines from the owner's pricing doc (en/ar without Toman prices), Shindokht + UsedConex cases, linked from footer, service chips and /fa/packages/. Arabic copy is a draft for review.
- Measure: GSC query «طراحی سایت» / «طراحی سایت شرکتی» / «طراحی سایت فروشگاهی» → landing page should be /fa/services/web-development/ or /fa/packages/, not /fa/web-design/.

## 2026-12-16 — owner decisions applied
- `/` → `/fa/` is now a permanent 301 in one hop (`next.config.ts`), per owner approval.
- CEO name spelled «مریم عسکری» everywhere in Persian (was mixed with «عسگری»): books, shop description, translation dictionaries.
- New `/fa/packages/` «قیمت طراحی سایت ۱۴۰۵»: WordPress and custom (React/Node.js) base prices × 4 site types, base scope, add-ons, monthly support, FAQ (FAQPage), breadcrumb. Source: owner's Persian pricing Google Doc (Azar 1405). Self-canonical, no hreflang (en/ar packages are different USD startup packages). In sitemap; linked from footer and from `/fa/services/web-development/` hero. Language switcher now keeps /packages/ across languages.
- Organization JSON-LD `sameAs`: LinkedIn, Instagram, YouTube (owner-confirmed). Founder Person: Persian name + YouTube. Telegram invite link added to the footer only (not a public profile). Footer adds YouTube and Telegram.
- LinkedIn URL corrected to `parsian-it-software-development-co` (owner-confirmed; old link had a typo). GoodFirms, DesignRush and Sortlist profiles (owner-confirmed) added to `sameAs`.
- Organization `address`: Tehran and Qom (owner-confirmed); street addresses pending.
- Google Business Profile: Google refused creation (sanctions, Iran). Local listings move to Balad and Neshan.
- Neshan listing of the Qom office (https://nshn.ir/c6_bsVpFOxQGZ0) added to `sameAs` and the footer. Balad pending.
- Added `GOOGLE-BUSINESS-PROFILE.md` (ready-to-paste GBP kit + Balad/Neshan).
- Measure: GSC queries «قیمت طراحی سایت», «هزینه طراحی سایت», «تعرفه طراحی سایت» → `/fa/packages/`.

## 2026-12-15 — Session 1 (branch `claude/project-thread-sdu8vt`)
- `/` now redirects to `/fa/` in one hop (was 307 `/fa` → 308 `/fa/`). File: `src/app/(internal)/page.tsx`.
- `/{fa,en,ar}/web-design/`: title changed from «طراحی وبسایت» to «نمونه طراحی سایت اسکرولی و روایی» (and en/ar equivalents); own description + Open Graph. Reason: page is a demo gallery and competed with `/services/web-development/` for «طراحی سایت».
- `/{fa,en,ar}/shop/`: own description + Open Graph (was inheriting the site description).
- `sitemap.xml`: removed build-time `lastmod` from static pages; blog posts keep their publish dates.
- Added `scripts/seo-crawl.py` (sitemap crawl report) and `docs/seo/`.
- Verified: build passes, 188/188 sitemap URLs 200, 0 duplicate descriptions, 0 broken internal links.
- Measure: GSC Performance for `/fa/web-design/` and `/fa/services/web-development/` (query «طراحی سایت»), 4–6 weeks after deploy.

## 2026-12-24: en/ar "WordPress or custom website?" (GCC phase 2)
- Added English and Arabic versions of `/blog/wordpress-or-custom-website/` (body, comparison table, FAQ with FAQPage JSON-LD). Timelines only, no Toman prices; links point to the USD packages page.
- The corporate service chip for this post now shows in en/ar.
- Local crawl: 219 URLs, all 200, 0 broken links, 0 orphans; hreflang fa/en/ar + x-default verified.

## 2026-12-24: en/ar "Online store launch checklist" (GCC phase 2)
- Added English and Arabic versions of `/blog/online-store-launch-checklist/`. The Iran-specific parts (Enamad, Toman prices) were replaced with general advice on payment provider approval, trade licence, business documents and VAT. Timelines match the en/ar e-commerce service page.
- The e-commerce service chip for this post now shows in en/ar.
- Local crawl: 221 URLs, all 200, 0 broken links, 0 orphans; hreflang and FAQPage verified.

## 2026-12-24: en/ar "Medical website checklist" (GCC phase 2)
- Added English and Arabic versions of `/blog/medical-website-checklist/`. Neshan/Balad and the Qom example are replaced with Google Maps and "near me" searches; no Toman prices (scope only, matching the en/ar medical service page).
- The medical service chip for this post now shows in en/ar.
- Local crawl: 223 URLs, all 200, 0 broken links, 0 orphans; hreflang and FAQPage verified.

## 2026-12-24: en/ar "How much does a website cost?" (GCC phase 2)
- Added English and Arabic versions of `/blog/website-design-cost/`. Toman prices are replaced by the USD figures already published on /en/packages/ and /ar/packages/ (Launch Site $2,500, MVP Sprint $9,500, AI Add-on $3,500, Care Plans $490/$1,200/$2,400). No new prices or claims.
- With this, every blog post now exists in fa, en and ar.
- Local crawl: 225 URLs, all 200, 0 broken links, 0 orphans; hreflang and FAQPage verified.

## 2026-12-24: Arabic section in /llms.txt (GEO)
- `/llms.txt` now has an Arabic section, like the Persian one: the USD packages page, the CEO page, every Arabic service page and every Arabic post (built from content, so new posts appear automatically).
- All /ar/ URLs listed return 200 locally.

## 2026-12-24: Corporate website checklist post (fa/en/ar)
- New post `/blog/corporate-website-checklist/` in fa, en and ar: the pages and content a company site needs, a summary table and FAQ (FAQPage). Prices: fa uses the corporate service page's published Toman figures; en/ar use the published USD Launch Site package. New SVG cover.
- Linked from the corporate service page chips in all three languages; appears in llms.txt automatically.
- Local crawl: 228 URLs, all 200, 0 broken links, 0 orphans.

## 2026-12-26: SEO-services cluster post (fa/en/ar)
- New post `/blog/what-seo-service-includes/` in fa, en and ar: what a proper SEO service includes (technical audit, code fixes, keyword mapping, content, AI answers, multilingual, measurement) and a table of questions to ask before hiring. No prices or ranking guarantees; timelines match the service page. New SVG cover.
- The SEO service page gets related chips for the first time (this post, the multilingual SEO post, multilingual design) in all three languages.
- Local crawl: 231 URLs, all 200, 0 broken links, 0 orphans.

## 2026-12-26: Service → article links for all software services
- Every service page now has related chips. New on mobile app development, digital signage and product management consulting; added article chips to CRM, custom software, AI solutions and AI agents (posts that existed in fa/en/ar but were not linked from their service page).
- The two CRM article chips that showed only in English now show in fa and ar too.
- Local crawl: 231 URLs, all 200, 0 broken links, 0 orphans.

## 2026-12-26: AI-referral measurement steps (B-29, docs only)
- ANALYTICS-SETUP.md: owner steps for a GA4 custom channel group "AI assistants" (ChatGPT, Perplexity, Gemini, Copilot, Claude, DeepSeek, You.com) placed above Referral.
- AI-SEARCH-STRATEGY.md: monthly prompt list in fa/en/ar and an empty log table. No results recorded yet.
## 2026-12-26: Office addresses (NAP, B-28)
- `SITE.offices` holds both offices (owner, 2026-12-26): Tehran, Shariati St., south of Bahar-e Shiraz, No. 350, Unit 20; Qom, Hafez St. (building number pending).
- The same source feeds the Organization JSON-LD (`streetAddress`, `addressLocality`, `addressRegion`), a new address block in the footer of every page (fa/en/ar), and `/llms.txt`.
- Local crawl: 231 URLs, all 200, 0 broken links, 0 orphans.

## 2026-12-26: Search Console follow-ups (book pages, showcase demos, spec post snippet)
- Book pages `/{locale}/shop/{bookId}/` now have a canonical, hreflang (fa/en/ar + x-default), a description, Open Graph with the cover, and a title without the doubled "| Parsian IT". They are added to the sitemap while the shop is on, and noindex if it is switched off.
- `/showcase/*.html` demo files get `X-Robots-Tag: noindex, follow`, like `/labs/`; the /web-design/ page that shows them stays indexable.
- GSC showed "how to get a product specified" at position ~4 with 0 clicks (22 impressions, small sample): rewrote the English meta title and description of /en/blog/writing-a-useful-product-spec/ to match that intent.
- Local crawl: 237 URLs, all 200, 0 broken links, 0 orphans.

## 2026-12-26: Persian mobile app page (GSC: «طراحی اپلیکیشن» at ~90)
- /fa/services/mobile-app-development/ gets a quick-facts box (platforms, what's included, real portfolio examples) and three more FAQs (what drives the cost, MVP first, Iran vs abroad). FAQPage JSON-LD updates automatically.
- No prices or timelines: none are published for apps yet. Owner asked for app price ranges, like the website price list.

## 2026-12-26: English snippets for queries already ranking (GSC)
- /en/blog/ringcentral-crm-integration/: meta title and description now use "RingCentral integrations" (GSC: "ringcentral integrations", position ~13, 23 impressions).
- /en/blog/crm-for-logistics-companies/: meta title and description lead with "logistics CRM" (GSC: "logistics crm", position ~32, 20 impressions).
- Page titles (H1) and body unchanged. Small samples; recheck in GSC after ~4 weeks.
## 2026-12-26: Persian app starting prices (owner asked for reasonable figures)
- /fa/services/mobile-app-development/: quick facts and a price FAQ. Cross-platform React Native app (iOS + Android, up to 10 screens, one user type, admin panel, API, store release) from 120 million Toman, 40 to 70 working days; native (Kotlin/Swift) or device-connected apps from 180 million Toman, timeline after a technical review. Meta description mentions the starting price.
- Basis: above the custom online store (from 110 million, 40 to 80 working days), since an app needs two platforms, a backend and store release.
- /llms.txt Persian section lists the app prices.

## 2026-12-29 — «مراحل طراحی سایت» post, web-development round 2 (B-38)
- New post `/{fa,en,ar}/blog/website-design-process/` («مراحل طراحی سایت»): 8 stages (goals, sitemap and content, WordPress vs custom, visual design, development, technical SEO and redirects, testing, launch), a stage table (what the client provides, output), timelines from existing published figures only (fa: WordPress 10–15 / custom 20–50 working days, 30-day bug fixes; en/ar: Launch Site ~3 weeks, Care plans). 3 FAQs per locale, author byline, SVG cover.
- `/fa/services/web-development/`: new FAQ «مراحل طراحی سایت چیست؟» (FAQPage JSON-LD) and article chips (process, cost, WordPress vs custom) in fa/en/ar. Corporate page gets the process chip.

## 2026-12-29 (2) — JibJib case study (B-18, first of the owner's list)
- New `/{fa,en,ar}/case-studies/jibjib/`: our own product (CEO is head of engineering since 2020, per her About page). Facts only from the portfolio entry and the app screens in the repo: home screen services, price comparison with cashback per offer, top-up/bills/traffic fines, referral code, bank payout, React Native + PWA, Node.js, PostgreSQL. No user numbers or results claimed; screens labelled as app design.
- Linked from the mobile app service page (case list + fa «نمونه‌ها» fact). Sitemap and llms.txt pick it up automatically.
- Other owner-named clients (VEGA Wear, Poolback, TaxiBoard) wait for confirmation that they agreed to publication; no client personal names in the repo.

## 2026-12-29 (3) — TaxiBoard and VEGA Wear case studies (B-18)
- Owner confirmed (via coordinator, «هر دو»): clients agreed, show brand and person names. VEGA Wear names its owner, Mohammad Karimi. TaxiBoard names its founder, Masoud Kabourani. No quotes or results attributed to anyone.
- `/{fa,en,ar}/case-studies/taxiboard/`: in-taxi smart display, built from the taxiboard.net screenshots and site.ts (remote control, campaigns, QR, coupons, contests, surveys, operator dashboard). Dashboard numbers marked as sample data. Linked from the digital signage page.
- `/{fa,en,ar}/case-studies/vega-wear/`: WooCommerce store, from the portfolio entry. Linked from the e-commerce page.
- Portfolio card for TaxiBoard corrected (owner approved): it said "fleet dispatch, 400+ vehicles, 47-second dispatch", which matched neither the screenshots nor site.ts. Now describes the in-taxi ad screen, with no numbers.

## 2026-12-29 (4) — Pullback (پول‌بک) case study (B-18)
- `/{fa,en,ar}/case-studies/pullback/`: cashback super app for everyday payments, founded by Masoumeh Pourahmadi (owner confirmed name and role). Built from the repo screens in `public/portfoliop/pullback/`: bill hub (6+ types), pay by bill ID or barcode, bill breakdown, cashback shown before paying, top-up, traffic fines, shopping categories, wallet and invite code. Kept distinct from JibJib (price comparison across providers). No live link: the portfolio's www.pullback.com was not confirmed as the product's site. Sample data noted.
- Linked from the mobile app page case list.

## 2026-12-29 (5) — «هزینهٔ طراحی اپلیکیشن» post (B-39)
- New `/{fa,en,ar}/blog/app-development-cost/`: six cost drivers (cross-platform vs native, screens and roles, admin and backend, integrations, UI design, launch and maintenance), a price table and ways to cut cost. fa uses the approved tariff (from 120M / 180M toman, 40–70 working days); en/ar use the published MVP Sprint ($9,500, ~8 weeks). 3 FAQs per locale, SVG cover. Links to the JibJib and ItalFit case studies and the MVP post.
- Mobile app service page gets the article chip in all three languages.

## 2026-12-30 — «هزینهٔ طراحی سایت فروشگاهی» post (B-40)
- New `/{fa,en,ar}/blog/online-store-cost/`: six cost drivers (WooCommerce vs custom, theme vs custom design, products, payments and shipping, add-ons, maintenance), a price table and cost-control tips. fa uses the published tariff from /fa/packages/ (WooCommerce 40/65M, custom 110/170M toman, with timelines and base scope); en/ar use only the published timelines and inclusions (no USD store prices exist). 3 FAQs per locale, SVG cover; links to the VEGA Wear case study and the store launch checklist.
- E-commerce service page gets the article chip in all three languages.

## 2026-12-31 — SXO review from Search Console (B-30)
- Query-to-page review in `docs/seo/SXO-REVIEW.md` (GSC, 28 days to 12-29). All main queries land on the right page; the gaps were wording.
- `/fa/services/mobile-app-development/`: title, description and H1 now say «آیفون (iOS)» (queries «طراحی اپلیکیشن آیفون/ios»), plus an iPhone FAQ.
- `/ar/services/mobile-app-development/`: H1 says "شركة تطوير وبرمجة تطبيقات الجوال" (company-intent queries), plus a "how to choose an app company" FAQ.
- `/ar/services/ai-agent-development/`: title and H1 use the singular "وكيل ذكاء اصطناعي" and name customer service, plus a 24/7 customer-service FAQ.

## 2027-01-01 — English plugin titles (SXO follow-up)
- GSC showed English WooCommerce plugin searches ("woocommerce product finder plugin", "product recommendation quiz woocommerce", "woocommerce build a box", "pizza builder") landing on plugin pages at positions 60–75. Titles longer than 60 characters were being cut at the " | ", and some had weak wording.
- New English titles (via `dict.en.json`, all ≤ 60 characters so the full title shows): Product Finder Quiz for WooCommerce; Build a Box for WooCommerce; Pizza Builder; Virtual Hair Colour Try-On; AI Sofa Upholstery Studio for WooCommerce. Platform named only where the catalog says WooCommerce.

