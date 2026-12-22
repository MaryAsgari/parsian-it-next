import { notFound } from 'next/navigation';

export { notFoundMetadata as generateMetadata } from '@/components/not-found/metadata';

/** Addresses that match no other route, so they get the site's own 404 page (status 404). */
// Rendered per request: caching would store a page for every random address bots try.
export const dynamic = 'force-dynamic';

export default function MissingPage() {
  notFound();
}
