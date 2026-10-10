'use client';

import { useReducedMotion } from 'framer-motion';
import { type Locale, localeConfig } from '@/lib/i18n';
import HeroVideoBackground from '@/components/hero/HeroVideoBackground';
import { cn } from '@/lib/utils';

interface Props {
  locale: Locale;
  messages: Record<string, string>;
}

export default function Hero({ locale, messages }: Props) {
  const reduceMotion = useReducedMotion();
  const isEn = locale === 'en';
  const dir = localeConfig[locale].dir;
  const scrollLabel =
    messages['hero.scroll'] ?? (locale === 'en' ? 'Scroll' : locale === 'ar' ? 'مرر' : 'اسکرول');
  const slogan = messages['hero.slogan'] ?? 'Quality is our business plan';
  const sloganLabel = messages['hero.sloganLabel'] ?? '';

  const anim = (delay?: 'delay' | 'delay-2') =>
    cn(
      !reduceMotion && 'animate-fade-rise',
      !reduceMotion && delay === 'delay' && 'animate-fade-rise-delay',
      !reduceMotion && delay === 'delay-2' && 'animate-fade-rise-delay-2',
    );

  return (
    <section id="hero" className="hero-cinematic" dir={dir}>
      <div className="hero-cinematic__visual" aria-hidden>
        <HeroVideoBackground />
      </div>

      <div className="hero-cinematic__main">
        <div className="hero-cinematic__content">
          <p className={cn('hero-cinematic__eyebrow', anim())}>
            {messages['hero.locationBadge']}
          </p>

          <div className={cn('hero-cinematic__slogan-block', anim('delay'))}>
            {sloganLabel ? (
              <span className="hero-cinematic__slogan-label">{sloganLabel}</span>
            ) : null}
            <p className="hero-cinematic__slogan font-en">{slogan}</p>
          </div>

          <h1
            className={cn(
              'hero-cinematic__title',
              isEn && 'hero-cinematic__title--serif',
              anim('delay'),
            )}
          >
            <span>{messages['hero.h1']}</span>
            <br />
            <em className="hero-cinematic__emphasis not-italic">{messages['hero.h1b']}</em>
          </h1>

          <p className={cn('hero-cinematic__sub', anim('delay-2'))}>{messages['hero.sub']}</p>

          <div className={cn('hero-cinematic__actions', anim('delay-2'))}>
            <a href="#projects" className="liquid-glass hero-cinematic__cta">
              {messages['hero.cta1']}
            </a>
            <a href="#contact" className="liquid-glass hero-cinematic__cta hero-cinematic__cta--secondary">
              {messages['hero.cta2']}
            </a>
          </div>

          <a
            href="#trust"
            className={cn('hero-cinematic__scroll', anim('delay-2'))}
            aria-label={scrollLabel}
          >
            <span className="hero-cinematic__scroll-label font-en">{scrollLabel}</span>
            <span className="hero-scroll-mouse-track">
              <span className="hero-scroll-mouse-dot" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
