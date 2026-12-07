import { ct, languageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ArrowUpLeft,
  Check,
  ChevronDown,
  Image as ImageIcon,
  Info,
  Keyboard,
  Palette,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Type,
} from 'lucide-react';
import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import {
  DEMO_PATH,
  DEMO_POSTER,
  DEMO_VIDEO,
  FAQ,
  FEATURES,
  FIT,
  INSTAGRAM_URL,
  PRICING_KEY,
  PRODUCT_NAME,
  PRODUCT_NAME_FA,
  PRODUCT_PATH,
  PRODUCT_SLUG,
  PROMPT_KEYWORD,
  type CoffeeIcon,
} from '@/config/products/coffee-slider';
import LandingTracker from '@/components/labs/shoppable-reels/LandingTracker';
import CustomInquiryForm from '@/components/labs/shoppable-reels/CustomInquiryForm';
import BuyMessageButton from '@/components/labs/branch-locator/BuyMessageButton';
import LabsPricingSection from '@/components/labs/LabsPricingSection';
import { getLabsPricing, ldOffers } from '@/config/products/pricing';
import '@/components/labs/labs.css';
import { seoTitle } from '@/lib/seo-pages';

const SITE_URL = 'https://parsianitco.com';
const CANONICAL = `${SITE_URL}${PRODUCT_PATH}`;
const TITLE = 'اسلایدر طعم قهوه | ویجت لوکس برای سایت کافه و رستوران';
const DESCRIPTION =
  'از سایت‌های تکراری خسته شدی؟ اسلایدر طعم قهوه هر نوشیدنی را با عکس، رنگ و داستان خودش نمایش می‌دهد؛ با جابه‌جایی سینمایی، انتخاب اندازه و تعداد، فارسی و موبایلی. ساخت پارسیان آی‌تی.';
const OG_IMAGE = `${SITE_URL}/labs/coffee-slider/og.jpg`;

const ICONS: Record<CoffeeIcon, typeof Check> = {
  image: ImageIcon,
  motion: Sparkles,
  keyboard: Keyboard,
  info: Info,
  cart: ShoppingCart,
  mobile: Smartphone,
  brand: Palette,
  type: Type,
};

const MSG = {
  planLabel: PRODUCT_NAME_FA,
  intro: 'نام کافه، آدرس سایت (اگر دارید) و تعداد نوشیدنی‌هایی که می‌خواهید در اسلایدر باشند را بنویسید؛ شرایط و زمان تحویل را برایتان می‌فرستیم.',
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
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: ct('اسلایدر طعم قهوه: فنجان لاته از بالا و نام نوشیدنی') }],
    },
    twitter: { card: 'summary_large_image', title: ct.l(TITLE), description: ct.l(DESCRIPTION), images: [OG_IMAGE] },
  };
}

function jsonLd() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: ct.l(PRODUCT_NAME_FA),
      alternateName: ct.l(PRODUCT_NAME),
      url: ct(CANONICAL),
      image: OG_IMAGE,
      description: ct.l(DESCRIPTION),
      brand: { '@type': 'Brand', name: 'Parsian IT' },
      offers: ldOffers(ct.l(PRODUCT_NAME), getLabsPricing(ct.l(PRICING_KEY))),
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

export default async function CoffeeSliderPage({ params }: { params: Promise<{ locale: string }> }) {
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

        {/* Hero: the hook, then the widget itself, live */}
        <section className="lb-hero lb-bl__hero" aria-labelledby="cs-hero-title">
          <div className="lb-wrap">
            <div className="lb-bl__intro">
              <span className="lb-pill">
                <span className="lb-dot" aria-hidden />
                {ct("ویجت سایت کافه و رستوران")}
              </span>
              <h1 className="lb-hero__title" id="cs-hero-title">
                {ct("از سایت‌های تکراری خسته شدی؟ اسلایدر طعم قهوه")}
              </h1>
              <p className="lb-hero__sub">
                {ct("صفحهٔ اول سایت کافه‌ات را به یک ویترین لوکس تبدیل کن: هر نوشیدنی با عکس، رنگ و داستان خودش، با جابه‌جایی نرم و سینمایی بین طعم‌ها.")}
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
                  <Check size={16} aria-hidden />{ct(" موبایل و دسکتاپ")}
                </li>
                <li>
                  <Check size={16} aria-hidden />{ct(" وردپرس و المنتور")}
                </li>
              </ul>
            </div>
          </div>
          <div className="lb-wrap lb-bl__stage">
            <figure className="lb-bl__frame lb-pz__frame">
              <iframe src={ct.l(DEMO_PATH)} title={ct("دموی زندهٔ اسلایدر طعم قهوه")} loading="lazy" className="lb-pz__iframe" />
              <figcaption className="lb-gr__note">{ct("دموی زنده با پنج نوشیدنی نمونه؛ سفارش واقعی ثبت نمی‌شود.")}</figcaption>
            </figure>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="lb-sec" aria-labelledby="cs-feat-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="cs-feat-title">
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

        {/* Reel + who it fits */}
        <section id="offer" className="lb-sec" aria-labelledby="cs-offer-title">
          <div className="lb-wrap">
            <div className="lb-free lb-bl__offer">
              <div>
                <h2 className="lb-h2" id="cs-offer-title">
                  {ct("ببین روی سایت چطور اجرا می‌شود")}
                </h2>
                <p className="lb-lead">{ct("اجرای کامل اسلایدر: جابه‌جایی بین طعم‌ها، انتخاب اندازه و تعداد و پنجرهٔ سفارش.")}</p>
                <video
                  src={ct.l(DEMO_VIDEO)}
                  poster={ct.l(DEMO_POSTER)}
                  controls
                  muted
                  playsInline
                  preload="none"
                  style={{ width: '100%', maxWidth: 340, aspectRatio: '9 / 16', borderRadius: 24, marginTop: '1.25rem', background: '#000' }}
                />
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

        {/* Pricing (Parsian-IT-Pricing.xlsx row: coffee-flavor-slider) */}
        <section id="pricing" className="lb-sec" aria-labelledby="cs-price-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-head lb-head--center">
              <h2 className="lb-h2" id="cs-price-title">
                {ct("قیمت‌ها")}
              </h2>
              <p className="lb-lead">{ct("پرامپت ساخت را رایگان بگیر، یا راه‌اندازی و پشتیبانی را به ما بسپار.")}</p>
            </div>
            <LabsPricingSection
              product={ct.l(PRODUCT_SLUG)}
              productName={ct.l(PRODUCT_NAME_FA)}
              pricing={getLabsPricing(ct.l(PRICING_KEY))}
              free={{
                name: ct('پرامپت رایگان'),
                tagline: ct.t("در اینستاگرام کلمهٔ «${PROMPT_KEYWORD}» را کامنت کن تا پرامپت ساخت برایت فرستاده شود.", [ct.l(PROMPT_KEYWORD)]),
                highlights: [ct('پرامپت کامل ساخت اسلایدر'), ct('ساخت و نصب با خودت'), ct('بدون پشتیبانی')],
                action: (
                  <a href={ct.l(INSTAGRAM_URL)} target="_blank" rel="noopener" className="lb-btn lb-btn--ghost" style={{ width: '100%', justifyContent: 'center' }}>
                    {ct("دریافت از اینستاگرام")}
                  </a>
                ),
              }}
              basic={[ct('تا ۵ نوشیدنی با عکس‌های شما'), ct('رنگ و فونت هماهنگ با برند'), ct('نسخهٔ موبایل')]}
              pro={[ct('همهٔ امکانات نسخهٔ پایه'), ct('تا ۳۰ نوشیدنی'), ct('پنجرهٔ سفارش متصل به سبد ووکامرس')]}
            />
          </div>
        </section>

        {/* FAQ */}
        <section className="lb-sec" aria-labelledby="cs-faq-title">
          <div className="lb-wrap">
            <div className="lb-faq">
              <div className="lb-head" style={{ marginBottom: 0 }}>
                <h2 className="lb-h2" id="cs-faq-title">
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
