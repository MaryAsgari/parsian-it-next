import { ct, languageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Building2, Check, ChevronDown, Clock, Filter, LayoutList, LocateFixed, Map, Navigation, Type } from 'lucide-react';
import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import {
  DEMO_VIDEO,
  FAQ,
  FEATURES,
  FIT,
  PRODUCT_NAME,
  PRODUCT_NAME_FA,
  PRODUCT_PATH,
  PRODUCT_SLUG,
  type BranchIcon,
} from '@/config/products/branch-locator';
import LandingTracker from '@/components/labs/shoppable-reels/LandingTracker';
import CustomInquiryForm from '@/components/labs/shoppable-reels/CustomInquiryForm';
import BuyMessageButton from '@/components/labs/branch-locator/BuyMessageButton';
import LoopVideo from '@/components/labs/branch-locator/LoopVideo';
import '@/components/labs/labs.css';
import { seoTitle } from '@/lib/seo-pages';

const SITE_URL = 'https://parsianitco.com';
const CANONICAL = `${SITE_URL}${PRODUCT_PATH}`;
const TITLE = 'نقشه شعب | پیدا کردن نزدیک‌ترین شعبه با نقشهٔ زنده';
const DESCRIPTION =
  'ویجت نقشه شعب برای کسب‌وکارهای چندشعبه‌ای: مشتری با یک نگاه نزدیک‌ترین شعبه، باز یا بسته بودن آن و راه رسیدن را می‌بیند. همراه طراحی وبسایت پارسیان آی‌تی.';
const OG_IMAGE = `${SITE_URL}/og/branch-locator.png`;

const ICONS: Record<BranchIcon, typeof Map> = {
  list: LayoutList,
  near: LocateFixed,
  clock: Clock,
  filter: Filter,
  route: Navigation,
  map: Map,
  type: Type,
  elementor: Building2,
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
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: ct('ویجت نقشه شعب با لیست شعبه‌ها کنار نقشه') }],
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
      serviceType: ct('طراحی وبسایت با ویجت نقشه شعب'),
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

export default async function BranchLocatorPage({ params }: { params: Promise<{ locale: string }> }) {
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

        {/* Hero: the message, then the widget at work */}
        <section className="lb-hero lb-bl__hero" aria-labelledby="bl-hero-title">
          <div className="lb-wrap">
            <div className="lb-bl__intro">
              <span className="lb-pill">
                <span className="lb-dot" aria-hidden />
                {ct("ویجت همراه طراحی وبسایت")}
              </span>
              <h1 className="lb-hero__title" id="bl-hero-title">
                {ct("مشتری، نزدیک‌ترین شعبه را با یک نگاه پیدا کند")}
              </h1>
              <p className="lb-hero__sub">
                {ct("برای کسب‌وکارهایی که چند شعبه دارند: نزدیک‌ترین شعبه کجاست، همین حالا باز است یا نه، و چطور می‌شود به آن رسید. همه روی یک نقشهٔ زنده، کنار لیست شعبه‌ها.")}
              </p>
              <div className="lb-hero__actions">
                <BuyMessageButton product={ct.l(PRODUCT_SLUG)} productName={ct.l(PRODUCT_NAME_FA)} from="hero" />
                <a href="#features" className="lb-btn lb-btn--ghost">
                  {ct("امکانات")}
                </a>
              </div>
              <ul className="lb-hero__facts">
                <li>
                  <Check size={16} aria-hidden />{ct(" فارسی و راست‌چین")}
                </li>
                <li>
                  <Check size={16} aria-hidden />{ct(" نقشهٔ بدون کلید یا نشان و گوگل‌مپ")}
                </li>
                <li>
                  <Check size={16} aria-hidden />{ct(" ابزارک المنتور")}
                </li>
              </ul>
            </div>
          </div>
          <div className="lb-wrap lb-bl__stage">
            <figure className="lb-bl__frame">
              <LoopVideo {...ct.l(DEMO_VIDEO)} label={ct("ویدیوی ویجت نقشه شعب: انتخاب شعبه، نزدیک من و مسیر")} product={ct.l(PRODUCT_SLUG)} />
              <figcaption className="lb-gr__note">{ct("ضبط‌شده از خود ویجت با شعبه‌های نمونه.")}</figcaption>
            </figure>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="lb-sec" aria-labelledby="bl-feat-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="bl-feat-title">
                {ct("امکانات")}
              </h2>
              <p className="lb-lead">{ct("همهٔ این موارد در نسخهٔ فعلی ویجت وجود دارد.")}</p>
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
        <section id="offer" className="lb-sec" aria-labelledby="bl-offer-title">
          <div className="lb-wrap">
            <div className="lb-free lb-bl__offer">
              <div>
                <h2 className="lb-h2" id="bl-offer-title">
                  {ct("همراه طراحی وبسایت شما")}
                </h2>
                <p className="lb-lead">
                  {ct("نقشه شعب به‌صورت فایل دانلودی فروخته نمی‌شود. همراه پروژهٔ طراحی وبسایت، با شعبه‌ها، ساعات کاری و رنگ‌های برند شما تنظیم و روی سایت راه‌اندازی می‌شود.")}
                </p>
                <div className="lb-free__actions">
                  <BuyMessageButton product={ct.l(PRODUCT_SLUG)} productName={ct.l(PRODUCT_NAME_FA)} from="offer" />
                </div>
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
        <section className="lb-sec" aria-labelledby="bl-faq-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-faq">
              <div className="lb-head" style={{ marginBottom: 0 }}>
                <h2 className="lb-h2" id="bl-faq-title">
                  {ct("سؤال‌های رایج")}
                </h2>
                <p className="lb-lead">{ct("سؤال دیگری داری؟ پیام بده.")}</p>
                <div style={{ marginTop: '1.25rem' }}>
                  <BuyMessageButton product={ct.l(PRODUCT_SLUG)} productName={ct.l(PRODUCT_NAME_FA)} from="faq" variant="ghost" label={ct("پیام بده")} />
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
          intro={ct("این ویجت همراه طراحی وبسایت تحویل می‌شود. اطلاعات تماست را بگذار؛ شرایط و هزینه را برایت می‌فرستیم.")}
        />
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
