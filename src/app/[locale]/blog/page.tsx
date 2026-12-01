import type { Metadata } from 'next';
import { setContentLocale } from '@/lib/content-i18n/server';
import { type Locale } from '@/lib/i18n';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SectionTitle from '@/components/ui/SectionTitle';
import { getMessages } from '@/lib/messages';
import { BLOG_POSTS } from '@/content/blog-posts';

export const metadata: Metadata = { title: 'وبلاگ | پارسیان آی‌تی' };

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

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="blog-page container-proto">
        <span className="sec-eyebrow-proto">وبلاگ</span>
        <SectionTitle as="h1" title="یادداشت‌های فنی و مدیریت محصول" className="blog-page__title" />
        <ul className="blog-list">
          {BLOG_POSTS.map((post) => (
            <li key={post.slug} className="blog-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="blog-card__cover" src={post.cover} alt="" loading="lazy" width={500} height={320} />
              <time className="blog-card__date">{post.date}</time>
              <h2 className="blog-card__title">{post.title}</h2>
              <p className="blog-card__excerpt">{post.excerpt}</p>
              <a href={`/${locale}/blog/${post.slug}/`} className="blog-card__link">ادامه مطلب</a>
            </li>
          ))}
        </ul>
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
