import { ct, languageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowUpLeft, Camera, Check, ChevronDown, Layers, Palette, ShoppingBag, Sparkles, SwatchBook } from 'lucide-react';
import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import {
  DEMO_PATH,
  DEMO_POSTER,
  DEMO_VIDEO,
  EDITIONS,
  FAQ,
  FEATURES,
  PRODUCT_NAME,
  PRODUCT_NAME_FA,
  PRODUCT_PATH,
  PRODUCT_SLUG,
  type LipIcon,
} from '@/config/products/lip-studio';
import LandingTracker from '@/components/labs/shoppable-reels/LandingTracker';
import CustomInquiryForm from '@/components/labs/shoppable-reels/CustomInquiryForm';
import BuyMessageButton from '@/components/labs/branch-locator/BuyMessageButton';
import EditionCards from '@/components/labs/EditionCards';
import '@/components/labs/labs.css';
import { seoTitle } from '@/lib/seo-pages';

const SITE_URL = 'https://parsianitco.com';
const CANONICAL = `${SITE_URL}${PRODUCT_PATH}`;
const TITLE = 'امتحان مجازی رنگ رژ برای ووکامرس | رژ را قبل از خرید روی لب خودت ببین';
const DESCRIPTION =
  'ویجت امتحان مجازی رنگ رژ برای فروشگاه آرایشی: مشتری عکس یا سلفی می‌گذارد و رنگ‌های رژ را با پوشش مات، ساتن یا براق روی لب خودش می‌بیند؛ از رژش عکس می‌گیرد و نزدیک‌ترین رنگ فروشگاه را پیدا می‌کند. عکس از گوشی مشتری خارج نمی‌شود. نسخهٔ پایه و حرفه‌ای.';
const OG_IMAGE = `${SITE_URL}/labs/lip-studio/og.png`;

const ICONS: Record<LipIcon, typeof Palette> = {
  photo: Camera,
  lipstick: Sparkles,
  shades: SwatchBook,
  finish: Layers,
  suggest: Palette,
  cart: ShoppingBag,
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
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: ct('دموی امتحان مجازی رنگ رژ پارسیان آی‌تی') }],
    },
    twitter: { card: 'summary_large_image', title: ct.l(TITLE), description: ct.l(DESCRIPTION), images: [OG_IMAGE] },
  };
}

function jsonLd() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: ct.l(PRODUCT_NAME_FA),
      alternateName: ct.l(PRODUCT_NAME),
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, WordPress',
      url: ct(CANONICAL),
      inLanguage: ct.lang,
      description: ct.l(DESCRIPTION),
      publisher: { '@type': 'Organization', name: 'Parsian IT', url: SITE_URL },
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

export default async function LipStudioPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  setContentLocale(loc);
  const locale = loc as Locale;
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="lb" dir={ct.dir} lang={ct.lang}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
        <LandingTracker product={ct.l(PRODUCT_SLUG)} />

        {/* Hero: the message, then the live demo */}
        <section className="lb-hero lb-bl__hero" aria-labelledby="ls-hero-title">
          <div className="lb-wrap">
            <div className="lb-bl__intro">
              <span className="lb-pill">
                <span className="lb-dot" aria-hidden />
                {ct("ویجت امتحان مجازی رنگ رژ برای ووکامرس")}
              </span>
              <h1 className="lb-hero__title" id="ls-hero-title">
                {ct("رژ را قبل از خرید، روی لب خودت ببین")}
              </h1>
              <p className="lb-hero__sub">
                {ct("مشتری عکسش را می‌گذارد و رنگ‌های رژ فروشگاه را روی لب خودش امتحان می‌کند؛ یا از رژی که دارد عکس می‌گیرد و نزدیک‌ترین رنگ را پیدا می‌کند. برای فروشگاه آرایشی و برند رژ.")}
              </p>
              <div className="lb-hero__actions">
                <a href={ct.l(DEMO_PATH)} target="_blank" rel="noopener" className="lb-btn lb-btn--primary">
                  {ct("دموی زنده را امتحان کن ")}<ArrowUpLeft size={18} aria-hidden />
                </a>
                <a href="#pricing" className="lb-btn lb-btn--ghost">
                  {ct("نسخه‌ها")}
                </a>
              </div>
              <ul className="lb-hero__facts">
                <li>
                  <Check size={16} aria-hidden />{ct(" عکس از گوشی مشتری خارج نمی‌شود")}
                </li>
                <li>
                  <Check size={16} aria-hidden />{ct(" مات، ساتن و براق")}
                </li>
                <li>
                  <Check size={16} aria-hidden />{ct(" وردپرس و ووکامرس")}
                </li>
              </ul>
            </div>
          </div>
          <div className="lb-wrap lb-bl__stage">
            <figure className="lb-bl__frame">
              <a href={ct.l(DEMO_PATH)} target="_blank" rel="noopener" aria-label={ct("باز کردن دموی زندهٔ امتحان رنگ رژ")}>
                <video
                  src={DEMO_VIDEO}
                  poster={DEMO_POSTER}
                  aria-label={ct("ویجت امتحان رنگ رژ: دسته‌های رنگ، پوشش، شدت رنگ و جای عکس مشتری")}
                  width={1180}
                  height={1010}
                  muted
                  autoPlay
                  loop
                  playsInline
                  style={{ display: 'block', width: '100%', height: 'auto' }}
                />
              </a>
              <figcaption className="lb-gr__note">
                {ct("نمای خود ویجت (نسخهٔ حرفه‌ای).")}{' '}
                <a href={ct.l(DEMO_PATH)} target="_blank" rel="noopener">
                  {ct("دموی زنده را روی عکس خودتان امتحان کنید")}
                </a>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="lb-sec" aria-labelledby="ls-feat-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="ls-feat-title">
                {ct("آنچه این ویجت انجام می‌دهد")}
              </h2>
              <p className="lb-lead">{ct("همهٔ این موارد را می‌توانید همین حالا در دموی زنده امتحان کنید. موارد «حرفه‌ای» فقط در نسخهٔ حرفه‌ای هستند.")}</p>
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
                      <h3>
                        {f.title}
                        {f.pro && (
                          <>
                            {' '}
                            <span className="lb-tag lb-tag--plum">{ct("حرفه‌ای")}</span>
                          </>
                        )}
                      </h3>
                      <p>{f.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Editions */}
        <section id="pricing" className="lb-sec lb-pricing" aria-labelledby="ls-ed-title">
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="ls-ed-title">
                {ct("دو نسخه")}
              </h2>
              <p className="lb-lead">{ct("نسخهٔ پایه برای شروع، نسخهٔ حرفه‌ای برای فروشگاهی که رنگ‌ها را از خود محصولات می‌خواند. نصب و وارد کردن رنگ‌های فروشگاه شما را هم انجام می‌دهیم.")}</p>
            </div>
            <EditionCards product={ct.l(PRODUCT_SLUG)} productName={ct.l(PRODUCT_NAME_FA)} editions={ct.l(EDITIONS)} />
          </div>
        </section>

        {/* FAQ */}
        <section className="lb-sec" aria-labelledby="ls-faq-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-faq">
              <div className="lb-head" style={{ marginBottom: 0 }}>
                <h2 className="lb-h2" id="ls-faq-title">
                  {ct("سؤال‌های رایج")}
                </h2>
                <p className="lb-lead">{ct("سؤال دیگری داری؟ پیام بده.")}</p>
                <div style={{ marginTop: '1.25rem' }}>
                  <BuyMessageButton product={ct.l(PRODUCT_SLUG)} productName={ct.l(PRODUCT_NAME_FA)} from="faq" variant="ghost" label={ct("پیام بده")} planLabel={ct.l(PRODUCT_NAME_FA)} intro={ct("سؤال یا نیازت را بنویس؛ پاسخ را برایت می‌فرستیم.")} />
                </div>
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

        <CustomInquiryForm
          slug={ct.l(PRODUCT_SLUG)}
          title={ct.t("خرید ${PRODUCT_NAME_FA}", [ct.l(PRODUCT_NAME_FA)])}
          intro={ct("اطلاعات تماست را بگذار و بنویس کدام نسخه را می‌خواهی و چند رنگ رژ داری؛ قیمت، نصب و تحویل را برایت می‌فرستیم.")}
        />
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
