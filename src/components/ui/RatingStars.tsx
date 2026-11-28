import { ct } from '@/lib/content-i18n/server';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Props {
  rating: number;
  max?: number;
  size?: number;
  className?: string;
}

export default function RatingStars({ rating, max = 5, size = 14, className }: Props) {
  const safeRating = Math.max(0, Math.min(max, Math.round(rating)));

  return (
    <div
      className={cn('testimonials-stars', className)}
      role="img"
      aria-label={ct.t("${safeRating} از ${max} ستاره", [safeRating, max])}
    >
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          size={size}
          fill={i < safeRating ? 'var(--brand-teal)' : 'transparent'}
          stroke={i < safeRating ? 'var(--brand-teal)' : 'color-mix(in srgb, var(--text3) 55%, transparent)'}
          aria-hidden
        />
      ))}
    </div>
  );
}
