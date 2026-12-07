import { ct, languageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Check, ChevronDown, Droplets, FlaskConical, Layers, Palette, ScanFace, Sparkles, ArrowUpLeft } from 'lucide-react';
import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import {
  DEMO_PATH,
  DEMO_VIDEO,
  EDITIONS,
  FAQ,
  FEATURES,
  PRODUCT_NAME,
  PRODUCT_NAME_FA,
  PRODUCT_PATH,
  PRODUCT_SLUG,
  type HairIcon,
} from '@/config/products/hair-color';
import LandingTracker from '@/components/labs/shoppable-reels/LandingTracker';
import CustomInquiryForm from '@/components/labs/shoppable-reels/CustomInquiryForm';
import BuyMessageButton from '@/components/labs/branch-locator/BuyMessageButton';
import EditionCards from '@/components/labs/EditionCards';
import LoopVideo from '@/components/labs/branch-locator/LoopVideo';
import '@/components/labs/labs.css';
import { seoTitle } from '@/lib/seo-pages';

const SITE_URL = 'https://parsianitco.com';
const CANONICAL = `${SITE_URL}${PRODUCT_PATH}`;
const TITLE = 'امتحان مجازی رنگ مو | رنگ، الگو و فرمول آرایشگر روی عکس مشتری';
const DESCRIPTION =
  'ویجت امتحان مجازی رنگ مو برای سالن، برند رنگ مو و فروشگاه آرایشی: تشخیص مو تار به تار، ده الگوی رنگ، فرمول با اکسیدان و دکلره و تشخیص زیرسازی. عکس از گوشی مشتری خارج نمی‌شود. نسخهٔ پایه و حرفه‌ای.';
const OG_IMAGE = `${SITE_URL}/labs/hair-color/og.png`;

const ICONS: Record<HairIcon, typeof Palette> = {
  strand: ScanFace,
  patterns: Layers,
  formula: FlaskConical,
  base: Droplets,
  natural: Sparkles,
  brand: Palette,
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
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: ct('دموی امتحان مجازی رنگ مو با پالت رنگ‌ها') }],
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

export default async function HairColorPage({ params }: { params: Promise<{ locale: string }> }) {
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
        <section className="lb-hero lb-bl__hero" aria-labelledby="hc-hero-title">
          <div className="lb-wrap">
            <div className="lb-bl__intro">
              <span className="lb-pill">
                <span className="lb-dot" aria-hidden />
                {ct("ویجت امتحان مجازی رنگ مو")}
              </span>
              <h1 className="lb-hero__title" id="hc-hero-title">
                {ct("رنگ موی بعدی را قبل از سالن ببینند")}
              </h1>
              <p className="lb-hero__sub">
                {ct("مشتری عکسش را می‌گذارد، مو تار به تار تشخیص داده می‌شود و رنگ، الگو و فرمول آرایشگر را همان‌جا امتحان می‌کند. برای سالن، برند رنگ مو و فروشگاه آرایشی.")}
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
                  <Check size={16} aria-hidden />{ct(" فارسی و انگلیسی")}
                </li>
                <li>
                  <Check size={16} aria-hidden />{ct(" وردپرس، المنتور و Next.js")}
                </li>
              </ul>
            </div>
          </div>
          <div className="lb-wrap lb-bl__stage">
            <figure className="lb-bl__frame">
              <LoopVideo {...ct.l(DEMO_VIDEO)} label={ct("ویدیوی ویجت امتحان رنگ مو: رنگ‌های آماده، قبل و بعد، الگوها و فرمول آرایشگر")} product={ct.l(PRODUCT_SLUG)} />
              <figcaption className="lb-gr__note">
                {ct("ضبط‌شده از خود ویجت با عکس نمونهٔ ساخته‌شده با هوش مصنوعی.")}{' '}
                <a href={ct.l(DEMO_PATH)} target="_blank" rel="noopener">
                  {ct("دموی زنده را روی عکس خودتان امتحان کنید")}
                </a>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="lb-sec" aria-labelledby="hc-feat-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="hc-feat-title">
                {ct("آنچه این ویجت انجام می‌دهد")}
              </h2>
              <p className="lb-lead">{ct("همهٔ این موارد را می‌توانید همین حالا در دموی زنده امتحان کنید.")}</p>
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

        {/* Editions */}
        <section id="pricing" className="lb-sec lb-pricing" aria-labelledby="hc-ed-title">
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="hc-ed-title">
                {ct("دو نسخه")}
              </h2>
              <p className="lb-lead">{ct("نسخهٔ پایه برای فروشگاه، نسخهٔ حرفه‌ای برای سالن و برند رنگ مو. نصب و هماهنگی با رنگ‌ها و کدهای برند شما را هم انجام می‌دهیم.")}</p>
            </div>
            <EditionCards product={ct.l(PRODUCT_SLUG)} productName={ct.l(PRODUCT_NAME_FA)} editions={ct.l(EDITIONS)} />
          </div>
        </section>

        {/* FAQ */}
        <section className="lb-sec" aria-labelledby="hc-faq-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-faq">
              <div className="lb-head" style={{ marginBottom: 0 }}>
                <h2 className="lb-h2" id="hc-faq-title">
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
          intro={ct("اطلاعات تماست را بگذار و بنویس کدام نسخه را می‌خواهی و سایتت با چه چیزی ساخته شده؛ قیمت، نصب و تحویل را برایت می‌فرستیم.")}
        />
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
