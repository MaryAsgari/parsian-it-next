'use client';

import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface Props {
  children: ReactNode;
  duplicate?: ReactNode;
  duration?: number;
  direction?: 'ltr' | 'rtl';
  className?: string;
  trackClassName?: string;
}

export default function InfiniteMarquee({
  children,
  duplicate,
  duration = 50,
  direction = 'ltr',
  className,
  trackClassName,
}: Props) {
  const clone = duplicate ?? children;

  return (
    <div
      className={cn('infinite-marquee', className)}
      style={{ '--marquee-duration': `${duration}s` } as React.CSSProperties}
    >
      <div
        className={cn(
          'infinite-marquee__track',
          direction === 'rtl' && 'infinite-marquee__track--rtl',
          trackClassName,
        )}
      >
        <div className="infinite-marquee__group">{children}</div>
        <div className="infinite-marquee__group" aria-hidden>
          {clone}
        </div>
      </div>
    </div>
  );
}
