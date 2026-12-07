'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import SafeImage from '@/components/ui/SafeImage';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowLeft, ArrowRight, ArrowUpRight, Boxes, Lightbulb, Target, TrendingUp } from 'lucide-react';
import { MarqueeDot } from '@/lib/it-icons';
import { PORTFOLIO } from '@/config/site';
import { type Locale, localeConfig } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import {
  type LocalizedPortfolioProject,
  type PortfolioCategory,
  PORTFOLIO_CATEGORIES,
} from '@/config/portfolioProjects';

const PortfolioVideoScroll = dynamic(
  () => import('@/components/sections/home/PortfolioVideoScroll'),
  { ssr: false },
);

const PortfolioAmbient = dynamic(() => import('@/components/three/PortfolioAmbient'), { ssr: false });

export interface PortfolioPageUi {
  eyebrow: string;
  meta: string;
  title: string;
  titleHighlight: string;
  sub: string;
  industriesLabel: string;
  industries: string;
  categories: Record<string, string>;
  results: string;
  result: string;
  noResults: string;
  backToAll: string;
  challenge: string;
  approach: string;
  outcome: string;
  techStack: string;
  deliverables: string;
  deliverableItems: string[];
  projectVisual: string;
  nextProject: string;
  ctaEyebrow: string;
  ctaTitle: string;
  ctaTitleHighlight: string;
  ctaSub: string;
  ctaBtn1: string;
  ctaBtn2: string;
  visitSite: string;
  stat1: string;
  stat1Label: string;
  stat2: string;
  stat2Label: string;
  stat3: string;
  stat3Label: string;
  stat4: string;
  stat4Label: string;
  marquee: string[];
}

interface Props {
  locale: Locale;
  projects: LocalizedPortfolioProject[];
  ui: PortfolioPageUi;
  messages: Record<string, string>;
}

export default function PortfolioPageView({ locale, projects, ui, messages }: Props) {
  const dir = localeConfig[locale].dir;
  const isRtl = dir === 'rtl';

  const [hovered, setHovered] = useState<LocalizedPortfolioProject | null>(null);
  const [active, setActive] = useState<LocalizedPortfolioProject | null>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [filter, setFilter] = useState<PortfolioCategory>('All');
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    setFinePointer(window.matchMedia('(pointer: fine)').matches);
    const onMove = (e: MouseEvent) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    document.body.style.overflow = active ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [active]);

  const filtered = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.cat === filter)),
    [filter, projects],
  );

  const previewX = useMemo(() => {
    if (typeof window === 'undefined') return cursor.x + 28;
    const flip = isRtl
      ? cursor.x < window.innerWidth * 0.38
      : cursor.x > window.innerWidth * 0.62;
    return flip ? cursor.x - 340 : cursor.x + 28;
  }, [cursor.x, isRtl]);

  const openProject = useCallback((p: LocalizedPortfolioProject) => {
    setActive(p);
    setHovered(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const nextProject = useCallback(() => {
    if (!active) return;
    const idx = projects.findIndex((p) => p.id === active.id);
    setActive(projects[(idx + 1) % projects.length]);
  }, [active, projects]);

  const catLabel = (cat: PortfolioCategory) => ui.categories[cat] ?? cat;
  const count = filtered.length;

  return (
    <div className="portfolio-page" dir={dir}>
      <PortfolioAmbient />

      {finePointer && hovered && !active && (
        <div
          className="portfolio-page__preview"
          style={{
            left: previewX,
            top: Math.max(16, cursor.y - 120),
            background: `linear-gradient(145deg, rgba(13,12,23,.97) 0%, ${hovered.accent}18 100%)`,
          }}
        >
          <div className="portfolio-page__preview-bar" style={{ background: `linear-gradient(to right, ${hovered.accent}, transparent)` }} />
          <div className="portfolio-page__preview-body">
            <div className="portfolio-page__preview-head">
              <span className="portfolio-page__preview-cat font-en" style={{ color: hovered.accent }}>
                {catLabel(hovered.cat)} · {hovered.year}
              </span>
              <span className="portfolio-page__preview-arrow" style={{ borderColor: `${hovered.accent}44`, background: `${hovered.accent}22`, color: hovered.accent }}>
                {isRtl ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
              </span>
            </div>
            <div className="portfolio-page__preview-title">{hovered.title}</div>
            <p className="portfolio-page__preview-logline">{hovered.logline}</p>
            <div className="portfolio-page__preview-tags">
              {hovered.tags.slice(0, 4).map((t) => (
                <span key={t} className="portfolio-page__preview-tag font-en" style={{ color: hovered.accent, background: `${hovered.accent}18`, borderColor: `${hovered.accent}33` }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {active && (
        <div className="portfolio-page__overlay portfolio-page__overlay--in">
          <div className="portfolio-page__overlay-bar">
            <Link href={`/${locale}/`} className="portfolio-page__overlay-brand">
              <span className="portfolio-page__overlay-logo font-en">P</span>
              <span>Parsian IT</span>
            </Link>
            <button type="button" className="portfolio-page__overlay-close" onClick={() => setActive(null)}>
              {isRtl ? <ArrowRight size={14} /> : <ArrowLeft size={14} />}
              {ui.backToAll}
            </button>
          </div>

          <div className="portfolio-page__overlay-content">
            <header className="portfolio-page__case-header portfolio-page__ani-up">
              <div className="portfolio-page__case-meta font-en">
                <span style={{ color: active.accent }}>{catLabel(active.cat)}</span>
                <span className="portfolio-page__case-divider" style={{ background: active.accent }} />
                <span>{active.year}</span>
                <span className="portfolio-page__case-divider" style={{ background: active.accent }} />
                <span>{active.num}</span>
              </div>
              <h1 className="portfolio-page__case-title">{active.title}</h1>
              <p className="portfolio-page__case-logline">{active.logline}</p>
              <div className="portfolio-page__case-tags">
                {active.tags.map((t) => (
                  <span key={t} className="portfolio-page__case-tag font-en" style={{ color: active.accent, background: `${active.accent}14`, borderColor: `${active.accent}30` }}>
                    {t}
                  </span>
                ))}
              </div>
            </header>

            <div className="portfolio-page__case-hero portfolio-page__ani-up-d1" style={{ borderColor: `${active.accent}20` }}>
              {active.video ? (
                <video src={active.video} poster={active.img} autoPlay muted loop playsInline controls aria-label={active.title} className="portfolio-page__case-hero-img" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : active.img ? (
                <SafeImage src={active.img} alt={active.title} fill className="portfolio-page__case-hero-img" sizes="(max-width: 1040px) 100vw, 1040px" priority />
              ) : (
                <>
                  <div className="portfolio-page__case-hero-bg" style={{ background: `radial-gradient(ellipse at 30% 50%, ${active.accent}20 0%, #0C0B17 70%)` }} />
                  <div className="portfolio-page__case-hero-ring portfolio-page__case-hero-ring--lg" style={{ borderColor: `${active.accent}12` }} />
                  <div className="portfolio-page__case-hero-ring portfolio-page__case-hero-ring--md" style={{ borderColor: `${active.accent}18` }} />
                  <div className="portfolio-page__case-hero-ring portfolio-page__case-hero-ring--sm" style={{ borderColor: `${active.accent}28` }} />
                  <div className="portfolio-page__case-hero-icon" style={{ background: `${active.accent}22`, borderColor: `${active.accent}44` }}>
                    <Boxes size={28} strokeWidth={1.5} style={{ color: active.accent }} />
                  </div>
                </>
              )}
              <div className="portfolio-page__case-hero-footer">
                <div>
                  <div className="portfolio-page__case-hero-label font-en" style={{ color: active.accent }}>{ui.projectVisual}</div>
                  <div className="portfolio-page__case-hero-watermark">{active.title}</div>
                </div>
                <span className="portfolio-page__case-hero-count font-en">{active.num} / {projects.length}</span>
              </div>
            </div>

            <div className="portfolio-page__case-grid portfolio-page__ani-up-d2">
              {[
                { label: ui.challenge, Icon: Target, body: active.challenge },
                { label: ui.approach, Icon: Lightbulb, body: active.approach },
                { label: ui.outcome, Icon: TrendingUp, body: active.outcome },
              ].map((s) => (
                <div key={s.label} className="portfolio-page__case-box" style={{ borderColor: `${active.accent}18` }}>
                  <div className="portfolio-page__case-box-head">
                    <s.Icon size={16} strokeWidth={1.75} style={{ color: active.accent }} aria-hidden />
                    <span className="portfolio-page__case-box-label font-en" style={{ color: active.accent }}>{s.label}</span>
                  </div>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>

            <div className="portfolio-page__hdiv" />

            <div className="portfolio-page__ani-up-d3">
              <div className="portfolio-page__section-label font-en">{ui.techStack}</div>
              <div className="portfolio-page__chips">
                {active.tech.map((t) => (
                  <span key={t} className="portfolio-page__chip font-en">{t}</span>
                ))}
              </div>
            </div>

            <div className="portfolio-page__hdiv" />

            <div className="portfolio-page__ani-up-d3">
              <div className="portfolio-page__section-label font-en">{ui.deliverables}</div>
              <div className="portfolio-page__deliverables">
                {ui.deliverableItems.map((d) => (
                  <div key={d} className="portfolio-page__deliverable">
                    <span className="portfolio-page__deliverable-dot" style={{ background: active.accent }} />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>

            {active.url && (
              <>
                <div className="portfolio-page__hdiv" />
                <a href={active.url} target="_blank" rel="noopener noreferrer" className="portfolio-page__visit-link font-en">
                  {ui.visitSite}
                  <ArrowUpRight size={16} />
                </a>
              </>
            )}

            <div className="portfolio-page__hdiv" />

            <div className="portfolio-page__next portfolio-page__ani-up-d4">
              <span className="portfolio-page__next-label font-en">{ui.nextProject}</span>
              <button type="button" className="portfolio-page__next-btn" onClick={nextProject}>
                {projects[(projects.findIndex((p) => p.id === active.id) + 1) % projects.length]?.title}
                <span className="portfolio-page__next-arrow">
                  {isRtl ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="portfolio-page__main">
        <header className="portfolio-page__header">
          <div className="portfolio-page__header-top">
            <span className="portfolio-page__pulse" />
            <span className="portfolio-page__eyebrow font-en">{ui.eyebrow}</span>
            <span className="portfolio-page__header-line" />
            <span className="portfolio-page__meta font-en">{ui.meta}</span>
          </div>

          <h1 className="portfolio-page__title">
            {ui.title}
            <br />
            <span className="gradient-text">{ui.titleHighlight}</span>
          </h1>

          <div className="portfolio-page__header-bottom">
            <p className="portfolio-page__sub">{ui.sub}</p>
            <div className="portfolio-page__industries">
              <div className="portfolio-page__industries-label font-en">{ui.industriesLabel}</div>
              <div className="portfolio-page__industries-value font-en">{ui.industries}</div>
            </div>
          </div>

          <div className="portfolio-page__filters">
            {PORTFOLIO_CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={cn('portfolio-page__filter', filter === c && 'portfolio-page__filter--on', 'font-en')}
                onClick={() => setFilter(c)}
              >
                {catLabel(c)}
              </button>
            ))}
            <span className="portfolio-page__filter-count font-en">
              {count} {count === 1 ? ui.result : ui.results}
            </span>
          </div>
        </header>

        <div className="portfolio-page__list">
          {filtered.length === 0 ? (
            <p className="portfolio-page__empty">{ui.noResults}</p>
          ) : (
            filtered.map((p) => (
              <article
                key={p.id}
                className="portfolio-page__row"
                onMouseEnter={() => setHovered(p)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => openProject(p)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') openProject(p); }}
              >
                <span className="portfolio-page__row-num font-en">{p.num}</span>
                <div className="portfolio-page__row-body">
                  <div className="portfolio-page__row-title">{p.title}</div>
                  <p className="portfolio-page__row-logline">{p.logline}</p>
                </div>
                <div className="portfolio-page__row-tags font-en">
                  {p.tags.slice(0, 4).map((t, i) => (
                    <span key={t} className="portfolio-page__row-tag">{i > 0 ? '· ' : ''}{t}</span>
                  ))}
                </div>
                <div className="portfolio-page__row-arrow" style={{ borderColor: `${p.accent}40` }}>
                  <span style={{ color: p.accent, display: 'flex' }}>
                    {isRtl ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
                  </span>
                </div>
              </article>
            ))
          )}
        </div>

        <div className="portfolio-page__video">
          <PortfolioVideoScroll messages={messages} />
        </div>

        <div className="portfolio-page__marquee" aria-hidden>
          <div className="portfolio-page__marquee-track font-en">
            {[...ui.marquee, ...ui.marquee].map((t, i) =>
              t === '✦' ? (
                <MarqueeDot key={i} size={12} />
              ) : (
                <span key={i} className="portfolio-page__marquee-text">{t}</span>
              ),
            )}
          </div>
        </div>

        <div className="portfolio-page__stats">
          {[
            [ui.stat1, ui.stat1Label],
            [ui.stat2, ui.stat2Label],
            [ui.stat3, ui.stat3Label],
            [ui.stat4, ui.stat4Label],
          ].map(([n, l], i) => (
            <div key={i} className="portfolio-page__stat">
              <div className="portfolio-page__stat-num font-num">{n}</div>
              <div className="portfolio-page__stat-label font-en">{l}</div>
            </div>
          ))}
        </div>

        <section className="portfolio-page__cta">
          <div className="portfolio-page__cta-glow" aria-hidden />
          <div className="portfolio-page__cta-inner">
            <span className="portfolio-page__cta-eyebrow font-en">{ui.ctaEyebrow}</span>
            <h2 className="portfolio-page__cta-title">
              {ui.ctaTitle}
              <br />
              <span className="gradient-text">{ui.ctaTitleHighlight}</span>
            </h2>
            <p className="portfolio-page__cta-sub">{ui.ctaSub}</p>
            <div className="portfolio-page__cta-actions">
              <Link href={`/${locale}/#contact`} className="btn-primary">{ui.ctaBtn1}</Link>
              <Link href={`/${locale}/#services`} className="btn-ghost">{ui.ctaBtn2}</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
