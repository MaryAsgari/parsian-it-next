import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import CatalogPluginLanding, { catalogMetadata } from '@/components/labs/CatalogPluginLanding';
import { getCatalogPlugin } from '@/config/products/plugin-catalog';

const PLUGIN = getCatalogPlugin('skin-routine-advisor');

export function generateStaticParams() {
  return [{ locale: 'fa' }];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== 'fa') return {};
  return catalogMetadata(PLUGIN);
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  if (loc !== 'fa') notFound();
  const locale = loc as Locale;
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);
  return <CatalogPluginLanding p={PLUGIN} locale={locale} messages={messages} />;
}
