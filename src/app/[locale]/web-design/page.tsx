import { defaultShareImage } from '@/lib/seo/og';
import { pageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollingTrends from '@/components/sections/web-design/ScrollingTrends';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  // SEO: this page is a gallery of scroll-storytelling site demos. The head term "طراحی سایت" is targeted by
  // /services/web-development/, so the title names what this page really shows (avoids cannibalization).
  const titles: Record<string, string> = {
    fa: 'نمونه طراحی سایت اسکرولی و روایی | پارسیان آی‌تی',
    en: 'Scroll Storytelling Website Design Examples | Parsian IT',
    ar: 'نماذج تصميم مواقع سردية بالتمرير | بارسيان آي تي',
  };
  const descriptions: Record<string, string> = {
    fa: 'نمونه‌های زندهٔ سایت روایی که با اسکرول جلو و عقب می‌رود: فیلم، متن کوتاه و ناوبری فصل‌به‌فصل. هر نمونه را باز کنید و ببینید چطور ساخته می‌شود.',
    en: 'Live examples of scroll-driven storytelling websites: film, short copy and chapter navigation that move with the scroll. Open each demo and see how it is built.',
    ar: 'نماذج حية لمواقع سردية تتحرك مع التمرير: فيلم ونصوص قصيرة وتنقل بين الفصول. افتح كل نموذج وشاهد كيف بُني.',
  };
  const title = titles[locale] ?? titles.fa;
  const description = descriptions[locale] ?? descriptions.fa;
  const alternates = pageAlternates(locale, 'web-design/');
  return {
    title: { absolute: title },
    description,
    alternates,
    openGraph: { type: 'website', url: alternates.canonical, siteName: 'Parsian IT', title, description, images: [defaultShareImage(locale)] },
  };
}

function flatten(o: Record<string, unknown>, out: Record<string, string>, p = '') {
  for (const [k, v] of Object.entries(o)) {
    const key = p ? `${p}.${k}` : k;
    if (typeof v === 'string') out[key] = v;
    else if (v && typeof v === 'object') flatten(v as Record<string, unknown>, out, key);
  }
  return out;
}

export default async function WebDesignPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  setContentLocale(loc);
  const locale = loc as Locale;
  if (!locales.includes(locale)) notFound();
  const messages = flatten((await getMessages(locale)) as Record<string, unknown>, {});

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="web-design-page">
        <ScrollingTrends locale={locale} messages={messages} />
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
