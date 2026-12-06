import { pageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import { BOOK_SHOP_ENABLED } from '@/config/features';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BookShop from '@/components/shop/BookShop';
import RevealObserver from '@/components/shared/RevealObserver';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const titles: Record<string, string> = {
    fa: 'کتاب و دوره | پارسیان آی‌تی',
    en: 'Books & Courses | Parsian IT',
    ar: 'الكتب والدورات | بارسيان IT',
  };
  return { title: titles[locale] ?? titles.fa, alternates: pageAlternates(locale, 'shop/') };
}

export default async function ShopPage({ params }: { params: Promise<{ locale: string }> }) {
  if (!BOOK_SHOP_ENABLED) notFound();
  const { locale: loc } = await params;
  setContentLocale(loc);
  const locale = loc as Locale;
  const raw = await getMessages(locale);
  const messages = flattenMessages(raw as Record<string, unknown>);

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="pt-16">
        <BookShop locale={locale} messages={messages} />
      </main>
      <Footer locale={locale} messages={messages} />
      <RevealObserver />
    </>
  );
}
