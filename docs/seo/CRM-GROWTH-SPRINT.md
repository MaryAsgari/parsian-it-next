# International CRM growth sprint (English first)

Owner brief: 2026-12-18 live audit (project thread "Run international CRM growth sprint").
First market: English-speaking international B2B buyers (distributors). Persian CRM for Tehran and other Iranian cities follows only after this funnel works. No Qom or city/country landing pages in this sprint.

## What shipped on the review branch (2026-12-20)
- `/en/services/crm-development/` (same URL): title, meta, H1, intro and "Who it is for" refocused on B2B distributors.
- Four standalone Q&As (replace HubSpot/Salesforce?, ERP + price lists, cost drivers, what to build first) + 2 kept (migration, phone/website). 6 FAQs in FAQPage JSON-LD. Removed the old generic "why custom" FAQ (covered by the HubSpot/Salesforce answer).
- "Example: from quote request to follow-up": 5-step crawlable HTML figure with caption, synthetic data label and date. No reviewer named yet (add one once a person has verified it).
- Inline "Request a CRM discovery call" form (en only) replacing the generic contact CTA on this page. Required: business email + problem statement. Optional: name, company, tools, budget range, timeline, discovery channel. Lead record = email from `/api/contact/` with intake `crm-development-discovery`, landing page, referrer origin and UTM.
- Analytics (dataLayer + gtag if present): `discovery_cta_click`, `discovery_form_start` (diagnostic), `generate_lead` once, only after the server confirms receipt. No email, name or free text in events.
- Related chips to the logistics and RingCentral guides; in-body contextual links from both English guides back to the service (blog body now supports `[label](/path/)` internal links).
- FA/AR pages unchanged: same canonical and reciprocal en/fa/ar/x-default alternates (verified on the local build).

## Open items (need the owner)
- GA4/GTM is not installed on the site, so events only reach `window.dataLayer` until a tag is added. Needs a GA4 property id and a consent decision.
- Budget: owner left the minimum to us (2026-12-20). Minimum $10,000 (just above the $9,500 MVP Sprint). Options: $10k–25k, $25k–50k, $50k–100k, over $100k, below $10k, not sure; hint "Custom CRM projects usually start at $10,000." Qualify below-$10k leads as integration or small first-step work.
- SMTP must be configured in production (`SMTP_USER`, `SMTP_PASS`) or every request fails with an inline error (no lead event fires).
- Organization facts: founding year 2018 (1397) confirmed; street addresses still pending.
- Search Console: record the English URL's baseline (28 days before release) and compare the equivalent 28 days after. Segment by page, query and country.
- robots.txt allows all user agents (Googlebot, OAI-SearchBot, GPTBot alike). CDN/WAF policy and logs are unverified; check them before changing anything. Keep search crawlers separate from GPTBot training decisions.

## AI answer spot-check log (fill per run; no claims from a single run)
Prompts:
1. When should a wholesale distributor build its own CRM instead of customizing HubSpot?
2. How should a CRM connect account pricing, warehouse stock and quote approvals?
3. What determines the cost of custom CRM development for a B2B distributor?

| Date | Market | Product (Google AI / ChatGPT Search / Copilot) | Prompt # | Cited URLs | Parsian cited? | Notes on accuracy |
|---|---|---|---|---|---|---|

## Funnel KPIs (CRM, per 28 days)
Qualified non-Iran leads → meetings held → proposals → won revenue, alongside English page clicks/impressions and AI citations.
