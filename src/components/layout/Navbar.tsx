'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { locales, type Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { useActiveSection } from '@/hooks/useActiveSection';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import { useTheme } from './ThemeProvider';

interface Props {
  locale: Locale;
  messages: Record<string, string>;
}

const NAV_ITEMS: { id: string; key: string; page?: boolean }[] = [
  { id: 'services', key: 'services' },
  { id: 'projects', key: 'portfolio' },
  { id: 'team', key: 'team' },
  { id: 'about', key: 'about' },
  { id: 'shop', key: 'shop', page: true },
  { id: 'contact', key: 'contact' },
];

function navHref(locale: Locale, id: string, isPage?: boolean) {
  if (isPage || id === 'shop') return `/${locale}/shop/`;
  return `/${locale}/#${id}`;
}

export default function Navbar({ locale, messages }: Props) {
  const pathname = usePathname();
  const { theme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const onHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  const onDarkHero = onHome && !scrolled;
  const logoVariant = onDarkHero ? 'dark' : theme === 'light' ? 'light' : 'dark';
  const active = useActiveSection(onHome ? NAV_ITEMS.filter((n) => !n.page).map((n) => n.id) : []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const links = NAV_ITEMS.map((item) => ({
    id: item.id,
    href: navHref(locale, item.id, item.page),
    label: messages[`nav.${item.key}`] ?? item.key,
    isPage: !!item.page,
  }));

  const isActive = (id: string, href: string) => {
    if (id === 'shop') return pathname.startsWith(`/${locale}/shop`);
    if (onHome) return active === id;
    return pathname === href;
  };

  return (
    <>
      <header className={cn('navbar', onHome && !scrolled && 'navbar--glass', scrolled && 'navbar--scrolled')}>
        <div className="container-proto navbar__inner">
          <Link href={`/${locale}/`} className="navbar__logo" onClick={() => setOpen(false)}>
            <Logo
              variant={logoVariant}
              width={160}
              height={40}
              className="navbar__logo-img"
              priority
            />
          </Link>

          <nav className="navbar__nav" aria-label="Main">
            <ul className="navbar__links">
              {links.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className={cn('navbar__link', isActive(link.id, link.href) && 'navbar__link--active')}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__actions">
            <ThemeToggle className="navbar__desktop-only" />
            <div className="lang-switch navbar__desktop-only" role="group" aria-label="Language">
              {locales.map((l) => (
                <Link
                  key={l}
                  href={`/${l}/`}
                  className={cn('lang-switch-item', l === locale && 'lang-switch-item--active')}
                >
                  {l.toUpperCase()}
                </Link>
              ))}
            </div>
            <Link
              href={navHref(locale, 'contact')}
              className={cn(
                'navbar__cta navbar__desktop-only',
                onHome && !scrolled ? 'liquid-glass navbar__cta-glass' : 'btn-primary',
              )}
            >
              {messages['nav.cta'] ?? "Let's Grow!"}
            </Link>
            <button
              type="button"
              className="navbar__menu-btn navbar__mobile-only"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="navbar-mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              className="navbar-mobile__close"
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              <X size={22} />
            </button>

            <nav className="navbar-mobile__nav">
              {links.map((link, i) => (
                <motion.div
                  key={link.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.04 }}
                >
                  <Link
                    href={link.href}
                    className={cn('navbar-mobile__link', isActive(link.id, link.href) && 'navbar-mobile__link--active')}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="navbar-mobile__footer">
              <ThemeToggle />
              <div className="lang-switch">
                {locales.map((l) => (
                  <Link
                    key={l}
                    href={`/${l}/`}
                    className={cn('lang-switch-item', l === locale && 'lang-switch-item--active')}
                    onClick={() => setOpen(false)}
                  >
                    {l.toUpperCase()}
                  </Link>
                ))}
              </div>
              <Link href={navHref(locale, 'contact')} className="btn-primary" onClick={() => setOpen(false)}>
                {messages['nav.cta']}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
