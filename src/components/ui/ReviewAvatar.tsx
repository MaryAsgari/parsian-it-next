import Image from 'next/image';
import { cn } from '@/lib/utils';

interface Props {
  name: string;
  src?: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  width?: number;
  height?: number;
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2);
  return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`;
}

export default function ReviewAvatar({
  name,
  src,
  className,
  imageClassName,
  sizes = '(max-width: 768px) 30vw, 200px',
  width = 280,
  height = 350,
}: Props) {
  if (src) {
    return (
      <Image
        src={src}
        alt={name}
        width={width}
        height={height}
        className={cn('testimonials-photo', imageClassName)}
        sizes={sizes}
      />
    );
  }

  return (
    <div
      className={cn('testimonials-photo testimonials-photo--fallback', imageClassName)}
      style={{ width, height, maxWidth: '100%' }}
      aria-hidden
    >
      <span className={cn('testimonials-photo__initials', className)}>{initials(name)}</span>
    </div>
  );
}
