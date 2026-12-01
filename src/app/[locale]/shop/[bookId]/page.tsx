import { setContentLocale } from '@/lib/content-i18n/server';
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
  const title = book.title[locale as keyof typeof book.title] ?? book.title.fa;
  return { title: `${title} | Parsian IT` };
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
