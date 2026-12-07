import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CaseStudiesIndex from '@/components/case-studies/CaseStudiesIndex';
import { CASE_STUDIES } from '@/content/case-studies';
import { BRAND, PAGE_UI, SITE, breadcrumbLd, ldJson } from '@/lib/seo-pages';
import { seoTitle } from '@/lib/seo-pages';

const TITLES: Record<Locale, string> = {
  en: 'Case Studies: Software, AI and App Projects | Parsian IT',
  ar: 'دراسات حالة: مشاريع برمجيات وذكاء اصطناعي وتطبيقات | بارسيان آي تي',
  fa: 'نمونه‌کارهای تفصیلی: پروژه‌های نرم‌افزار، هوش مصنوعی و اپ | پارسیان آی‌تی',
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) return {};
  const l = locale as Locale;
  return {
    title: { absolute: seoTitle(TITLES[l]) },
    description: PAGE_UI[l].casesSub,
    alternates: pageAlternates(locale, 'case-studies/'),
  };
}

export default async function CaseStudiesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  setContentLocale(loc);
  if (!locales.includes(loc as Locale)) notFound();
  const locale = loc as Locale;
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: CASE_STUDIES.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/${locale}/case-studies/${c.slug}/`, name: c.copy[locale].name })),
    },
    breadcrumbLd([
      { name: BRAND[locale], url: `${SITE}/${locale}/` },
      { name: PAGE_UI[locale].caseStudies, url: `${SITE}/${locale}/case-studies/` },
    ]),
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <Navbar locale={locale} messages={messages} />
      <main id="main">
        <CaseStudiesIndex locale={locale} />
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
