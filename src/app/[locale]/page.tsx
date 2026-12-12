import { setContentLocale } from '@/lib/content-i18n/server';
import { defaultShareImage } from '@/lib/seo/og';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { TEAM } from '@/config/site';
import { localizeDigits } from '@/lib/numerals';
import { buildJackPortfolioContent } from '@/lib/buildJackPortfolioContent';

import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/home/Hero';
import ServicesSection from '@/components/sections/home/ServicesSection';
import AboutSection from '@/components/sections/home/AboutSection';
import TeamSection from '@/components/sections/home/TeamSection';
import FaqSection from '@/components/sections/home/FaqSection';
import ContactSection from '@/components/sections/home/ContactSection';
import CtaBanner from '@/components/sections/home/CtaBanner';
import ShopSection from '@/components/sections/home/ShopSection';
import { BOOK_SHOP_ENABLED } from '@/config/features';
import ProcessSection from '@/components/sections/home/ProcessSection';
import TechSection from '@/components/sections/home/TechSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';

import RevealObserver from '@/components/shared/RevealObserver';
import ScrollAnimations from '@/components/shared/ScrollAnimations';
import ScrollStory from '@/components/shared/ScrollStory';
import DriftLine from '@/components/sections/home/DriftLine';
import WidgetsSection from '@/components/sections/home/WidgetsSection';
import BackToTop from '@/components/ui/BackToTop';
import CustomCursor from '@/components/ui/CustomCursor';
import ProjectsSection from '@/components/portfolio/jack/sections/ProjectsSection';

const SKIP_LABEL: Record<Locale, string> = {
  fa: 'رفتن به محتوای اصلی',
  en: 'Skip to main content',
  ar: 'الانتقال إلى المحتوى الرئيسي',
};

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) {
    return { title: 'Parsian IT' };
  }
  const raw = await getMessages(locale as Locale);
  const tagline = (raw.hero as { tagline?: string })?.tagline ?? '';
  const titles: Record<string, string> = {
    fa: `پارسیان آی‌تی | ${tagline}`,
    en: `Parsian IT | ${tagline}`,
    ar: `بارسيان IT | ${tagline}`,
  };
  const hero = raw.hero as { lede?: string } | undefined;
  const description = (hero?.lede ?? tagline)
    .replace('{team}', localizeDigits(String(TEAM.length), locale as Locale));
  const title = titles[locale] ?? titles.fa;
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `/${locale}/`,
      languages: { fa: '/fa/', en: '/en/', ar: '/ar/', 'x-default': '/fa/' },
    },
    openGraph: {
      type: 'website',
      url: `/${locale}/`,
      siteName: 'Parsian IT',
      title,
      description,
      locale: { fa: 'fa_IR', en: 'en_US', ar: 'ar' }[locale as Locale],
      images: [defaultShareImage(locale)],
    },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  setContentLocale(loc);
  const locale = loc as Locale;
  if (!locales.includes(locale)) notFound();

  const rawMessages = await getMessages(locale) as Record<string, unknown>;

  const messages: Record<string, string> = {};
  const flatten = (obj: Record<string, unknown>, prefix = '') => {
    for (const [k, v] of Object.entries(obj)) {
      const key = prefix ? `${prefix}.${k}` : k;
      if (typeof v === 'string') messages[key] = v;
      else if (Array.isArray(v)) messages[key] = JSON.stringify(v);
      else if (v && typeof v === 'object') flatten(v as Record<string, unknown>, key);
    }
  };
  flatten(rawMessages);

  const svcRaw = rawMessages.services as Record<string, unknown>;
  const svcItems = (svcRaw?.items as unknown[])?.map((item: unknown) => item as { icon: string; title: string; desc: string; stack: string }) ?? [];
  const contactRaw = rawMessages.contact as Record<string, unknown>;
  const svcOpts = (contactRaw?.services as string[]) ?? [];
  const companyOpts = (contactRaw?.companyTypes as string[]) ?? [];

  const aboutPoints = ((rawMessages.about as Record<string, unknown>)?.points as string[]) ?? [];

  const faqRaw = rawMessages.faq as Record<string, unknown>;
  const faqItems = (faqRaw?.items as { q: string; a: string }[]) ?? [];

  const processRaw = rawMessages.process as Record<string, unknown>;
  const processSteps = (processRaw?.steps as { num: string; title: string; desc: string }[]) ?? [];

  const jackContent = buildJackPortfolioContent(locale, rawMessages);

  return (
    <>
      <a href="#main" className="fold-skip">{SKIP_LABEL[locale]}</a>
      <CustomCursor />
      <Navbar locale={locale} messages={messages} />
      <main id="main" tabIndex={-1}>
        <Hero locale={locale} messages={messages} />

        <ServicesSection locale={locale} messages={messages} items={svcItems} />

        <WidgetsSection locale={locale} limit={8} />

        <ProjectsSection content={jackContent} variant="site" messages={messages} locale={locale} limit={6} allHref={`/${locale}/portfolio/`} />

        <DriftLine words={svcItems.map((s) => s.title)} />

        <ProcessSection messages={messages} steps={processSteps} />

        <TechSection messages={messages} />

        <AboutSection locale={locale} messages={messages} points={aboutPoints} statItems={[]} />

        <TeamSection locale={locale} messages={messages} members={TEAM} />

        <div className="story-testimonials">
          <TestimonialsSection locale={locale} messages={messages} />
        </div>

        {BOOK_SHOP_ENABLED && <ShopSection locale={locale} messages={messages} />}

        <FaqSection messages={messages} items={faqItems} />

        <CtaBanner locale={locale} messages={messages} />

        <ContactSection locale={locale} messages={messages} serviceOptions={svcOpts} companyOptions={companyOpts} />
      </main>

      <Footer locale={locale} messages={messages} />
      <BackToTop />
      <RevealObserver />
      <ScrollAnimations />
      <ScrollStory />
    </>
  );
}
