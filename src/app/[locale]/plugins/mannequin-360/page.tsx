import { setContentLocale } from '@/lib/content-i18n/server';
import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import CatalogPluginLanding, { catalogMetadata } from '@/components/labs/CatalogPluginLanding';
import Mannequin360Demo from '@/components/labs/mannequin-360/Mannequin360Demo';
import { getCatalogPlugin } from '@/config/products/plugin-catalog';

const PLUGIN = getCatalogPlugin('mannequin-360');

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setContentLocale(locale);
  return catalogMetadata(PLUGIN);
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  setContentLocale(loc);
  const locale = loc as Locale;
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);
  return <CatalogPluginLanding p={PLUGIN} locale={locale} messages={messages} liveDemo={<Mannequin360Demo />} />;
}
