import { pageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import { BOOK_SHOP_ENABLED } from '@/config/features';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BOOKS, getBook } from '@/config/books';
import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BookCheckout from '@/components/shop/BookCheckout';
import RevealObserver from '@/components/shared/RevealObserver';

export async function generateStaticParams() {
  return locales.flatMap((locale) => BOOKS.map((book) => ({ locale, bookId: book.id })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; bookId: string }>;
}): Promise<Metadata> {
  const { locale, bookId } = await params;
  const book = getBook(bookId);
  if (!book) return { title: 'Parsian IT' };
  const l = (locales as readonly string[]).includes(locale) ? (locale as Locale) : 'fa';
  // absolute: the layout's title template would otherwise add "| Parsian IT" a second time
  const title = `${book.title[l]}: ${book.subtitle[l]} | ${l === 'fa' ? 'پارسیان آی‌تی' : l === 'ar' ? 'بارسيان آي تي' : 'Parsian IT'}`;
  const description = book.description[l].slice(0, 160);
  const alternates = pageAlternates(l, `shop/${book.id}/`);
  return {
    title: { absolute: title },
    description,
    alternates,
    // the shop can be switched off while the payment gateway is reviewed; then the page is a 404 anyway
    robots: BOOK_SHOP_ENABLED ? undefined : { index: false },
    openGraph: { type: 'website', url: alternates.canonical, siteName: 'Parsian IT', title, description, images: [book.cover] },
  };
}

export default async function BookCheckoutPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; bookId: string }>;
  searchParams: Promise<{ payment?: string }>;
}) {
  if (!BOOK_SHOP_ENABLED) notFound();
  const { locale: loc, bookId } = await params;
  setContentLocale(loc);
  const { payment } = await searchParams;
  const locale = loc as Locale;
  const book = getBook(bookId);
  if (!book) notFound();

  const raw = await getMessages(locale);
  const messages = flattenMessages(raw as Record<string, unknown>);

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="pt-16">
        <BookCheckout
          locale={locale}
          messages={messages}
          book={book}
          paymentFailed={payment === 'failed'}
        />
      </main>
      <Footer locale={locale} messages={messages} />
      <RevealObserver />
    </>
  );
}
