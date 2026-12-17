import { defaultShareImage } from '@/lib/seo/og';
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
  const descriptions: Record<string, string> = {
    fa: 'کتاب‌های مریم عسکری، مدیرعامل پارسیان آی‌تی: مدیریت پروژه در عصر هوش مصنوعی و زن مدیر. خرید آنلاین و دانلود فوری.',
    en: 'Books by Maryam Askari, CEO of Parsian IT: project management in the age of AI, and Woman Manager. Buy online and download right away.',
    ar: 'كتب مريم عسكري، المديرة التنفيذية لبارسيان آي تي: إدارة المشاريع في عصر الذكاء الاصطناعي والمرأة المديرة. اشترِ عبر الإنترنت ونزّل فورًا.',
  };
  const title = titles[locale] ?? titles.fa;
  const description = descriptions[locale] ?? descriptions.fa;
  const alternates = pageAlternates(locale, 'shop/');
  return {
    title,
    description,
    alternates,
    openGraph: { type: 'website', url: alternates.canonical, siteName: 'Parsian IT', title, description, images: [defaultShareImage(locale)] },
  };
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
