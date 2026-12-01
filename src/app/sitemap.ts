import type { MetadataRoute } from 'next';
import { locales } from '@/lib/i18n';

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://parsianitco.com';

/** مسیرهای عمومی (بدون شناسهٔ پویا) */
const STATIC_PATHS = [
  '', 'about', 'blog', 'contact', 'portfolio', 'pricing', 'services', 'shop', 'web-design',
  'plugins/ai-product-finder', 'plugins/ai-try-on', 'plugins/branch-locator', 'plugins/coffee-slider',
  'plugins/fabric-gallery', 'plugins/fit-tryon', 'plugins/garment-rack', 'plugins/gift-box',
  'plugins/hair-color', 'plugins/jewelry-engraving', 'plugins/jewelry-tryon', 'plugins/lip-studio',
  'plugins/outfit-adviser', 'plugins/pizza-builder', 'plugins/product-configurator', 'plugins/product-finder',
  'plugins/ramp-slider', 'plugins/shoppable-reels', 'plugins/skin-routine-advisor', 'plugins/smart-bundle',
  'plugins/smart-compare', 'plugins/smart-size-finder', 'plugins/sofa-studio',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];
  for (const path of STATIC_PATHS) {
    const languages: Record<string, string> = {};
    for (const l of locales) languages[l] = `${BASE}/${l}/${path ? path + '/' : ''}`;
    languages['x-default'] = `${BASE}/fa/${path ? path + '/' : ''}`;
    for (const l of locales) {
      entries.push({
        url: `${BASE}/${l}/${path ? path + '/' : ''}`,
        lastModified: now,
        changeFrequency: path === '' ? 'weekly' : 'monthly',
        priority: path === '' ? 1 : 0.7,
        alternates: { languages },
      });
    }
  }
  return entries;
}
