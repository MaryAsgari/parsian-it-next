import type { Metadata } from 'next';
import { pageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import { type Locale } from '@/lib/i18n';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SectionTitle from '@/components/ui/SectionTitle';
import { getMessages } from '@/lib/messages';
import { BLOG_POSTS } from '@/content/blog-posts';

/** UI text around the posts. The posts themselves are written in Persian only (for now). */
const UI: Record<string, { title: string; eyebrow: string; heading: string; more: string; note?: string }> = {
  fa: { title: 'وبلاگ | پارسیان آی‌تی', eyebrow: 'وبلاگ', heading: 'یادداشت‌های فنی و مدیریت محصول', more: 'ادامه مطلب' },
  en: {
    title: 'Blog | Parsian IT',
    eyebrow: 'Blog',
    heading: 'Notes on software and product management',
    more: 'Read (in Persian)',
    note: 'Our articles are in Persian for now. English versions are on the way.',
  },
  ar: {
    title: 'المدونة | بارسيان آي تي',
    eyebrow: 'المدونة',
    heading: 'ملاحظات في البرمجيات وإدارة المنتجات',
    more: 'اقرأ (بالفارسية)',
    note: 'مقالاتنا متاحة بالفارسية حاليًا، والنسخ العربية قيد الإعداد.',
  },
};

/**
 * SEO: until the posts are translated, /en/blog/ and /ar/blog/ would show Persian text to English and Arabic
 * readers. They stay usable, but are kept out of the index and point to the Persian page as canonical.
 */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const ui = UI[locale] ?? UI.fa;
  if (locale === 'fa') return { title: { absolute: ui.title }, description: 'یادداشت‌های پارسیان آی‌تی دربارهٔ مدیریت محصول، توسعهٔ نرم‌افزار و هوش مصنوعی در محصولات واقعی.', alternates: { canonical: pageAlternates('fa', 'blog/').canonical } };
  return {
    title: { absolute: ui.title },
    alternates: { canonical: pageAlternates('fa', 'blog/').canonical },
    robots: { index: false, follow: true },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  setContentLocale(loc);
  const locale = loc as Locale;
  const raw = (await getMessages(locale)) as Record<string, unknown>;
  const messages: Record<string, string> = {};
  const flatten = (o: Record<string, unknown>, p = '') => {
    for (const [k, v] of Object.entries(o)) {
      const key = p ? p + '.' + k : k;
      if (typeof v === 'string') messages[key] = v;
      else if (v && typeof v === 'object' && !Array.isArray(v)) flatten(v as Record<string, unknown>, key);
    }
  };
  flatten(raw);
  const ui = UI[locale] ?? UI.fa;

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="blog-page container-proto">
        <span className="sec-eyebrow-proto">{ui.eyebrow}</span>
        <SectionTitle as="h1" title={ui.heading} className="blog-page__title" />
        {ui.note && <p className="blog-page__note">{ui.note}</p>}
        <ul className="blog-list">
          {BLOG_POSTS.map((post) => (
            <li key={post.slug} className="blog-card" lang={locale === 'fa' ? undefined : 'fa'} dir="rtl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="blog-card__cover" src={post.cover} alt="" loading="lazy" width={500} height={320} />
              <time className="blog-card__date">{post.date}</time>
              <h2 className="blog-card__title">{post.title}</h2>
              <p className="blog-card__excerpt">{post.excerpt}</p>
              <a href={`/${locale}/blog/${post.slug}/`} className="blog-card__link">{ui.more}</a>
            </li>
          ))}
        </ul>
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
