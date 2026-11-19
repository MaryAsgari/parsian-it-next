import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { Locale } from '@/lib/i18n';
import EditionLanding, { editionMetadata } from '@/components/labs/EditionLanding';
import { getEditionProduct } from '@/config/products/editions';

const PRODUCT = getEditionProduct('smart-size-finder');

/** Re-rendered hourly so the launch offer and checkout switch follow the server's settings. */
export const revalidate = 3600;

export function generateStaticParams() {
  return [{ locale: 'fa' }];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return locale === 'fa' ? editionMetadata(PRODUCT) : {};
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== 'fa') notFound();
  return <EditionLanding product={PRODUCT} locale={locale as Locale} />;
}
