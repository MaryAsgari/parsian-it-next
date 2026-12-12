import type { Metadata } from 'next';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://parsianitco.com').replace(/\/$/, '');

/** Shared by every root layout: base URL, manifest and icons. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

/** One Organization + WebSite graph for the whole site (facts already published on the site only). */
export const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#org`,
      name: 'Parsian IT',
      alternateName: ['پارسیان آی‌تی', 'بارسيان آي تي'],
      url: SITE_URL,
      logo: `${SITE_URL}/logo-horizontal-dark.png`,
      slogan: 'Quality is our business plan',
      email: 'info@parsianitco.com',
      foundingDate: '2019',
      address: { '@type': 'PostalAddress', addressLocality: 'Tehran', addressCountry: 'IR' },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+98-912-251-8754',
        contactType: 'customer service',
        availableLanguage: ['fa', 'en', 'ar'],
      },
      knowsLanguage: ['fa', 'en', 'ar'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Parsian IT',
      publisher: { '@id': `${SITE_URL}/#org` },
      inLanguage: ['fa', 'en', 'ar'],
    },
  ],
};
