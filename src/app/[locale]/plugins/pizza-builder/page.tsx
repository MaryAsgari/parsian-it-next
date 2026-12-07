import { ct, languageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowUpLeft, Check, ChevronDown, Flame, Hand, LayoutList, Maximize2, ReceiptText, Smartphone, Truck, Type } from 'lucide-react';
import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import {
  DEMO_PATH,
  FAQ,
  FEATURES,
  FIT,
  PRODUCT_NAME,
  PRODUCT_NAME_FA,
  PRODUCT_PATH,
  PRODUCT_SLUG,
  type PizzaIcon,
} from '@/config/products/pizza-builder';
import LandingTracker from '@/components/labs/shoppable-reels/LandingTracker';
import CustomInquiryForm from '@/components/labs/shoppable-reels/CustomInquiryForm';
import BuyMessageButton from '@/components/labs/branch-locator/BuyMessageButton';
import '@/components/labs/labs.css';
import { seoTitle } from '@/lib/seo-pages';

const SITE_URL = 'https://parsianitco.com';
const CANONICAL = `${SITE_URL}${PRODUCT_PATH}`;
const TITLE = 'پیتزا ساز | مشتری پیتزایش را روی سایت خودش می‌سازد';
const DESCRIPTION =
  'ویجت پیتزا ساز برای پیتزافروشی و رستوران: مشتری مواد را روی پیتزا می‌کشد، اندازه و خمیر را انتخاب می‌کند و فاکتور همان لحظه به‌روز می‌شود. همراه طراحی وبسایت پارسیان آی‌تی.';
const OG_IMAGE = `${SITE_URL}/labs/pizza-builder/og.jpg`;

const ICONS: Record<PizzaIcon, typeof Hand> = {
  drag: Hand,
  menu: LayoutList,
  size: Maximize2,
  receipt: ReceiptText,
  delivery: Truck,
  steps: Flame,
  type: Type,
  mobile: Smartphone,
};

const MSG = {
  planLabel: `${PRODUCT_NAME_FA}، همراه طراحی وبسایت`,
  intro: 'این ویجت همراه طراحی وبسایت رستوران تحویل می‌شود. اطلاعات تماس و چند خط دربارهٔ رستوران و منویت بنویس؛ شرایط و هزینه را برایت می‌فرستیم.',
};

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
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: ct('ویجت پیتزا ساز: پیتزا در جعبه، سینی مواد و فاکتور') }],
    },
    twitter: { card: 'summary_large_image', title: ct.l(TITLE), description: ct.l(DESCRIPTION), images: [OG_IMAGE] },
  };
}

function jsonLd() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: ct.l(PRODUCT_NAME_FA),
      alternateName: ct.l(PRODUCT_NAME),
      serviceType: ct('طراحی وبسایت رستوران با ویجت پیتزا ساز'),
      url: ct(CANONICAL),
      inLanguage: ct.lang,
      description: ct.l(DESCRIPTION),
      provider: { '@type': 'Organization', name: 'Parsian IT', url: SITE_URL },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: ct('پارسیان آی‌تی'), item: ct(`${SITE_URL}/fa/`) },
        { '@type': 'ListItem', position: 2, name: ct.l(PRODUCT_NAME_FA), item: ct(CANONICAL) },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: ct.l(FAQ).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];
}

export default async function PizzaBuilderPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  setContentLocale(loc);
  const locale = loc as Locale;
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);
  const buy = (from: string, variant?: 'primary' | 'ghost' | 'ink', label?: string) => (
    <BuyMessageButton product={ct.l(PRODUCT_SLUG)} productName={ct.l(PRODUCT_NAME_FA)} from={from} variant={variant} label={label} planLabel={ct.l(MSG).planLabel} intro={ct.l(MSG).intro} />
  );

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="lb" dir={ct.dir} lang={ct.lang}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
        <LandingTracker product={ct.l(PRODUCT_SLUG)} />

        {/* Hero: the message, then the widget itself, live */}
        <section className="lb-hero lb-bl__hero" aria-labelledby="pz-hero-title">
          <div className="lb-wrap">
            <div className="lb-bl__intro">
              <span className="lb-pill">
                <span className="lb-dot" aria-hidden />
                {ct("ویجت همراه طراحی وبسایت رستوران")}
              </span>
              <h1 className="lb-hero__title" id="pz-hero-title">
                {ct("مشتری پیتزایش را خودش بسازد")}
              </h1>
              <p className="lb-hero__sub">
                {ct("مواد را روی پیتزا می‌کشد، اندازه و خمیر را انتخاب می‌کند و فاکتور همان لحظه به‌روز می‌شود. سفارش دادن خودش بخشی از تجربهٔ برند شما می‌شود.")}
              </p>
              <div className="lb-hero__actions">
                {buy('hero')}
                <a href={ct.l(DEMO_PATH)} target="_blank" rel="noopener" className="lb-btn lb-btn--ghost">
                  {ct("دمو در صفحهٔ کامل ")}<ArrowUpLeft size={18} aria-hidden />
                </a>
              </div>
              <ul className="lb-hero__facts">
                <li>
                  <Check size={16} aria-hidden />{ct(" فارسی و راست‌چین")}
                </li>
                <li>
                  <Check size={16} aria-hidden />{ct(" فاکتور زنده")}
                </li>
                <li>
                  <Check size={16} aria-hidden />{ct(" موبایل و دسکتاپ")}
                </li>
              </ul>
            </div>
          </div>
          <div className="lb-wrap lb-bl__stage">
            <figure className="lb-bl__frame lb-pz__frame">
              <iframe src={ct.l(DEMO_PATH)} title={ct("دموی زندهٔ پیتزا ساز")} loading="lazy" className="lb-pz__iframe" />
              <figcaption className="lb-gr__note">{ct("دموی زنده با منوی نمونه؛ سفارش واقعی ثبت نمی‌شود.")}</figcaption>
            </figure>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="lb-sec" aria-labelledby="pz-feat-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="pz-feat-title">
                {ct("امکانات")}
              </h2>
              <p className="lb-lead">{ct("همهٔ این موارد در دموی بالا کار می‌کند.")}</p>
            </div>
            <ul className="lb-features">
              {ct.l(FEATURES).map((f) => {
                const Icon = ICONS[f.icon];
                return (
                  <li key={f.title} className="lb-feature">
                    <span className="lb-feature__icon" aria-hidden>
                      <Icon size={22} strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3>{f.title}</h3>
                      <p>{f.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Who it fits, and how it is offered */}
        <section id="offer" className="lb-sec" aria-labelledby="pz-offer-title">
          <div className="lb-wrap">
            <div className="lb-free lb-bl__offer">
              <div>
                <h2 className="lb-h2" id="pz-offer-title">
                  {ct("همراه طراحی وبسایت رستوران شما")}
                </h2>
                <p className="lb-lead">
                  {ct("پیتزا ساز به‌صورت فایل دانلودی فروخته نمی‌شود. همراه پروژهٔ طراحی وبسایت، با منو، قیمت‌ها و برند رستوران شما تنظیم و روی سایت راه‌اندازی می‌شود.")}
                </p>
                <div className="lb-free__actions">{buy('offer')}</div>
                <p className="lb-free__meta">{ct("شرایط و هزینه را بعد از پیامتان، متناسب با پروژه می‌گوییم.")}</p>
              </div>
              <div className="lb-tryon__req">
                <h3>{ct("مناسب برای")}</h3>
                <ul>
                  {ct.l(FIT).map((r) => (
                    <li key={r}>
                      <Check size={16} aria-hidden /> {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="lb-sec" aria-labelledby="pz-faq-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-faq">
              <div className="lb-head" style={{ marginBottom: 0 }}>
                <h2 className="lb-h2" id="pz-faq-title">
                  {ct("سؤال‌های رایج")}
                </h2>
                <p className="lb-lead">{ct("سؤال دیگری داری؟ پیام بده.")}</p>
                <div style={{ marginTop: '1.25rem' }}>{buy('faq', 'ghost', ct('پیام بده'))}</div>
              </div>
              <div className="lb-faq__list">
                {ct.l(FAQ).map((item, i) => (
                  <details key={item.q} open={i === 0}>
                    <summary>
                      <span>{item.q}</span>
                      <ChevronDown size={18} aria-hidden />
                    </summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <CustomInquiryForm slug={ct.l(PRODUCT_SLUG)} title={ct.t("خرید ${PRODUCT_NAME_FA}", [ct.l(PRODUCT_NAME_FA)])} intro={ct.l(MSG).intro} />
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
