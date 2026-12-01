import { createHmac, timingSafeEqual } from 'crypto';
import type { BookId } from '@/config/books';

const DEFAULT_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function secret(): string {
  const s = process.env.SHOP_DOWNLOAD_SECRET ?? process.env.NEXTPAY_API_KEY ?? process.env.ZIBAL_MERCHANT;
  if (!s) throw new Error('SHOP_DOWNLOAD_SECRET is not configured');
  return s;
}

function sign(payload: string): string {
  return createHmac('sha256', secret()).update(payload).digest('base64url');
}

export function createDownloadToken(bookId: BookId, transId: string, orderId: string): string {
  const exp = Date.now() + DEFAULT_TTL_MS;
  const body = Buffer.from(JSON.stringify({ bookId, transId, orderId, exp })).toString('base64url');
  return `${body}.${sign(body)}`;
}

export function verifyDownloadToken(token: string): {
  bookId: BookId;
  transId: string;
  orderId: string;
} | null {
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;

  const expected = sign(body);
  try {
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  } catch {
    return null;
  }

  try {
    const data = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as {
      bookId: BookId;
      transId: string;
      orderId: string;
      exp: number;
    };
    if (!data.bookId || !data.transId || !data.orderId || !data.exp) return null;
    if (Date.now() > data.exp) return null;
    return { bookId: data.bookId, transId: data.transId, orderId: data.orderId };
  } catch {
    return null;
  }
}
