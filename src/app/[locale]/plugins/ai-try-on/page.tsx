import { ct, languageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Camera, Check, ChevronDown, Heart, Layers, Palette, ShieldCheck, SlidersHorizontal, Sparkles, Users } from 'lucide-react';
import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import {
  DEMO_VIDEO,
  FAQ,
  FEATURES,
  PLUGIN_FILE,
  PLUGIN_FILE_SIZE_KB,
  PLUGIN_VERSION,
  PREVIEW_IMAGE,
  PRODUCT_NAME,
  PRODUCT_NAME_FA,
  PRODUCT_PATH,
  PRODUCT_SLUG,
  PROMPT_FILES,
  REQUIREMENTS,
  STEPS_OWNER,
  STEPS_SHOPPER,
  type TryOnIcon,
} from '@/config/products/ai-try-on';
import LandingTracker from '@/components/labs/shoppable-reels/LandingTracker';
import { DemoVideo, DownloadPluginButton, DownloadPromptButton, SetupRequestButton } from '@/components/labs/ai-try-on/TryOnActions';
import TryOnDemo from '@/components/labs/ai-try-on/TryOnDemo';
import LabsPricingSection from '@/components/labs/LabsPricingSection';
import { getLabsPricing, ldOffers } from '@/config/products/pricing';
import '@/components/labs/labs.css';
import { seoTitle } from '@/lib/seo-pages';

const SITE_URL = 'https://parsianitco.com';
const CANONICAL = `${SITE_URL}${PRODUCT_PATH}`;
const TITLE = 'پرو مجازی هوشمند برای ووکامرس | افزونهٔ رایگان پارسیان';
const DESCRIPTION =
  'افزونهٔ رایگان وردپرس برای پرو مجازی لباس با هوش مصنوعی: مشتری لباس را روی مانکن یا عکس خودش می‌بیند و ست کامل را یک‌جا به سبد ووکامرس می‌برد.';
const OG_IMAGE = `${SITE_URL}/og/ai-try-on.png`;

const ICONS: Record<TryOnIcon, typeof Sparkles> = {
  sparkles: Sparkles,
  users: Users,
  camera: Camera,
  layers: Layers,
  sliders: SlidersHorizontal,
  shield: ShieldCheck,
  palette: Palette,
  heart: Heart,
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
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: ct.l(PREVIEW_IMAGE).alt }],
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
      publisher: { '@type': 'Organization', name: 'Parsian IT', url: SITE_URL },
      offers: ldOffers(ct.l(PRODUCT_NAME), getLabsPricing('ai-virtual-try-on')),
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

export default async function AiTryOnPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  setContentLocale(loc);
  const locale = loc as Locale;
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);
  const version = faDigits(PLUGIN_VERSION);
  const sizeKb = faDigits(String(PLUGIN_FILE_SIZE_KB));
  const hasPrompt = Boolean(ct.l(PROMPT_FILES).fa || ct.l(PROMPT_FILES).en);

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="lb" dir={ct.dir} lang={ct.lang}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
        <LandingTracker product={ct.l(PRODUCT_SLUG)} />

        {/* Hero */}
        <section className="lb-hero" aria-labelledby="to-hero-title">
          <div className="lb-wrap lb-hero__grid">
            <div>
              <span className="lb-pill">
                <span className="lb-dot" aria-hidden />
                {ct("افزونهٔ رایگان وردپرس")}
              </span>
              <h1 className="lb-hero__title" id="to-hero-title">
                {ct("اتاق پرو هوشمند برای فروشگاه لباس")}
              </h1>
              <p className="lb-hero__sub">
                {ct("مشتری روی دکمهٔ «پرو کن» می‌زند و لباس را روی مانکن یا عکس خودش می‌بیند؛ بعد کل ست را یک‌جا به سبد خرید اضافه می‌کند. افزونه و پرامپت ساختش رایگان است.")}
              </p>
              <div className="lb-hero__actions">
                <DownloadPluginButton href={ct.l(PLUGIN_FILE)} label={ct("دانلود رایگان افزونه")} from="hero" />
                <a href="#pricing" className="lb-btn lb-btn--ghost">
                  {ct("قیمت‌ها و نصب")}
                </a>
              </div>
              <ul className="lb-hero__facts">
                <li>
                  <Check size={16} aria-hidden />{ct(" برای ووکامرس و المنتور")}
                </li>
                <li>
                  <Check size={16} aria-hidden />{ct(" پنج سرویس هوش مصنوعی، از جمله AvalAI ایرانی")}
                </li>
                <li>
                  <Check size={16} aria-hidden />{ct(" بدون ثبت‌نام")}
                </li>
              </ul>
            </div>

            <figure className="lb-tryon__shot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ct.l(PREVIEW_IMAGE).src}
                alt={ct.l(PREVIEW_IMAGE).alt}
                width={ct.l(PREVIEW_IMAGE).width}
                height={ct.l(PREVIEW_IMAGE).height}
                fetchPriority="high"
                decoding="async"
              />
              <figcaption>{ct("رابط اتاق پرو با تصاویر نمونه")}</figcaption>
            </figure>
          </div>
        </section>

        {/* Live demo */}
        <section id="demo" className="lb-sec lb-sec--tight" aria-labelledby="to-live-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-head lb-head--center">
              <h2 className="lb-h2" id="to-live-title">
                {ct("همین‌جا پرو کن")}
              </h2>
              <p className="lb-lead">{ct("یک لباس انتخاب کن و «پرو کن» را بزن؛ لباس روی مدل می‌نشیند.")}</p>
            </div>
            <TryOnDemo />
          </div>
        </section>

        {/* Demo video (only when a video is configured) */}
        {ct.l(DEMO_VIDEO) && (
          <section id="video" className="lb-sec lb-sec--tight" aria-labelledby="to-demo-title">
            <div className="lb-wrap">
              <div className="lb-head lb-head--center">
                <h2 className="lb-h2" id="to-demo-title">
                  {ct("پرو مجازی در عمل")}
                </h2>
                <p className="lb-lead">{ct("از انتخاب لباس تا افزودن ست به سبد خرید.")}</p>
              </div>
              <div className="lb-tryon__video-wrap">
                <DemoVideo {...ct.l(DEMO_VIDEO)} label={ct("ویدیوی دموی پرو مجازی هوشمند پارسیان")} />
              </div>
              <p className="lb-gr__note">{ct("رابط و رفتار همان افزونه است؛ مانکن‌ها و نتیجه‌ها برای دمو نقاشی شده‌اند. در فروشگاه واقعی، تصویر نتیجه را سرویس هوش مصنوعی انتخاب‌شده می‌سازد.")}</p>
            </div>
          </section>
        )}

        {/* How it works */}
        <section id="how" className="lb-sec" aria-labelledby="to-how-title">
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="to-how-title">
                {ct("چطور کار می‌کند")}
              </h2>
              <p className="lb-lead">{ct("چهار قدم برای مشتری، چهار قدم برای راه‌اندازی.")}</p>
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

        {/* Features */}
        <section className="lb-sec" aria-labelledby="to-feat-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="to-feat-title">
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
        <section id="download" className="lb-sec" aria-labelledby="to-free-title">
          <div className="lb-wrap">
            <div className="lb-free">
              <div>
                <h2 className="lb-h2" id="to-free-title">
                  {ct("دانلود رایگان")}
                </h2>
                <p className="lb-lead">{ct("افزونهٔ آمادهٔ نصب، و پرامپتی که با آن می‌توانی نسخهٔ خودت را بسازی.")}</p>
                <div className="lb-free__actions">
                  <DownloadPluginButton href={ct.l(PLUGIN_FILE)} label={ct.t("افزونه، نسخهٔ ${version}", [version])} from="download" />
                  {ct.l(PROMPT_FILES).fa && <DownloadPromptButton href={ct.l(PROMPT_FILES).fa} label={ct("پرامپت فارسی")} />}
                  {ct.l(PROMPT_FILES).en && <DownloadPromptButton href={ct.l(PROMPT_FILES).en} label={ct("پرامپت انگلیسی")} />}
                </div>
                <p className="lb-free__meta">
                  {ct("فایل ZIP، ")}{sizeKb}{ct(" کیلوبایت، بدون ثبت‌نام. نصب از «افزونه‌ها ← افزودن ← بارگذاری افزونه».")}
                  {!hasPrompt && ct(' پرامپت ساخت به‌زودی همین‌جا قرار می‌گیرد.')}
                </p>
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
        <section id="pricing" className="lb-sec" aria-labelledby="to-price-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-head lb-head--center">
              <h2 className="lb-h2" id="to-price-title">
                {ct("قیمت‌ها")}
              </h2>
              <p className="lb-lead">{ct("نسخهٔ رایگان را خودت نصب کن، یا راه‌اندازی و پشتیبانی را به ما بسپار.")}</p>
            </div>
            <LabsPricingSection
              product={ct.l(PRODUCT_SLUG)}
              productName={ct("پرو مجازی هوشمند")}
              pricing={getLabsPricing('ai-virtual-try-on')}
              free={{
                fullPluginVersion: version,
                tagline: ct('افزونهٔ آماده برای نصب و آزمایش توسط خودت.'),
                highlights: [ct.t("افزونهٔ نسخهٔ ${version}", [version]), ct('نصب و تنظیم با خودت'), ct('هزینهٔ API با سرویس انتخابی'), ct('بدون پشتیبانی')],
                action: <DownloadPluginButton href={ct.l(PLUGIN_FILE)} label={ct("دانلود رایگان")} variant="ghost" from="pricing" block />,
              }}
              basic={[ct('اتصال به یک سرویس AI آماده')]}
              pro={[ct('همهٔ امکانات نسخهٔ پایه')]}
            />
          </div>
        </section>

        {/* FAQ + setup request */}
        <section className="lb-sec" aria-labelledby="to-faq-title">
          <div className="lb-wrap">
            <div className="lb-faq">
              <div className="lb-head" style={{ marginBottom: 0 }}>
                <h2 className="lb-h2" id="to-faq-title">
                  {ct("سؤال‌های رایج")}
                </h2>
                <p className="lb-lead">{ct("برای نصب، راه‌اندازی یا شخصی‌سازی روی فروشگاهت، درخواستت را بفرست.")}</p>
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
