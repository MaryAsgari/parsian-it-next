# Groundline — sales status & blockers (updated 2026-11-28)

## Pipeline sheet (all products)
Sales pipeline + message templates: https://claude.ai/artifact/87PCg4bfq2twd2WVCE3ndD
- 36 leads across Groundline, WooCommerce plugins and white-label Web/CRM (UAE, KSA, Oman, Iraq, Türkiye).
- Templates: G1 (Groundline), P1 (plugins), W1 (web/CRM), FA1 (Persian opener), F1–F3 follow-ups (day 3/7/14).
- Prerequisite for plugin outreach: an English plugin page/demo with USD pricing (site plugins are Persian-only under /fa/plugins/).
- Leads with a US entity are flagged: may refuse an Iranian vendor (sanctions).

## Sent / ready
- Wave 1 (sent by Maryam ~23:55, 2026-11-23): Percee Digital, MarqVue, ebarza, Loom Collection.
  - MarqVue (marqvue@gmail.com) BOUNCED: Gmail 5.7.26, unauthenticated sender (SPF + DKIM fail). Others may be in spam.
- Wave 2 (9 drafts in info@ Roundcube › Drafts, NOT sent): Oxedge (info@oxedge.com), Fictora Labs (admin@fictoralabs.ae), Innovatrix Infotech (contact@innovatrixinfotech.com), Emblix Solutions (marketing@emblixsolutions.net), Amwaj Solutions (info@amwajsol.sa), NextGenSol (info@nextgensol.com.sa), Al Shohab Al Aaliah (info@automation-ksa.com), Shyphan AI (contact@shyphan.com), Webprobity (hello@webprobity.com). Pitch: white-label engine / source licence for agencies that already build WhatsApp agents; no price in email.

## Blocker 1 — email authentication (fix before sending wave 2)
cPanel EmailAuth check for parsianitco.com: SPF MISSING (server sends from 157.90.199.54), DKIM MISMATCH (Cloudflare `default._domainkey` key ≠ cPanel's key). DMARC exists (p=none).
Fix in Cloudflare DNS:
1. TXT `parsianitco.com` = `v=spf1 ip4:157.90.199.54 ip4:157.90.199.42 include:_spf.google.com ~all`
2. Replace TXT `default._domainkey` with the DKIM value shown in cPanel › Email Deliverability › parsianitco.com › Manage.
Then resend MarqVue and send wave 2.

## Blocker 2 — replies go to Google, not cPanel
MX for parsianitco.com points to Google Workspace (aspmx.l.google.com). Replies to info@parsianitco.com land in Google Workspace, not in the cPanel Roundcube mailbox. Confirm info@ exists in Workspace (or add it as an alias), otherwise replies bounce. Alternative: send from Workspace instead of cPanel.

## Pricing reality check (market, Nov 2026)
- Robofy white-label reseller: from $799/year for 10 client licences.
- Oxedge (Dubai) WhatsApp AI agent: AED 4,999 setup + AED 999/month.
Our list prices ($2,900/mo white-label; $12,900 setup + $1,490/mo Growth) sit far above local market. To close fast: agency partner pilot (e.g. $990 setup + $390/mo per client, or 30% revenue share) and a Gulf SMB plan (~$2,900 setup + $490/mo). Keep source-code and regional-exclusive licences as the high-value upsell.
