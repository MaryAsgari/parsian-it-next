import { setContentLocale } from '@/lib/content-i18n/server';
import { defaultShareImage } from '@/lib/seo/og';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ServicesPageView, { type ServiceItem } from '@/components/services/ServicesPageView';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_URL } from '@/lib/seo/site';
import { breadcrumbJsonLd } from '@/lib/seo/jsonld';

const TITLES: Record<Locale, string> = {
  fa: 'خدمات | طراحی وب‌سایت، اپلیکیشن، هوش مصنوعی و CRM | پارسیان آی‌تی',
  en: 'Services | Websites, apps, AI and CRM | Parsian IT',
  ar: 'الخدمات | مواقع وتطبيقات وذكاء اصطناعي وCRM | بارسيان IT',
};

/** 120–160 characters: the services list on the page, said once, in each language. */
const DESCRIPTIONS: Record<Locale, string> = {
  fa: 'خدمات پارسیان آی‌تی: طراحی و توسعه وب‌سایت، اپلیکیشن موبایل iOS و Android، راهکارهای هوش مصنوعی، CRM اختصاصی، سئو و دیجیتال ساینیج؛ از ایده تا راه‌اندازی.',
  en: 'Parsian IT services: website development, iOS and Android apps, AI solutions, custom CRM, SEO and digital signage, taken from first idea to launch.',
  ar: 'خدمات بارسيان آي تي: تطوير المواقع، تطبيقات iOS وAndroid، حلول الذكاء الاصطناعي، أنظمة CRM مخصصة، تحسين محركات البحث واللافتات الرقمية، من الفكرة إلى الإطلاق.',
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) return {};
  const description = DESCRIPTIONS[locale as Locale];
  return {
    title: { absolute: TITLES[locale as Locale] },
    description,
    alternates: {
      canonical: `/${locale}/services/`,
      languages: { fa: '/fa/services/', en: '/en/services/', ar: '/ar/services/', 'x-default': '/fa/services/' },
    },
    openGraph: { type: 'website', url: `/${locale}/services/`, siteName: 'Parsian IT', title: TITLES[locale as Locale], description, images: [defaultShareImage(locale)] },
  };
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  setContentLocale(loc);
  if (!locales.includes(loc as Locale)) notFound();
  const locale = loc as Locale;
  const raw = (await getMessages(locale)) as Record<string, Record<string, unknown>>;
  const messages = flattenMessages(raw as Record<string, unknown>);
  const items = (raw.services?.items as ServiceItem[]) ?? [];
  const steps = (raw.process?.steps as { num: string; title: string; desc: string }[]) ?? [];

  const pageUrl = `${SITE_URL}/${locale}/services/`;
  const servicesLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: TITLES[locale].split(' | ')[0],
    url: pageUrl,
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Service',
        name: item.title,
        description: item.desc,
        provider: { '@id': `${SITE_URL}/#org` },
        inLanguage: locale,
      },
    })),
  };

  return (
    <>
      <JsonLd data={servicesLd} />
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: TITLES[locale].split(' | ')[0], path: '/services/' }])} />
      <Navbar locale={locale} messages={messages} />
      <main id="main">
        <ServicesPageView locale={locale} messages={messages} items={items} steps={steps} />
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
