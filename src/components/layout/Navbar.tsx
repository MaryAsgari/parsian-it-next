'use client';

import { useCt } from '@/lib/content-i18n/client';
import { Fragment, useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Menu, X } from 'lucide-react';
import { locales, localeConfig, type Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { useActiveSection } from '@/hooks/useActiveSection';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import { useTheme } from './ThemeProvider';
import WidgetsMenu from './WidgetsMenu';
import { WIDGETS_LABEL, WIDGETS_NAV, WEB_DESIGN_LABEL, webDesignNav, isCurrentNav, localizeNavHref } from '@/config/widgets-nav';

interface Props {
  locale: Locale;
  messages: Record<string, string>;
}

/**
 * Conversion: a short menu so visitors don't get lost. Team, About, Books, Contact and the widget price
 * list stay one click away in the footer; the button at the end of the bar (nav.cta) books a consultation.
 * «قیمت‌ها» goes to /{locale}/packages/: the Persian website price list, or the USD packages on en/ar.
 */
const NAV_ITEMS: { id: string; key: string; page?: boolean; only?: Locale[] }[] = [
  { id: 'services', key: 'services', page: true },
  { id: 'projects', key: 'portfolio' },
  { id: 'packages', key: 'prices', page: true },
  { id: 'blog', key: 'blog', page: true },
];

/** Pages that exist only in some languages: switching to another one goes to that language's home page. */
const PARTIAL_PAGES: { path: string; locales: Locale[] }[] = [];

/** Same page in another language: swap only the leading /{locale}/ segment. */
function switchLocaleHref(pathname: string | null, from: Locale, to: Locale): string {
  if (!pathname) return `/${to}/`;
  const prefix = `/${from}`;
  if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
    const rest = pathname.slice(prefix.length) || '/';
    const partial = PARTIAL_PAGES.find((p) => rest === p.path || rest.startsWith(`${p.path}/`));
    if (partial && !partial.locales.includes(to)) return `/${to}/`;
    return `/${to}${rest.endsWith('/') ? rest : `${rest}/`}`;
  }
  return `/${to}/`;
}

const MENU_LABELS: Record<Locale, { open: string; close: string; nav: string }> = {
  fa: { open: 'باز کردن منو', close: 'بستن منو', nav: 'منوی اصلی' },
  en: { open: 'Open menu', close: 'Close menu', nav: 'Main menu' },
  ar: { open: 'فتح القائمة', close: 'إغلاق القائمة', nav: 'القائمة الرئيسية' },
};

function navHref(locale: Locale, id: string, isPage?: boolean) {
  if (id === 'services') return `/${locale}/services/`;
  if (id === 'pricing') return `/${locale}/pricing/`;
  if (id === 'packages') return `/${locale}/packages/`;
  if (id === 'blog') return `/${locale}/blog/`;
  if (isPage || id === 'shop') return `/${locale}/shop/`;
  return `/${locale}/#${id}`;
}

export default function Navbar({ locale, messages }: Props) {
  const ct = useCt();
  const pathname = usePathname();
  const { theme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const labels = ct.l(MENU_LABELS)[locale] ?? ct.l(MENU_LABELS).en;
  const onHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  // The home hero now follows the theme (no dark video behind the bar),
  // so the bar and logo follow the theme everywhere.
  const logoVariant = theme === 'light' ? 'light' : 'dark';
  const active = useActiveSection(onHome ? NAV_ITEMS.filter((n) => !n.page || n.id === 'services').map((n) => n.id) : []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  // Keyboard: focus the sheet's close button on open, keep Tab inside the
  // sheet, close on Escape and hand focus back to the menu button.
  useEffect(() => {
    if (!open) return;
    const sheet = sheetRef.current;
    sheet?.querySelector<HTMLElement>('.navbar-mobile__close')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuBtnRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab' || !sheet) return;
      const items = Array.from(sheet.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), summary'));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // Leaving tablet width for desktop with the sheet open would keep the page locked.
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const fn = () => { if (mq.matches) setOpen(false); };
    mq.addEventListener('change', fn);
    return () => mq.removeEventListener('change', fn);
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const links = NAV_ITEMS.filter((item) => !item.only || item.only.includes(locale)).map((item) => ({
    id: item.id,
    href: navHref(locale, item.id, item.page),
    label: messages[`nav.${item.key}`] ?? item.key,
    isPage: !!item.page,
  }));

  const isActive = (id: string, href: string) => {
    if (id === 'shop') return pathname.startsWith(`/${locale}/shop`);
    if (id === 'pricing') return pathname.startsWith(ct('/fa/pricing'));
    if (id === 'packages') return pathname.startsWith(`/${locale}/packages`);
    if (id === 'services') return pathname.startsWith(`/${locale}/services`) || (onHome && active === 'services');
    if (onHome) return active === id;
    return pathname === href;
  };

  return (
    <>
      <header className={cn('navbar', scrolled && 'navbar--scrolled')}>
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
                <Fragment key={link.id}>
                  <li>
                    <Link
                      href={link.href}
                      className={cn('navbar__link', isActive(link.id, link.href) && 'navbar__link--active')}
                    >
                      {link.label}
                    </Link>
                  </li>
                  {link.id === 'services' && (
                    <>
                      <WidgetsMenu
                        locale={locale}
                        pathname={pathname}
                        label={messages['nav.webDesign'] ?? ct.l(WEB_DESIGN_LABEL)[locale]}
                        items={ct.l(webDesignNav(locale))}
                        activePrefix="/web-design"
                      />
                      <WidgetsMenu locale={locale} pathname={pathname} />
                    </>
                  )}
                </Fragment>
              ))}
            </ul>
          </nav>

          <div className="navbar__actions">
            <div className="lang-switch navbar__desktop-only" role="group" aria-label="Language">
              <ThemeToggle className="lang-switch__theme" />
              {locales.map((l) => (
                <Link
                  key={l}
                  href={switchLocaleHref(pathname, locale, l)}
                  hrefLang={l}
                  className={cn('lang-switch-item', l === locale && 'lang-switch-item--active')}
                >
                  {l.toUpperCase()}
                </Link>
              ))}
            </div>
            <Link
              href={navHref(locale, 'contact')}
              className="navbar__cta navbar__desktop-only pill-btn pill-btn--solid"
            >
              <span className="pill-btn__icon" aria-hidden="true">
                {localeConfig[locale].dir === 'rtl' ? <ArrowLeft size={14} strokeWidth={2.4} /> : <ArrowRight size={14} strokeWidth={2.4} />}
              </span>
              <span>{messages['nav.cta'] ?? "Let's Grow!"}</span>
            </Link>
            <Link href={navHref(locale, 'contact')} className="navbar__cta-mobile navbar__mobile-only">
              {messages['nav.cta']}
            </Link>
            <ThemeToggle className="navbar__theme-mobile navbar__mobile-only" />
            <button
              type="button"
              ref={menuBtnRef}
              className="navbar__menu-btn navbar__mobile-only"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? labels.close : labels.open}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={sheetRef}
            className="navbar-mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.24 }}
            role="dialog"
            aria-modal="true"
            aria-label={labels.nav}
          >
            <div className="navbar-mobile__top">
              <Link href={`/${locale}/`} className="navbar-mobile__brand" onClick={() => setOpen(false)}>
                <Logo variant={logoVariant} width={160} height={40} />
              </Link>
              <button
                type="button"
                className="navbar-mobile__close"
                onClick={() => { setOpen(false); menuBtnRef.current?.focus(); }}
                aria-label={labels.close}
              >
                <X size={22} />
              </button>
            </div>

            <nav className="navbar-mobile__nav" aria-label={labels.nav}>
              {links.map((link, i) => (
                <motion.div
                  key={link.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.04 }}
                >
                  <Link
                    href={link.href}
                    className={cn('navbar-mobile__link', isActive(link.id, link.href) && 'navbar-mobile__link--active')}
                    aria-current={isActive(link.id, link.href) ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              {[
                { id: 'web-design', title: messages['nav.webDesign'] ?? ct.l(WEB_DESIGN_LABEL)[locale], items: ct.l(webDesignNav(locale)) },
                { id: 'widgets', title: ct.l(WIDGETS_LABEL)[locale], items: ct.l(WIDGETS_NAV) },
              ].map((g, gi) => (
              <motion.div
                key={g.id}
                className="navbar-mobile__group"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + (links.length + gi) * 0.04 }}
              >
                {/* collapsed by default so the sheet stays short; the booking button stays in view */}
                <details>
                <summary className="navbar-mobile__group-title">{g.title}</summary>
                <ul>
                  {g.items.map((w) => (
                    <li key={w.slug}>
                      <Link
                        href={localizeNavHref(w.href, locale)}
                        className={cn('navbar-mobile__sublink', isCurrentNav(pathname, localizeNavHref(w.href, locale)) && 'navbar-mobile__link--active')}
                        onClick={() => setOpen(false)}
                      >
                        {w.label[locale]}
                      </Link>
                    </li>
                  ))}
                </ul>
                </details>
              </motion.div>
              ))}
            </nav>

            <div className="navbar-mobile__footer">
              <ThemeToggle />
              <div className="lang-switch" role="group" aria-label="Language">
                {locales.map((l) => (
                  <Link
                    key={l}
                    href={switchLocaleHref(pathname, locale, l)}
                  hrefLang={l}
                    className={cn('lang-switch-item', l === locale && 'lang-switch-item--active')}
                    onClick={() => setOpen(false)}
                  >
                    {l.toUpperCase()}
                  </Link>
                ))}
              </div>
              <Link href={navHref(locale, 'contact')} className="pill-btn pill-btn--solid" onClick={() => setOpen(false)}>
                <span className="pill-btn__icon" aria-hidden="true">
                  {localeConfig[locale].dir === 'rtl' ? <ArrowLeft size={14} strokeWidth={2.4} /> : <ArrowRight size={14} strokeWidth={2.4} />}
                </span>
                <span>{messages['nav.cta'] ?? "Let's Grow!"}</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
