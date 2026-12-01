import 'server-only';
import { randomBytes } from 'crypto';

/** بدون حروف مبهم (0/O، 1/I/L) */
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

/** نمونه: PSR-7KQ2-M9XA-T4HD-3WNE */
export function generateLicenseKey(prefix: string): string {
  const bytes = randomBytes(16);
  const chars = Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]);
  const groups = [0, 4, 8, 12].map((i) => chars.slice(i, i + 4).join(''));
  return `${prefix}-${groups.join('-')}`;
}

export function addMonths(date: Date, months: number): Date {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}

/** دامنهٔ سایت را به شکل یکنواخت ذخیره می‌کند: example.com */
export function normalizeDomain(input: string): string {
  const raw = input.trim().toLowerCase();
  if (!raw) return '';
  try {
    const url = new URL(raw.includes('://') ? raw : `https://${raw}`);
    return url.hostname.replace(/^www\./, '');
  } catch {
    return raw.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];
  }
}
