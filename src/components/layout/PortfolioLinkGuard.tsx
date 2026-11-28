'use client';

import { useCt } from '@/lib/content-i18n/client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { PORTFOLIO } from '@/config/site';
import type { Locale } from '@/lib/i18n';

const hostOf = (u: string) => {
  try { return new URL(u, window.location.href).hostname.replace(/^www\./, '').toLowerCase(); } catch { return ''; }
};

const HOSTS = new Set(
  PORTFOLIO.flatMap((p) => ('url' in p && p.url ? [String(p.url).replace(/^https?:\/\/(www\.)?/, '').split('/')[0].toLowerCase()] : [])),
);

const TEXT: Record<Locale, { title: string; body: string; close: string }> = {
  fa: { title: 'وب‌سایت در دسترس نیست', body: 'دسترسی به وب‌سایت این مشتری هم‌اکنون امکان‌پذیر نیست.', close: 'متوجه شدم' },
  en: { title: 'Website unavailable', body: "This client's website can't be reached right now.", close: 'Got it' },
  ar: { title: 'الموقع غير متاح', body: 'لا يمكن الوصول إلى موقع هذا العميل حالياً.', close: 'حسناً' },
};

type Status = Record<string, boolean>;

/**
 * Portfolio links to client websites: when the site is down or the domain is parked,
 * show a short notice instead of sending the visitor to an error page.
 * Works for every portfolio link on the site (home, portfolio, services) by
 * listening for clicks on links whose host is a portfolio host.
 */
export default function PortfolioLinkGuard({ locale }: { locale: Locale }) {
  const ct = useCt();
  const [open, setOpen] = useState<string | null>(null);
  const status = useRef<Status | null>(null);
  const loading = useRef<Promise<Status | null> | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const load = useCallback(() => {
    loading.current ??= fetch('/api/portfolio-status/')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => (status.current = d?.sites ?? null))
      .catch(() => null);
    return loading.current;
  }, []);

  useEffect(() => {
    const hasLinks = () => [...document.querySelectorAll<HTMLAnchorElement>('a[href^="http"]')].some((a) => HOSTS.has(hostOf(a.href)));
    if (hasLinks()) load();

    const onClick = async (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a) return;
      const host = hostOf(a.href);
      if (!HOSTS.has(host)) return;

      let s = status.current;
      if (!s) {
        // status not known yet: hold the click briefly, then continue
        e.preventDefault();
        s = await Promise.race([load(), new Promise<null>((r) => setTimeout(() => r(null), 2500))]);
        if (s && s[host] === false) { opener.current = a; setOpen(a.textContent?.trim() || host); return; }
        if (a.target === '_blank') {
          const w = window.open(a.href, '_blank');
          if (w) { w.opener = null; return; }
        }
        window.location.href = a.href;
        return;
      }
      if (s[host] === false) {
        e.preventDefault();
        e.stopPropagation();
        opener.current = a;
        setOpen(host);
      }
    };
    // fetch the status as soon as a visitor points at a portfolio link
    const onPoint = (e: Event) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="http"]') as HTMLAnchorElement | null;
      if (a && HOSTS.has(hostOf(a.href))) load();
    };
    document.addEventListener('click', onClick, true);
    document.addEventListener('pointerover', onPoint, { passive: true });
    document.addEventListener('touchstart', onPoint, { passive: true });
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('pointerover', onPoint);
      document.removeEventListener('touchstart', onPoint);
    };
  }, [load]);

  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      opener.current?.focus();
    };
  }, [open]);

  if (!open) return null;
  const t = ct.l(TEXT)[locale] ?? ct.l(TEXT).fa;
  return (
    <div className="site-unavail" onClick={() => setOpen(null)}>
      <div
        className="site-unavail__card"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="site-unavail-title"
        aria-describedby="site-unavail-body"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="site-unavail__x" aria-label={t.close} onClick={() => setOpen(null)}>
          <X size={18} aria-hidden="true" />
        </button>
        <h2 id="site-unavail-title" className="site-unavail__title">{t.title}</h2>
        <p id="site-unavail-body" className="site-unavail__body">{t.body}</p>
        <button ref={closeBtn} type="button" className="pill-btn pill-btn--solid site-unavail__ok" onClick={() => setOpen(null)}>
          {t.close}
        </button>
      </div>
    </div>
  );
}
