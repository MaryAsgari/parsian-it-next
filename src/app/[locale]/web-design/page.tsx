import { pageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollingTrends from '@/components/sections/web-design/ScrollingTrends';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const titles: Record<string, string> = {
    fa: 'طراحی وبسایت | پارسیان آی‌تی',
    en: 'Web Design | Parsian IT',
    ar: 'تصميم المواقع | Parsian IT',
  };
  return { title: titles[locale] ?? titles.fa, alternates: pageAlternates(locale, 'web-design/') };
}

function flatten(o: Record<string, unknown>, out: Record<string, string>, p = '') {
  for (const [k, v] of Object.entries(o)) {
    const key = p ? `${p}.${k}` : k;
    if (typeof v === 'string') out[key] = v;
    else if (v && typeof v === 'object') flatten(v as Record<string, unknown>, out, key);
  }
  return out;
}

export default async function WebDesignPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  setContentLocale(loc);
  const locale = loc as Locale;
  if (!locales.includes(locale)) notFound();
  const messages = flatten((await getMessages(locale)) as Record<string, unknown>, {});

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="web-design-page">
        <ScrollingTrends locale={locale} messages={messages} />
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
