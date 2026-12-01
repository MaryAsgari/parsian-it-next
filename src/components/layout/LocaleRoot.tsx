'use client';

import { useEffect } from 'react';
import { type Locale, localeConfig } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { ThemeProvider } from './ThemeProvider';
import SmoothScroll from './SmoothScroll';
import HashScroll from './HashScroll';
import PortfolioLinkGuard from './PortfolioLinkGuard';
import PageStory from '@/components/shared/PageStory';
import { ContentLocaleProvider } from '@/lib/content-i18n/client';
import type { Dict } from '@/lib/content-i18n/core';

interface Props {
  locale: Locale;
  contentDict?: Dict | null;
  children: React.ReactNode;
}

export default function LocaleRoot({ locale, contentDict = null, children }: Props) {
  const { dir } = localeConfig[locale];
  const isRtl = dir === 'rtl';
  const isAr = locale === 'ar';

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  const fontFamily = isAr
    ? "'Cairo',Tahoma,sans-serif"
    : isRtl
      ? "'Estedad','Vazirmatn',Tahoma,sans-serif"
      : "'Montserrat',system-ui,sans-serif";

  return (
    <ContentLocaleProvider locale={locale} dict={contentDict}>
    <ThemeProvider>
      <SmoothScroll />
      <HashScroll />
      <PortfolioLinkGuard locale={locale} />
      <PageStory />
      <div
        className={cn(isRtl ? 'font-fa' : 'font-en', 'site-shell min-h-screen')}
        dir={dir}
        style={{ fontFamily }}
      >
        {children}
      </div>
    </ThemeProvider>
    </ContentLocaleProvider>
  );
}
