import { defaultShareImage } from '@/lib/seo/og';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ServiceDetailView from '@/components/services/ServiceDetailView';
import { SERVICES, getService } from '@/content/services';
import { AREA_SERVED, BRAND, ORG_ID, PAGE_UI, SITE, breadcrumbLd, faqLd, ldJson } from '@/lib/seo-pages';
import { seoTitle } from '@/lib/seo-pages';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => SERVICES.map((s) => ({ locale, slug: s.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = getService(slug);
  if (!service || !locales.includes(locale as Locale)) return {};
  const c = service.copy[locale as Locale];
  const alt = pageAlternates(locale, `services/${slug}/`);
  return {
    title: { absolute: seoTitle(c.metaTitle) },
    description: c.metaDesc,
    alternates: alt,
    openGraph: { type: 'website', url: alt.canonical, siteName: 'Parsian IT', title: c.metaTitle, description: c.metaDesc, images: [defaultShareImage(locale)] },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: loc, slug } = await params;
  setContentLocale(loc);
  const service = getService(slug);
  if (!service || !locales.includes(loc as Locale)) notFound();
  const locale = loc as Locale;
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);
  const c = service.copy[locale];
  const ui = PAGE_UI[locale];
  const url = `${SITE}/${locale}/services/${slug}/`;
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url}#service`,
      name: c.name,
      serviceType: c.name,
      description: c.metaDesc,
      url,
      inLanguage: locale,
      provider: { '@id': ORG_ID },
      areaServed: AREA_SERVED,
      availableLanguage: ['en', 'ar', 'fa'],
    },
    faqLd(c.faqs, locale),
    breadcrumbLd([
      { name: BRAND[locale], url: `${SITE}/${locale}/` },
      { name: ui.services, url: `${SITE}/${locale}/services/` },
      { name: c.name, url },
    ]),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <Navbar locale={locale} messages={messages} />
      <main id="main">
        <ServiceDetailView service={service} locale={locale} />
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
