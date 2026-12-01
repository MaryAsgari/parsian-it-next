import { NextResponse } from 'next/server';
import { getSiteUrl } from '@/lib/site-url';
import { getBook } from '@/config/books';
import { readCallback, verifyPayment } from '@/lib/payment';
import { locales, type Locale } from '@/lib/i18n';
import { createDownloadToken } from '@/lib/shop-token';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const cb = readCallback(searchParams);
  const transId = cb.ref;
  const orderId = cb.orderId;

  const bookId = searchParams.get('book');
  const requestedLocale = searchParams.get('locale') ?? 'fa';
  const locale: Locale = (locales as readonly string[]).includes(requestedLocale) ? (requestedLocale as Locale) : 'fa';

  const failPath = bookId ? `/${locale}/shop/${bookId}` : `/${locale}/shop`;
  const failUrl = new URL(failPath, getSiteUrl());
  failUrl.searchParams.set('payment', 'failed');

  if (!transId || !orderId || !bookId || !cb.gateway || !cb.ok) {
    return NextResponse.redirect(failUrl);
  }

  const book = getBook(bookId);
  if (!book) {
    return NextResponse.redirect(failUrl);
  }

  const amountToman = book.priceToman;

  try {
    await verifyPayment({ gateway: cb.gateway, orderId, ref: transId, amountToman });

    const token = createDownloadToken(book.id, transId, orderId);
    const successUrl = new URL(`/${locale}/shop/success/`, getSiteUrl());
    successUrl.searchParams.set('token', token);
    return NextResponse.redirect(successUrl);
  } catch (err) {
    console.error('Shop verify error:', err);
    return NextResponse.redirect(failUrl);
  }
}
