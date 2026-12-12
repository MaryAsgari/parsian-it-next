import { ldJson, pageBreadcrumbLd } from '@/lib/seo-pages';
import { ct, languageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import { defaultShareImage } from '@/lib/seo/og';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n';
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
import { LABS_PRICING_USD } from '@/config/products/pricing-usd';
import '@/components/labs/labs.css';

const SITE_URL = 'https://parsianitco.com';
const CANONICAL = `${SITE_URL}/fa/pricing/`;
const TITLE = 'قیمت محصولات Parsian Interactive Labs | پارسیان آی‌تی';
const DESCRIPTION =
  'قیمت ۲۲ ویجت و تجربهٔ تعاملی فروشگاه آنلاین در سه سطح پایه، حرفه‌ای و اختصاصی؛ با دامنهٔ هر سطح، تمدید، پشتیبانی و موارد خارج از قیمت.';

/** Re-rendered hourly so the launch offer and checkout switch follow the server's settings. */
export const revalidate = 3600;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  setContentLocale(locale);
  return {
    title: { absolute: ct.l(TITLE) },
    description: ct.l(DESCRIPTION),
    alternates: { canonical: ct.l(CANONICAL), languages: languageAlternates('/fa/pricing/') },
    openGraph: { type: 'website', url: ct.l(CANONICAL), siteName: 'Parsian IT', locale: ct.og, title: ct.l(TITLE), description: ct.l(DESCRIPTION), images: [defaultShareImage(locale)] },
  };
}

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  setContentLocale(loc);
  const locale = loc as Locale;
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);
  const items = ct.l(LABS_PRICING).map((p) => ({ ...p, fa: ct.l(CATALOG_META)[p.key]?.fa ?? p.name, href: ct.l(CATALOG_META)[p.key]?.href }));
  const fa = (n: number) => n.toLocaleString(ct.num);
  const isFa = loc === 'fa';
  const minBasic = isFa ? Math.min(...items.map((p) => p.basic)) : Math.min(...items.map((p) => LABS_PRICING_USD[p.key]?.basic ?? Infinity));
  const heroLine = {
    en: { pre: '', mid: ' widgets and interactive experiences for online stores, each in three tiers: Basic, Pro and Custom. Basic from $', post: '.' },
    ar: { pre: '', mid: ' أداة وتجربة تفاعلية للمتاجر الإلكترونية، كل منها بثلاثة مستويات: أساسي واحترافي ومخصص. الأساسي من $', post: '.' },
  }[loc as 'en' | 'ar'];

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="lb" dir={ct.dir} lang={ct.lang}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(pageBreadcrumbLd(locale, 'pricing')) }} />
        <LandingTracker product="labs-catalog" />

        <section className="lb-hero pc-hero" aria-labelledby="pc-title">
          <div className="lb-wrap">
            <span className="lb-pill">
              <span className="lb-dot" aria-hidden />
              Parsian Interactive Labs
            </span>
            <h1 className="lb-hero__title" id="pc-title">
              {ct("قیمت همهٔ محصولات")}
            </h1>
            <p className="lb-hero__sub">
              {isFa ? (
                <>{fa(items.length)}{ct(" ویجت و تجربهٔ تعاملی برای فروشگاه آنلاین، هرکدام در سه سطح: پایه، حرفه‌ای و اختصاصی. پایه از ")}{fa(minBasic)}{ct(" تومان.")}</>
              ) : (
                <>{fa(items.length)}{heroLine.mid}{fa(minBasic)}{heroLine.post}</>
              )}
            </p>
            <ul className="pc-hero__facts">
              <li>{ct("تمدید اختیاری از سال دوم: ")}{fa(ct.l(PRICING_TERMS).renewalPercent)}{ct("٪ قیمت روز")}</li>
              <li>
                {ct("راهنمایی سالانه: پایه ")}{fa(ct.l(PRICING_TERMS).supportHours.basic)}{ct(" و حرفه‌ای ")}{fa(ct.l(PRICING_TERMS).supportHours.pro)}{ct(" ساعت")}
              </li>
              {launchOfferOn() ? <li>{fa(ct.l(PRICING_TERMS).launchDiscountPercent)}{ct("٪ تخفیف آغاز فروش برای پایه و حرفه‌ای")}</li> : null}
            </ul>
          </div>
        </section>

        <section className="lb-sec pc-sec" aria-label={ct("فهرست محصولات و قیمت‌ها")}>
          <div className="lb-wrap">
            <PricingCatalog items={items} launch={launchOfferOn()} launchPercent={ct.l(PRICING_TERMS).launchDiscountPercent} usd={isFa ? undefined : LABS_PRICING_USD} />
            <PricingTerms exceptions={ct("هزینهٔ API، میزبانی و داده یا مدل‌های آمادهٔ مشتری طبق توضیح هر محصول جداست.")} />
            <p className="pc-version">{ct("نسخهٔ قیمت‌ها: ")}{ct.l(PRICING_TERMS).version}{ct(". قیمت نسخهٔ اختصاصی پس از برآورد واقعی دامنهٔ کار قطعی می‌شود.")}</p>
          </div>
        </section>
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
