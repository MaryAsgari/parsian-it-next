'use client';

import { useRef, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, GripHorizontal } from 'lucide-react';
import { type Locale, localeConfig } from '@/lib/i18n';
import { cn } from '@/lib/utils';

interface Props {
  locale: Locale;
  children: ReactNode;
  className?: string;
  dragHint?: string;
  showArrows?: boolean;
}

export default function DragCarousel({
  locale,
  children,
  className,
  dragHint,
  showArrows = true,
}: Props) {
  const dir = localeConfig[locale].dir;
  const stripRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0 });

  const scrollBy = (amount: number) => {
    stripRef.current?.scrollBy({ left: amount, behavior: 'smooth' });
  };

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

  return (
    <div className="drag-carousel">
      {showArrows && (
        <div className="drag-carousel__nav">
          <button
            type="button"
            className="drag-carousel__arrow"
            onClick={() => scrollBy(dir === 'rtl' ? 320 : -320)}
            aria-label="Previous"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className="drag-carousel__arrow"
            onClick={() => scrollBy(dir === 'rtl' ? -320 : 320)}
            aria-label="Next"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      )}
      <div
        ref={stripRef}
        className={cn('drag-carousel__strip', className)}
        data-horizontal-strip
        onMouseDown={onDown}
        onMouseMove={onMove}
        onMouseUp={onUp}
        onMouseLeave={onUp}
      >
        {children}
      </div>
      {dragHint && (
        <p className="drag-hint-proto">
          <GripHorizontal size={14} aria-hidden />
          <span>{dragHint}</span>
        </p>
      )}
    </div>
  );
}
