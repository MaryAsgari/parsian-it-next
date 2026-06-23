import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n';
import LocaleRoot from '@/components/layout/LocaleRoot';

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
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

  return <LocaleRoot locale={locale as Locale}>{children}</LocaleRoot>;
}
