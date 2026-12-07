import { ct, languageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import {
  COMPARISON,
  DEMO_REELS,
  getFaq,
  FEATURES,
  FREE_PROMPT_FILE,
  GALLERY,
  PLANS,
  PRICES_NOTE,
  PRODUCT_NAME,
  PRODUCT_PATH,
  PRODUCT_SLUG,
  RENEWAL_PERCENT,
  formatTomanFa,
} from '@/config/products/shoppable-reels';
import ProductHero from '@/components/labs/shoppable-reels/ProductHero';
import ShoppableReelsDemo from '@/components/labs/shoppable-reels/ShoppableReelsDemo';
import BeforeAfterComparison from '@/components/labs/shoppable-reels/BeforeAfterComparison';
import FeatureGrid from '@/components/labs/shoppable-reels/FeatureGrid';
import ProductGallery from '@/components/labs/shoppable-reels/ProductGallery';
import FreePromptDownload from '@/components/labs/shoppable-reels/FreePromptDownload';
import PricingPlans from '@/components/labs/shoppable-reels/PricingPlans';
import PricingComparison from '@/components/labs/shoppable-reels/PricingComparison';
import ProductFAQ from '@/components/labs/shoppable-reels/ProductFAQ';
import StickyMobileCTA from '@/components/labs/shoppable-reels/StickyMobileCTA';
import LandingTracker from '@/components/labs/shoppable-reels/LandingTracker';
import '@/components/labs/labs.css';
import { PricingTerms } from '@/components/labs/LabsPricingSection';
import { getLabsPricing, launchOfferOn, launchOfferUntilFa } from '@/config/products/pricing';
import { pluginCheckoutEnabled } from '@/lib/plugins/checkout-switch';
import { seoTitle } from '@/lib/seo-pages';

const SITE_URL = 'https://parsianitco.com';
const CANONICAL = `${SITE_URL}${PRODUCT_PATH}`;
const TITLE = 'Parsian Shoppable Reels | ریلز قابل خرید برای فروشگاه آنلاین';
const DESCRIPTION =
  'افزونهٔ Parsian Shoppable Reels ویدئوهای محصول را روی سایت به تجربهٔ خرید تبدیل می‌کند: ریلز عمودی، کارت محصول و افزودن به سبد ووکامرس. دموی تعاملی را امتحان کن و نسخه‌ها را مقایسه کن.';
const OG_IMAGE = `${SITE_URL}/og/shoppable-reels.png`;

/** Re-rendered hourly so the launch offer and checkout switch follow the server's settings. */
export const revalidate = 3600;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  setContentLocale(locale);
  return {
    title: { absolute: seoTitle(ct.l(TITLE)) },
    description: ct.l(DESCRIPTION),
    alternates: { canonical: ct(CANONICAL), languages: languageAlternates(PRODUCT_PATH) },
    openGraph: {
      type: 'website',
      url: ct(CANONICAL),
      siteName: 'Parsian IT',
      locale: ct.og,
      title: ct.l(TITLE),
      description: ct.l(DESCRIPTION),
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: ct('Parsian Shoppable Reels — ریلز قابل خرید') }],
    },
    twitter: { card: 'summary_large_image', title: ct.l(TITLE), description: ct.l(DESCRIPTION), images: [OG_IMAGE] },
  };
}

function jsonLd() {
  const paid = ct.l(PLANS).filter((p) => p.priceToman > 0 && !p.priceFrom);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: ct.l(PRODUCT_NAME),
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'WordPress plugin',
      operatingSystem: 'WordPress',
      url: ct(CANONICAL),
      inLanguage: ct.lang,
      description: ct.l(DESCRIPTION),
      publisher: { '@type': 'Organization', name: 'Parsian IT', url: SITE_URL },
      // ریال = تومان × ۱۰ (واحد استاندارد ISO 4217)
      offers: paid.map((p) => ({
        '@type': 'Offer',
        name: `${ct.l(PRODUCT_NAME)} ${p.nameEn}`,
        price: String(p.priceToman * 10),
        priceCurrency: 'IRR',
        url: ct(`${SITE_URL}/fa/plugins/${PRODUCT_SLUG}/checkout/${p.id}/`),
        availability: 'https://schema.org/InStock',
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: ct('پارسیان آی‌تی'), item: ct(`${SITE_URL}/fa/`) },
        { '@type': 'ListItem', position: 2, name: ct.l(PRODUCT_NAME), item: ct(CANONICAL) },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: ct.l(getFaq(pluginCheckoutEnabled())).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];
}

export default async function ShoppableReelsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  setContentLocale(loc);
  const locale = loc as Locale;
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);
  const minToman = Math.min(...ct.l(PLANS).filter((p) => p.priceToman > 0).map((p) => p.priceToman));
  const fromPrice = ct.isFa ? ct.l(formatTomanFa(minToman)) : `$${Math.round(minToman / 100000).toLocaleString(ct.num)}`;

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="lb" dir={ct.dir} lang={ct.lang}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
        <LandingTracker />
        <ProductHero reels={ct.l(DEMO_REELS)} />
        <ShoppableReelsDemo reels={ct.l(DEMO_REELS)} />
        <BeforeAfterComparison reels={ct.l(DEMO_REELS)} />
        <FeatureGrid features={ct.l(FEATURES)} />
        <ProductGallery items={ct.l(GALLERY)} />
        <FreePromptDownload file={ct.l(FREE_PROMPT_FILE)} />

        <section id="pricing" className="lb-sec lb-pricing" aria-labelledby="lb-price-title">
          <div className="lb-wrap">
            <div className="lb-head lb-head--center">
              <h2 className="lb-h2" id="lb-price-title">
                {ct("نسخه‌ای که به فروشگاهت می‌خورد")}
              </h2>
              <p className="lb-lead">
                {ct("خرید یک‌باره با مجوز یک وب‌سایت. تمدید اختیاری از سال دوم، ")}{ct.l(RENEWAL_PERCENT).toLocaleString(ct.num)}{ct("٪ قیمت روز همان نسخه.")}
              </p>
            </div>
            <PricingPlans plans={ct.l(PLANS)} freeFile={ct.l(FREE_PROMPT_FILE)} checkoutBase={ct(`/fa/plugins/${PRODUCT_SLUG}/checkout/`)} note={ct.l(PRICES_NOTE)} launchOffer={launchOfferOn()} launchUntil={launchOfferUntilFa()} checkoutOpen={pluginCheckoutEnabled()} />
            <PricingComparison plans={ct.l(PLANS)} rows={ct.l(COMPARISON)} />
            <PricingTerms exceptions={getLabsPricing('shoppable-reels').exceptions} />
          </div>
        </section>

        <ProductFAQ items={ct.l(getFaq(pluginCheckoutEnabled()))} slug={ct.l(PRODUCT_SLUG)} />
        <StickyMobileCTA fromPrice={fromPrice} />
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
