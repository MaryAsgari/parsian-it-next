'use client';

import { useCt } from '@/lib/content-i18n/client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import SafeImage from '@/components/ui/SafeImage';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { type Locale, localeConfig } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import type { PORTFOLIO } from '@/config/site';

const PortfolioDiapositiveScene = dynamic(
  () => import('@/components/three/PortfolioDiapositiveScene'),
  { ssr: false },
);

type PortItem = (typeof PORTFOLIO)[number];

interface Props {
  locale: Locale;
  messages: Record<string, string>;
  items: readonly PortItem[];
}

export default function PortfolioDiapositive({ locale, messages, items }: Props) {
  const ct = useCt();
  const { dir } = localeConfig[locale];
  const isRtl = dir === 'rtl';
  const [active, setActive] = useState(0);
  const [finePointer, setFinePointer] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [navLocked, setNavLocked] = useState(false);

  const visitLabel = messages['portfolio.visit'] ?? messages['portfolio.visitSite'] ?? 'View';
  const label = messages['portfolio.diapositiveLabel'] ?? 'DIAPOSITIVE';
  const hint = messages['portfolio.diapositiveHint'] ?? (isRtl ? ct('بکشید یا فلش بزنید — هر اسلاید ~۲ ثانیه') : 'Drag or arrows — ~2s per slide');

  const NAV_COOLDOWN_MS = 1600;

  const slides = useMemo(() => items.filter((p) => p.img), [items]);
  const current = slides[active];
  const desc = current
    ? locale === 'en'
      ? current.desc_en
      : current.desc_fa
    : '';
  const url = current && 'url' in current ? current.url : undefined;
  const num = String(active + 1).padStart(2, '0');
  const total = String(slides.length).padStart(2, '0');

  useEffect(() => {
    setFinePointer(window.matchMedia('(pointer: fine)').matches);
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const go = useCallback(
    (delta: number) => {
      if (navLocked) return;
      setNavLocked(true);
      setActive((i) => (i + delta + slides.length) % slides.length);
      window.setTimeout(() => setNavLocked(false), NAV_COOLDOWN_MS);
    },
    [slides.length, navLocked],
  );

  const selectSlide = useCallback(
    (index: number) => {
      if (navLocked || index === active) return;
      setNavLocked(true);
      setActive(index);
      window.setTimeout(() => setNavLocked(false), NAV_COOLDOWN_MS);
    },
    [active, navLocked],
  );

  const onSceneChange = useCallback(
    (index: number) => {
      if (navLocked) return;
      setNavLocked(true);
      setActive(index);
      window.setTimeout(() => setNavLocked(false), NAV_COOLDOWN_MS);
    },
    [navLocked],
  );

  const sceneItems = useMemo(
    () => slides.map((p) => ({ img: p.img, title: p.title, color: p.color })),
    [slides],
  );

  const show3d = finePointer && !reducedMotion && slides.length > 0;

  return (
    <div className="portfolio-diapositive portfolio-diapositive--fullscreen">
      <div className="portfolio-diapositive__stage">
        {show3d ? (
          <PortfolioDiapositiveScene
            items={sceneItems}
            active={active}
            dir={dir}
            onActiveChange={onSceneChange}
          />
        ) : (
          <div className="portfolio-diapositive__fallback">
            {slides.map((p, i) => (
              <button
                key={p.id}
                type="button"
                className={cn(
                  'portfolio-diapositive__fallback-slide',
                  i === active && 'portfolio-diapositive__fallback-slide--active',
                )}
                onClick={() => selectSlide(i)}
              >
                <SafeImage src={p.img} alt={p.title} fill className="portfolio-diapositive__fallback-img" sizes="85vw" />
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          className="portfolio-diapositive__nav portfolio-diapositive__nav--prev"
          onClick={() => go(isRtl ? 1 : -1)}
          aria-label="Previous project"
        >
          {isRtl ? <ChevronRight size={22} /> : <ChevronLeft size={22} />}
        </button>
        <button
          type="button"
          className="portfolio-diapositive__nav portfolio-diapositive__nav--next"
          onClick={() => go(isRtl ? -1 : 1)}
          aria-label="Next project"
        >
          {isRtl ? <ChevronLeft size={22} /> : <ChevronRight size={22} />}
        </button>

        <div className="portfolio-diapositive__overlay">
          <div className="portfolio-diapositive__overlay-top">
            <span className="portfolio-diapositive__eyebrow font-en">{label}</span>
            <span className="portfolio-diapositive__counter font-en">
              {num} / {total}
            </span>
          </div>

          {current && (
            <div className="portfolio-diapositive__overlay-bottom">
              <div className="portfolio-diapositive__meta">
                <div className="portfolio-diapositive__meta-text">
                  <h3 className="portfolio-diapositive__title font-en">{current.title}</h3>
                  <p className="portfolio-diapositive__desc">{desc}</p>
                  <span className="tag-pill-proto portfolio-diapositive__tag font-en">
                    {current.tags[0] ?? current.cat}
                  </span>
                </div>
                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-diapositive__visit font-en"
                    style={{ borderColor: `${current.color}44`, color: current.color }}
                  >
                    {visitLabel}
                    <ArrowUpRight size={16} aria-hidden />
                  </a>
                ) : (
                  <span className="portfolio-diapositive__visit portfolio-diapositive__visit--muted font-en">
                    {current.cat}
                  </span>
                )}
              </div>

              <div className="portfolio-diapositive__dots" role="tablist" aria-label="Projects">
                {slides.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    aria-label={p.title}
                    className={cn(
                      'portfolio-diapositive__dot',
                      'portfolio-diapositive__dot--num',
                      i === active && 'portfolio-diapositive__dot--on',
                    )}
                    style={
                      i === active
                        ? { borderColor: current?.color ?? '#802392', color: current?.color ?? '#802392' }
                        : undefined
                    }
                    onClick={() => selectSlide(i)}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              <p className="portfolio-diapositive__hint">
                {isRtl ? <ArrowRight size={12} aria-hidden /> : <ArrowLeft size={12} aria-hidden />}
                <span>{hint}</span>
                {isRtl ? <ArrowLeft size={12} aria-hidden /> : <ArrowRight size={12} aria-hidden />}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
