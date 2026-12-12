import { ORG_ID, SITE, ldJson, pageBreadcrumbLd } from '@/lib/seo-pages';
import type { Metadata } from 'next';
import { pageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import { type Locale } from '@/lib/i18n';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SectionTitle from '@/components/ui/SectionTitle';
import { getMessages } from '@/lib/messages';
import { postsFor } from '@/content/blog-posts';

/** Each blog index lists only the posts written in its own language. */
const UI: Record<Locale, { title: string; description: string; eyebrow: string; heading: string; more: string; dateLocale: string }> = {
  fa: {
    title: 'وبلاگ | پارسیان آی‌تی',
    description: 'یادداشت‌های پارسیان آی‌تی دربارهٔ مدیریت محصول، توسعهٔ نرم‌افزار و هوش مصنوعی در محصولات واقعی.',
    eyebrow: 'وبلاگ',
    heading: 'یادداشت‌های فنی و مدیریت محصول',
    more: 'ادامه مطلب',
    dateLocale: 'fa-IR',
  },
  en: {
    title: 'Blog: CRM, AI Agents & Product Management | Parsian IT',
    description: 'Practical articles on custom CRM, AI agents, product management and software delivery from the Parsian IT team.',
    eyebrow: 'Blog',
    heading: 'Notes on software and product management',
    more: 'Read article',
    dateLocale: 'en-US',
  },
  ar: {
    title: 'المدونة: البرمجيات وإدارة المنتجات | بارسيان آي تي',
    description: 'مقالات عملية عن إدارة المنتجات وتطوير البرمجيات ووكلاء الذكاء الاصطناعي من فريق بارسيان آي تي.',
    eyebrow: 'المدونة',
    heading: 'ملاحظات في البرمجيات وإدارة المنتجات',
    more: 'اقرأ المقالة',
    dateLocale: 'ar-AE',
  },
};

/** Blog with the posts listed on this index (only posts written in this language). */
function blogLd(locale: Locale, ui: { title: string; description: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    url: `${SITE}/${locale}/blog/`,
    name: ui.title,
    description: ui.description,
    inLanguage: locale,
    publisher: { '@id': ORG_ID },
    blogPost: postsFor(locale).map((post) => ({
      '@type': 'BlogPosting',
      headline: post.copy[locale]!.title,
      url: `${SITE}/${locale}/blog/${post.slug}/`,
      datePublished: post.date,
    })),
  };
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const ui = UI[locale as Locale] ?? UI.fa;
  return { title: { absolute: ui.title }, description: ui.description, alternates: pageAlternates(locale, 'blog/') };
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
  const fmt = new Intl.DateTimeFormat(ui.dateLocale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="blog-page container-proto">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson([blogLd(locale, ui), pageBreadcrumbLd(locale, 'blog')]) }} />
        <span className="sec-eyebrow-proto">{ui.eyebrow}</span>
        <SectionTitle as="h1" title={ui.heading} className="blog-page__title" />
        <ul className="blog-list">
          {postsFor(locale).map((post) => {
            const copy = post.copy[locale]!;
            return (
              <li key={post.slug} className="blog-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="blog-card__cover" src={post.cover} alt="" loading="lazy" width={500} height={320} />
                <time className="blog-card__date" dateTime={post.date}>
                  {locale === 'fa' && post.faDate ? post.faDate : fmt.format(new Date(post.date))}
                </time>
                <h2 className="blog-card__title">{copy.title}</h2>
                <p className="blog-card__excerpt">{copy.excerpt}</p>
                <a href={`/${locale}/blog/${post.slug}/`} className="blog-card__link">{ui.more}</a>
              </li>
            );
          })}
        </ul>
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
