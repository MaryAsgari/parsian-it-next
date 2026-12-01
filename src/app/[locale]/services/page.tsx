import { setContentLocale } from '@/lib/content-i18n/server';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ServicesPageView, { type ServiceItem } from '@/components/services/ServicesPageView';

const TITLES: Record<Locale, string> = {
  fa: 'خدمات | طراحی وب‌سایت، اپلیکیشن، هوش مصنوعی و CRM | پارسیان آی‌تی',
  en: 'Services | Websites, apps, AI and CRM | Parsian IT',
  ar: 'الخدمات | مواقع وتطبيقات وذكاء اصطناعي وCRM | بارسيان IT',
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) return {};
  const raw = (await getMessages(locale as Locale)) as Record<string, Record<string, unknown>>;
  const description = String(raw.services?.sub ?? '');
  return {
    title: { absolute: TITLES[locale as Locale] },
    description,
    alternates: {
      canonical: `/${locale}/services/`,
      languages: { fa: '/fa/services/', en: '/en/services/', ar: '/ar/services/', 'x-default': '/fa/services/' },
    },
    openGraph: { type: 'website', url: `/${locale}/services/`, siteName: 'Parsian IT', title: TITLES[locale as Locale], description },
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

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main id="main">
        <ServicesPageView locale={locale} messages={messages} items={items} steps={steps} />
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
