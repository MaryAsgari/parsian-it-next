import type { Metadata } from 'next';
import '../globals.css';
import HtmlDocument from '@/components/layout/HtmlDocument';
import { baseMetadata } from '@/lib/seo/site';

/** Root layout for routes outside the locales (admin, customer review, the / redirect). */
export const metadata: Metadata = {
  ...baseMetadata,
  title: { default: 'Parsian IT | پارسیان آی‌تی', template: '%s | Parsian IT' },
  robots: { index: false, follow: false },
};

export default function InternalRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <HtmlDocument lang="fa" dir="rtl">
      {children}
    </HtmlDocument>
  );
}
