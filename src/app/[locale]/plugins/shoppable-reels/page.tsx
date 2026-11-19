import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { type Locale } from '@/lib/i18n';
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

const SITE_URL = 'https://parsianitco.com';
const CANONICAL = `${SITE_URL}${PRODUCT_PATH}`;
const TITLE = 'Parsian Shoppable Reels | ریلز قابل خرید برای فروشگاه آنلاین';
const DESCRIPTION =
  'افزونهٔ Parsian Shoppable Reels ویدئوهای محصول را روی سایت به تجربهٔ خرید تبدیل می‌کند: ریلز عمودی، کارت محصول و افزودن به سبد ووکامرس. دموی تعاملی را امتحان کن و نسخه‌ها را مقایسه کن.';
const OG_IMAGE = `${SITE_URL}/og/shoppable-reels.png`;

/** Re-rendered hourly so the launch offer and checkout switch follow the server's settings. */
export const revalidate = 3600;

export function generateStaticParams() {
  return [{ locale: 'fa' }];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== 'fa') return {};
  return {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: CANONICAL },
    openGraph: {
      type: 'website',
      url: CANONICAL,
      siteName: 'Parsian IT',
      locale: 'fa_IR',
      title: TITLE,
      description: DESCRIPTION,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Parsian Shoppable Reels — ریلز قابل خرید' }],
    },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
  };
}

function jsonLd() {
  const paid = PLANS.filter((p) => p.priceToman > 0 && !p.priceFrom);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: PRODUCT_NAME,
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'WordPress plugin',
      operatingSystem: 'WordPress',
      url: CANONICAL,
      inLanguage: 'fa',
      description: DESCRIPTION,
      publisher: { '@type': 'Organization', name: 'Parsian IT', url: SITE_URL },
      // ریال = تومان × ۱۰ (واحد استاندارد ISO 4217)
      offers: paid.map((p) => ({
        '@type': 'Offer',
        name: `${PRODUCT_NAME} ${p.nameEn}`,
        price: String(p.priceToman * 10),
        priceCurrency: 'IRR',
        url: `${SITE_URL}/fa/plugins/${PRODUCT_SLUG}/checkout/${p.id}/`,
        availability: 'https://schema.org/InStock',
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'پارسیان آی‌تی', item: `${SITE_URL}/fa/` },
        { '@type': 'ListItem', position: 2, name: PRODUCT_NAME, item: CANONICAL },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: getFaq(pluginCheckoutEnabled()).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];
}

export default async function ShoppableReelsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  if (loc !== 'fa') notFound();
  const locale = loc as Locale;
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);
  const fromPrice = formatTomanFa(Math.min(...PLANS.filter((p) => p.priceToman > 0).map((p) => p.priceToman)));

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="lb" dir="rtl" lang="fa">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
        <LandingTracker />
        <ProductHero reels={DEMO_REELS} />
        <ShoppableReelsDemo reels={DEMO_REELS} />
        <BeforeAfterComparison reels={DEMO_REELS} />
        <FeatureGrid features={FEATURES} />
        <ProductGallery items={GALLERY} />
        <FreePromptDownload file={FREE_PROMPT_FILE} />

        <section id="pricing" className="lb-sec lb-pricing" aria-labelledby="lb-price-title">
          <div className="lb-wrap">
            <div className="lb-head lb-head--center">
              <h2 className="lb-h2" id="lb-price-title">
                نسخه‌ای که به فروشگاهت می‌خورد
              </h2>
              <p className="lb-lead">
                خرید یک‌باره با مجوز یک وب‌سایت. تمدید اختیاری از سال دوم، {RENEWAL_PERCENT.toLocaleString('fa-IR')}٪ قیمت روز همان نسخه.
              </p>
            </div>
            <PricingPlans plans={PLANS} freeFile={FREE_PROMPT_FILE} checkoutBase={`/fa/plugins/${PRODUCT_SLUG}/checkout/`} note={PRICES_NOTE} launchOffer={launchOfferOn()} launchUntil={launchOfferUntilFa()} checkoutOpen={pluginCheckoutEnabled()} />
            <PricingComparison plans={PLANS} rows={COMPARISON} />
            <PricingTerms exceptions={getLabsPricing('shoppable-reels').exceptions} />
          </div>
        </section>

        <ProductFAQ items={getFaq(pluginCheckoutEnabled())} slug={PRODUCT_SLUG} />
        <StickyMobileCTA fromPrice={fromPrice} />
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
