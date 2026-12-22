// Public base URL used in customer review links. Always the public site, never
// the request host or localhost: these links are sent to customers.
// NEXT_PUBLIC_SITE_URL is inlined at build time (this is also used in a client
// component), so it must be set in the build environment; otherwise we fall back
// to the production domain.
const PRODUCTION_SITE_URL = 'https://parsianitco.com';

function reviewBaseUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL ?? '').trim();
  if (!raw || /^https?:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0)(:\d+)?(\/|$)/i.test(raw)) {
    return PRODUCTION_SITE_URL;
  }
  return raw.replace(/\/+$/, '');
}

export function buildReviewLink(token: string): string {
  return `${reviewBaseUrl()}/review/${token}/`;
}
