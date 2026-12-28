import { ct } from '@/lib/content-i18n/server';
import Link from 'next/link';
import { BOOK_SHOP_ENABLED } from '@/config/features';
import { Camera, Globe, Mail, Map as MapIcon, MapPin, MessageCircle, Network, Play, Send } from 'lucide-react';
import { type Locale, locales } from '@/lib/i18n';
import { SITE } from '@/config/site';
import { cn } from '@/lib/utils';
import Logo from './Logo';
import TrustBadges from './TrustBadges';
import { SERVICES } from '@/content/services';
import { PAGE_UI } from '@/lib/seo-pages';

interface Props {
  locale: Locale;
  messages: Record<string, string>;
}

const SOCIAL_LINKS = [
  { Icon: MessageCircle, href: 'https://wa.me/989122518754', label: 'WhatsApp' },
  { Icon: Camera, href: SITE.instagram, label: 'Instagram' },
  { Icon: Network, href: SITE.linkedin, label: 'LinkedIn' },
  { Icon: Play, href: SITE.youtube, label: 'YouTube' },
  { Icon: Send, href: SITE.telegram, label: 'Telegram' },
  { Icon: MapPin, href: SITE.neshan, label: 'Neshan map' },
  { Icon: MapIcon, href: SITE.balad, label: 'Balad map' },
  { Icon: Mail, href: `mailto:${SITE.email}`, label: 'Email' },
] as const;

export default function Footer({ locale, messages }: Props) {
  const t = (k: string) => messages[k] ?? k;
  // "Website" goes to this language's home page; the bare root redirects to /fa/ (Ahrefs flagged it on /en/ and /ar/).
  const socialLinks = [...SOCIAL_LINKS, { Icon: Globe, href: `/${locale}/`, label: 'Website' }];

  const companyTitle = locale === 'en' ? 'Company' : locale === 'ar' ? ct('الشركة') : ct('شرکت');
  const companyLinks: [string, string][] = [
    [locale === 'en' ? 'About' : locale === 'ar' ? ct('من نحن') : ct('درباره ما'), `/${locale}/#about`],
    [locale === 'en' ? 'Portfolio' : locale === 'ar' ? ct('الأعمال') : ct('نمونه‌کارها'), `/${locale}/#projects`],
    [PAGE_UI[locale].caseStudies, `/${locale}/case-studies/`],
    [t('nav.pricing'), ct('/fa/pricing/')],
    // /fa/packages/ is the Persian website-design price list; en/ar are startup packages
    [locale === 'fa' ? 'قیمت طراحی سایت' : t('nav.packages'), `/${locale}/packages/`],
    ...(ct.l(BOOK_SHOP_ENABLED) ? [[t('nav.shop'), `/${locale}/shop/`] as [string, string]] : []),
    [t('nav.blog'), `/${locale}/blog/`],
    [t('nav.videos'), `/${locale}/videos/`],
    [t('nav.team'), `/${locale}/#team`],
    [locale === 'en' ? 'Contact' : locale === 'ar' ? ct('اتصل') : ct('تماس'), `/${locale}/#contact`],
  ];

  return (
    <footer className="footer footer--proto">
      <div className="container footer-body">
        <div className="footer-wordmark font-en" aria-hidden>PARSIAN IT</div>
        <div className="footer-main">
          <div className="footer-brand">
            <Link href={`/${locale}/`} className="footer-logo-link">
              <Logo variant="auto" width={200} height={54} className="max-h-10" />
            </Link>
            <p className="footer-desc">{t('footer.desc')}</p>
            <p className="footer-slogan font-en">{ct.l(SITE).slogan}</p>
            <address className="footer-address">
              {SITE.offices.map((o) => (
                <span key={o.locality}>{o.line[locale]}</span>
              ))}
            </address>
            <div className="footer-social">
              {socialLinks.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  {...(href.startsWith('/') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                  className="footer-social-btn"
                  aria-label={label}
                >
                  <Icon size={16} strokeWidth={1.75} />
                </a>
              ))}
            </div>
            <TrustBadges locale={locale} />
          </div>

          <div className="footer-nav">
            <div className="footer-col">
              <h4 className="footer-col-title">{t('nav.services')}</h4>
              <ul className="footer-links">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/${locale}/services/${s.slug}/`} className="footer-link">
                      {s.copy[locale].name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">{companyTitle}</h4>
              <ul className="footer-links">
                {companyLinks.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="footer-link">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bar">
          <span className="footer-copy">© {new Date().getFullYear()} Parsian IT · {t('footer.rights')}</span>
          <div className="footer-lang">
            {locales.map((l) => (
              <Link
                key={l}
                href={`/${l}/`}
                className={cn('footer-lang-btn font-en', l === locale && 'footer-lang-btn--active')}
              >
                {l.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
