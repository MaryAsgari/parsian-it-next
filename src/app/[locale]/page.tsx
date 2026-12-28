import { pageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import { defaultShareImage } from '@/lib/seo/og';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { TEAM } from '@/config/site';
import { buildJackPortfolioContent } from '@/lib/buildJackPortfolioContent';

import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/home/Hero';
import ServicesSection from '@/components/sections/home/ServicesSection';
import StartingPrices from '@/components/sections/home/StartingPrices';
import { heroPriceLine } from '@/config/starting-prices';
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

// The build may have no database access, so it can save the page without customer reviews.
// Rebuild it on the server at most once a minute so published reviews show up after a deploy.
export const revalidate = 60;

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) {
    return { title: 'Parsian IT' };
  }
  // SEO: keyword-led titles and descriptions (the hero tagline is a slogan, not a search term).
  const titles: Record<string, string> = {
    fa: 'طراحی سایت، اپلیکیشن، CRM و هوش مصنوعی | پارسیان آی‌تی',
    en: 'Custom Software, CRM & AI Agent Development | Parsian IT',
    ar: 'تطوير البرمجيات وأنظمة CRM والذكاء الاصطناعي | بارسيان آي تي',
  };
  const descriptions: Record<string, string> = {
    fa: 'پارسیان آی‌تی طراحی سایت، اپلیکیشن موبایل، CRM اختصاصی و عامل هوش مصنوعی می‌سازد؛ با مدیریت محصول، از ایده تا انتشار. مشاوره اول رایگان است.',
    en: 'Parsian IT builds custom CRMs, AI sales agents, websites and mobile apps for companies in the US, Europe and the Gulf, from first idea to launch.',
    ar: 'تبني بارسيان آي تي أنظمة CRM مخصصة ووكلاء مبيعات بالذكاء الاصطناعي ومواقع وتطبيقات جوال لشركات الخليج وأوروبا وأمريكا، من الفكرة حتى الإطلاق.',
  };
  const description = descriptions[locale] ?? descriptions.fa;
  const title = titles[locale] ?? titles.fa;
  return {
    title: { absolute: title },
    description,
    alternates: pageAlternates(locale, ''),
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
        <Hero locale={locale} messages={messages} priceLine={heroPriceLine(locale)} />

        <StartingPrices locale={locale} />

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
