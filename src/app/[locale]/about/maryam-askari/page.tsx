import type { Metadata } from 'next';
import Image from 'next/image';
import { defaultShareImage } from '@/lib/seo/og';
import { pageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import { type Locale } from '@/lib/i18n';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { getMessages } from '@/lib/messages';
import { BOOKS } from '@/config/books';
import { SITE as SITE_CONFIG } from '@/config/site';
import { ORG_ID, PAGE_UI, SITE, breadcrumbLd, ldJson } from '@/lib/seo-pages';

/**
 * CEO profile (Maryam Askari): entity page for the founder, with ProfilePage + Person schema.
 * Only facts already published on the site are used (About page, books, YouTube channel). Drafts for review.
 */
const PATH = 'about/maryam-askari/';

const COPY: Record<Locale, {
  title: string; desc: string; crumb: string; name: string; role: string; intro: string[];
  workTitle: string; work: string[]; booksTitle: string; channelTitle: string; channel: string; channelCta: string;
  aboutLink: string; contactLine: string; contactCta: string;
}> = {
  fa: {
    title: 'مریم عسکری؛ بنیان‌گذار و مدیرعامل پارسیان آی‌تی',
    desc: 'مریم عسکری، بنیان‌گذار و مدیرعامل پارسیان آی‌تی از ۱۳۹۸؛ مدیر محصول و توسعه‌دهندهٔ نرم‌افزار، مدرس توسعهٔ اندروید و نویسندهٔ کتاب «زن مدیر».',
    crumb: 'مریم عسکری',
    name: 'مریم عسکری',
    role: 'بنیان‌گذار و مدیرعامل پارسیان آی‌تی',
    intro: [
      'مریم عسکری بنیان‌گذار و مدیرعامل پارسیان آی‌تی است، شرکت نرم‌افزاری محصول‌محوری که از سال ۱۳۹۸ فعالیت می‌کند. او مدیر محصول و توسعه‌دهندهٔ نرم‌افزار است و تیم ۲۱ نفرهٔ پارسیان را در طراحی سایت، اپلیکیشن موبایل، CRM اختصاصی و راهکارهای هوش مصنوعی هدایت می‌کند.',
      'تمرکز او ساده است: اول مسئلهٔ واقعی کسب‌وکار را پیدا کند، بعد راه درست ساخت محصول را.',
    ],
    workTitle: 'کار و تجربه',
    work: [
      'مدیریت محصول پروژه‌های بزرگ پارسیان آی‌تی، از جمله بازطراحی CRM شرکت UsedConex در آمریکا.',
      'تدریس توسعهٔ اپلیکیشن اندروید.',
      'تألیف و ترجمهٔ کتاب در حوزهٔ هوش مصنوعی و مدیریت پروژه.',
      'نویسندهٔ کتاب «زن مدیر» دربارهٔ مدیریت، تصمیم‌گیری و رشد حرفه‌ای زنان.',
    ],
    booksTitle: 'کتاب‌ها',
    channelTitle: 'کانال یوتیوب',
    channel: 'مریم عسکری در کانال یوتیوب خود دربارهٔ ساخت محصول، مدیریت پروژه و فناوری صحبت می‌کند.',
    channelCta: 'دیدن کانال یوتیوب',
    aboutLink: 'دربارهٔ پارسیان آی‌تی',
    contactLine: 'برای مشاوره دربارهٔ پروژهٔ نرم‌افزاری یا سایت، با تیم پارسیان در تماس باشید.',
    contactCta: 'تماس با ما',
  },
  en: {
    title: 'Maryam Askari, Founder and CEO of Parsian IT',
    desc: 'Maryam Askari is the founder and CEO of Parsian IT (since 2019): product manager and software developer, Android development teacher and author of "The Woman Manager".',
    crumb: 'Maryam Askari',
    name: 'Maryam Askari',
    role: 'Founder and CEO, Parsian IT',
    intro: [
      'Maryam Askari is the founder and CEO of Parsian IT, a product-led software company founded in 2019. She is a product manager and software developer, and leads the 21-person team that builds websites, mobile apps, custom CRMs and AI solutions.',
      'Her focus is simple: find the real business problem first, then find the right way to build the product.',
    ],
    workTitle: 'Work and experience',
    work: [
      'Leads product on Parsian IT\'s larger projects, including the redesign of the UsedConex CRM in the United States.',
      'Has taught Android app development.',
      'Has written and translated books on artificial intelligence and project management.',
      'Author of the book "The Woman Manager" (Zan-e Modir), on management, decision-making and professional growth.',
    ],
    booksTitle: 'Books',
    channelTitle: 'YouTube channel',
    channel: 'On her YouTube channel, Maryam Askari talks about building products, project management and technology (in Persian).',
    channelCta: 'Visit the YouTube channel',
    aboutLink: 'About Parsian IT',
    contactLine: 'Have a product or website to build? The first consultation is free.',
    contactCta: 'Contact us',
  },
  ar: {
    title: 'مريم عسكري، مؤسسة بارسيان آي تي ورئيستها التنفيذية',
    desc: 'مريم عسكري مؤسسة بارسيان آي تي ورئيستها التنفيذية منذ 2019: مديرة منتجات ومطورة برمجيات، درّست تطوير أندرويد، ومؤلفة كتاب «المرأة المديرة».',
    crumb: 'مريم عسكري',
    name: 'مريم عسكري',
    role: 'المؤسسة والرئيسة التنفيذية، بارسيان آي تي',
    intro: [
      'مريم عسكري هي مؤسسة بارسيان آي تي ورئيستها التنفيذية، وهي شركة برمجيات تقودها إدارة المنتجات تأسست عام 2019. هي مديرة منتجات ومطورة برمجيات، وتقود فريقاً من 21 شخصاً يبني المواقع وتطبيقات الجوال وأنظمة CRM المخصصة وحلول الذكاء الاصطناعي.',
      'تركيزها بسيط: إيجاد المشكلة الحقيقية أولاً، ثم إيجاد الطريقة الصحيحة لبناء المنتج.',
    ],
    workTitle: 'العمل والخبرة',
    work: [
      'تقود إدارة المنتج في المشاريع الكبرى لبارسيان آي تي، ومنها إعادة تصميم نظام CRM لمنصة UsedConex في الولايات المتحدة.',
      'درّست تطوير تطبيقات أندرويد.',
      'ألّفت وترجمت كتباً في الذكاء الاصطناعي وإدارة المشاريع.',
      'مؤلفة كتاب «المرأة المديرة» (زن مدیر) عن الإدارة واتخاذ القرار والنمو المهني.',
    ],
    booksTitle: 'الكتب',
    channelTitle: 'قناة يوتيوب',
    channel: 'تتحدث مريم عسكري في قناتها على يوتيوب عن بناء المنتجات وإدارة المشاريع والتقنية (بالفارسية).',
    channelCta: 'زيارة قناة يوتيوب',
    aboutLink: 'عن بارسيان آي تي',
    contactLine: 'لديك منتج أو موقع تريد بناءه؟ الاستشارة الأولى مجانية.',
    contactCta: 'تواصل معنا',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const c = COPY[locale as Locale] ?? COPY.fa;
  const alt = pageAlternates(locale, PATH);
  return {
    title: { absolute: c.title },
    description: c.desc,
    alternates: alt,
    openGraph: { type: 'profile', url: alt.canonical, siteName: 'Parsian IT', title: c.title, description: c.desc, images: [defaultShareImage(locale)] },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  setContentLocale(loc);
  const locale = loc as Locale;
  const c = COPY[locale] ?? COPY.fa;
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

  const url = `${SITE}/${locale}/${PATH}`;
  const ui = PAGE_UI[locale] ?? PAGE_UI.fa;
  const crumbs = breadcrumbLd([
    { name: ui.home, url: `${SITE}/${locale}/` },
    { name: c.aboutLink, url: `${SITE}/${locale}/about/` },
    { name: c.crumb, url },
  ]);
  const profile = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    inLanguage: locale,
    mainEntity: {
      '@type': 'Person',
      '@id': `${SITE}/#founder`,
      name: 'Maryam Askari',
      alternateName: 'مریم عسکری',
      jobTitle: 'CEO & Founder',
      image: `${SITE}/team/maryam.webp`,
      url,
      worksFor: { '@id': ORG_ID },
      sameAs: [SITE_CONFIG.youtube],
      knowsAbout: ['Product management', 'Software development', 'Project management', 'Artificial intelligence', 'Android development'],
    },
  };
  const books = BOOKS.map((b) => ({
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: b.title.fa,
    alternateName: b.title.en,
    inLanguage: 'fa',
    author: { '@id': `${SITE}/#founder` },
    url: `${SITE}/fa/shop/${b.id}/`,
  }));

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="about-page container-proto">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(crumbs) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(profile) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(books) }} />
        <nav className="ceo-crumbs" aria-label="Breadcrumb">
          <a href={`/${locale}/`}>{ui.home}</a> / <a href={`/${locale}/about/`}>{c.aboutLink}</a> / <span>{c.crumb}</span>
        </nav>
        <header className="ceo-head">
          <Image src="/team/maryam.webp" alt={c.name} width={160} height={160} className="ceo-head__img" priority />
          <div>
            <h1 className="about-page__title">{c.name}</h1>
            <p className="ceo-head__role">{c.role}</p>
          </div>
        </header>

        <div className="about-more">
          {c.intro.map((p) => <p key={p} className="about-more__intro">{p}</p>)}

          <section className="about-more__sec">
            <h2>{c.workTitle}</h2>
            <ul className="about-more__list">{c.work.map((w) => <li key={w}>{w}</li>)}</ul>
          </section>

          <section className="about-more__sec">
            <h2>{c.booksTitle}</h2>
            <ul className="about-more__links">
              {BOOKS.map((b) => (
                <li key={b.id}><a href={`/${locale}/shop/${b.id}/`}>{b.title[locale]}: {b.subtitle[locale]}</a></li>
              ))}
            </ul>
          </section>

          <section className="about-more__sec">
            <h2>{c.channelTitle}</h2>
            <p>{c.channel}</p>
            <p><a href={SITE_CONFIG.youtube} target="_blank" rel="noopener noreferrer me">{c.channelCta}</a></p>
          </section>

          <section className="about-more__sec">
            <p><a href={`/${locale}/about/`}>{c.aboutLink}</a></p>
            <p>{c.contactLine}</p>
          </section>
        </div>

        <a href={`/${locale}/contact/`} className="btn-primary about-page__cta">{c.contactCta}</a>
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
