const PRODUCTION_SITE_URL = 'https://parsianitco.com';

/**
 * Public address of the site, used for the payment gateway's return links and buyers' download links.
 * Without NEXT_PUBLIC_SITE_URL / SITE_URL a production server uses the real domain, never localhost:
 * a buyer sent back to localhost has paid, but the payment is never verified.
 */
export function getSiteUrl(): string {
  const url = (process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || '').trim();
  if (url) return url.replace(/\/+$/, '');
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return process.env.NODE_ENV === 'production' ? PRODUCTION_SITE_URL : 'http://localhost:3000';
}
