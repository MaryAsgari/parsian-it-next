import { locales } from '@/lib/i18n';

/**
 * The 404 page as a prerendered route. The middleware serves it, with status 404, for addresses
 * that have no language in them (/foo/), because those never reach a not-found boundary.
 */
export { default } from '@/components/not-found/NotFoundPage';
export { notFoundMetadata as generateMetadata } from '@/components/not-found/metadata';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
