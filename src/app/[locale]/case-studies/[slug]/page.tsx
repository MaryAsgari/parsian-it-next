import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CaseStudyView from '@/components/case-studies/CaseStudyView';
import { CASE_STUDIES, getCaseStudy } from '@/content/case-studies';
import { BRAND, ORG_ID, PAGE_UI, SITE, breadcrumbLd, ldJson } from '@/lib/seo-pages';
import { seoTitle } from '@/lib/seo-pages';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => CASE_STUDIES.map((c) => ({ locale, slug: c.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs || !locales.includes(locale as Locale)) return {};
  const c = cs.copy[locale as Locale];
  const alt = pageAlternates(locale, `case-studies/${slug}/`);
  const image = `${SITE}${cs.images[0]}`;
  return {
    title: { absolute: seoTitle(c.metaTitle) },
    description: c.metaDesc,
    alternates: alt,
    openGraph: { type: 'article', url: alt.canonical, siteName: 'Parsian IT', title: c.metaTitle, description: c.metaDesc, images: [{ url: image }] },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: loc, slug } = await params;
  setContentLocale(loc);
  const cs = getCaseStudy(slug);
  if (!cs || !locales.includes(loc as Locale)) notFound();
  const locale = loc as Locale;
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);
  const c = cs.copy[locale];
  const ui = PAGE_UI[locale];
  const url = `${SITE}/${locale}/case-studies/${slug}/`;
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: c.h1,
      description: c.metaDesc,
      inLanguage: locale,
      url,
      image: cs.images.map((i) => `${SITE}${i}`),
      author: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
      about: { '@type': 'CreativeWork', name: c.name, ...(cs.url ? { url: cs.url } : {}) },
    },
    breadcrumbLd([
      { name: BRAND[locale], url: `${SITE}/${locale}/` },
      { name: ui.caseStudies, url: `${SITE}/${locale}/case-studies/` },
      { name: c.name, url },
    ]),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <Navbar locale={locale} messages={messages} />
      <main id="main">
        <CaseStudyView cs={cs} locale={locale} />
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
