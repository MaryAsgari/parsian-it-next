import type { Metadata } from 'next';
import './globals.css';

const themeInit = `(function(){try{var t=localStorage.getItem('parsian-theme');var d=t==='dark'?'dark':'light';if(t!=='light'&&t!=='dark'){d='light';try{localStorage.setItem('parsian-theme','light');}catch(e){}}document.documentElement.classList.remove('dark','light');document.documentElement.classList.add(d);document.documentElement.style.colorScheme=d;}catch(e){document.documentElement.classList.add('light');document.documentElement.style.colorScheme='light';}})();`;

const localeInit = `(function(){var p=location.pathname.split('/').filter(Boolean);var l=['fa','en','ar'].includes(p[0])?p[0]:'fa';document.documentElement.lang=l;document.documentElement.dir=l==='en'?'ltr':'rtl';})();`;

/**
 * One Organization (+ WebSite) node for the whole site. Pages point to it by @id (#org)
 * from their Service, Article and Breadcrumb data.
 */
const orgJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://parsianitco.com/#org',
      name: 'Parsian IT',
      legalName: 'Parsian IT Group',
      alternateName: ['Parsian IT Group', 'پارسیان آی‌تی', 'بارسيان آي تي'],
      url: 'https://parsianitco.com',
      logo: 'https://parsianitco.com/logo-horizontal-dark.png',
      slogan: 'Quality is our business plan',
      description: 'Software and product development company: web and mobile apps, AI agents, custom CRM, SEO and product management consulting.',
      email: 'info@parsianitco.com',
      foundingDate: '2019',
      address: { '@type': 'PostalAddress', addressLocality: 'Tehran', addressCountry: 'IR' },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+98-912-251-8754',
        email: 'info@parsianitco.com',
        contactType: 'sales',
        availableLanguage: ['English', 'Arabic', 'Persian'],
      },
      founder: { '@type': 'Person', name: 'Maryam Askari', jobTitle: 'CEO & Founder' },
      sameAs: ['https://www.linkedin.com/in/parsian-it-sofware-development-co-075387264/'],
      knowsLanguage: ['en', 'ar', 'fa'],
      knowsAbout: ['Web development', 'Mobile app development', 'AI agents', 'CRM development', 'SEO', 'Digital signage', 'Product management'],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://parsianitco.com/#website',
      url: 'https://parsianitco.com',
      name: 'Parsian IT',
      publisher: { '@id': 'https://parsianitco.com/#org' },
      inLanguage: ['fa', 'en', 'ar'],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://parsianitco.com'),
  title: { default: 'Parsian IT | پارسیان آی‌تی', template: '%s | Parsian IT' },
  description: 'ایده شما، محصول بعدی بازار — Parsian IT ایده‌های خام را به محصولات نرم‌افزاری مقیاس‌پذیر تبدیل می‌کند | Quality is our business plan',
  keywords: ['software company', 'mobile app', 'web development', 'AI', 'CRM', 'digital signage', 'پارسیان آی‌تی'],
  openGraph: { type: 'website', url: 'https://parsianitco.com', siteName: 'Parsian IT' },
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700;800;900&family=Kanit:wght@300;400;500;600;700;800;900&family=Montserrat:wght@400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Vazirmatn:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <script dangerouslySetInnerHTML={{ __html: localeInit }} />
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
