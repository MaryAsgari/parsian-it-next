'use client';

import { LOGO_PATHS, LOGO_WORDMARK_ASPECT } from '@/lib/brand';
import { getLogoSrc } from '@/lib/theme';
import { useThemeSafe } from './ThemeProvider';
import { cn } from '@/lib/utils';

interface Props {
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  /** روی پس‌زمینه تیره (مثلاً Hero) همیشه لوگوی روشن */
  variant?: 'auto' | 'dark' | 'light';
}

export default function Logo({
  width = 220,
  height = Math.round(220 / LOGO_WORDMARK_ASPECT),
  className,
  priority,
  variant = 'auto',
}: Props) {
  const theme = useThemeSafe();
  const src =
    variant === 'dark'
      ? LOGO_PATHS.wordmarkDark
      : variant === 'light'
        ? LOGO_PATHS.wordmarkLight
        : getLogoSrc(theme);

  return (
    // SVG wordmarks — native img (next/image does not render SVG reliably)
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt="Parsian IT"
      width={width}
      height={height}
      className={cn('object-contain object-left', className)}
      style={{ width: 'auto', height: 'auto', maxWidth: width, maxHeight: height }}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
    />
  );
}
