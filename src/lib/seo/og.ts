import { SITE_URL } from './site';

const ALT: Record<string, string> = {
  fa: 'پارسیان آی‌تی: طراحی سایت، اپلیکیشن، CRM و عامل هوش مصنوعی',
  en: 'Parsian IT: websites, apps, custom CRM and AI agents',
  ar: 'بارسيان آي تي: تصميم المواقع والتطبيقات وأنظمة CRM ووكلاء الذكاء الاصطناعي',
};

/** The branded 1200×630 share image for a locale (public/og/default-<locale>.png). */
export function defaultShareImage(locale: string) {
  const l = locale in ALT ? locale : 'fa';
  return { url: `${SITE_URL}/og/default-${l}.png`, width: 1200, height: 630, alt: ALT[l], type: 'image/png' };
}

/** openGraph.images + twitter fields for pages that have no image of their own. */
export function shareImageMeta(locale: string, title?: string, description?: string) {
  const image = defaultShareImage(locale);
  return {
    images: [image],
    twitter: { card: 'summary_large_image' as const, title, description, images: [image.url] },
  };
}
