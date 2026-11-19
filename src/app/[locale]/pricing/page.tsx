import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import LandingTracker from '@/components/labs/shoppable-reels/LandingTracker';
import { PricingTerms } from '@/components/labs/LabsPricingSection';
import PricingCatalog from '@/components/labs/pricing/PricingCatalog';
import { LABS_PRICING } from '@/config/products/pricing-data';
import { CATALOG_META } from '@/config/products/catalog';
import { PRICING_TERMS, launchOfferOn } from '@/config/products/pricing';
import '@/components/labs/labs.css';

const SITE_URL = 'https://parsianitco.com';
const CANONICAL = `${SITE_URL}/fa/pricing/`;
const TITLE = 'قیمت محصولات Parsian Interactive Labs | پارسیان آی‌تی';
const DESCRIPTION =
  'قیمت ۲۱ ویجت و تجربهٔ تعاملی فروشگاه آنلاین در سه سطح پایه، حرفه‌ای و اختصاصی؛ با دامنهٔ هر سطح، تمدید، پشتیبانی و موارد خارج از قیمت.';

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
    openGraph: { type: 'website', url: CANONICAL, siteName: 'Parsian IT', locale: 'fa_IR', title: TITLE, description: DESCRIPTION },
  };
}

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  if (loc !== 'fa') notFound();
  const locale = loc as Locale;
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);
  const items = LABS_PRICING.map((p) => ({ ...p, fa: CATALOG_META[p.key]?.fa ?? p.name, href: CATALOG_META[p.key]?.href }));
  const fa = (n: number) => n.toLocaleString('fa-IR');
  const minBasic = Math.min(...items.map((p) => p.basic));

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="lb" dir="rtl" lang="fa">
        <LandingTracker product="labs-catalog" />

        <section className="lb-hero pc-hero" aria-labelledby="pc-title">
          <div className="lb-wrap">
            <span className="lb-pill">
              <span className="lb-dot" aria-hidden />
              Parsian Interactive Labs
            </span>
            <h1 className="lb-hero__title" id="pc-title">
              قیمت همهٔ محصولات
            </h1>
            <p className="lb-hero__sub">
              {fa(items.length)} ویجت و تجربهٔ تعاملی برای فروشگاه آنلاین، هرکدام در سه سطح: پایه، حرفه‌ای و اختصاصی. پایه از {fa(minBasic)} تومان.
            </p>
            <ul className="pc-hero__facts">
              <li>تمدید اختیاری از سال دوم: {fa(PRICING_TERMS.renewalPercent)}٪ قیمت روز</li>
              <li>
                راهنمایی سالانه: پایه {fa(PRICING_TERMS.supportHours.basic)} و حرفه‌ای {fa(PRICING_TERMS.supportHours.pro)} ساعت
              </li>
              {launchOfferOn() ? <li>{fa(PRICING_TERMS.launchDiscountPercent)}٪ تخفیف آغاز فروش برای پایه و حرفه‌ای</li> : null}
            </ul>
          </div>
        </section>

        <section className="lb-sec pc-sec" aria-label="فهرست محصولات و قیمت‌ها">
          <div className="lb-wrap">
            <PricingCatalog items={items} launch={launchOfferOn()} launchPercent={PRICING_TERMS.launchDiscountPercent} />
            <PricingTerms exceptions="هزینهٔ API، میزبانی و داده یا مدل‌های آمادهٔ مشتری طبق توضیح هر محصول جداست." />
            <p className="pc-version">نسخهٔ قیمت‌ها: {PRICING_TERMS.version}. قیمت نسخهٔ اختصاصی پس از برآورد واقعی دامنهٔ کار قطعی می‌شود.</p>
          </div>
        </section>
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
