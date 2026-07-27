'use client';

import { useCallback, useEffect, useRef } from 'react';
import SafeImg from '@/components/ui/SafeImg';
import type { GalleryMode } from '@/components/ui/PortfolioGallery';

export type ShotOrientation = 'portrait' | 'landscape' | 'square';

function getOrientation(width: number, height: number): ShotOrientation {
  const ratio = width / height;
  if (ratio > 1.12) return 'landscape';
  if (ratio < 0.88) return 'portrait';
  return 'square';
}

interface Props {
  src: string;
  alt: string;
  loading?: 'lazy' | 'eager';
  mode: GalleryMode;
  onOrientation?: (src: string, orientation: ShotOrientation) => void;
}

export default function PortfolioGalleryFrame({
  src,
  alt,
  loading = 'lazy',
  mode,
  onOrientation,
}: Props) {
  const imgRef = useRef<HTMLImageElement>(null);

  const applyOrientation = useCallback(
    (width: number, height: number) => {
      if (width <= 0 || height <= 0) return;
      onOrientation?.(src, getOrientation(width, height));
    },
    [onOrientation, src],
  );

  const onLoad = useCallback(
    (event: React.SyntheticEvent<HTMLImageElement>) => {
      const img = event.currentTarget;
      applyOrientation(img.naturalWidth, img.naturalHeight);
    },
    [applyOrientation],
  );

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      applyOrientation(img.naturalWidth, img.naturalHeight);
    }
  }, [applyOrientation, src]);

  return (
    <div className="home-project-gallery__frame" data-mode={mode}>
      <div className="home-project-gallery__screen">
        <SafeImg ref={imgRef} src={src} alt={alt} loading={loading} onLoad={onLoad} />
      </div>
    </div>
  );
}
