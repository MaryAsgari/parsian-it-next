# Competitor Analysis — Iran (Session 1, preliminary)

**Source and confidence.** Competitors below are domains that appeared in web-search results on 2026-12-15 for priority Persian queries. The search tool used is a US-based index, **not Google.ir SERPs**, so positions are not rankings. No backlink, traffic or keyword-volume data was available. Validate with Semrush/Ahrefs (Iran database) and GSC before using for decisions.

## Shortlist (top 10 by category relevance)
| # | Domain | Category seen | Observed for queries | Notable SEO tactics (observed) |
|---|---|---|---|---|
| 1 | tehransite.com | Web design | «شرکت طراحی سایت تهران», «قیمت طراحی سایت» | City-name brand, sponsored "reportage" articles on zoomit.ir about pricing |
| 2 | kaspid.com | Web design | «شرکت طراحی سایت تهران» | "Largest web design company in Tehran" positioning in title |
| 3 | iransite.com | Web design | «شرکت طراحی سایت تهران», «طراحی سایت در قم» (via zoomit PR) | Exact-match brand domain, PR on zoomit |
| 4 | webone.co | Web design | «شرکت طراحی سایت تهران» | Dedicated "best web design company 1405" page targeting «بهترین شرکت طراحی سایت» |
| 5 | tabaneshahr.com | Web design / WordPress | «شرکت طراحی سایت تهران», «قیمت طراحی سایت» | Listicle "best company in Tehran" + paid zoomit article |
| 6 | arkawebgroup.com | Web design | «شرکت طراحی سایت تهران» | City landing pages (`/website-design-in-tehran/`), price-led headline |
| 7 | amatistech.com | Web design + CRM + SEO | «طراحی CRM اختصاصی» (6 URLs) | **Deep CRM cluster**: custom CRM, CRM company, customer-service CRM, manufacturing CRM, cloud CRM, "what is CRM"; FAQ with timelines; stats + named testimonials on home |
| 8 | yaracrm.com | CRM product + services | «طراحی CRM اختصاصی» | Product vendor also selling custom CRM services |
| 9 | orod.co | Custom software | «طراحی نرم افزار اختصاصی» | Service page with price list in the title |
| 10 | kiantc.com | Custom software | «طراحی نرم افزار اختصاصی» | Title promises cost range + portfolio + code samples |

Also seen: azkiweb.com (CRM), rubinesh.com, codalin.ir, coditysoft.com (custom software); AI services: iranai.org, amerandish.com, aradai.ir, hooshebarin.com, mu.chat.

## Patterns worth answering (strategy, not copying)
1. **Price intent is served explicitly** (orod, kiantc, tehransite, arkaweb). Parsian has no Persian pricing/packages page → see A-06.
2. **City pages** for Tehran (arkaweb, webone). Only build «طراحی سایت در تهران/قم» if there is a real local presence (office address, GBP); otherwise it is a doorway page.
3. **Topic clusters beat single pages** for CRM (amatistech has 6+ URLs). Parsian has one CRM service page + 4 CRM articles → build the cluster around `/services/crm-development/`.
4. **Sponsored reportage on zoomit/digiato** is the dominant Iranian link-building tactic. These links are paid; Google treats them as advertising (should be `rel=sponsored`). Not recommended as a ranking tactic; may be used for brand awareness only with approval.
5. **Trust blocks** (counters, named testimonials, client logos) on home pages. Parsian has real case studies (11) — a differentiator if each shows verified results.

## Parsian differentiators (verified on site/repo)
- Trilingual (fa/en/ar) with correct hreflang — rare among the Iranian competitors seen.
- Next.js custom stack, not WordPress templates.
- Real products: 21 e-commerce widgets (virtual try-on, 3D configurator, shoppable reels), Groundline AI sales agent.
- 11 detailed case studies (UsedConex, ItalFit, TaskyTalk, Haram-Nama, Mehr App, …).

## To do (needs tools)
- Pull top-20 Google.ir results per priority keyword (Semrush/Ahrefs or manual incognito check from Iran).
- Referring domains, DR and top pages for the 10 domains above.
- Core Web Vitals of competitors (CrUX).

## App development prices published by Iranian competitors (checked 2026-12-26, Dey 1405)

Read in the owner's browser; figures exactly as the pages show them.

| Source | What | Published price |
|---|---|---|
| utta.ir/blog/app-development-cost (updated 2026-12-25) | Flutter app, Android + iOS, with admin panel and API | 165 to 280 million Toman |
| orod.co/blog/android-app-cost (1405) | Basic app / MVP | 15 to 40 million Toman |
| | Medium custom app (UI/UX, accounts, payment, reports) | 80 to 180 million Toman |
| | Advanced app (custom backend, several roles) | 200 to 300 million Toman |
| byasaa.com (1405) | Cross-platform store app | from 50 million Toman |
| | Food-ordering app with admin panel | from 90 million Toman |
| | Ride-hailing / large store with custom backend | from 350 / 400 million Toman |
| sanjagh.pro (freelancer marketplace, Dey 1405) | Android app development (market median range) | 18 to 100 million Toman |
| | iOS app development | 22.5 to 125 million Toman |
| shinaweb.com | App pricing page | no price published |

Our proposal (PR #30): cross-platform React Native app with admin panel, API and both stores from 120 million Toman; native or device-connected from 180 million. That sits above freelancer and entry-level agency prices, inside Orod's medium band, and below Utta's 165 million for a similar scope. No change made after the comparison.
