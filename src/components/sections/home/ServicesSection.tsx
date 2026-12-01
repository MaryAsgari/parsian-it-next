'use client';

import { useCt } from '@/lib/content-i18n/client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { GripHorizontal } from 'lucide-react';
import { type Locale, localeConfig } from '@/lib/i18n';
import { SERVICE_ICON_BY_KEY, SERVICE_ICON_COMPONENTS } from '@/lib/it-icons';
import SectionTitle from '@/components/ui/SectionTitle';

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

const MORE: Record<Locale, string> = { fa: 'جزئیات همهٔ خدمات', en: 'All services in detail', ar: 'تفاصيل كل الخدمات' };

export default function ServicesSection({ locale, messages, items }: Props) {
  const ct = useCt();
  const dir = localeConfig[locale].dir;
  const stripRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0 });

  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;

    const onTouchStart = (e: TouchEvent) => {
      dragRef.current = {
        active: true,
        startX: e.touches[0].pageX,
        scrollLeft: el.scrollLeft,
      };
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!dragRef.current.active) return;
      const delta = e.touches[0].pageX - dragRef.current.startX;
      el.scrollLeft = dragRef.current.scrollLeft - delta;
    };

    const onTouchEnd = () => {
      dragRef.current.active = false;
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      if (el.scrollWidth <= el.clientWidth) return;
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: true });
    el.addEventListener('touchend', onTouchEnd);
    el.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('wheel', onWheel);
    };
  }, []);

  const onDown = (e: React.MouseEvent) => {
    const el = stripRef.current;
    if (!el) return;
    dragRef.current = { active: true, startX: e.pageX, scrollLeft: el.scrollLeft };
    e.preventDefault();
  };

  const onMove = (e: React.MouseEvent) => {
    const el = stripRef.current;
    if (!el || !dragRef.current.active) return;
    e.preventDefault();
    const delta = e.pageX - dragRef.current.startX;
    el.scrollLeft = dragRef.current.scrollLeft - delta;
  };

  const onUp = () => {
    dragRef.current.active = false;
  };

  const dragHint = dir === 'rtl' ? ct('بکشید برای کاوش') : 'Drag to explore';

  return (
    <section id="services" className="section section--proto">
      <div className="container-proto">
        <span className="sec-eyebrow-proto">{messages['services.label']}</span>

        <div className="section-head-proto">
          <SectionTitle title={messages['services.title']} />
          <p className="section-desc-proto">{messages['services.sub']}</p>
        </div>

        <div
          className="service-strip"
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

        <div className="svc-home-foot">
          <p className="drag-hint-proto">
            <GripHorizontal size={14} aria-hidden />
            <span>{dragHint}</span>
          </p>
          <Link href={`/${locale}/services/`} className="svc-home-more">
            {ct.l(MORE)[locale]}
          </Link>
        </div>
      </div>
    </section>
  );
}
