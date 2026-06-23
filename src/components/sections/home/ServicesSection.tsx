'use client';

import { useRef } from 'react';
import { GripHorizontal } from 'lucide-react';
import { type Locale, localeConfig } from '@/lib/i18n';
import { SERVICE_ICON_BY_KEY, SERVICE_ICON_COMPONENTS } from '@/lib/it-icons';

interface SvcItem {
  icon: string;
  title: string;
  desc: string;
  stack: string;
}

interface Props {
  locale: Locale;
  messages: Record<string, string>;
  items: SvcItem[];
}

export default function ServicesSection({ locale, messages, items }: Props) {
  const dir = localeConfig[locale].dir;
  const stripRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0 });

  const titleParts = messages['services.title'].split(' ');
  const lastWord = titleParts.pop() ?? '';

  const onDown = (e: React.MouseEvent) => {
    const el = stripRef.current;
    if (!el) return;
    dragRef.current = { active: true, startX: e.pageX, scrollLeft: el.scrollLeft };
  };
  const onMove = (e: React.MouseEvent) => {
    const el = stripRef.current;
    if (!el || !dragRef.current.active) return;
    e.preventDefault();
    const delta = e.pageX - dragRef.current.startX;
    el.scrollLeft = dragRef.current.scrollLeft - (dir === 'rtl' ? -delta : delta);
  };
  const onUp = () => { dragRef.current.active = false; };

  const dragHint = dir === 'rtl' ? 'بکشید برای کاوش' : 'Drag to explore';

  return (
    <section id="services" className="section section--proto" data-horizontal-pin>
      <div className="container-proto">
        <span className="sec-eyebrow-proto">{messages['services.label']}</span>

        <div className="section-head-proto">
          <h2 className="section-title-proto">
            {titleParts.join(' ')}{' '}
            <span className="gradient-text">{lastWord}</span>
          </h2>
          <p className="section-desc-proto">{messages['services.sub']}</p>
        </div>

        <div
          className="service-strip"
          data-horizontal-strip
          ref={stripRef}
          onMouseDown={onDown}
          onMouseMove={onMove}
          onMouseUp={onUp}
          onMouseLeave={onUp}
        >
          {items.map((svc, i) => {
            const Icon = SERVICE_ICON_BY_KEY[svc.icon] ?? SERVICE_ICON_COMPONENTS[i] ?? SERVICE_ICON_COMPONENTS[0];
            return (
              <article key={i} className="service-card-proto">
                <div className="service-card-proto__icon" aria-hidden>
                  <Icon size={26} strokeWidth={1.6} />
                </div>
                <span className="tag-pill-proto">{svc.stack.split('·')[0]?.trim() ?? svc.stack}</span>
                <h3 className="service-card-proto__title">{svc.title}</h3>
                <p className="service-card-proto__desc">{svc.desc}</p>
              </article>
            );
          })}
        </div>

        <p className="drag-hint-proto">
          <GripHorizontal size={14} aria-hidden />
          <span>{dragHint}</span>
        </p>
      </div>
    </section>
  );
}
