import { notFound } from 'next/navigation';
import { setContentLocale } from '@/lib/content-i18n/server';
import { type Locale } from '@/lib/i18n';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SectionTitle from '@/components/ui/SectionTitle';
import { getMessages } from '@/lib/messages';
import { BLOG_POSTS, getBlogPost } from '@/content/blog-posts';

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: loc, slug } = await params;
  setContentLocale(loc);
  const locale = loc as Locale;
  const post = getBlogPost(slug);
  if (!post) notFound();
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
      <main className="blog-page blog-post container-proto">
        <a href={`/${locale}/blog/`} className="blog-card__link">بازگشت به وبلاگ</a>
        <time className="blog-card__date">{post.date}</time>
        <SectionTitle as="h1" title={post.title} className="blog-page__title" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="blog-post__cover" src={post.cover} alt="" width={500} height={320} />
        {post.body.map((para, i) => (
          <p key={i} className="blog-post__para">{para}</p>
        ))}
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
