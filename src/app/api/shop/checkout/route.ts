import { NextResponse } from 'next/server';
import { BOOK_SHOP_ENABLED } from '@/config/features';
import { getBook } from '@/config/books';
import { createOrderId, requestPayment } from '@/lib/payment';
import { rememberOrder } from '@/lib/shop-orders';
import { getSiteUrl } from '@/lib/site-url';

export async function POST(request: Request) {
  if (!BOOK_SHOP_ENABLED) return NextResponse.json({ error: 'not_available' }, { status: 404 });
  try {
    const body = await request.json();
    const bookId = String(body.bookId ?? '').trim();
    const name = String(body.name ?? '').trim();
    const email = String(body.email ?? '').trim();
    const mobile = String(body.mobile ?? '').trim().replace(/\D/g, '');
    const locale = String(body.locale ?? 'fa').trim();

    if (!bookId || !name || !email || !mobile) {
      return NextResponse.json({ error: 'missing_fields' }, { status: 400 });
    }

    if (mobile.length < 10) {
      return NextResponse.json({ error: 'invalid_mobile' }, { status: 400 });
    }

    const book = getBook(bookId);
    if (!book) {
      return NextResponse.json({ error: 'book_not_found' }, { status: 404 });
    }

    const orderId = createOrderId();
    const callbackUrl = `${getSiteUrl()}/api/shop/verify/`;

    rememberOrder(orderId, {
      bookId: book.id,
      locale,
      amountToman: book.priceToman,
    });

    const { paymentUrl, ref } = await requestPayment({
      orderId,
      amountToman: book.priceToman,
      callbackUrl,
      mobile,
      payerName: name,
    });

    return NextResponse.json({ paymentUrl, transId: ref, orderId });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'checkout_failed';
    const code = err instanceof Error ? (err as Error & { code?: number }).code : undefined;
    console.error('Shop checkout error:', message, code ?? '');
    return NextResponse.json({ error: 'checkout_failed', detail: message }, { status: 500 });
  }
}
