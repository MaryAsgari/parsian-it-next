import type { Metadata } from 'next';
import { SITE } from '@/config/site';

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

/**
 * One Organization + WebSite graph for the whole site. Pages point to it by @id (#org)
 * from their Service, Article and Breadcrumb data. Only facts already published on the site.
 */
export const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#org`,
      name: 'Parsian IT',
      legalName: 'Parsian IT Group',
      alternateName: ['Parsian IT Group', 'پارسیان آی‌تی', 'بارسيان آي تي'],
      url: SITE_URL,
      logo: `${SITE_URL}/logo-horizontal-dark.png`,
      slogan: 'Quality is our business plan',
      description: 'Software and product development company: web and mobile apps, AI agents, custom CRM, SEO and product management consulting.',
      email: 'info@parsianitco.com',
      foundingDate: '2018',
      // Offices in Tehran and Qom (owner, 2026-12-26), from SITE.offices so the footer and JSON-LD match.
      address: SITE.offices.map((o) => ({
        '@type': 'PostalAddress',
        streetAddress: o.streetAddress,
        addressLocality: o.locality,
        addressRegion: o.region,
        addressCountry: 'IR',
      })),
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+98-912-251-8754',
        email: 'info@parsianitco.com',
        contactType: 'sales',
        availableLanguage: ['English', 'Arabic', 'Persian'],
      },
      founder: {
        '@type': 'Person',
        '@id': 'https://parsianitco.com/#founder',
        name: 'Maryam Askari',
        url: 'https://parsianitco.com/fa/about/maryam-askari/',
        alternateName: 'مریم عسکری',
        jobTitle: 'CEO & Founder',
        sameAs: [SITE.youtube],
      },
      // Official profiles confirmed by the owner (2026-12-16). The Telegram invite link is not a public profile, so it is left out.
      sameAs: [SITE.linkedin, SITE.instagram, SITE.youtube, SITE.neshan, SITE.balad, ...SITE.directories],
      knowsLanguage: ['en', 'ar', 'fa'],
      knowsAbout: ['Web development', 'Mobile app development', 'AI agents', 'CRM development', 'SEO', 'Digital signage', 'Product management'],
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
