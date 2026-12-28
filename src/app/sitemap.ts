import type { MetadataRoute } from 'next';
import { locales } from '@/lib/i18n';
import { BLOG_POSTS, postLocales } from '@/content/blog-posts';
import { BOOK_SHOP_ENABLED } from '@/config/features';
import { SERVICES } from '@/content/services';
import { CASE_STUDIES } from '@/content/case-studies';
import { BOOKS } from '@/config/books';

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://parsianitco.com';

/** مسیرهای عمومی (بدون شناسهٔ پویا) */
const STATIC_PATHS = [
  '', 'about', 'about/maryam-askari', 'blog', 'contact', 'packages', 'portfolio', 'pricing', 'services', 'shop', 'videos', 'web-design',
  'plugins/ai-product-finder', 'plugins/ai-try-on', 'plugins/branch-locator', 'plugins/coffee-slider',
  'plugins/fabric-gallery', 'plugins/fit-tryon', 'plugins/garment-rack', 'plugins/gift-box',
  'plugins/hair-color', 'plugins/jewelry-engraving', 'plugins/jewelry-tryon', 'plugins/lip-studio', 'plugins/mannequin-360',
  'plugins/outfit-adviser', 'plugins/pizza-builder', 'plugins/product-configurator', 'plugins/product-finder',
  'plugins/ramp-slider', 'plugins/shoppable-reels', 'plugins/skin-routine-advisor', 'plugins/smart-bundle',
  'plugins/smart-compare', 'plugins/smart-size-finder', 'plugins/sofa-studio',
  'case-studies',
  ...SERVICES.map((s) => `services/${s.slug}`),
  ...CASE_STUDIES.map((c) => `case-studies/${c.slug}`),
];

/** Pages whose content exists in Persian only for now: listed once, at /fa/, with no hreflang. */
const FA_ONLY = new Set<string>([]);

/** Pages written in only some languages: listed in those, with hreflang between them. */
const PARTIAL_LOCALES: Record<string, readonly string[]> = { packages: ['en', 'ar'] };

/** Persian pages that share a path with en/ar pages but are different content: listed alone, no hreflang. */
const FA_STANDALONE = new Set<string>(['packages']);

/**
 * lastmod: only blog posts carry one (their real publish date). Static pages used to get the build time,
 * which changed on every deploy; Google ignores a lastmod that is always "now", so it is left out until
 * pages have a real last-edited date.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];
  for (const path of STATIC_PATHS) {
    if (path === 'shop' && !BOOK_SHOP_ENABLED) continue;
    if (FA_ONLY.has(path)) {
      entries.push({ url: `${BASE}/fa/${path}/`, changeFrequency: 'weekly', priority: 0.6 });
      continue;
    }
    if (FA_STANDALONE.has(path)) {
      entries.push({ url: `${BASE}/fa/${path}/`, changeFrequency: 'monthly', priority: 0.9 });
    }
    const partial = PARTIAL_LOCALES[path];
    if (partial) {
      const languages: Record<string, string> = {};
      for (const l of partial) languages[l] = `${BASE}/${l}/${path}/`;
      languages['x-default'] = languages.en ?? languages[partial[0]];
      for (const l of partial) {
        entries.push({ url: `${BASE}/${l}/${path}/`, changeFrequency: 'monthly', priority: 0.8, alternates: { languages } });
      }
      continue;
    }
    const languages: Record<string, string> = {};
    for (const l of locales) languages[l] = `${BASE}/${l}/${path ? path + '/' : ''}`;
    // x-default = English, for visitors whose language is not fa/en/ar
    languages['x-default'] = `${BASE}/en/${path ? path + '/' : ''}`;
    for (const l of locales) {
      entries.push({
        url: `${BASE}/${l}/${path ? path + '/' : ''}`,
        changeFrequency: path === '' ? 'weekly' : 'monthly',
        priority: path === '' ? 1 : path.startsWith('services/') ? 0.9 : path.startsWith('case-studies/') ? 0.8 : 0.7,
        alternates: { languages },
      });
    }
  }
  // Blog posts: only the languages each post is written in, with hreflang between them.
  for (const post of BLOG_POSTS) {
    const langs = postLocales(post);
    const languages: Record<string, string> = {};
    for (const l of langs) languages[l] = `${BASE}/${l}/blog/${post.slug}/`;
    languages['x-default'] = languages.en ?? languages[langs[0]];
    for (const l of langs) {
      entries.push({
        url: `${BASE}/${l}/blog/${post.slug}/`,
        lastModified: new Date(post.date) > now ? now : new Date(post.date),
        changeFrequency: 'monthly',
        priority: 0.6,
        alternates: langs.length > 1 ? { languages } : undefined,
      });
    }
  }
  // Book pages in the shop, only while the shop is on.
  if (BOOK_SHOP_ENABLED) {
    for (const book of BOOKS) {
      const languages: Record<string, string> = {};
      for (const l of locales) languages[l] = `${BASE}/${l}/shop/${book.id}/`;
      languages['x-default'] = languages.en;
      for (const l of locales) {
        entries.push({ url: `${BASE}/${l}/shop/${book.id}/`, changeFrequency: 'monthly', priority: 0.5, alternates: { languages } });
      }
    }
  }
  return entries;
}
