'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { useCt } from '@/lib/content-i18n/client';
import type { Locale } from '@/lib/i18n';
import AstronautStage from './AstronautStage';
import { NOT_FOUND_TEXT } from './text';
import './not-found.css';

/**
 * 404 page: an astronaut robot that drifted out of orbit, next to the ways back.
 * Next.js gives not-found.tsx no params, so the language comes from the [locale] layout's provider.
 */
export default function NotFoundView({ navMessages }: { navMessages: Record<Locale, Record<string, string>> }) {
  const { locale } = useCt();
  const t = NOT_FOUND_TEXT[locale];
  const Arrow = locale === 'en' ? ArrowRight : ArrowLeft;

  return (
    <div className="nf">
      <Navbar locale={locale} messages={navMessages[locale]} />
      <main id="main" className="nf-main" data-no-story>
        <div className="nf-stars" aria-hidden="true" />
        <div className="nf-ghost" aria-hidden="true">{t.code}</div>
        <div className="nf-side" aria-hidden="true"><span>PARSIAN IT</span></div>
        <div className="nf-hero">
          <div className="nf-copy">
            <p className="nf-code">{t.code}</p>
            <div className="nf-bar" />
            <h1 className="nf-title">{t.title}</h1>
            <p className="nf-lead">{t.lead}</p>
            <div className="nf-actions">
              <Link href={`/${locale}/`} className="nf-btn nf-btn--primary">
                <span>{t.home}</span>
                <span className="nf-btn__icon" aria-hidden="true"><Arrow size={18} strokeWidth={2.4} /></span>
              </Link>
              <Link href={`/${locale}/contact/`} className="nf-btn nf-btn--ghost">{t.report}</Link>
            </div>
            <nav className="nf-quick" aria-label={t.maybe}>
              <span>{t.maybe}</span>
              {t.quick.map(([path, label]) => (
                <Link key={path} href={`/${locale}/${path}/`}>{label}</Link>
              ))}
            </nav>
          </div>
          <AstronautStage code={t.code} oxygen={t.oxygen} label={t.scene} hint={t.hint} />
        </div>
      </main>
    </div>
  );
}
