'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ShortCard {
  id: string;
  date: string;
  dateLabel: string;
  title: string;
  /** the English title, shown under a translated one */
  original?: string;
}

interface Props {
  items: ShortCard[];
  labels: { play: string; onYoutube: string };
}

/** The play button is gone once the player opens, so keyboard focus moves to the player. */
function focusPlayer(el: HTMLIFrameElement | null) {
  if (!el) return;
  el.focus({ preventScroll: true });
  el.scrollIntoView({ block: 'nearest' });
}

/**
 * Nothing loads from YouTube until a visitor presses play: each card is a local thumbnail that is swapped
 * for the player. One player at a time, so two videos never talk over each other.
 */
export default function ShortsGrid({ items, labels }: Props) {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <ul className="shorts-grid">
      {items.map((s) => (
        <li key={s.id} className={cn('short-card', playing === s.id && 'short-card--playing')}>
          <div className="short-card__frame">
            {playing === s.id ? (
              <iframe
                ref={focusPlayer}
                src={`https://www.youtube-nocookie.com/embed/${s.id}?autoplay=1&playsinline=1&rel=0`}
                title={s.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <button type="button" className="short-card__play" onClick={() => setPlaying(s.id)} aria-label={`${labels.play}: ${s.title}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/videos/shorts/${s.id}.webp`} alt="" loading="lazy" decoding="async" width={405} height={720} />
                <span className="short-card__icon" aria-hidden="true"><Play size={18} fill="currentColor" strokeWidth={0} /></span>
              </button>
            )}
          </div>
          <time className="blog-card__date" dateTime={s.date}>{s.dateLabel}</time>
          <h2 className="short-card__title">{s.title}</h2>
          {s.original && <p className="short-card__original" lang="en" dir="ltr">{s.original}</p>}
          <a
            href={`https://www.youtube.com/shorts/${s.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="short-card__link"
            aria-label={`${labels.onYoutube}: ${s.title}`}
          >
            {labels.onYoutube}
          </a>
        </li>
      ))}
    </ul>
  );
}
