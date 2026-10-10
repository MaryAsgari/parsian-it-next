'use client';

import SafeImage from '@/components/ui/SafeImage';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { type Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import type { PORTFOLIO } from '@/config/site';
import dynamic from 'next/dynamic';
import SectionTitle from '@/components/ui/SectionTitle';

const PortfolioVideoScroll = dynamic(
  () => import('@/components/sections/home/PortfolioVideoScroll'),
  { ssr: false },
);

type PortItem = (typeof PORTFOLIO)[number];

interface Props {
  locale: Locale;
  messages: Record<string, string>;
  items: readonly PortItem[];
  variant?: 'preview' | 'full';
}

function PortfolioCard({
  p,
  visitLabel,
  index,
  compact,
}: {
  p: PortItem;
  visitLabel: string;
  index: number;
  compact?: boolean;
}) {
  const url = 'url' in p ? p.url : undefined;
  const tag = p.tags[0] ?? p.cat;

  const inner = (
    <>
      <div className={cn('portfolio-card-proto__media', compact && 'portfolio-card-proto__media--compact')}>
        <SafeImage
          src={p.img}
          alt={p.title}
          fill
          className="portfolio-card-proto__img"
          sizes={compact ? '140px' : '(max-width:768px) 100vw, 33vw'}
          loading="lazy"
        />
      </div>
      <div className={cn('portfolio-card-proto__body', compact && 'portfolio-card-proto__body--compact')}>
        <div className="portfolio-card-proto__head">
          <h3 className="portfolio-card-proto__title font-en">{p.title}</h3>
          {!compact && (
            <span className="tag-pill-proto portfolio-card-proto__tag font-en">{tag}</span>
          )}
        </div>
        {url && !compact && (
          <span className="portfolio-card-proto__arrow font-en">
            {visitLabel} <ArrowUpRight size={14} aria-hidden />
          </span>
        )}
      </div>
    </>
  );

  const className = cn(
    'portfolio-card-proto reveal group',
    compact && 'portfolio-card-proto--compact',
    url && 'portfolio-card-proto--linked',
  );

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        style={{ animationDelay: `${index * 0.05}s` }}
        data-cursor="view"
        aria-label={`${p.title} — ${visitLabel}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <div className={className} style={{ animationDelay: `${index * 0.05}s` }} data-cursor="view">
      {inner}
    </div>
  );
}

export default function Portfolio({ locale, messages, items, variant = 'preview' }: Props) {
  const isPreview = variant === 'preview';
  const visitLabel = messages['portfolio.visit'] ?? messages['portfolio.visitSite'] ?? 'View';
  const featured = isPreview ? items.slice(0, 8) : items;

  return (
    <section id="portfolio" className="section section--proto section--portfolio">
      <div className={cn('container-proto', isPreview && 'portfolio-featured--compact')}>
        <span className="sec-eyebrow-proto">{messages['portfolio.label']}</span>

        <div className="section-head-proto section-head-proto--compact">
          <SectionTitle
            title={messages['portfolio.title']}
            size="sm"
            className="gsap-reveal"
          />
          {isPreview ? (
            <Link href={`/${locale}/portfolio/`} className="portfolio-view-all">
              {messages['portfolio.viewAll']} <ArrowUpRight size={14} aria-hidden />
            </Link>
          ) : (
            <p className="section-desc-proto">{messages['portfolio.sub']}</p>
          )}
        </div>

        <div
          className={cn(
            'portfolio-grid-proto gsap-stagger',
            isPreview && 'portfolio-grid-proto--compact',
          )}
        >
          {featured.map((p, i) => (
            <PortfolioCard
              key={p.id}
              p={p}
              visitLabel={visitLabel}
              index={i}
              compact={isPreview}
            />
          ))}
        </div>
      </div>

      <PortfolioVideoScroll messages={messages} />
    </section>
  );
}
