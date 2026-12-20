# Analytics setup (GTM + GA4)

- Code: Google Tag Manager container `GTM-WXZGRLWJ` (owner's, 2026-12-20) loads on all public pages (`src/app/[locale]/layout.tsx` → `HtmlDocument analytics`), not on admin/review. `next/script` `afterInteractive` (does not block first paint) + `<noscript>` iframe. ID in `src/config/analytics.ts`, overridable with `NEXT_PUBLIC_GTM_ID` (empty string turns it off).
- `src/lib/analytics.ts` already pushes product-page events to `window.dataLayer`; GTM can use them as Custom Event triggers.
- No consent banner exists. If EU traffic grows, add Consent Mode v2 + a banner (owner decision).

## Owner steps inside GTM (tagmanager.google.com)
1. Create a GA4 property and Web stream for https://parsianitco.com in analytics.google.com; copy the Measurement ID (G-…).
2. In GTM: Tags → New → "Google tag" → Tag ID = the G- ID → Trigger "Initialization – All Pages". Enhanced measurement in GA4 covers page views on client-side navigation.
3. Conversions (B-20), as GA4 Event tags in GTM:
   - `whatsapp_click`: Click – Just Links, Click URL contains `wa.me`.
   - `phone_click`: Click URL starts with `tel:`.
   - `generate_lead`: form submit event from the contact/booking form (dataLayer event, see conversion thread PR).
4. Preview with Tag Assistant, then Submit/Publish the container.
5. In GA4 mark `generate_lead`, `whatsapp_click`, `phone_click` as key events. Link GA4 to Search Console.
