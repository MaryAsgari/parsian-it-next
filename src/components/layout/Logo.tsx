'use client';

import Image from 'next/image';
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

/** نسبت افقی لوگو: 616×166 */
const LOGO_ASPECT = 616 / 166;

export default function Logo({
  width = 200,
  height = Math.round(200 / LOGO_ASPECT),
  className,
  priority,
  variant = 'auto',
}: Props) {
  const theme = useThemeSafe();
  const src =
    variant === 'dark'
      ? '/logo-horizontal-dark.png'
      : variant === 'light'
        ? '/logo-horizontal-light.png'
        : getLogoSrc(theme);

  return (
    <Image
      src={src}
      alt="Parsian IT"
      width={width}
      height={height}
      className={cn('object-contain', className)}
      style={{ width: 'auto', height: 'auto', maxWidth: width, maxHeight: height }}
      priority={priority}
    />
  );
}
