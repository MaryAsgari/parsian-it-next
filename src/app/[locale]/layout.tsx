import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { preload } from 'react-dom';
import { locales, type Locale } from '@/lib/i18n';
import LocaleRoot from '@/components/layout/LocaleRoot';
import { clientDict, ctFor, setContentLocale } from '@/lib/content-i18n/server';

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

/** Default title, description and keywords in the page's own language (pages can override). */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const ct = ctFor(locale);
  const brand = locale === 'fa' ? 'پارسیان آی‌تی' : locale === 'ar' ? 'بارسيان آي تي' : 'Parsian IT';
  return {
    title: { default: locale === 'en' ? 'Parsian IT' : `Parsian IT | ${brand}`, template: '%s | Parsian IT' },
    description: ct('ایده شما، محصول بعدی بازار — Parsian IT ایده‌های خام را به محصولات نرم‌افزاری مقیاس‌پذیر تبدیل می‌کند | Quality is our business plan'),
    keywords: ['software company', 'mobile app', 'web development', 'AI', 'CRM', 'digital signage', brand],
    openGraph: { type: 'website', url: `https://parsianitco.com/${locale}/`, siteName: 'Parsian IT', locale: ct.og },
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
  // Performance: Persian pages render in Estedad. Preloading it lets the first paint use the right font,
  // instead of painting a fallback and shifting the layout when the font arrives (CLS).
  if (locale === 'fa') preload('/fonts/Estedad/Estedad-wght.woff2', { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });

  return (
    <LocaleRoot locale={locale as Locale} contentDict={await clientDict(locale)}>
      {children}
    </LocaleRoot>
  );
}
