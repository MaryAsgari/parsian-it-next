import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import NotFoundView from './NotFoundView';

/** Loads the menu labels of the three languages for NotFoundView, which knows the page's language. */
export default async function NotFoundPage() {
  const entries = await Promise.all(
    locales.map(async (locale) => {
      const flat = flattenMessages(await getMessages(locale));
      return [locale, Object.fromEntries(Object.entries(flat).filter(([key]) => key.startsWith('nav.')))] as const;
    }),
  );
  return <NotFoundView navMessages={Object.fromEntries(entries) as Record<Locale, Record<string, string>>} />;
}
