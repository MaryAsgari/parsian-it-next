import type { Metadata } from 'next';
import { ORG_ID, SITE, ldJson, pageBreadcrumbLd } from '@/lib/seo-pages';
import { shareImageMeta } from '@/lib/seo/og';
import { pageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import { type Locale } from '@/lib/i18n';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SectionTitle from '@/components/ui/SectionTitle';
import ShortsGrid from '@/components/videos/ShortsGrid';
import { getMessages } from '@/lib/messages';
import { SITE as SITE_CONFIG } from '@/config/site';
import { SHORTS } from '@/content/shorts';

const PATH = 'videos/';

const UI: Record<Locale, {
  title: string; description: string; eyebrow: string; heading: string; intro: string; channel: string;
  play: string; onYoutube: string; dateLocale: string;
}> = {
  fa: {
    title: 'ویدیوهای کوتاه مدیریت محصول و نرم‌افزار | پارسیان آی‌تی',
    description: 'ویدیوهای کوتاه مریم عسکری، مدیرعامل پارسیان آی‌تی، دربارهٔ مدیریت محصول، تحویل پروژهٔ نرم‌افزاری و کاربرد درست هوش مصنوعی.',
    eyebrow: 'ویدیوها',
    heading: 'ویدیوهای کوتاه محصول و نرم‌افزار',
    intro: 'مریم عسکری، مدیرعامل پارسیان آی‌تی، در هر ویدیوی کوتاه یک تصمیم در ساخت محصول را بررسی می‌کند. ویدیوها به زبان انگلیسی هستند و از یوتیوب پخش می‌شوند.',
    channel: 'دیدن کانال یوتیوب',
    play: 'پخش ویدیو',
    onYoutube: 'تماشا در یوتیوب',
    dateLocale: 'fa-IR',
  },
  en: {
    title: 'Short Videos on Product and Software | Parsian IT',
    description: 'Short videos by Maryam Askari, CEO of Parsian IT, on product management, software delivery and using AI where it really helps.',
    eyebrow: 'Videos',
    heading: 'Short videos on product and software',
    intro: 'In each short video, Maryam Askari, CEO of Parsian IT, looks at one decision that shapes a software product.',
    channel: 'Visit the YouTube channel',
    play: 'Play video',
    onYoutube: 'Watch on YouTube',
    dateLocale: 'en-US',
  },
  ar: {
    title: 'فيديوهات قصيرة عن المنتجات والبرمجيات | بارسيان آي تي',
    description: 'فيديوهات قصيرة تقدمها مريم عسكري، الرئيسة التنفيذية لبارسيان آي تي، عن إدارة المنتجات وتسليم البرمجيات والاستخدام الصحيح للذكاء الاصطناعي.',
    eyebrow: 'الفيديوهات',
    heading: 'فيديوهات قصيرة عن المنتجات والبرمجيات',
    intro: 'في كل فيديو قصير تتناول مريم عسكري، الرئيسة التنفيذية لبارسيان آي تي، قرارًا واحدًا يؤثر في بناء المنتج. الفيديوهات باللغة الإنجليزية وتُعرض من يوتيوب.',
    channel: 'زيارة قناة يوتيوب',
    play: 'تشغيل الفيديو',
    onYoutube: 'شاهد على يوتيوب',
    dateLocale: 'ar-AE',
  },
};

function videosLd(locale: Locale, ui: { title: string; description: string }) {
  const url = `${SITE}/${locale}/${PATH}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    url,
    name: ui.title,
    description: ui.description,
    inLanguage: locale,
    publisher: { '@id': ORG_ID },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: SHORTS.length,
      itemListElement: SHORTS.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'VideoObject',
          name: s.title[locale],
          thumbnailUrl: `${SITE}/videos/shorts/${s.id}.webp`,
          uploadDate: s.date,
          url: `https://www.youtube.com/shorts/${s.id}`,
          embedUrl: `https://www.youtube.com/embed/${s.id}`,
          inLanguage: 'en',
          creator: { '@id': `${SITE}/#founder` },
        },
      })),
    },
  };
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const ui = UI[locale as Locale] ?? UI.fa;
  const alternates = pageAlternates(locale, PATH);
  const { images, twitter } = shareImageMeta(locale, ui.title, ui.description);
  return {
    title: { absolute: ui.title },
    description: ui.description,
    alternates,
    openGraph: { type: 'website', url: alternates.canonical, siteName: 'Parsian IT', title: ui.title, description: ui.description, images },
    twitter,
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
  const fmt = new Intl.DateTimeFormat(ui.dateLocale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
  const items = SHORTS.map((s) => ({
    id: s.id,
    date: s.date,
    dateLabel: fmt.format(new Date(s.date)),
    title: s.title[locale],
    original: locale === 'en' ? undefined : s.title.en,
  }));

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="blog-page container-proto">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson([videosLd(locale, ui), pageBreadcrumbLd(locale, 'videos')]) }} />
        <span className="sec-eyebrow-proto">{ui.eyebrow}</span>
        <SectionTitle as="h1" title={ui.heading} className="blog-page__title" />
        <p className="shorts-intro">
          {ui.intro}{' '}
          <a href={SITE_CONFIG.youtube} target="_blank" rel="noopener noreferrer">{ui.channel}</a>
        </p>
        <ShortsGrid items={items} labels={{ play: ui.play, onYoutube: ui.onYoutube }} />
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
