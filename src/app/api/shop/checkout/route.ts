import { NextResponse } from 'next/server';
import { BOOK_SHOP_ENABLED } from '@/config/features';
import { getBook } from '@/config/books';
import { createOrderId, requestPayment } from '@/lib/payment';
import { locales } from '@/lib/i18n';
import { getSiteUrl } from '@/lib/site-url';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  if (!BOOK_SHOP_ENABLED) return NextResponse.json({ error: 'not_available' }, { status: 404 });
  try {
    const body = await request.json();
    const bookId = String(body.bookId ?? '').trim();
    const name = String(body.name ?? '').trim();
    const email = String(body.email ?? '').trim();
    const mobile = String(body.mobile ?? '').trim().replace(/\D/g, '');
    const requestedLocale = String(body.locale ?? 'fa').trim();
    const locale = (locales as readonly string[]).includes(requestedLocale) ? requestedLocale : 'fa';

    if (!bookId || !name || !email || !mobile) {
      return NextResponse.json({ error: 'missing_fields' }, { status: 400 });
    }

    if (!EMAIL_RE.test(email) || email.length > 254) {
      return NextResponse.json({ error: 'invalid_email' }, { status: 400 });
    }

    if (mobile.length < 10) {
      return NextResponse.json({ error: 'invalid_mobile' }, { status: 400 });
    }

    const book = getBook(bookId);
    if (!book) {
      return NextResponse.json({ error: 'book_not_found' }, { status: 404 });
    }

    const orderId = createOrderId();
    // The callback carries the book and locale. The amount is never taken from the callback:
    // verify re-derives it from the book, so a changed book id fails the gateway amount check.
    const callback = new URL('/api/shop/verify/', getSiteUrl());
    callback.searchParams.set('book', book.id);
    callback.searchParams.set('locale', locale);
    const callbackUrl = callback.toString();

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
