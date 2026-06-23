import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { buildJackPortfolioContent } from '@/lib/buildJackPortfolioContent';
import JackPortfolioPage from '@/components/portfolio/jack/JackPortfolioPage';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const titles: Record<string, string> = {
    fa: 'نمونه‌کارها | پارسیان آی‌تی',
    en: 'Portfolio | Parsian IT',
    ar: 'الأعمال | Parsian IT',
  };
  return { title: titles[locale] ?? titles.fa };
}

export default async function PortfolioPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  const locale = loc as Locale;
  if (!locales.includes(locale)) notFound();

  const rawMessages = (await getMessages(locale)) as Record<string, unknown>;
  const content = buildJackPortfolioContent(locale, rawMessages);

  return (
    <main className="jack-portfolio-root">
      <JackPortfolioPage content={content} />
    </main>
  );
}
