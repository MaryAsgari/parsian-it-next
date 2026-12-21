# Analytics setup (GTM + GA4)

- Code: Google Tag Manager container `GTM-K33BVLG5` (owner's container "parsianitco.com", account 6439315670; switched 2026-12-20 from GTM-WXZGRLWJ, which had no GA4 tags) loads on all public pages (`src/app/[locale]/layout.tsx` → `HtmlDocument analytics`), not on admin/review. Google's standard inline snippet in `<head>` (gtm.js loads async, so it does not block rendering) + `<noscript>` iframe first in `<body>`. Changed 2026-12-20 from `next/script afterInteractive`, which injected the snippet only after hydration, so Google's tag checker did not see it in the server HTML. ID in `src/config/analytics.ts`, overridable with `NEXT_PUBLIC_GTM_ID` (empty string turns it off).
- `src/lib/analytics.ts` already pushes product-page events to `window.dataLayer`; GTM can use them as Custom Event triggers.
- No consent banner exists. If EU traffic grows, add Consent Mode v2 + a banner (owner decision).

## Owner steps inside GTM (tagmanager.google.com)
1. Create a GA4 property and Web stream for https://parsianitco.com in analytics.google.com; copy the Measurement ID (G-…).
2. In GTM: Tags → New → "Google tag" → Tag ID = the G- ID → Trigger "Initialization – All Pages". Enhanced measurement in GA4 covers page views on client-side navigation.
3. Conversions (B-20), as GA4 Event tags in GTM:
   - `whatsapp_click`: Click – Just Links, Click URL contains `wa.me`.
   - `phone_click`: Click URL starts with `tel:`.
   - `generate_lead`: form submit event from the contact/booking form (dataLayer event, see conversion thread PR).
4. GA4's "tag not detected" check only passes after the Google tag (G-…) is published in the GTM container and the live HTML has the GTM snippet. It can also be skipped; data still arrives.
5. Preview with Tag Assistant, then Submit/Publish the container.
6. In GA4 mark `generate_lead`, `whatsapp_click`, `phone_click` as key events. Link GA4 to Search Console.

## Live configuration (GTM-K33BVLG5, version 2, 2026-12-20)
- GA4 Measurement ID: `G-TJWVJ8747T` (Google tag on Initialization – All Pages).
- GA4 event tags: `click_whatsapp` (Click URL contains `wa.me/`), `click_phone` (`tel:`), `click_email` (`mailto:`), `generate_lead` (Custom Event).
- dataLayer lead event pushed by the site: `generate_lead`, only after the server confirms receipt, from the home booking form (`form: home-contact`) and service discovery forms (`form: <service>-discovery`). No name, email or phone is pushed.
- The GTM custom event trigger for leads must listen for `generate_lead` (version 2 listened for `lead_form_success`, which the site never pushes).
- Turn OFF "user-provided data collection" in the container's Google tag settings: the site never sends personal data to analytics.
