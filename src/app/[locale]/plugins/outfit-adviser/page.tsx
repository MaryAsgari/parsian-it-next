import { ct, languageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BarChart3, Camera, Check, ChevronDown, Minus, Palette, ShieldCheck, Shirt, ShoppingCart, Sparkles, Store } from 'lucide-react';
import { type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import {
  COMPARISON,
  DEMO_VIDEO,
  FAQ,
  FEATURES,
  FREE_FILE,
  FREE_FILE_SIZE_KB,
  INTRO,
  PLUGIN_VERSION,
  PRODUCT_NAME,
  PRODUCT_NAME_FA,
  PRODUCT_PATH,
  PRODUCT_SLUG,
  REQUIREMENTS,
  STEPS_OWNER,
  STEPS_SHOPPER,
  getEditions,
  type AdviserIcon,
} from '@/config/products/outfit-adviser';
import LandingTracker from '@/components/labs/shoppable-reels/LandingTracker';
import { DemoVideo, DownloadPluginButton, SetupRequestButton } from '@/components/labs/ai-try-on/TryOnActions';
import LabsPricingSection from '@/components/labs/LabsPricingSection';
import { getLabsPricing, ldOffers } from '@/config/products/pricing';
import '@/components/labs/labs.css';
import { seoTitle } from '@/lib/seo-pages';


const SITE_URL = 'https://parsianitco.com';
const CANONICAL = `${SITE_URL}${PRODUCT_PATH}`;
const TITLE = 'افزونه مشاور هوشمند استایل ووکامرس | ست لباس با هوش مصنوعی';
const DESCRIPTION =
  'افزونه وردپرس برای پیشنهاد ست از محصولات واقعی فروشگاه، افزودن به سبد با یک کلیک، پرو مجازی و داشبورد آمار. نسخه رایگان، Basic و Pro.';
const OG_IMAGE = `${SITE_URL}/og/outfit-adviser.png`;

const ICONS: Record<AdviserIcon, typeof Sparkles> = {
  sparkles: Sparkles,
  store: Store,
  cart: ShoppingCart,
  camera: Camera,
  shirt: Shirt,
  chart: BarChart3,
  shield: ShieldCheck,
  palette: Palette,
};

const faDigits = (s: string) => ct.digits(s);

/** Re-rendered hourly so the launch offer and checkout switch follow the server's settings. */
export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  setContentLocale(locale);
  return {
    title: { absolute: seoTitle(ct.l(TITLE)) },
    description: ct.l(DESCRIPTION),
    keywords: [ct('افزونه ووکامرس'), ct('مشاور استایل'), ct('هوش مصنوعی فروشگاه لباس'), ct('پرو مجازی')],
    alternates: { canonical: ct(CANONICAL), languages: languageAlternates(PRODUCT_PATH) },
    openGraph: {
      type: 'website',
      url: ct(CANONICAL),
      siteName: 'Parsian IT',
      locale: ct.og,
      title: ct.l(TITLE),
      description: ct.l(DESCRIPTION),
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: ct('مشاور هوشمند استایل: ست‌های پیشنهادی از محصولات فروشگاه') }],
      videos: [{ url: `${SITE_URL}${ct.l(DEMO_VIDEO).src}`, width: ct.l(DEMO_VIDEO).width, height: ct.l(DEMO_VIDEO).height, type: 'video/mp4' }],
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
      downloadUrl: `${SITE_URL}${ct.l(FREE_FILE)}`,
      publisher: { '@type': 'Organization', name: 'Parsian IT', url: SITE_URL },
      offers: ldOffers(ct.l(PRODUCT_NAME), getLabsPricing('ai-outfit-advisor')),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: ct('دموی مشاور هوشمند استایل پارسیان'),
      description: ct('انتخاب سلیقه، ست پیشنهادی از محصولات فروشگاه، افزودن به سبد و پرو مجازی (با محصولات و پاسخ نمونه).'),
      thumbnailUrl: `${SITE_URL}${ct.l(DEMO_VIDEO).poster}`,
      contentUrl: `${SITE_URL}${ct.l(DEMO_VIDEO).src}`,
      uploadDate: '2026-10-24T00:00:00+03:30',
      duration: 'PT1M1S',
      inLanguage: ct.lang,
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

function Cell({ value }: { value: boolean | string }) {
  if (value === true)
    return (
      <span className="lb-yes">
        <Check size={18} aria-hidden />
        <span className="lb-hp">{ct("دارد")}</span>
      </span>
    );
  if (value === false)
    return (
      <span className="lb-no">
        <Minus size={18} aria-hidden />
        <span className="lb-hp">{ct("ندارد")}</span>
      </span>
    );
  return <span className="lb-cell-text">{value}</span>;
}

export default async function OutfitAdviserPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  setContentLocale(loc);
  const locale = loc as Locale;
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);
  const editions = ct.l(getEditions());
  const version = faDigits(PLUGIN_VERSION);
  const sizeKb = faDigits(String(FREE_FILE_SIZE_KB));

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="lb" dir={ct.dir} lang={ct.lang}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
        <LandingTracker product={ct.l(PRODUCT_SLUG)} />

        <section className="lb-hero lb-gr__hero" aria-labelledby="oa-hero-title">
          <div className="lb-wrap">
            <div className="lb-gr__intro">
              <span className="lb-pill">
                <span className="lb-dot" aria-hidden />
                {ct("افزونهٔ وردپرس · رایگان، Basic و Pro")}
              </span>
              <h1 className="lb-hero__title" id="oa-hero-title">
                {ct("مشاور استایل فروشگاهت، با هوش مصنوعی")}
              </h1>
              <p className="lb-hero__sub">
                {ct("مشتری شما بپرسد «این را با چه بپوشم؟»، و سایتتان از بین محصولات واقعی فروشگاه، ست کامل پیشنهاد بدهد و با یک کلیک به سبد خرید اضافه کند.")}
              </p>
              <div className="lb-hero__actions">
                <DownloadPluginButton href={ct.l(FREE_FILE)} label={ct("دانلود نسخهٔ رایگان")} from="hero" product={ct.l(PRODUCT_SLUG)} />
                <a href="#pricing" className="lb-btn lb-btn--ghost">
                  {ct("مقایسهٔ نسخه‌ها")}
                </a>
              </div>
              <ul className="lb-hero__facts">
                <li>
                  <Check size={16} aria-hidden />{ct(" فقط از محصولات خود فروشگاه")}
                </li>
                <li>
                  <Check size={16} aria-hidden />{ct(" Gemini، OpenAI، Claude، OpenRouter")}
                </li>
                <li>
                  <Check size={16} aria-hidden />{ct(" ویجت المنتور و شورت‌کد")}
                </li>
              </ul>
            </div>
          </div>
          <div id="demo" className="lb-wrap lb-gr__demo">
            <div className="lb-tryon__video-wrap">
              <DemoVideo {...ct.l(DEMO_VIDEO)} label={ct("ویدیوی دموی مشاور هوشمند استایل پارسیان")} product={ct.l(PRODUCT_SLUG)} />
            </div>
            <p className="lb-gr__note">{ct("دمو با محصولات و پاسخ نمونه ساخته شده؛ رابط همان رابط واقعی افزونه است.")}</p>
          </div>
        </section>

        <section id="how" className="lb-sec" aria-labelledby="oa-how-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="oa-how-title">
                {ct("چطور کار می‌کند")}
              </h2>
              <p className="lb-lead">{ct.l(INTRO)}</p>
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
              </div>
            </div>
          </div>
        </section>

        <section className="lb-sec" aria-labelledby="oa-feat-title">
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="oa-feat-title">
                {ct("چه چیزهایی در افزونه هست")}
              </h2>
              <p className="lb-lead">{ct("نسخهٔ ")}{version}{ct(". قابلیت‌هایی که برچسب نسخه دارند فقط در همان نسخه و بالاتر هستند.")}</p>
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
                        {f.edition && <span className={`lb-ed${f.edition === 'Pro' ? ' lb-ed--pro' : ''}`}>{f.edition}</span>}
                      </h3>
                      <p>{f.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section id="pricing" className="lb-sec lb-pricing" aria-labelledby="oa-ed-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-head lb-head--center">
              <h2 className="lb-h2" id="oa-ed-title">
                {ct("نسخه‌ای که به فروشگاهت می‌خورد")}
              </h2>
              <p className="lb-lead">
                {ct("با رایگان شروع کن. ارتقا یعنی نصب فایل نسخهٔ جدید روی همان افزونه؛ تنظیمات حفظ می‌شوند.")}
              </p>
            </div>
            <LabsPricingSection
              product={ct.l(PRODUCT_SLUG)}
              productName={ct.l(PRODUCT_NAME_FA)}
              pricing={getLabsPricing('ai-outfit-advisor')}
              recommended="basic"
              taglines={{ basic: editions[1].tagline, pro: editions[2].tagline }}
              exceptions={ct("هزینهٔ API هوش مصنوعی، و در Pro هزینهٔ سرویس پرو مجازی، جداست و با کلید خود فروشگاه پرداخت می‌شود؛ تصاویر و دادهٔ محصولات با فروشگاه است.")}
              free={{
                tagline: editions[0].tagline,
                highlights: [...editions[0].highlights, ct('نصب و تنظیم با خودت، بدون پشتیبانی')],
                action: <DownloadPluginButton href={ct.l(FREE_FILE)} label={ct("دانلود رایگان")} variant="ghost" from="editions" product={ct.l(PRODUCT_SLUG)} block />,
              }}
              basic={editions[1].highlights}
              pro={editions[2].highlights}
            />
            <div className="lb-table-wrap" data-lenis-prevent role="region" aria-label={ct("جدول مقایسهٔ نسخه‌ها")} tabIndex={0}>
              <table className="lb-table">
                <caption>{ct("مقایسهٔ کامل نسخه‌ها")}</caption>
                <thead>
                  <tr>
                    <th scope="col">{ct("قابلیت")}</th>
                    <th scope="col">{ct("رایگان")}</th>
                    <th scope="col" className="lb-col-rec">
                      Basic
                    </th>
                    <th scope="col">Pro</th>
                  </tr>
                </thead>
                <tbody>
                  {ct.l(COMPARISON).map((r) => (
                    <tr key={r.label}>
                      <th scope="row">{r.label}</th>
                      <td>
                        <Cell value={r.free} />
                      </td>
                      <td className="lb-col-rec">
                        <Cell value={r.basic} />
                      </td>
                      <td>
                        <Cell value={r.pro} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="download" className="lb-sec" aria-labelledby="oa-free-title">
          <div className="lb-wrap">
            <div className="lb-free">
              <div>
                <h2 className="lb-h2" id="oa-free-title">
                  {ct("نسخهٔ رایگان را امتحان کن")}
                </h2>
                <p className="lb-lead">{ct("مشاوره با کلید API خودت و پیشنهاد از ۲۵ محصول پرفروش فروشگاه، بدون ثبت‌نام.")}</p>
                <div className="lb-free__actions">
                  <DownloadPluginButton href={ct.l(FREE_FILE)} label={ct.t("نسخهٔ رایگان ${version}", [version])} from="download" product={ct.l(PRODUCT_SLUG)} />
                </div>
                <p className="lb-free__meta">{ct("فایل ZIP، ")}{sizeKb}{ct(" کیلوبایت. نصب از «افزونه‌ها ← افزودن ← بارگذاری افزونه».")}</p>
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

        <section className="lb-sec" aria-labelledby="oa-faq-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-faq">
              <div className="lb-head" style={{ marginBottom: 0 }}>
                <h2 className="lb-h2" id="oa-faq-title">
                  {ct("سؤال‌های رایج")}
                </h2>
                <p className="lb-lead">{ct("برای خرید Basic یا Pro، نصب یا راه‌اندازی روی فروشگاهت، درخواستت را بفرست.")}</p>
                <div style={{ marginTop: '1.25rem' }}>
                  <SetupRequestButton label={ct("خرید یا نصب و راه‌اندازی")} />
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
