import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Fragment, type ReactNode } from 'react';
import { setContentLocale } from '@/lib/content-i18n/server';
import { normalizeLocale } from '@/lib/content-i18n/core';
import { type Locale } from '@/lib/i18n';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SectionTitle from '@/components/ui/SectionTitle';
import { getMessages } from '@/lib/messages';
import { BLOG_POSTS, getBlogPost, postLocales, type BlogPost, type PostCopy } from '@/content/blog-posts';
import { BRAND, ORG_ID, SITE, breadcrumbLd, ldJson } from '@/lib/seo-pages';
import { seoTitle } from '@/lib/seo-pages';

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

type Words = { back: string; blog: string; home: string; related: string; ogLocale: string; dir: 'rtl' | 'ltr'; onlyIn: string; summary: string; toc: string; faq: string; by: string; author: string };
const UI: Record<Locale, Words> = {
  fa: { back: 'بازگشت به وبلاگ', blog: 'وبلاگ', home: 'خانه', related: 'مطالب مرتبط', ogLocale: 'fa_IR', dir: 'rtl', onlyIn: 'این مطلب فعلاً فقط به زبان دیگری منتشر شده است.', summary: 'خلاصه', toc: 'در این مطلب', faq: 'پرسش‌های متداول', by: 'نویسنده:', author: 'مریم عسکری' },
  en: { back: 'Back to the blog', blog: 'Blog', home: 'Home', related: 'Related', ogLocale: 'en_US', dir: 'ltr', onlyIn: 'This article is not available in English yet.', summary: 'In short', toc: 'In this article', faq: 'Frequently asked questions', by: 'By', author: 'Maryam Askari' },
  ar: { back: 'العودة إلى المدونة', blog: 'المدونة', home: 'الرئيسية', related: 'روابط ذات صلة', ogLocale: 'ar_AE', dir: 'rtl', onlyIn: 'هذه المقالة غير متوفرة بالعربية بعد.', summary: 'باختصار', toc: 'في هذه المقالة', faq: 'الأسئلة الشائعة', by: 'بقلم', author: 'مريم عسكري' },
};

/** Anchor id of the n-th "## " subheading, shared by the body and the table of contents. */
const hId = (n: number) => `s${n + 1}`;

const url = (l: Locale, slug: string) => `${SITE}/${l}/blog/${slug}/`;

/** The copy to show: this locale's, or (for a URL in a language the post isn't written in) its first language. */
function pick(post: BlogPost, locale: Locale): { copy: PostCopy; lang: Locale; native: boolean } {
  const own = post.copy[locale];
  if (own) return { copy: own, lang: locale, native: true };
  const lang = postLocales(post)[0];
  return { copy: post.copy[lang]!, lang, native: false };
}

function displayDate(post: BlogPost, lang: Locale) {
  if (lang === 'fa' && post.faDate) return post.faDate;
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-AE' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(post.date));
}

/**
 * A post is indexed in each language it is written in, with hreflang between those versions only.
 * URLs in other languages stay reachable (the language switcher links to them) but are noindex,
 * with the canonical pointing to the post's first language.
 */
export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: loc, slug } = await params;
  const locale = normalizeLocale(loc) as Locale;
  const post = getBlogPost(slug);
  if (!post) return {};
  const { copy, lang, native } = pick(post, locale);
  const langs = postLocales(post);
  const languages: Record<string, string> = Object.fromEntries(langs.map((l) => [l, url(l, slug)]));
  languages['x-default'] = url(langs.includes('en') ? 'en' : langs[0], slug);
  const canonical = url(lang, slug);
  return {
    title: { absolute: seoTitle(`${copy.metaTitle ?? copy.title} | ${BRAND[lang]}`) },
    description: copy.excerpt,
    alternates: { canonical, languages },
    openGraph: { type: 'article', url: canonical, siteName: 'Parsian IT', title: copy.title, description: copy.excerpt, locale: UI[lang].ogLocale, publishedTime: post.date, modifiedTime: post.updated ?? post.date, images: [`${SITE}${post.cover}`] },
    ...(native ? {} : { robots: { index: false, follow: true } }),
  };
}

/** Inline links in body text: [label](/internal/path/). Only site-relative hrefs become links; anything else stays text. */
function Inline({ s }: { s: string }) {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > last) parts.push(s.slice(last, m.index));
    parts.push(<a key={m.index} href={m[2]}>{m[1]}</a>);
    last = m.index + m[0].length;
  }
  if (last < s.length) parts.push(s.slice(last));
  return <>{parts}</>;
}

/** Body strings: "## " subheading, "- " list item (consecutive items form one list),
 *  "| a | b |" table row (consecutive rows form one table; the first row is the header), otherwise a paragraph. */
function Body({ body }: { body: string[] }) {
  const blocks: ({ t: 'h' | 'p'; s: string } | { t: 'ul'; items: string[] } | { t: 'table'; rows: string[][] })[] = [];
  let h = 0;
  const ids: string[] = [];
  for (const line of body) {
    if (line.startsWith('| ')) {
      const cells = line.replace(/^\|\s*|\s*\|$/g, '').split(/\s*\|\s*/);
      const last = blocks[blocks.length - 1];
      if (last && last.t === 'table') last.rows.push(cells);
      else blocks.push({ t: 'table', rows: [cells] });
    } else if (line.startsWith('- ')) {
      const last = blocks[blocks.length - 1];
      if (last && last.t === 'ul') last.items.push(line.slice(2));
      else blocks.push({ t: 'ul', items: [line.slice(2)] });
    } else if (line.startsWith('## ')) { blocks.push({ t: 'h', s: line.slice(3) }); ids.push(hId(h++)); }
    else blocks.push({ t: 'p', s: line });
  }
  return (
    <>
      {blocks.map((b, i) => (
        <Fragment key={i}>
          {b.t === 'h' && <h2 className="blog-post__h2" id={ids[blocks.slice(0, i).filter((x) => x.t === 'h').length]}>{b.s}</h2>}
          {b.t === 'p' && <p className="blog-post__para"><Inline s={b.s} /></p>}
          {b.t === 'table' && (
            <div className="blog-post__table-wrap">
              <table className="blog-post__table">
                <thead><tr>{b.rows[0].map((c, j) => <th key={j} scope="col">{c}</th>)}</tr></thead>
                <tbody>
                  {b.rows.slice(1).map((r, j) => (
                    <tr key={j}>{r.map((c, k) => (k === 0 ? <th key={k} scope="row">{c}</th> : <td key={k}>{c}</td>))}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {b.t === 'ul' && (
            <ul className="blog-post__list">
              {b.items.map((it, j) => <li key={j}><Inline s={it} /></li>)}
            </ul>
          )}
        </Fragment>
      ))}
    </>
  );
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: loc, slug } = await params;
  setContentLocale(loc);
  const locale = loc as Locale;
  const post = getBlogPost(slug);
  if (!post) notFound();
  const { copy, lang, native } = pick(post, locale);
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
  const words = UI[lang];

  const article = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: copy.title,
    description: copy.excerpt,
    inLanguage: lang,
    datePublished: post.date,
    image: `${SITE}${post.cover}`,
    dateModified: post.updated ?? post.date,
    mainEntityOfPage: url(lang, slug),
    wordCount: copy.body.join(' ').split(/\s+/).filter(Boolean).length,
    author: { '@type': 'Person', '@id': `${SITE}/#founder`, name: words.author, url: `${SITE}/${lang}/about/maryam-askari/` },
    publisher: { '@id': ORG_ID },
  };
  const headings = copy.body.filter((l) => l.startsWith('## ')).map((l) => l.slice(3));
  const faqLd = copy.faqs && copy.faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: copy.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  } : null;
  const crumbs = breadcrumbLd([
    { name: words.home, url: `${SITE}/${lang}/` },
    { name: words.blog, url: `${SITE}/${lang}/blog/` },
    { name: copy.title, url: url(lang, slug) },
  ]);

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="blog-page blog-post container-proto" lang={lang} dir={words.dir}>
        {native && (
          <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(article) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(crumbs) }} />
            {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(faqLd) }} />}
          </>
        )}
        <a href={`/${locale}/blog/`} className="blog-card__link" lang={locale} dir={ui.dir}>{ui.back}</a>
        {!native && <p className="blog-page__note" lang={locale} dir={ui.dir}>{ui.onlyIn}</p>}
        <p className="blog-post__byline" lang={lang} dir={words.dir}>
          <time className="blog-card__date" dateTime={post.date}>{displayDate(post, lang)}</time>
          <span aria-hidden="true"> · </span>
          {words.by} <a href={`/${lang}/about/maryam-askari/`} rel="author">{words.author}</a>
        </p>
        <SectionTitle as="h1" title={copy.title} className="blog-page__title" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="blog-post__cover" src={post.cover} alt="" width={500} height={320} />
        <aside className="blog-post__summary" aria-label={words.summary}>
          <p className="blog-post__summary-label">{words.summary}</p>
          <p className="blog-post__para">{copy.excerpt}</p>
        </aside>
        {headings.length >= 4 && (
          <nav className="blog-post__toc" aria-label={words.toc}>
            <p className="blog-post__summary-label">{words.toc}</p>
            <ol>
              {headings.map((t, i) => <li key={i}><a href={`#${hId(i)}`}>{t}</a></li>)}
            </ol>
          </nav>
        )}
        <Body body={copy.body} />
        {copy.faqs && copy.faqs.length > 0 && (
          <section className="blog-post__faq" aria-labelledby="faq">
            <h2 className="blog-post__h2" id="faq">{words.faq}</h2>
            {copy.faqs.map((f, i) => (
              <details key={i} className="blog-post__faq-item">
                <summary>{f.q}</summary>
                <p className="blog-post__para">{f.a}</p>
              </details>
            ))}
          </section>
        )}
        {copy.links && copy.links.length > 0 && (
          <nav className="blog-post__related" aria-label={words.related}>
            <h2 className="blog-post__h2">{words.related}</h2>
            <ul className="blog-post__list">
              {copy.links.map((l) => (
                <li key={l.href}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </nav>
        )}
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
