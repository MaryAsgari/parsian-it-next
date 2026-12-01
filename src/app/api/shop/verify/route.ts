import { NextResponse } from 'next/server';
import { getSiteUrl } from '@/lib/site-url';
import { getBook } from '@/config/books';
import { readCallback, verifyPayment } from '@/lib/payment';
import { recallOrder } from '@/lib/shop-orders';
import { createDownloadToken } from '@/lib/shop-token';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const cb = readCallback(searchParams);
  const transId = cb.ref;
  const orderId = cb.orderId;

  const stored = orderId ? recallOrder(orderId) : null;
  const bookId = searchParams.get('book') ?? stored?.bookId;
  const locale = searchParams.get('locale') ?? stored?.locale ?? 'fa';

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

  const amountToman = stored?.amountToman ?? book.priceToman;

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
