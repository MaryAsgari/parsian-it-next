import { ct } from '@/lib/content-i18n/server';
import Link from 'next/link';
import { BOOK_SHOP_ENABLED } from '@/config/features';
import { Camera, Globe, Heart, Mail, MessageCircle, Network } from 'lucide-react';
import { type Locale, locales } from '@/lib/i18n';
import { SITE } from '@/config/site';
import { cn } from '@/lib/utils';
import Logo from './Logo';
import TrustBadges from './TrustBadges';

interface Props {
  locale: Locale;
  messages: Record<string, string>;
}

const SERVICE_LABELS: Record<Locale, string[]> = {
  fa: ['توسعه وبسایت', 'اپلیکیشن موبایل', 'هوش مصنوعی', 'سیستم CRM', 'خدمات سئو', 'دیجیتال ساینیج'],
  en: ['Web Development', 'Mobile Apps', 'AI Solutions', 'CRM Systems', 'SEO Services', 'Digital Signage'],
  ar: ['تطوير المواقع', 'تطبيقات الجوال', 'حلول الذكاء الاصطناعي', 'أنظمة CRM', 'خدمات SEO', 'اللافتات الرقمية'],
};

const SOCIAL_LINKS = [
  { Icon: MessageCircle, href: 'https://wa.me/989122518754', label: 'WhatsApp' },
  { Icon: Camera, href: 'https://instagram.com/masgari.parsianit', label: 'Instagram' },
  { Icon: Network, href: SITE.linkedin, label: 'LinkedIn' },
  { Icon: Mail, href: `mailto:${SITE.email}`, label: 'Email' },
  { Icon: Globe, href: SITE.url, label: 'Website' },
] as const;

export default function Footer({ locale, messages }: Props) {
  const t = (k: string) => messages[k] ?? k;

  const companyTitle = locale === 'en' ? 'Company' : locale === 'ar' ? ct('الشركة') : ct('شرکت');
  const companyLinks: [string, string][] = [
    [locale === 'en' ? 'About' : locale === 'ar' ? ct('من نحن') : ct('درباره ما'), `/${locale}/#about`],
    [locale === 'en' ? 'Portfolio' : locale === 'ar' ? ct('الأعمال') : ct('نمونه‌کارها'), `/${locale}/#projects`],
    [t('nav.pricing'), ct('/fa/pricing/')],
    ...(ct.l(BOOK_SHOP_ENABLED) ? [[t('nav.shop'), `/${locale}/shop/`] as [string, string]] : []),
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
            <div className="footer-social">
              {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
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
                {ct.l(SERVICE_LABELS)[locale].map((label, i) => (
                  <li key={label}>
                    <Link href={`/${locale}/services/#svc-${i + 1}`} className="footer-link">
                      {label}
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
          <span className="footer-made">
            Made with <Heart size={12} className="footer-made__heart" aria-hidden /> in Iran
          </span>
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
