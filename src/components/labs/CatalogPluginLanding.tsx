import { seoTitle } from '@/lib/seo-pages';
import { ct, languageAlternates } from '@/lib/content-i18n/server';
import {
  Check,
  ChevronDown,
  Gem,
  Image as ImageIcon,
  Layers,
  ListChecks,
  Move,
  Palette,
  PenLine,
  Receipt,
  Ruler,
  Scale,
  Search,
  ShieldCheck,
  Shirt,
  ShoppingCart,
  Sofa,
  Sparkles,
  Sun,
  Type,
  ZoomIn,
} from 'lucide-react';
import type { Locale } from '@/lib/i18n';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import LandingTracker from '@/components/labs/shoppable-reels/LandingTracker';
import CustomInquiryForm from '@/components/labs/shoppable-reels/CustomInquiryForm';
import BuyMessageButton from '@/components/labs/branch-locator/BuyMessageButton';
import EditionCards from '@/components/labs/EditionCards';
import type { CatalogIcon, CatalogPlugin } from '@/config/products/plugin-catalog';
import { getLabsPricing, payablePrice } from '@/config/products/pricing';
import type { EditionCard } from '@/components/labs/EditionCards';
import '@/components/labs/labs.css';
import type { ReactNode } from 'react';

const SITE_URL = 'https://parsianitco.com';

const ICONS: Record<CatalogIcon, typeof Palette> = {
  zoom: ZoomIn,
  shirt: Shirt,
  ruler: Ruler,
  cart: ShoppingCart,
  scale: Scale,
  sun: Sun,
  ring: Gem,
  pen: PenLine,
  type: Type,
  receipt: Receipt,
  sofa: Sofa,
  image: ImageIcon,
  palette: Palette,
  list: ListChecks,
  search: Search,
  layers: Layers,
  move: Move,
  sparkles: Sparkles,
  shield: ShieldCheck,
};

export function catalogPath(p: CatalogPlugin) {
  return ct(`/fa/plugins/${p.slug}/`);
}

export function catalogMetadata(p: CatalogPlugin) {
  const languages = languageAlternates(`/fa/plugins/${p.slug}/`);
  p = ct.l(p);
  const canonical = `${SITE_URL}${catalogPath(p)}`;
  const og = `${SITE_URL}/labs/${p.slug}/og.png`;
  return {
    title: { absolute: seoTitle(p.title) },
    description: p.description,
    alternates: { canonical, languages },
    openGraph: {
      type: 'website' as const,
      url: canonical,
      siteName: 'Parsian IT',
      locale: ct.og,
      title: p.title,
      description: p.description,
      images: [{ url: og, width: 1200, height: 630, alt: p.nameFa }],
    },
    twitter: { card: 'summary_large_image' as const, title: p.title, description: p.description, images: [og] },
  };
}

function jsonLd(p: CatalogPlugin) {
  const url = `${SITE_URL}${catalogPath(p)}`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: p.nameFa,
      alternateName: p.name,
      softwareVersion: p.version,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, WordPress',
      url,
      inLanguage: 'fa',
      description: p.description,
      publisher: { '@type': 'Organization', name: 'Parsian IT', url: SITE_URL },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: ct('پارسیان آی‌تی'), item: `${SITE_URL}/fa/` },
        { '@type': 'ListItem', position: 2, name: p.nameFa, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: p.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];
}

function editionsOf(p: CatalogPlugin): EditionCard[] {
  if (!p.pricingKey) {
    return [{ id: 'setup', name: p.nameFa, nameEn: p.name, tagline: p.offer.tagline, priceToman: null, features: p.offer.features, recommended: true }];
  }
  // prices and scope from Parsian-IT-Pricing.xlsx
  const pr = ct.l(getLabsPricing(p.pricingKey));
  return [
    { id: 'basic', name: ct('پایه'), nameEn: 'Basic', tagline: pr.scope.basic, priceToman: pr.basic, payableToman: payablePrice(pr.basic), features: p.offer.features.slice(0, 3) },
    { id: 'pro', name: ct('حرفه‌ای'), nameEn: 'Pro', tagline: pr.scope.pro, priceToman: pr.pro, payableToman: payablePrice(pr.pro), features: [ct('همهٔ امکانات پایه'), ...p.offer.features.slice(3)], recommended: true },
  ];
}

/** Landing page for a Parsian plugin sold as a setup service (with a live demo when `p.demo` is set). */
export default function CatalogPluginLanding({ p, locale, messages, liveDemo }: { p: CatalogPlugin; locale: Locale; messages: Record<string, string>; liveDemo?: ReactNode }) {
  p = ct.l(p);
  const id = `cp-${p.slug}`;
  const hasDemo = Boolean(p.demo || liveDemo);
  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="lb" dir={ct.dir} lang={ct.lang}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(p)) }} />
        <LandingTracker product={p.slug} />

        <section className="lb-hero lb-bl__hero" aria-labelledby={`${id}-hero`}>
          <div className="lb-wrap">
            <div className="lb-bl__intro">
              <span className="lb-pill">
                <span className="lb-dot" aria-hidden />
                {p.pill}
              </span>
              <h1 className="lb-hero__title" id={`${id}-hero`}>
                {p.heroTitle}
              </h1>
              <p className="lb-hero__sub">{p.heroSub}</p>
              <div className="lb-hero__actions">
                {hasDemo ? (
                  <a
                    href={p.demo?.path ?? '#demo'}
                    className="lb-btn lb-btn--primary"
                    {...(p.demo?.path ? { target: '_blank', rel: 'noopener' } : {})}
                  >
                    {p.demo?.path ? ct('دمو را امتحان کن') : ct('دیدن دمو')}
                  </a>
                ) : null}
                <a href="#pricing" className={hasDemo ? 'lb-btn lb-btn--ghost' : 'lb-btn lb-btn--primary'}>
                  {ct("درخواست نصب")}
                </a>
                <a href="#features" className="lb-btn lb-btn--ghost">
                  {ct("امکانات")}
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
          </div>
        </section>

        {hasDemo ? (
          <section id="demo" className="lb-sec" aria-labelledby={`${id}-demo`}>
            <div className="lb-wrap">
              <div className="lb-free" style={{ alignItems: 'center' }}>
                <div>
                  <h2 className="lb-h2" id={`${id}-demo`}>
                    {liveDemo || p.demo?.path ? ct('دموی زنده') : ct('دموی ویدیویی')}
                  </h2>
                  <p className="lb-lead">{p.demo?.note}</p>
                  {p.demo?.path ? (
                    <div className="lb-hero__actions" style={{ marginTop: '1.25rem' }}>
                      <a href={p.demo.path} className="lb-btn lb-btn--primary" target="_blank" rel="noopener">
                        {ct("باز کردن دمو")}
                      </a>
                    </div>
                  ) : null}
                </div>
                {liveDemo ? liveDemo : p.demo?.video ? (
                  <video
                    src={p.demo.video}
                    poster={p.demo.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    style={{ width: '100%', maxWidth: p.demo.aspect ? 560 : 340, aspectRatio: p.demo.aspect ?? '9 / 16', borderRadius: p.demo.aspect ? 16 : 24, justifySelf: 'center', boxShadow: '0 24px 60px rgba(0,0,0,.18)', background: '#111' }}
                  />
                ) : null}
              </div>
            </div>
          </section>
        ) : null}

        <section id="features" className="lb-sec" aria-labelledby={`${id}-feat`} style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id={`${id}-feat`}>
                {ct("آنچه این افزونه انجام می‌دهد")}
              </h2>
              <p className="lb-lead">
                {p.name}{ct(" نسخهٔ ")}<span dir="ltr">{p.version}</span>{ct(". همهٔ موارد از خود افزونه است.")}
              </p>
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
                      <h3>{f.title}</h3>
                      <p>{f.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="lb-sec" aria-labelledby={`${id}-steps`}>
          <div className="lb-wrap">
            <div className="lb-free">
              <div>
                <h2 className="lb-h2" id={`${id}-steps`}>
                  {ct("راه‌اندازی، با ما")}
                </h2>
                <ol className="lb-steps">
                  {p.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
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
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="lb-sec lb-pricing" aria-labelledby={`${id}-ed`} style={{ background: 'var(--lb-mist)' }}>
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id={`${id}-ed`}>
                {ct("نصب و راه‌اندازی")}
              </h2>
              <p className="lb-lead">{ct("افزونه را روی سایتت نصب می‌کنیم و به محصولاتت وصل می‌کنیم.")}</p>
            </div>
            <EditionCards
              product={p.slug}
              productName={p.nameFa}
              editions={editionsOf(p)}
            />
          </div>
        </section>

        <section className="lb-sec" aria-labelledby={`${id}-faq`}>
          <div className="lb-wrap">
            <div className="lb-faq">
              <div className="lb-head" style={{ marginBottom: 0 }}>
                <h2 className="lb-h2" id={`${id}-faq`}>
                  {ct("سؤال‌های رایج")}
                </h2>
                <p className="lb-lead">{ct("سؤال دیگری داری؟ پیام بده.")}</p>
                <div style={{ marginTop: '1.25rem' }}>
                  <BuyMessageButton product={p.slug} productName={p.nameFa} from="faq" variant="ghost" label={ct("پیام بده")} planLabel={p.nameFa} intro={ct("سؤال یا نیازت را بنویس؛ پاسخ را برایت می‌فرستیم.")} />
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

        <CustomInquiryForm
          slug={p.slug}
          title={ct.t("درخواست ${p.nameFa}", [p.nameFa])}
          intro={ct("اطلاعات تماست را بگذار و بنویس سایتت با چه چیزی ساخته شده؛ قیمت، نصب و تحویل را برایت می‌فرستیم.")}
        />
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
