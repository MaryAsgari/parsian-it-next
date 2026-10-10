'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';
import { IMAGE_FALLBACK } from '@/lib/image-fallback';

type Props = Omit<ImageProps, 'src' | 'onError'> & {
  src: string;
};

export default function SafeImage({ src, alt, ...props }: Props) {
  const [current, setCurrent] = useState(src);

  return (
    <Image
      {...props}
      src={current}
      alt={alt}
      onError={() => {
        if (current !== IMAGE_FALLBACK) setCurrent(IMAGE_FALLBACK);
      }}
    />
  );
}
