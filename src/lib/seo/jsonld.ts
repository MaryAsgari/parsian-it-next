import { SITE_URL } from './site';

const HOME: Record<string, string> = { fa: 'خانه', en: 'Home', ar: 'الرئيسية' };

/** BreadcrumbList from the locale home to the current page; each path is relative to /<locale>. */
export function breadcrumbJsonLd(locale: string, trail: { name: string; path: string }[]) {
  const crumbs = [{ name: HOME[locale] ?? HOME.fa, path: '/' }, ...trail];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}/${locale}${c.path}`,
    })),
  };
}
