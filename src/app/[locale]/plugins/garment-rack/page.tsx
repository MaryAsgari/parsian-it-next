import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Check, ChevronDown, Eye, Film, Filter, Keyboard, LayoutGrid, RotateCw, SlidersHorizontal, Zap } from 'lucide-react';
import { type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import {
  FAQ,
  FEATURES,
  PLUGIN_FILE,
  PLUGIN_FILE_SIZE_KB,
  PLUGIN_VERSION,
  DEMO_VIDEO,
  PRODUCT_NAME,
  PRODUCT_NAME_FA,
  PRODUCT_PATH,
  PRODUCT_SLUG,
  REQUIREMENTS,
  SHORTCODE_EXAMPLE,
  STEPS_OWNER,
  STEPS_SHOPPER,
  type RackIcon,
} from '@/config/products/garment-rack';
import LandingTracker from '@/components/labs/shoppable-reels/LandingTracker';
import { DemoVideo, DownloadPluginButton, SetupRequestButton } from '@/components/labs/ai-try-on/TryOnActions';
import GarmentRackDemo from '@/components/labs/garment-rack/GarmentRackDemo';
import LabsPricingSection from '@/components/labs/LabsPricingSection';
import { getLabsPricing, ldOffers } from '@/config/products/pricing';
import '@/components/labs/labs.css';

const SITE_URL = 'https://parsianitco.com';
const CANONICAL = `${SITE_URL}${PRODUCT_PATH}`;
const TITLE = 'رگال لباس سه‌بعدی برای ووکامرس | افزونهٔ رایگان';
const DESCRIPTION =
  'افزونهٔ رایگان وردپرس که محصولات فروشگاه لباس را روی یک رگال سه‌بعدی آویزان می‌کند: با هاور می‌چرخند و با کلیک نمای روبه‌رو، پشت، جزئیات و قیمت باز می‌شود. دموی زنده را همین‌جا امتحان کن.';
const OG_IMAGE = `${SITE_URL}/og/garment-rack.png`;

const ICONS: Record<RackIcon, typeof Eye> = {
  rotate: RotateCw,
  eye: Eye,
  film: Film,
  layout: LayoutGrid,
  sliders: SlidersHorizontal,
  keyboard: Keyboard,
  zap: Zap,
  filter: Filter,
};

const faDigits = (s: string) => s.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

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
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'رگال لباس سه‌بعدی با شش لباس نمونه' }],
    },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
  };
}

function jsonLd() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: PRODUCT_NAME,
      alternateName: PRODUCT_NAME_FA,
      softwareVersion: PLUGIN_VERSION,
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'WordPress plugin',
      operatingSystem: 'WordPress',
      url: CANONICAL,
      inLanguage: 'fa',
      description: DESCRIPTION,
      downloadUrl: `${SITE_URL}${PLUGIN_FILE}`,
      license: 'https://www.gnu.org/licenses/gpl-2.0.html',
      publisher: { '@type': 'Organization', name: 'Parsian IT', url: SITE_URL },
      offers: ldOffers(PRODUCT_NAME, getLabsPricing('virtual-clothing-rack')),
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

export default async function GarmentRackPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  if (loc !== 'fa') notFound();
  const locale = loc as Locale;
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);
  const version = faDigits(PLUGIN_VERSION);
  const sizeKb = faDigits(String(PLUGIN_FILE_SIZE_KB));

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="lb" dir="rtl" lang="fa">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
        <LandingTracker product={PRODUCT_SLUG} />

        {/* Hero: copy, then the live rack as the page's centrepiece */}
        <section className="lb-hero lb-gr__hero" aria-labelledby="gr-hero-title">
          <div className="lb-wrap">
            <div className="lb-gr__intro">
              <span className="lb-pill">
                <span className="lb-dot" aria-hidden />
                افزونهٔ رایگان وردپرس
              </span>
              <h1 className="lb-hero__title" id="gr-hero-title">
                ویترین فروشگاهت را روی رگال ببر
              </h1>
              <p className="lb-hero__sub">
                لباس‌ها مثل یک بوتیک واقعی روی رگال آویزان می‌شوند؛ با بردن نشانگر می‌چرخند و با کلیک، نمای روبه‌رو، پشت و قیمت باز می‌شود. همین پایین امتحانش کن.
              </p>
              <div className="lb-hero__actions">
                <DownloadPluginButton href={PLUGIN_FILE} label="دانلود رایگان افزونه" from="hero" product={PRODUCT_SLUG} />
                <a href="#pricing" className="lb-btn lb-btn--ghost">
                  قیمت‌ها و نصب
                </a>
              </div>
              <ul className="lb-hero__facts">
                <li>
                  <Check size={16} aria-hidden /> برای ووکامرس
                </li>
                <li>
                  <Check size={16} aria-hidden /> شورت‌کد و ابزارک المنتور
                </li>
                <li>
                  <Check size={16} aria-hidden /> بدون ثبت‌نام
                </li>
              </ul>
            </div>
          </div>
          <div id="demo" className="lb-wrap lb-gr__demo">
            <GarmentRackDemo />
          </div>
        </section>

        {/* Demo video */}
        <section id="video" className="lb-sec lb-sec--tight" aria-labelledby="gr-video-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-head lb-head--center">
              <h2 className="lb-h2" id="gr-video-title">
                ویدیوی دمو
              </h2>
              <p className="lb-lead">چرخش لباس‌ها، باز شدن جزئیات، نماهای مختلف و رفتن به لباس بعدی، در کمتر از یک دقیقه.</p>
            </div>
            <div className="lb-tryon__video-wrap">
              <DemoVideo {...DEMO_VIDEO} label="ویدیوی دموی رگال لباس سه‌بعدی پارسیان" product={PRODUCT_SLUG} />
            </div>
            <p className="lb-gr__note">ضبط‌شده از همین دموی زنده با لباس‌های نمونه.</p>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="lb-sec" aria-labelledby="gr-how-title">
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="gr-how-title">
                چطور کار می‌کند
              </h2>
              <p className="lb-lead">تجربهٔ مشتری، و چهار قدم برای راه‌اندازی.</p>
            </div>
            <div className="lb-tryon__cols">
              <div className="lb-tryon__col">
                <h3>برای مشتری</h3>
                <ol className="lb-steps lb-steps--with">
                  {STEPS_SHOPPER.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </div>
              <div className="lb-tryon__col">
                <h3>برای مدیر فروشگاه</h3>
                <ol className="lb-steps">
                  {STEPS_OWNER.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
                <p className="lb-gr__code-label">نمونهٔ شورت‌کد</p>
                <code className="lb-gr__code" dir="ltr">
                  {SHORTCODE_EXAMPLE}
                </code>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="lb-sec" aria-labelledby="gr-feat-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="gr-feat-title">
                چه چیزهایی در افزونه هست
              </h2>
              <p className="lb-lead">همهٔ موارد زیر در نسخهٔ {version} وجود دارد.</p>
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

        {/* Free download */}
        <section id="download" className="lb-sec" aria-labelledby="gr-free-title">
          <div className="lb-wrap">
            <div className="lb-free">
              <div>
                <h2 className="lb-h2" id="gr-free-title">
                  دانلود رایگان
                </h2>
                <p className="lb-lead">افزونهٔ آمادهٔ نصب، با مجوز GPL.</p>
                <div className="lb-free__actions">
                  <DownloadPluginButton href={PLUGIN_FILE} label={`افزونه، نسخهٔ ${version}`} from="download" product={PRODUCT_SLUG} />
                </div>
                <p className="lb-free__meta">فایل ZIP، {sizeKb} کیلوبایت، بدون ثبت‌نام. نصب از «افزونه‌ها ← افزودن ← بارگذاری افزونه».</p>
              </div>
              <div className="lb-tryon__req">
                <h3>پیش‌نیازها</h3>
                <ul>
                  {REQUIREMENTS.map((r) => (
                    <li key={r}>
                      <Check size={16} aria-hidden /> {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing (Parsian-IT-Pricing.xlsx) */}
        <section id="pricing" className="lb-sec" aria-labelledby="gr-price-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-head lb-head--center">
              <h2 className="lb-h2" id="gr-price-title">
                قیمت‌ها
              </h2>
              <p className="lb-lead">نسخهٔ رایگان را خودت نصب کن، یا راه‌اندازی و پشتیبانی را به ما بسپار.</p>
            </div>
            <LabsPricingSection
              product={PRODUCT_SLUG}
              productName="رگال لباس سه‌بعدی"
              pricing={getLabsPricing('virtual-clothing-rack')}
              free={{
                fullPluginVersion: version,
                tagline: 'افزونهٔ آماده برای نصب و آزمایش توسط خودت.',
                highlights: [`افزونهٔ نسخهٔ ${version}`, 'نصب و تنظیم با خودت', 'بدون پشتیبانی'],
                action: <DownloadPluginButton href={PLUGIN_FILE} label="دانلود رایگان" variant="ghost" from="pricing" product={PRODUCT_SLUG} block />,
              }}
              basic={[]}
              pro={['همهٔ امکانات نسخهٔ پایه']}
            />
          </div>
        </section>

        {/* FAQ */}
        <section className="lb-sec" aria-labelledby="gr-faq-title">
          <div className="lb-wrap">
            <div className="lb-faq">
              <div className="lb-head" style={{ marginBottom: 0 }}>
                <h2 className="lb-h2" id="gr-faq-title">
                  سؤال‌های رایج
                </h2>
                <p className="lb-lead">برای نصب، آماده‌سازی عکس‌ها یا شخصی‌سازی روی فروشگاهت، درخواستت را بفرست.</p>
                <div style={{ marginTop: '1.25rem' }}>
                  <SetupRequestButton label="خرید نصب و راه‌اندازی" />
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

      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
