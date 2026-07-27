'use client';

import { forwardRef, useState } from 'react';
import { IMAGE_FALLBACK } from '@/lib/image-fallback';

type Props = Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src' | 'onError'> & {
  src: string;
};

const SafeImg = forwardRef<HTMLImageElement, Props>(function SafeImg(
  { src, alt = '', ...props },
  ref,
) {
  const [current, setCurrent] = useState(src);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...props}
      ref={ref}
      src={current}
      alt={alt}
      onError={() => {
        if (current !== IMAGE_FALLBACK) setCurrent(IMAGE_FALLBACK);
      }}
    />
  );
});

export default SafeImg;
