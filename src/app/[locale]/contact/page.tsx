import { ORG_ID, SITE, ldJson, pageBreadcrumbLd } from '@/lib/seo-pages';
import { defaultShareImage } from '@/lib/seo/og';
import { pageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import type { Metadata } from 'next';
import { type Locale } from '@/lib/i18n';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ContactSection from '@/components/sections/home/ContactSection';
import { getMessages } from '@/lib/messages';

const TITLES: Record<string, string> = {
  fa: 'تماس با پارسیان آی‌تی | مشاوره اولیه رایگان',
  en: 'Contact Parsian IT | Free Initial Consultation',
  ar: 'تواصل مع بارسيان آي تي | استشارة أولية مجانية',
};
const DESCRIPTIONS: Record<string, string> = {
  fa: 'درباره پروژه نرم‌افزار، اپلیکیشن یا هوش مصنوعی خود بنویسید. مشاوره اول رایگان است و به فارسی، انگلیسی یا عربی پاسخ می‌دهیم.',
  en: 'Tell us about your software, app or AI project. The first consultation is free, and we reply in English, Arabic or Persian.',
  ar: 'أخبرنا عن مشروعك البرمجي أو تطبيقك أو حل الذكاء الاصطناعي. الاستشارة الأولى مجانية، ونرد بالعربية أو الإنجليزية أو الفارسية.',
};

/** ContactPage pointing at the site-wide Organization node (contact details live there). */
function contactPageLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: `${SITE}/${locale}/contact/`,
    name: TITLES[locale] ?? TITLES.fa,
    description: DESCRIPTIONS[locale] ?? DESCRIPTIONS.fa,
    inLanguage: locale,
    about: { '@id': ORG_ID },
  };
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const title = TITLES[locale] ?? TITLES.fa;
  const description = DESCRIPTIONS[locale] ?? DESCRIPTIONS.fa;
  return {
    title: { absolute: title },
    description,
    alternates: pageAlternates(locale, 'contact/'),
    openGraph: { type: 'website', url: pageAlternates(locale, 'contact/').canonical, siteName: 'Parsian IT', title, description, images: [defaultShareImage(locale)] },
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
  const contactRaw = raw.contact as Record<string, unknown> | undefined;
  const serviceOptions = (contactRaw?.services as string[]) ?? [];
  const companyOptions = (contactRaw?.companyTypes as string[]) ?? [];

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="contact-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson([contactPageLd(locale), pageBreadcrumbLd(locale, 'contact')]) }} />
        <ContactSection locale={locale} messages={messages} serviceOptions={serviceOptions} companyOptions={companyOptions} headingAs="h1" />
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
