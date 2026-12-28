/**
 * Shared bits for the service and case study pages: UI labels per locale and JSON-LD builders.
 */
import type { Locale } from '@/lib/i18n';

export const SITE = 'https://parsianitco.com';
export const ORG_ID = `${SITE}/#org`;

export const BRAND: Record<Locale, string> = { fa: 'پارسیان آی‌تی', en: 'Parsian IT', ar: 'بارسيان آي تي' };

export const PAGE_UI: Record<Locale, {
  home: string; services: string; caseStudies: string; deliver: string; fit: string; stack: string; process: string;
  related: string; relatedServices: string; faq: string; ctaTitle: string; ctaSub: string; cta: string; allServices: string;
  challenge: string; approach: string; results: string; outcome: string; visit: string; readCase: string; client: string;
  casesTitle: string; casesSub: string; learnMore: string; otherServices: string;
}> = {
  en: {
    home: 'Home', services: 'Services', caseStudies: 'Case studies', deliver: 'What we deliver', fit: 'Who it is for',
    stack: 'Typical stack', process: 'How we work', related: 'Related case studies', relatedServices: 'Services used', faq: 'Frequently asked questions',
    ctaTitle: 'Where should your project start?', ctaSub: 'Tell us what you need. In the first call we map the path, the timeline and a rough budget, free of charge.',
    cta: 'Book a free consultation', allServices: 'All services', challenge: 'The challenge', approach: 'What we built', results: 'Results',
    outcome: 'Outcome', visit: 'Visit the live product', readCase: 'Read the case study', client: 'Client',
    casesTitle: 'Case studies', casesSub: 'Real products we designed, built and run: the problem, what we built and what changed.',
    learnMore: 'Learn more', otherServices: 'Other services',
  },
  ar: {
    home: 'الرئيسية', services: 'الخدمات', caseStudies: 'دراسات الحالة', deliver: 'ما نقدمه', fit: 'لمن هذه الخدمة',
    stack: 'التقنيات المعتادة', process: 'كيف نعمل', related: 'دراسات حالة ذات صلة', relatedServices: 'الخدمات المستخدمة', faq: 'الأسئلة الشائعة',
    ctaTitle: 'من أين نبدأ مشروعك؟', ctaSub: 'أخبرنا بما تحتاج. في الجلسة الأولى نحدد المسار والجدول الزمني والتكلفة التقريبية مجانًا.',
    cta: 'احجز استشارة مجانية', allServices: 'كل الخدمات', challenge: 'التحدي', approach: 'ما الذي بنيناه', results: 'النتائج',
    outcome: 'الحصيلة', visit: 'زيارة المنتج', readCase: 'اقرأ دراسة الحالة', client: 'العميل',
    casesTitle: 'دراسات الحالة', casesSub: 'منتجات حقيقية صممناها وبنيناها وشغّلناها: المشكلة، وما بنيناه، وما الذي تغيّر.',
    learnMore: 'اعرف المزيد', otherServices: 'خدمات أخرى',
  },
  fa: {
    home: 'خانه', services: 'خدمات', caseStudies: 'نمونه‌کارهای تفصیلی', deliver: 'چه تحویل می‌دهیم', fit: 'برای چه کسانی',
    stack: 'فناوری‌های معمول', process: 'روش کار ما', related: 'نمونه‌کارهای مرتبط', relatedServices: 'خدمات به‌کاررفته', faq: 'پرسش‌های پرتکرار',
    ctaTitle: 'پروژه‌ات را از کجا شروع کنیم؟', ctaSub: 'نیازت را بگو. در جلسهٔ اول رایگان، مسیر، زمان‌بندی و هزینهٔ تقریبی را روشن می‌کنیم.',
    cta: 'رزرو مشاورهٔ رایگان', allServices: 'همهٔ خدمات', challenge: 'چالش', approach: 'چه ساختیم', results: 'نتیجه‌ها',
    outcome: 'حاصل کار', visit: 'دیدن محصول', readCase: 'خواندن نمونه‌کار', client: 'مشتری',
    casesTitle: 'نمونه‌کارهای تفصیلی', casesSub: 'محصولات واقعی که طراحی کردیم، ساختیم و اداره می‌کنیم: مسئله، راه‌حل و نتیجه.',
    learnMore: 'بیشتر بخوانید', otherServices: 'خدمات دیگر',
  },
};

export function breadcrumbLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}

export function faqLd(faqs: { q: string; a: string }[], lang: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

/** markets we serve: USA and Europe (English), UAE, Oman and Qatar (Arabic), Iran (Persian) */
export const AREA_SERVED = [
  { '@type': 'Country', name: 'United States' },
  { '@type': 'Place', name: 'Europe' },
  { '@type': 'Country', name: 'United Arab Emirates' },
  { '@type': 'Country', name: 'Oman' },
  { '@type': 'Country', name: 'Qatar' },
  { '@type': 'Country', name: 'Iran' },
];

/** a <script type="application/ld+json"> payload; `<` is escaped so text cannot close the tag */
export function ldJson(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/** Google shows about 60 characters of a title: past that, drop the trailing " | Brand" so the keywords stay visible. */
export function seoTitle(title: string, max = 60): string {
  if (title.length <= max) return title;
  const i = title.lastIndexOf(' | ');
  return i > 0 ? title.slice(0, i) : title;
}

const PAGE_CRUMB: Record<'about' | 'contact' | 'portfolio' | 'pricing' | 'packages' | 'blog' | 'videos', Record<Locale, string>> = {
  about: { fa: 'درباره ما', en: 'About', ar: 'من نحن' },
  contact: { fa: 'تماس با ما', en: 'Contact', ar: 'تواصل معنا' },
  portfolio: { fa: 'نمونه‌کارها', en: 'Portfolio', ar: 'أعمالنا' },
  pricing: { fa: 'قیمت‌ها', en: 'Pricing', ar: 'الأسعار' },
  packages: { fa: 'قیمت طراحی سایت', en: 'Packages', ar: 'الباقات' },
  blog: { fa: 'وبلاگ', en: 'Blog', ar: 'المدونة' },
  videos: { fa: 'ویدیوها', en: 'Videos', ar: 'الفيديوهات' },
};

/** Home › page BreadcrumbList for a top-level page such as /en/about/. */
export function pageBreadcrumbLd(locale: Locale, page: keyof typeof PAGE_CRUMB) {
  const ui = PAGE_UI[locale] ?? PAGE_UI.fa;
  return breadcrumbLd([
    { name: ui.home, url: `${SITE}/${locale}/` },
    { name: PAGE_CRUMB[page][locale] ?? PAGE_CRUMB[page].fa, url: `${SITE}/${locale}/${page}/` },
  ]);
}
