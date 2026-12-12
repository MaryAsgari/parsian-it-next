import { ldJson, pageBreadcrumbLd } from '@/lib/seo-pages';
import { pageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PortfolioPageSite from '@/components/portfolio/site/PortfolioPageSite';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const TITLES: Record<string, string> = {
  fa: 'نمونه‌کارها | پارسیان آی‌تی',
  en: 'Portfolio | Parsian IT',
  ar: 'الأعمال | Parsian IT',
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const raw = (await getMessages((locales.includes(locale as Locale) ? locale : 'fa') as Locale)) as Record<string, Record<string, unknown>>;
  return {
    title: { absolute: TITLES[locale] ?? TITLES.fa },
    description: String(raw.portfolioPage?.sub ?? ''),
    alternates: pageAlternates(locale, 'portfolio/'),
  };
}

export default async function PortfolioPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  setContentLocale(loc);
  if (!locales.includes(loc as Locale)) notFound();
  const locale = loc as Locale;
  const raw = (await getMessages(locale)) as Record<string, Record<string, unknown>>;
  const messages = flattenMessages(raw as Record<string, unknown>);
  const categories = (raw.portfolioPage?.categories as Record<string, string>) ?? {};

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(pageBreadcrumbLd(locale, 'portfolio')) }} />
        <PortfolioPageSite locale={locale} messages={messages} categories={categories} />
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
