import { pageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import type { Metadata } from 'next';
import { type Locale } from '@/lib/i18n';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SectionTitle from '@/components/ui/SectionTitle';
import { getMessages } from '@/lib/messages';

const TITLES: Record<string, string> = {
  fa: 'درباره پارسیان آی‌تی | شرکت توسعه نرم‌افزار و محصول',
  en: 'About Parsian IT | Software & Product Development Company',
  ar: 'عن بارسيان آي تي | شركة تطوير برمجيات ومنتجات رقمية',
};
const DESCRIPTIONS: Record<string, string> = {
  fa: 'پارسیان آی‌تی از سال ۱۳۹۸ ایده‌های محصول را به وب‌سایت، اپلیکیشن موبایل، راهکار هوش مصنوعی و CRM مقیاس‌پذیر تبدیل می‌کند.',
  en: 'Parsian IT is a software and product development company, founded in 2019. We turn product ideas into scalable websites, mobile apps, AI solutions and CRMs.',
  ar: 'بارسيان آي تي شركة لتطوير البرمجيات والمنتجات الرقمية منذ 2019. نحوّل أفكار المنتجات إلى مواقع وتطبيقات جوال وحلول ذكاء اصطناعي وأنظمة CRM قابلة للتوسع.',
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const title = TITLES[locale] ?? TITLES.fa;
  const description = DESCRIPTIONS[locale] ?? DESCRIPTIONS.fa;
  return {
    title: { absolute: title },
    description,
    alternates: pageAlternates(locale, 'about/'),
    openGraph: { type: 'website', url: pageAlternates(locale, 'about/').canonical, siteName: 'Parsian IT', title, description },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  setContentLocale(loc);
  const locale = loc as Locale;
  const raw = (await getMessages(locale)) as Record<string, unknown>;
  const messages: Record<string, string> = {};
  const flatten = (o: Record<string, unknown>, p = '') => {
    for (const [k, v] of Object.entries(o)) {
      const key = p ? p + '.' + k : k;
      if (typeof v === 'string') messages[key] = v;
      else if (v && typeof v === 'object' && !Array.isArray(v)) flatten(v as Record<string, unknown>, key);
    }
  };
  flatten(raw);
  const points = ((raw.about as { points?: string[] } | undefined)?.points ?? []) as string[];

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="about-page container-proto">
        <header className="about-page__head">
          <span className="sec-eyebrow-proto">{messages['about.label']}</span>
          <h1 className="about-page__title">{messages['about.title']}</h1>
        </header>

        <div className="about-grid">
          <div className="about-statement">
            <SectionTitle
              title={`${messages['about.statement'] ?? ''}|${messages['about.statementHighlight'] ?? ''}`}
              className="about-statement__title"
            />
            <p className="about-statement__desc">{messages['about.desc']}</p>
          </div>

          <ul className="about-points">
            {points.map((point, i) => (
              <li key={i} className="about-point">
                <span className="about-point__num" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p>{point}</p>
              </li>
            ))}
          </ul>
        </div>

        <a href={`/${locale}/#contact`} className="btn-primary about-page__cta">
          {messages['nav.contact'] ?? 'Contact'}
        </a>
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
