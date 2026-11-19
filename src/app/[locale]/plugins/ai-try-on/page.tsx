import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Camera, Check, ChevronDown, Heart, Layers, Palette, ShieldCheck, SlidersHorizontal, Sparkles, Users } from 'lucide-react';
import { type Locale } from '@/lib/i18n';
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
import LabsPricingSection from '@/components/labs/LabsPricingSection';
import { getLabsPricing, ldOffers } from '@/config/products/pricing';
import '@/components/labs/labs.css';

const SITE_URL = 'https://parsianitco.com';
const CANONICAL = `${SITE_URL}${PRODUCT_PATH}`;
const TITLE = 'پرو مجازی هوشمند برای ووکامرس | افزونهٔ رایگان پارسیان';
const DESCRIPTION =
  'افزونهٔ رایگان وردپرس برای پرو مجازی لباس با هوش مصنوعی: مشتری لباس را روی مانکن یا عکس خودش می‌بیند و ست کامل را یک‌جا به سبد ووکامرس اضافه می‌کند. با AvalAI، Gemini، FASHN، fal.ai و Replicate.';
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
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: PREVIEW_IMAGE.alt }],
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
      publisher: { '@type': 'Organization', name: 'Parsian IT', url: SITE_URL },
      offers: ldOffers(PRODUCT_NAME, getLabsPricing('ai-virtual-try-on')),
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

export default async function AiTryOnPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  if (loc !== 'fa') notFound();
  const locale = loc as Locale;
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);
  const version = faDigits(PLUGIN_VERSION);
  const sizeKb = faDigits(String(PLUGIN_FILE_SIZE_KB));
  const hasPrompt = Boolean(PROMPT_FILES.fa || PROMPT_FILES.en);

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="lb" dir="rtl" lang="fa">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
        <LandingTracker product={PRODUCT_SLUG} />

        {/* Hero */}
        <section className="lb-hero" aria-labelledby="to-hero-title">
          <div className="lb-wrap lb-hero__grid">
            <div>
              <span className="lb-pill">
                <span className="lb-dot" aria-hidden />
                افزونهٔ رایگان وردپرس
              </span>
              <h1 className="lb-hero__title" id="to-hero-title">
                اتاق پرو هوشمند برای فروشگاه لباس
              </h1>
              <p className="lb-hero__sub">
                مشتری روی دکمهٔ «پرو کن» می‌زند و لباس را روی مانکن یا عکس خودش می‌بیند؛ بعد کل ست را یک‌جا به سبد خرید اضافه می‌کند. افزونه و پرامپت ساختش رایگان است.
              </p>
              <div className="lb-hero__actions">
                <DownloadPluginButton href={PLUGIN_FILE} label="دانلود رایگان افزونه" from="hero" />
                <a href="#pricing" className="lb-btn lb-btn--ghost">
                  قیمت‌ها و نصب
                </a>
              </div>
              <ul className="lb-hero__facts">
                <li>
                  <Check size={16} aria-hidden /> برای ووکامرس و المنتور
                </li>
                <li>
                  <Check size={16} aria-hidden /> پنج سرویس هوش مصنوعی، از جمله AvalAI ایرانی
                </li>
                <li>
                  <Check size={16} aria-hidden /> بدون ثبت‌نام
                </li>
              </ul>
            </div>

            <figure className="lb-tryon__shot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PREVIEW_IMAGE.src}
                alt={PREVIEW_IMAGE.alt}
                width={PREVIEW_IMAGE.width}
                height={PREVIEW_IMAGE.height}
                fetchPriority="high"
                decoding="async"
              />
              <figcaption>رابط اتاق پرو با تصاویر نمونه</figcaption>
            </figure>
          </div>
        </section>

        {/* Demo video (only when a video is configured) */}
        {DEMO_VIDEO && (
          <section id="demo" className="lb-sec lb-sec--tight" aria-labelledby="to-demo-title" style={{ background: 'var(--lb-mist)' }}>
            <div className="lb-wrap">
              <div className="lb-head lb-head--center">
                <h2 className="lb-h2" id="to-demo-title">
                  پرو مجازی در عمل
                </h2>
                <p className="lb-lead">از انتخاب لباس تا افزودن ست به سبد خرید.</p>
              </div>
              <div className="lb-tryon__video-wrap">
                <DemoVideo {...DEMO_VIDEO} label="ویدیوی دموی پرو مجازی هوشمند پارسیان" />
              </div>
              <p className="lb-gr__note">رابط و رفتار همان افزونه است؛ مانکن‌ها و نتیجه‌ها برای دمو نقاشی شده‌اند. در فروشگاه واقعی، تصویر نتیجه را سرویس هوش مصنوعی انتخاب‌شده می‌سازد.</p>
            </div>
          </section>
        )}

        {/* How it works */}
        <section id="how" className="lb-sec" aria-labelledby="to-how-title">
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="to-how-title">
                چطور کار می‌کند
              </h2>
              <p className="lb-lead">چهار قدم برای مشتری، چهار قدم برای راه‌اندازی.</p>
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
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="lb-sec" aria-labelledby="to-feat-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="to-feat-title">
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
        <section id="download" className="lb-sec" aria-labelledby="to-free-title">
          <div className="lb-wrap">
            <div className="lb-free">
              <div>
                <h2 className="lb-h2" id="to-free-title">
                  دانلود رایگان
                </h2>
                <p className="lb-lead">افزونهٔ آمادهٔ نصب، و پرامپتی که با آن می‌توانی نسخهٔ خودت را بسازی.</p>
                <div className="lb-free__actions">
                  <DownloadPluginButton href={PLUGIN_FILE} label={`افزونه، نسخهٔ ${version}`} from="download" />
                  {PROMPT_FILES.fa && <DownloadPromptButton href={PROMPT_FILES.fa} label="پرامپت فارسی" />}
                  {PROMPT_FILES.en && <DownloadPromptButton href={PROMPT_FILES.en} label="پرامپت انگلیسی" />}
                </div>
                <p className="lb-free__meta">
                  فایل ZIP، {sizeKb} کیلوبایت، بدون ثبت‌نام. نصب از «افزونه‌ها ← افزودن ← بارگذاری افزونه».
                  {!hasPrompt && ' پرامپت ساخت به‌زودی همین‌جا قرار می‌گیرد.'}
                </p>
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
        <section id="pricing" className="lb-sec" aria-labelledby="to-price-title" style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-head lb-head--center">
              <h2 className="lb-h2" id="to-price-title">
                قیمت‌ها
              </h2>
              <p className="lb-lead">نسخهٔ رایگان را خودت نصب کن، یا راه‌اندازی و پشتیبانی را به ما بسپار.</p>
            </div>
            <LabsPricingSection
              product={PRODUCT_SLUG}
              productName="پرو مجازی هوشمند"
              pricing={getLabsPricing('ai-virtual-try-on')}
              free={{
                fullPluginVersion: version,
                tagline: 'افزونهٔ آماده برای نصب و آزمایش توسط خودت.',
                highlights: [`افزونهٔ نسخهٔ ${version}`, 'نصب و تنظیم با خودت', 'هزینهٔ API با سرویس انتخابی', 'بدون پشتیبانی'],
                action: <DownloadPluginButton href={PLUGIN_FILE} label="دانلود رایگان" variant="ghost" from="pricing" block />,
              }}
              basic={['اتصال به یک سرویس AI آماده']}
              pro={['همهٔ امکانات نسخهٔ پایه']}
            />
          </div>
        </section>

        {/* FAQ + setup request */}
        <section className="lb-sec" aria-labelledby="to-faq-title">
          <div className="lb-wrap">
            <div className="lb-faq">
              <div className="lb-head" style={{ marginBottom: 0 }}>
                <h2 className="lb-h2" id="to-faq-title">
                  سؤال‌های رایج
                </h2>
                <p className="lb-lead">برای نصب، راه‌اندازی یا شخصی‌سازی روی فروشگاهت، درخواستت را بفرست.</p>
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
