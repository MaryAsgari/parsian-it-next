import 'server-only';
import { createHmac, timingSafeEqual } from 'crypto';

/**
 * توکن امضاشدهٔ دسترسی به سفارش افزونه (دانلود + نمایش مجوز).
 * با پیشوند دامنه امضا می‌شود تا با توکن‌های فروشگاه کتاب قابل جابه‌جایی نباشد.
 */
const DOMAIN = 'labs-plugin-v1';
const DEFAULT_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export interface PluginAccess {
  product: string;
  plan: string;
  orderId: string;
  licenseKey: string;
  email: string;
  exp: number;
}

function secret(): string {
  const s = process.env.SHOP_DOWNLOAD_SECRET ?? process.env.NEXTPAY_API_KEY ?? process.env.ZIBAL_MERCHANT;
  if (!s) throw new Error('SHOP_DOWNLOAD_SECRET is not configured');
  return s;
}

/** Without the secret a paid buyer gets no license page or download link. */
export function accessTokenConfigured(): boolean {
  try {
    return Boolean(secret());
  } catch {
    return false;
  }
}

function sign(payload: string): string {
  return createHmac('sha256', secret()).update(`${DOMAIN}.${payload}`).digest('base64url');
}

export function createPluginAccessToken(data: Omit<PluginAccess, 'exp'>, ttlMs = DEFAULT_TTL_MS): string {
  const body = Buffer.from(JSON.stringify({ ...data, exp: Date.now() + ttlMs })).toString('base64url');
  return `${body}.${sign(body)}`;
}

export function verifyPluginAccessToken(token: string): PluginAccess | null {
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  try {
    const a = Buffer.from(sig);
    const b = Buffer.from(sign(body));
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
    const data = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as PluginAccess;
    if (!data.product || !data.plan || !data.orderId || !data.licenseKey || !data.exp) return null;
    if (Date.now() > data.exp) return null;
    return data;
  } catch {
    return null;
  }
}
