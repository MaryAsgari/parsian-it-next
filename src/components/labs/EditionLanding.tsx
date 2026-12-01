import { ct, languageAlternates } from '@/lib/content-i18n/server';
import type { Metadata } from 'next';
import {
  Check,
  ChevronDown,
  Code2,
  Columns3,
  Filter,
  Gift,
  Image as ImageIcon,
  LayoutGrid,
  Move,
  Palette,
  Percent,
  Ruler,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Table2,
} from 'lucide-react';
import { type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import LandingTracker from '@/components/labs/shoppable-reels/LandingTracker';
import { DemoVideo, DownloadPluginButton, SetupRequestButton } from '@/components/labs/ai-try-on/TryOnActions';
import LabsPricingSection from '@/components/labs/LabsPricingSection';
import { getLabsPricing, ldOffers } from '@/config/products/pricing';
import type { EditionIcon, EditionProduct } from '@/config/products/editions';
import '@/components/labs/labs.css';

const SITE_URL = 'https://parsianitco.com';

const ICONS: Record<EditionIcon, typeof Check> = {
  ruler: Ruler,
  table: Table2,
  sparkles: Sparkles,
  image: ImageIcon,
  shield: ShieldCheck,
  cart: ShoppingCart,
  layout: LayoutGrid,
  gift: Gift,
  move: Move,
  columns: Columns3,
  filter: Filter,
  percent: Percent,
  code: Code2,
  palette: Palette,
};

const faDigits = (s: string) => ct.digits(s);

export function editionMetadata(p: EditionProduct): Metadata {
  const languages = languageAlternates(p.path);
  p = ct.l(p);
  const canonical = `${SITE_URL}${p.path}`;
  const og = `${SITE_URL}/labs/${p.slug}/og.jpg`;
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical, languages },
    openGraph: {
      type: 'website',
      url: canonical,
      siteName: 'Parsian IT',
      locale: ct.og,
      title: p.title,
      description: p.description,
      images: [{ url: og, width: 1200, height: 630, alt: p.ogAlt }],
    },
    twitter: { card: 'summary_large_image', title: p.title, description: p.description, images: [og] },
  };
}

function jsonLd(p: EditionProduct) {
  const canonical = `${SITE_URL}${p.path}`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: p.name,
      alternateName: p.nameFa,
      softwareVersion: p.pro.version,
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'WordPress plugin',
      operatingSystem: 'WordPress',
      url: canonical,
      inLanguage: 'fa',
      description: p.description,
      downloadUrl: `${SITE_URL}${p.free.file}`,
      publisher: { '@type': 'Organization', name: 'Parsian IT', url: SITE_URL },
      offers: ldOffers(p.name, getLabsPricing(p.pricingKey)),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: ct('پارسیان آی‌تی'), item: `${SITE_URL}/fa/` },
        { '@type': 'ListItem', position: 2, name: p.nameFa, item: canonical },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: p.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];
}

/** Product page for a widget sold as Free (download) + Basic/Pro (setup of the Pro edition). */
export default async function EditionLanding({ product: p, locale }: { product: EditionProduct; locale: Locale }) {
  p = ct.l(p);
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);
  const id = p.slug;
  const freeVersion = faDigits(p.free.version);
  const proVersion = faDigits(p.pro.version);

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="lb" dir={ct.dir} lang={ct.lang}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(p)) }} />
        <LandingTracker product={p.slug} />

        {/* Hero + demo video side by side */}
        <section className="lb-hero" aria-labelledby={`${id}-hero-title`}>
          <div className="lb-wrap lb-ed__hero">
            <div className="lb-ed__intro">
              <span className="lb-pill">
                <span className="lb-dot" aria-hidden />
                {p.pill}
              </span>
              <h1 className="lb-hero__title" id={`${id}-hero-title`}>
                {p.heroTitle}
              </h1>
              <p className="lb-hero__sub">{p.heroSub}</p>
              <div className="lb-hero__actions">
                <DownloadPluginButton href={p.free.file} label={ct("دانلود نسخهٔ رایگان")} from="hero" product={p.slug} />
                <a href="#pricing" className="lb-btn lb-btn--ghost">
                  {ct("نسخهٔ حرفه‌ای و قیمت‌ها")}
                </a>
              </div>
              <ul className="lb-hero__facts">
                {p.facts.map((f) => (
                  <li key={f}>
                    <Check size={16} aria-hidden /> {f}
                  </li>
                ))}
              </ul>
            </div>
            <figure className="lb-ed__video">
              <DemoVideo src={p.demo.video} poster={p.demo.poster} width={720} height={1280} label={ct.t("ویدیوی دموی ${p.nameFa}", [p.nameFa])} product={p.slug} />
              <figcaption className="lb-gr__note">{p.demo.note}</figcaption>
            </figure>
          </div>
        </section>

        {/* Features, Pro-only ones tagged */}
        <section id="features" className="lb-sec" aria-labelledby={`${id}-feat-title`} style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id={`${id}-feat-title`}>
                {ct("امکانات")}
              </h2>
              <p className="lb-lead">{ct("موارد بدون برچسب در نسخهٔ رایگان هم هست؛ برچسب «حرفه‌ای» یعنی فقط در نسخهٔ حرفه‌ای ")}{proVersion}.</p>
            </div>
            <ul className="lb-features">
              {p.features.map((f) => {
                const Icon = ICONS[f.icon];
                return (
                  <li key={f.title} className="lb-feature">
                    <span className="lb-feature__icon" aria-hidden>
                      <Icon size={22} strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3>
                        {f.title} {f.pro && <span className="lb-tag lb-tag--plum">{ct("حرفه‌ای")}</span>}
                      </h3>
                      <p>{f.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Free download: setup steps and requirements */}
        <section id="download" className="lb-sec" aria-labelledby={`${id}-free-title`}>
          <div className="lb-wrap">
            <div className="lb-free">
              <div>
                <h2 className="lb-h2" id={`${id}-free-title`}>
                  {ct("نسخهٔ رایگان را خودت نصب کن")}
                </h2>
                <ol className="lb-steps">
                  {p.stepsOwner.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
                <p className="lb-gr__code-label">{ct("شورت‌کد")}</p>
                <code className="lb-gr__code" dir="ltr">
                  {p.free.shortcode}
                </code>
                <div className="lb-free__actions">
                  <DownloadPluginButton href={p.free.file} label={ct.t("نسخهٔ رایگان ${freeVersion}", [freeVersion])} from="download" product={p.slug} />
                </div>
                <p className="lb-free__meta">
                  {ct("فایل ZIP، حدود ")}{faDigits(String(p.free.sizeKb))}{ct(" کیلوبایت، بدون ثبت‌نام. نصب از «افزونه‌ها ← افزودن ← بارگذاری افزونه».")}
                </p>
              </div>
              <div className="lb-tryon__req">
                <h3>{ct("پیش‌نیازها")}</h3>
                <ul>
                  {p.requirements.map((r) => (
                    <li key={r}>
                      <Check size={16} aria-hidden /> {r}
                    </li>
                  ))}
                </ul>
                <h3 style={{ marginTop: '1.25rem' }}>{ct("در نسخهٔ رایگان نیست")}</h3>
                <ul>
                  {p.free.limits.map((r) => (
                    <li key={r}>
                      <span aria-hidden>—</span> {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing (Parsian-IT-Pricing.xlsx); Basic/Pro = setup of the Pro edition */}
        <section id="pricing" className="lb-sec" aria-labelledby={`${id}-price-title`} style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-head lb-head--center">
              <h2 className="lb-h2" id={`${id}-price-title`}>
                {ct("قیمت‌ها")}
              </h2>
              <p className="lb-lead">{ct("نسخهٔ رایگان را خودت نصب کن، یا نسخهٔ حرفه‌ای را با نصب و پشتیبانی از ما بگیر.")}</p>
            </div>
            <LabsPricingSection
              product={p.slug}
              productName={p.nameFa}
              pricing={getLabsPricing(p.pricingKey)}
              free={{
                tagline: ct('نسخهٔ سبک برای نصب و امتحان توسط خودت.'),
                highlights: [...p.free.highlights, ct('بدون پشتیبانی')],
                action: <DownloadPluginButton href={p.free.file} label={ct("دانلود رایگان")} variant="ghost" from="pricing" product={p.slug} block />,
              }}
              taglines={{
                basic: ct.t("نسخهٔ حرفه‌ای ${proVersion}، نصب و تنظیم‌شده روی فروشگاه شما", [proVersion]),
                pro: ct.t("نسخهٔ حرفه‌ای ${proVersion} با راه‌اندازی کامل امکانات و پشتیبانی بیشتر", [proVersion]),
              }}
              basic={p.pro.highlights}
              pro={[ct('همهٔ امکانات نسخهٔ پایه'), ct('راه‌اندازی و تنظیم همهٔ امکانات حرفه‌ای روی فروشگاه شما')]}
            />
          </div>
        </section>

        {/* FAQ */}
        <section className="lb-sec" aria-labelledby={`${id}-faq-title`}>
          <div className="lb-wrap">
            <div className="lb-faq">
              <div className="lb-head" style={{ marginBottom: 0 }}>
                <h2 className="lb-h2" id={`${id}-faq-title`}>
                  {ct("سؤال‌های رایج")}
                </h2>
                <p className="lb-lead">{ct("برای نصب نسخهٔ حرفه‌ای روی فروشگاهت، یکی از پلن‌ها را انتخاب کن.")}</p>
                <div style={{ marginTop: '1.25rem' }}>
                  <SetupRequestButton label={ct("خرید نصب نسخهٔ حرفه‌ای")} />
                </div>
              </div>
              <div className="lb-faq__list">
                {p.faq.map((item, i) => (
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
