import { NextResponse } from 'next/server';
import { getBook } from '@/config/books';
import { nextpayVerifyPayment } from '@/lib/nextpay';
import { recallOrder } from '@/lib/shop-orders';
import { createDownloadToken } from '@/lib/shop-token';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const transId = searchParams.get('trans_id');
  const orderId = searchParams.get('order_id');

  const stored = orderId ? recallOrder(orderId) : null;
  const bookId = searchParams.get('book') ?? stored?.bookId;
  const locale = searchParams.get('locale') ?? stored?.locale ?? 'fa';

  const failPath = bookId ? `/${locale}/shop/${bookId}` : `/${locale}/shop`;
  const failUrl = new URL(failPath, request.url);
  failUrl.searchParams.set('payment', 'failed');

  if (!transId || !orderId || !bookId) {
    return NextResponse.redirect(failUrl);
  }

  const book = getBook(bookId);
  if (!book) {
    return NextResponse.redirect(failUrl);
  }

  const amountToman = stored?.amountToman ?? book.priceToman;

  try {
    await nextpayVerifyPayment({
      orderId,
      transId,
      amountToman,
    });

    const token = createDownloadToken(book.id, transId, orderId);
    const successUrl = new URL(`/${locale}/shop/success`, request.url);
    successUrl.searchParams.set('token', token);
    return NextResponse.redirect(successUrl);
  } catch (err) {
    console.error('Shop verify error:', err);
    return NextResponse.redirect(failUrl);
  }
}
