import { ct, languageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Check, ChevronDown, Eye, Film, Filter, Keyboard, LayoutGrid, RotateCw, SlidersHorizontal, Zap } from 'lucide-react';
import { locales, type Locale } from '@/lib/i18n';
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
import { seoTitle } from '@/lib/seo-pages';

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

const faDigits = (s: string) => ct.digits(s);

/** Re-rendered hourly so the launch offer and checkout switch follow the server's settings. */
export const revalidate = 3600;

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
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: ct('رگال لباس سه‌بعدی با شش لباس نمونه') }],
    },
    twitter: { card: 'summary_large_image', title: ct.l(TITLE), description: ct.l(DESCRIPTION), images: [OG_IMAGE] },
  };
}

function jsonLd() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: ct.l(PRODUCT_NAME),
      alternateName: ct.l(PRODUCT_NAME_FA),
      softwareVersion: PLUGIN_VERSION,
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'WordPress plugin',
      operatingSystem: 'WordPress',
      url: ct(CANONICAL),
      inLanguage: ct.lang,
      description: ct.l(DESCRIPTION),
      downloadUrl: `${SITE_URL}${ct.l(PLUGIN_FILE)}`,
      license: 'https://www.gnu.org/licenses/gpl-2.0.html',
      publisher: { '@type': 'Organization', name: 'Parsian IT', url: SITE_URL },
      offers: ldOffers(ct.l(PRODUCT_NAME), getLabsPricing('virtual-clothing-rack')),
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

export default async function GarmentRackPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  setContentLocale(loc);
  const locale = loc as Locale;
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);
  const version = faDigits(PLUGIN_VERSION);
  const sizeKb = faDigits(String(PLUGIN_FILE_SIZE_KB));

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="lb" dir={ct.dir} lang={ct.lang}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
        <LandingTracker product={ct.l(PRODUCT_SLUG)} />

        {/* Hero: copy, then the live rack as the page's centrepiece */}
        <section className="lb-hero lb-gr__hero" aria-labelledby="gr-hero-title">
          <div className="lb-wrap">
            <div className="lb-gr__intro">
              <span className="lb-pill">
                <span className="lb-dot" aria-hidden />
                {ct("افزونهٔ رایگان وردپرس")}
              </span>
              <h1 className="lb-hero__title" id="gr-hero-title">
                {ct("ویترین فروشگاهت را روی رگال ببر")}
              </h1>
              <p className="lb-hero__sub">
                {ct("لباس‌ها مثل یک بوتیک واقعی روی رگال آویزان می‌شوند؛ با بردن نشانگر می‌چرخند و با کلیک، نمای روبه‌رو، پشت و قیمت باز می‌شود. همین پایین امتحانش کن.")}
              </p>
              <div className="lb-hero__actions">
                <DownloadPluginButton href={ct.l(PLUGIN_FILE)} label={ct("دانلود رایگان افزونه")} from="hero" product={ct.l(PRODUCT_SLUG)} />
                <a href="#pricing" className="lb-btn lb-btn--ghost">
                  {ct("قیمت‌ها و نصب")}
                </a>
              </div>
              <ul className="lb-hero__facts">
                <li>
                  <Check size={16} aria-hidden />{ct(" برای ووکامرس")}
                </li>
                <li>
                  <Check size={16} aria-hidden />{ct(" شورت‌کد و ابزارک المنتور")}
                </li>
                <li>
                  <Check size={16} aria-hidden />{ct(" بدون ثبت‌نام")}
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
                {ct("ویدیوی دمو")}
              </h2>
              <p className="lb-lead">{ct("چرخش لباس‌ها، باز شدن جزئیات، نماهای مختلف و رفتن به لباس بعدی، در کمتر از یک دقیقه.")}</p>
            </div>
            <div className="lb-tryon__video-wrap">
              <DemoVideo {...ct.l(DEMO_VIDEO)} label={ct("ویدیوی دموی رگال لباس سه‌بعدی پارسیان")} product={ct.l(PRODUCT_SLUG)} />
            </div>
            <p className="lb-gr__note">{ct("ضبط‌شده از همین دموی زنده با لباس‌های نمونه.")}</p>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="lb-sec" aria-labelledby="gr-how-title">
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="gr-how-title">
                {ct("چطور کار می‌کند")}
              </h2>
              <p className="lb-lead">{ct("تجربهٔ مشتری، و چهار قدم برای راه‌اندازی.")}</p>
            </div>
            <div className="lb-tryon__cols">
              <div className="lb-tryon__col">
                <h3>{ct("برای مشتری")}</h3>
                <ol className="lb-steps lb-steps--with">
                  {ct.l(STEPS_SHOPPER).map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </div>
              <div className="lb-tryon__col">
                <h3>{ct("برای مدیر فروشگاه")}</h3>
                <ol className="lb-steps">
                  {ct.l(STEPS_OWNER).map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
                <p className="lb-gr__code-label">{ct("نمونهٔ شورت‌کد")}</p>
                <code className="lb-gr__code" dir="ltr">
                  {ct.l(SHORTCODE_EXAMPLE)}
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
                {ct("چه چیزهایی در افزونه هست")}
              </h2>
              <p className="lb-lead">{ct("همهٔ موارد زیر در نسخهٔ ")}{version}{ct(" وجود دارد.")}</p>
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

        {/* Free download */}
        <section id="download" className="lb-sec" aria-labelledby="gr-free-title">
          <div className="lb-wrap">
            <div className="lb-free">
              <div>
                <h2 className="lb-h2" id="gr-free-title">
                  {ct("دانلود رایگان")}
                </h2>
                <p className="lb-lead">{ct("افزونهٔ آمادهٔ نصب، با مجوز GPL.")}</p>
                <div className="lb-free__actions">
                  <DownloadPluginButton href={ct.l(PLUGIN_FILE)} label={ct.t("افزونه، نسخهٔ ${version}", [version])} from="download" product={ct.l(PRODUCT_SLUG)} />
                </div>
                <p className="lb-free__meta">{ct("فایل ZIP، ")}{sizeKb}{ct(" کیلوبایت، بدون ثبت‌نام. نصب از «افزونه‌ها ← افزودن ← بارگذاری افزونه».")}</p>
              </div>
              <div className="lb-tryon__req">
                <h3>{ct("پیش‌نیازها")}</h3>
                <ul>
                  {ct.l(REQUIREMENTS).map((r) => (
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
                {ct("قیمت‌ها")}
              </h2>
              <p className="lb-lead">{ct("نسخهٔ رایگان را خودت نصب کن، یا راه‌اندازی و پشتیبانی را به ما بسپار.")}</p>
            </div>
            <LabsPricingSection
              product={ct.l(PRODUCT_SLUG)}
              productName={ct("رگال لباس سه‌بعدی")}
              pricing={getLabsPricing('virtual-clothing-rack')}
              free={{
                fullPluginVersion: version,
                tagline: ct('افزونهٔ آماده برای نصب و آزمایش توسط خودت.'),
                highlights: [ct.t("افزونهٔ نسخهٔ ${version}", [version]), ct('نصب و تنظیم با خودت'), ct('بدون پشتیبانی')],
                action: <DownloadPluginButton href={ct.l(PLUGIN_FILE)} label={ct("دانلود رایگان")} variant="ghost" from="pricing" product={ct.l(PRODUCT_SLUG)} block />,
              }}
              basic={[]}
              pro={[ct('همهٔ امکانات نسخهٔ پایه')]}
            />
          </div>
        </section>

        {/* FAQ */}
        <section className="lb-sec" aria-labelledby="gr-faq-title">
          <div className="lb-wrap">
            <div className="lb-faq">
              <div className="lb-head" style={{ marginBottom: 0 }}>
                <h2 className="lb-h2" id="gr-faq-title">
                  {ct("سؤال‌های رایج")}
                </h2>
                <p className="lb-lead">{ct("برای نصب، آماده‌سازی عکس‌ها یا شخصی‌سازی روی فروشگاهت، درخواستت را بفرست.")}</p>
                <div style={{ marginTop: '1.25rem' }}>
                  <SetupRequestButton label={ct("خرید نصب و راه‌اندازی")} />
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

      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
