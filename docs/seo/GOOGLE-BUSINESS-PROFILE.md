# Google Business Profile — setup kit

Status (2026-12-16): **blocked**. Google refused the profile at creation with a sanctions notice (businesses in Iran are not accepted). Do not work around it with a foreign or virtual address: that breaks Google's guidelines and sanctions rules, and the profile would be suspended. Revisit only if the company opens a real staffed office outside Iran (e.g. GCC, phase 2). Local map visibility in Iran comes from Balad and Neshan (end of this file).

Original plan, kept for that case: The owner asked us to create one. Creating and verifying a profile needs the owner's own Google account and Google's verification (video, phone or postcard), so the owner does the steps marked **[Owner]**. Everything else is ready to paste below.

> Check first: Google may limit some services for businesses and accounts in Iran. If the flow refuses the country or the verification method, stop and tell Claude; Balad and Neshan (below) are the Iranian map listings to set up anyway.

## Decide before starting [Owner]
1. **Address or service area?** Show a street address only if customers can visit an office during staffed hours. If not, choose "service-area business" and hide the address. Do not use a virtual office or a co-working address you do not rent. (Google guidelines.)
2. **Which city?** Answered 2026-12-16: offices in **both Tehran and Qom**. Each office can have its own profile only if it has staff and signage there during working hours, and each is verified separately. Needed from the owner: full street address of each office and which phone belongs to which. Previous note: The site lists Tehran (JSON-LD) and two phones: +98 912 251 8754 (mobile) and +98 25 3291 9269 (025 is the Qom area code). The profile city must be where the business really operates. Tell Claude the real address so the website, GBP and directories all show the same one.

## Profile fields (ready to paste)
| Field | Value |
|---|---|
| Business name | Parsian IT (پارسیان آی‌تی). Use the real-world name only; no keywords in the name. |
| Primary category | Software company |
| Additional categories | Website designer; Internet marketing service; Computer consultant (pick only those the company really offers) |
| Phone | +98 912 251 8754 |
| Website | https://parsianitco.com/fa/ |
| Service area (if service-area) | Tehran, Qom, Iran (up to 20 areas) |
| Locations | Two profiles (Tehran, Qom) with the same name, website and categories; different address and local phone |
| Hours | [Owner] real working hours, e.g. Sat–Wed 09:00–17:00 (the pricing doc lists support hours Sat–Wed 09:00–17:00 Tehran) |
| Opening date | 2019 (1398) |
| Appointment / booking link | https://wa.me/989122518754 |

### Description (fa, ≤750 characters)
پارسیان آی‌تی از سال ۱۳۹۸ وب‌سایت، اپلیکیشن موبایل، نرم‌افزار و CRM اختصاصی و راهکارهای هوش مصنوعی برای کسب‌وکارها می‌سازد. طراحی سایت وردپرسی و اختصاصی با React و Next.js، سایت چندزبانه فارسی، انگلیسی و عربی، عامل فروش هوش مصنوعی برای واتساپ و اینستاگرام، و ویجت‌های فروشگاهی مثل پرو مجازی و پیکربندی سه‌بعدی محصول از خدمات ماست. مشاورهٔ اولیه رایگان است و قیمت پایهٔ طراحی سایت را در سایت منتشر کرده‌ایم.

### Description (en)
Parsian IT has built websites, mobile apps, custom software, CRMs and AI solutions for businesses since 2019. We design WordPress and custom React/Next.js websites, multilingual sites in Persian, English and Arabic, AI sales agents for WhatsApp and Instagram, and e-commerce widgets such as virtual try-on and 3D product configurators. The first consultation is free.

### Services (add each with a link)
| Service | Link |
|---|---|
| طراحی سایت | /fa/services/web-development/ |
| قیمت طراحی سایت | /fa/packages/ |
| طراحی اپلیکیشن موبایل | /fa/services/mobile-app-development/ |
| طراحی CRM اختصاصی | /fa/services/crm-development/ |
| عامل هوش مصنوعی و چت‌بات | /fa/services/ai-agent-development/ |
| خدمات سئو | /fa/services/seo-services/ |
| ویجت‌های فروشگاه اینترنتی | /fa/pricing/ |

### Photos to upload [Owner]
Logo (`public/logo-horizontal-dark.png`), cover image (`public/og/default-fa.png`), team photos (`public/team/`), office photos if there is an office, 3–5 project screenshots from the case studies. Real photos only.

## Steps [Owner]
1. Go to business.google.com while signed in to the company Google account (not a personal one, if possible).
2. Add business → enter the name → choose category "Software company".
3. Choose address or service area (see "Decide before starting").
4. Enter phone and website from the table above.
5. Verify (Google chooses the method: usually a short video of the workplace, sometimes phone/SMS).
6. After verification, paste description, services, hours and photos from this file. Add Claude's Google account as a Manager if you want Claude-side help later (optional).
7. Send Claude the public profile link (maps.app.goo.gl/…) so it can be added to the website's structured data (`sameAs`).

## After the profile is live (Claude)
- Add the GBP link to Organization `sameAs` and the address to JSON-LD (`src/lib/seo/site.ts`) exactly as on the profile.
- Same name, address and phone (NAP) on: website footer/contact page, Balad, Neshan, LinkedIn, Instagram bio, GoodFirms / DesignRush / Sortlist (owner-confirmed, already in `sameAs`).
- Ask happy clients for reviews by sending the profile link. Never write or buy reviews.

## Iranian map listings (do these too)
- **Balad** (balad.ir) and **Neshan** (neshan.org): add the business with the same name, phone, category and address. Most Iranian map searches happen in these apps.
