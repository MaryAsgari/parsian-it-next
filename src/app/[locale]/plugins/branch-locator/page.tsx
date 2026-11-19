import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Building2, Check, ChevronDown, Clock, Filter, LayoutList, LocateFixed, Map, Navigation, Type } from 'lucide-react';
import { type Locale } from '@/lib/i18n';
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
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'ویجت نقشه شعب با لیست شعبه‌ها کنار نقشه' }],
    },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
  };
}

function jsonLd() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: PRODUCT_NAME_FA,
      alternateName: PRODUCT_NAME,
      serviceType: 'طراحی وبسایت با ویجت نقشه شعب',
      url: CANONICAL,
      inLanguage: 'fa',
      description: DESCRIPTION,
      provider: { '@type': 'Organization', name: 'Parsian IT', url: SITE_URL },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'پارسیان آی‌تی', item: `${SITE_URL}/fa/` },
        { '@type': 'ListItem', position: 2, name: PRODUCT_NAME_FA, item: CANONICAL },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];
}

export default async function BranchLocatorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  if (loc !== 'fa') notFound();
  const locale = loc as Locale;
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="lb" dir="rtl" lang="fa">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
        <LandingTracker product={PRODUCT_SLUG} />

        {/* Hero: the message, then the widget at work */}
        <section className="lb-hero lb-bl__hero" aria-labelledby="bl-hero-title">
          <div className="lb-wrap">
            <div className="lb-bl__intro">
              <span className="lb-pill">
                <span className="lb-dot" aria-hidden />
                ویجت همراه طراحی وبسایت
              </span>
              <h1 className="lb-hero__title" id="bl-hero-title">
                مشتری، نزدیک‌ترین شعبه را با یک نگاه پیدا کند
              </h1>
              <p className="lb-hero__sub">
                برای کسب‌وکارهایی که چند شعبه دارند: نزدیک‌ترین شعبه کجاست، همین حالا باز است یا نه، و چطور می‌شود به آن رسید. همه روی یک نقشهٔ زنده، کنار لیست شعبه‌ها.
              </p>
              <div className="lb-hero__actions">
                <BuyMessageButton product={PRODUCT_SLUG} productName={PRODUCT_NAME_FA} from="hero" />
                <a href="#features" className="lb-btn lb-btn--ghost">
                  امکانات
                </a>
              </div>
              <ul className="lb-hero__facts">
                <li>
                  <Check size={16} aria-hidden /> فارسی و راست‌چین
                </li>
                <li>
                  <Check size={16} aria-hidden /> نقشهٔ بدون کلید یا نشان و گوگل‌مپ
                </li>
                <li>
                  <Check size={16} aria-hidden /> ابزارک المنتور
                </li>
              </ul>
            </div>
          </div>
          <div className="lb-wrap lb-bl__stage">
            <figure className="lb-bl__frame">
              <LoopVideo {...DEMO_VIDEO} label="ویدیوی ویجت نقشه شعب: انتخاب شعبه، نزدیک من و مسیر" product={PRODUCT_SLUG} />
              <figcaption className="lb-gr__note">ضبط‌شده از خود ویجت با شعبه‌های نمونه.</figcaption>
            </figure>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="lb-sec" aria-labelledby="bl-feat-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="bl-feat-title">
                امکانات
              </h2>
              <p className="lb-lead">همهٔ این موارد در نسخهٔ فعلی ویجت وجود دارد.</p>
            </div>
            <ul className="lb-features">
              {FEATURES.map((f) => {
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
                  همراه طراحی وبسایت شما
                </h2>
                <p className="lb-lead">
                  نقشه شعب به‌صورت فایل دانلودی فروخته نمی‌شود. همراه پروژهٔ طراحی وبسایت، با شعبه‌ها، ساعات کاری و رنگ‌های برند شما تنظیم و روی سایت راه‌اندازی می‌شود.
                </p>
                <div className="lb-free__actions">
                  <BuyMessageButton product={PRODUCT_SLUG} productName={PRODUCT_NAME_FA} from="offer" />
                </div>
                <p className="lb-free__meta">شرایط و هزینه را بعد از پیامتان، متناسب با پروژه می‌گوییم.</p>
              </div>
              <div className="lb-tryon__req">
                <h3>مناسب برای</h3>
                <ul>
                  {FIT.map((r) => (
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
                  سؤال‌های رایج
                </h2>
                <p className="lb-lead">سؤال دیگری داری؟ پیام بده.</p>
                <div style={{ marginTop: '1.25rem' }}>
                  <BuyMessageButton product={PRODUCT_SLUG} productName={PRODUCT_NAME_FA} from="faq" variant="ghost" label="پیام بده" />
                </div>
              </div>
              <div className="lb-faq__list">
                {FAQ.map((item, i) => (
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
          slug={PRODUCT_SLUG}
          title={`خرید ${PRODUCT_NAME_FA}`}
          intro="این ویجت همراه طراحی وبسایت تحویل می‌شود. اطلاعات تماست را بگذار؛ شرایط و هزینه را برایت می‌فرستیم."
        />
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
