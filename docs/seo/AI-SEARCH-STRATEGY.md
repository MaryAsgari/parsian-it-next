# Search strategy across SEO, AEO, GEO, AIO and SXO

Owner asked (2026-12-20) to work on all five. They overlap; this file says what each means here, what is done, and what is next. Rules from the master brief still apply: no invented numbers, rankings, reviews or claims.

| Area | Meaning for this site | Main signal |
|---|---|---|
| SEO | Classic Google/Bing ranking: crawlable pages, titles, links, speed | GSC clicks and positions |
| AEO (answer engine) | Be the quoted answer in featured snippets, People Also Ask, voice | Short direct answers, FAQPage, clear H2 questions |
| GEO (generative engine) | Be cited by ChatGPT, Perplexity, Gemini, Copilot, Google AI Overviews | Facts in plain HTML, consistent entity data, llms.txt, citations-worthy pages |
| AIO (AI optimization) | Make the brand and people understandable to AI systems as entities | Organization/Person JSON-LD, sameAs, one spelling per name, about/author pages |
| SXO (search experience) | What happens after the click: intent match, readability, next step | Engagement, scroll, conversions from organic |

## Done
- SEO: hreflang, canonicals, sitemap, 301 root, service and cluster pages, PSI mobile 92 (see TECHNICAL-SEO.md, PERFORMANCE.md).
- AEO: FAQPage on service pages and /fa/packages/. 2026-12-20: blog posts get an answer-first "خلاصه / In short" box, a table of contents with anchors (for "jump to" links), and a FAQ section with FAQPage JSON-LD on the four fa web-design posts.
- GEO: /llms.txt built from site content; 2026-12-20 adds a Persian section (Toman price ranges, fa services, fa posts, CEO page) and the en packages page. robots.txt allows all crawlers, AI crawlers included.
- AIO: Organization with sameAs (LinkedIn, Instagram, YouTube, GoodFirms, DesignRush, Sortlist, Neshan), founder Person with @id, ProfilePage for the CEO, founding year 1397/2018 consistent site-wide. Blog posts now carry dateModified and wordCount.
- SXO: related-page chips between services and posts, breadcrumbs. Hero, menu, price visibility and booking flow are handled in the "Fix conversion leaks on the site" thread.

## Next (in SEO-BACKLOG.md as B-25 to B-30)
- B-25 AIO: blog author byline and `author` Person, only after the owner confirms who writes or reviews the posts.
- B-26 AEO: add "short answer" lines (price, time, what you get) at the top of each service page, in plain HTML.
- B-27 GEO: comparison tables in posts (e.g. WordPress vs custom, WooCommerce vs custom) so AI answers can lift them.
- B-28 GEO/AIO: keep NAP and names identical on Neshan, Balad, GoodFirms, DesignRush, Sortlist, LinkedIn; add Balad to sameAs when live.
- B-29 Measurement: GA4 referral segment for chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com; monthly manual prompt check in fa/en/ar logged below (needs GA4 access).
- B-30 SXO: once GSC exists, compare query intent with landing page and fix mismatches.

## Monthly AI answer check (log)
Prompts to run by hand each month, in fa/en/ar: "best web design company in Qom", «شرکت طراحی سایت در قم», «قیمت طراحی سایت ۱۴۰۵», "custom CRM company Iran", "Arabic RTL website developer". Record whether Parsian IT is mentioned or cited, and which page. No results recorded yet.


## Monthly prompt check log (B-29)

Ask each assistant (ChatGPT, Gemini, Perplexity) with no login history if possible. Mark Named / Linked / Not mentioned. Record only what you see.

| Prompt | Language |
|---|---|
| قیمت طراحی سایت شرکتی ۱۴۰۵ | fa |
| شرکت طراحی سایت پزشکی و کلینیک | fa |
| خدمات سئو شامل چه کارهایی است | fa |
| custom CRM development company for Gulf businesses | en |
| fixed price MVP development agency | en |
| شركة تطوير نظام CRM مخصص في الإمارات | ar |
| تصميم موقع عيادة بالعربية والإنجليزية | ar |

| Month | Assistant | Prompt | Result | Note |
|---|---|---|---|---|
| (first check: January 2027) | | | | |
