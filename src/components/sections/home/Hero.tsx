'use client';

import { useRef } from 'react';
import { ArrowLeft, ArrowRight, Globe, Smartphone, Sparkles, Tag } from 'lucide-react';
import { type Locale, localeConfig } from '@/lib/i18n';
import { COMPANY_STATS, PORTFOLIO } from '@/config/site';
import { localizeDigits } from '@/lib/numerals';
import HeroComputer from '@/components/hero/HeroComputer';

interface Props {
  locale: Locale;
  messages: Record<string, string>;
  /** lowest published prices, one line under the buttons (conversion: prices visible up front) */
  priceLine?: { text: string; href: string };
}

const STRIP = PORTFOLIO.slice(0, 6);

/**
 * Home hero — "Dusk".
 * A full-bleed evening sky in the three ribbon colours. A large, bold
 * headline carries the message; a 3D computer (folded P on its screen)
 * rises opposite it, with two glass cards holding real numbers. Copy and
 * actions are plain server-rendered HTML; the 3D scene loads after them.
 */
export default function Hero({ locale, messages, priceLine }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const dir = localeConfig[locale].dir;
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const team = localizeDigits(String(COMPANY_STATS.team), locale);
  const projects = localizeDigits(String(COMPANY_STATS.projects), locale);
  const lede = (messages['hero.lede'] ?? messages['hero.sub'] ?? '').replace('{team}', team);
  const proof = (messages['hero.proofLine'] ?? '')
    .replace('{projects}', projects)
    .replace('{team}', team);

  return (
    <section id="hero" className="dusk-hero dusk-hero--bold" dir={dir} ref={sectionRef} aria-labelledby="hero-title">
      <div className="dusk-hero__sky" aria-hidden="true">
        <span className="dusk-hero__glow" />
        <span className="dusk-hero__horizon" />
        <span className="dusk-hero__ground" />
        <span className="dusk-hero__grain" />
      </div>

      <span className="dusk-hero__ghost" aria-hidden="true">BUILD</span>
      <span className="dusk-hero__vertical" aria-hidden="true">PARSIAN IT</span>

      <div className="dusk-hero__pane" aria-hidden="true">
        <span className="dusk-hero__pane-bar">
          <i /><i /><i />
        </span>
      </div>

      <div className="dusk-hero__subject">
        <HeroComputer pointerTarget={sectionRef} dir={dir} />
      </div>

      <div className="dusk-hero__frame container-proto">
        <div className="dusk-hero__copy">
          <ul className="dusk-hero__chips" aria-hidden="true">
            <li data-c="teal"><Globe size={16} strokeWidth={2} /></li>
            <li data-c="plum"><Smartphone size={16} strokeWidth={2} /></li>
            <li data-c="orange"><Sparkles size={16} strokeWidth={2} /></li>
          </ul>
          <h1 id="hero-title" className="dusk-hero__title">
            <span className="dusk-hero__line">
              {messages['hero.titleA']}
            </span>
            <span className="dusk-hero__line dusk-hero__line--quiet">
              {messages['hero.titleB']}
            </span>
          </h1>
          <p className="dusk-hero__lede">{lede}</p>
          <div className="dusk-hero__actions">
            {/* conversion: the main action is booking a free consultation (the short form at #contact) */}
            <a href="#contact" className="pill-btn pill-btn--solid">
              <span className="pill-btn__icon" aria-hidden="true"><Arrow size={16} strokeWidth={2.2} /></span>
              <span>{messages['hero.ctaPrimary']}</span>
            </a>
            <a href="#prices" className="pill-btn pill-btn--ghost dusk-hero__path-plugins">
              <Tag size={16} strokeWidth={2} aria-hidden="true" />
              <span>{messages['hero.ctaPrices']}</span>
            </a>
          </div>
          {priceLine ? (
            <p className="dusk-hero__price">
              <a href={priceLine.href}>{priceLine.text}</a>
            </p>
          ) : null}
          <a href={`/${locale}/portfolio/`} className="dusk-hero__more">
            {messages['hero.ctaSecondary']}
            <Arrow size={14} strokeWidth={2.2} aria-hidden="true" />
          </a>
          <ol className="dusk-hero__start" aria-label={({ fa: 'مسیر شروع', en: 'How to start', ar: 'كيف تبدأ' } as Record<Locale, string>)[locale]} dir={dir}>
          {([
            { fa: '۱. مشکل را بگویید', en: '1. Describe the problem', ar: '١. صف المشكلة' },
            { fa: '۲. پیشنهاد و برآورد', en: '2. Proposal and estimate', ar: '٢. العرض والتقدير' },
            { fa: '۳. شروع با تیم', en: '3. Start with the team', ar: '٣. ابدأ مع الفريق' },
          ] as Record<Locale, string>[]).map((st) => (
            <li key={st.en}>{st[locale]}</li>
          ))}
          </ol>

        </div>

        <div className="dusk-hero__foot">
          <p className="dusk-hero__proof">{proof}</p>
          <ul className="dusk-hero__strip" aria-label={messages['hero.stripLabel']}>
            {STRIP.map((p) => (
              <li key={p.id} className="font-en" dir="ltr">{p.title}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
