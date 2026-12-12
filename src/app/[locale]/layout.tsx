import type { Metadata } from 'next';
import '../globals.css';
import HtmlDocument from '@/components/layout/HtmlDocument';
import { baseMetadata } from '@/lib/seo/site';
import { defaultShareImage } from '@/lib/seo/og';
import { notFound } from 'next/navigation';
import { locales, localeConfig, type Locale } from '@/lib/i18n';
import LocaleRoot from '@/components/layout/LocaleRoot';
import { clientDict, ctFor, setContentLocale } from '@/lib/content-i18n/server';

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

/** Default title and description in the page's own language (pages can override). */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const ct = ctFor(locale);
  const brand = locale === 'fa' ? 'پارسیان آی‌تی' : locale === 'ar' ? 'بارسيان آي تي' : 'Parsian IT';
  return {
    ...baseMetadata,
    title: { default: locale === 'en' ? 'Parsian IT' : `Parsian IT | ${brand}`, template: '%s | Parsian IT' },
    description: ct('ایده شما، محصول بعدی بازار — Parsian IT ایده‌های خام را به محصولات نرم‌افزاری مقیاس‌پذیر تبدیل می‌کند | Quality is our business plan'),
    openGraph: { type: 'website', url: `https://parsianitco.com/${locale}/`, siteName: 'Parsian IT', locale: ct.og, images: [defaultShareImage(locale)] },
    twitter: { card: 'summary_large_image', images: [defaultShareImage(locale).url] },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  setContentLocale(locale);

  return (
    <HtmlDocument lang={locale} dir={localeConfig[locale as Locale].dir}>
      <LocaleRoot locale={locale as Locale} contentDict={await clientDict(locale)}>
        {children}
      </LocaleRoot>
    </HtmlDocument>
  );
}
