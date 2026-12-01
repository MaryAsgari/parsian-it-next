import { setContentLocale } from '@/lib/content-i18n/server';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ShopSuccess from '@/components/shop/ShopSuccess';
import RevealObserver from '@/components/shared/RevealObserver';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const titles: Record<string, string> = {
    fa: 'خرید موفق | پارسیان آی‌تی',
    en: 'Purchase Successful | Parsian IT',
    ar: 'شراء ناجح | بارسيان IT',
  };
  return { title: titles[locale] ?? titles.fa };
}

export default async function ShopSuccessPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ token?: string }>;
}) {
  const { locale: loc } = await params;
  setContentLocale(loc);
  const { token } = await searchParams;
  const locale = loc as Locale;

  if (!token) redirect(`/${locale}/shop`);

  const raw = await getMessages(locale);
  const messages = flattenMessages(raw as Record<string, unknown>);

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="pt-16">
        <ShopSuccess locale={locale} messages={messages} token={token} />
      </main>
      <Footer locale={locale} messages={messages} />
      <RevealObserver />
    </>
  );
}
