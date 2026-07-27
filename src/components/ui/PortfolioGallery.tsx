'use client';

import { useCallback, useMemo, useState } from 'react';
import PortfolioGalleryFrame, { type ShotOrientation } from '@/components/ui/PortfolioGalleryFrame';
import { cn } from '@/lib/utils';

export type GalleryMode = 'web' | 'mobile' | 'loading';

interface Props {
  images: [string, string, string];
  projectName: string;
}

function resolveGalleryMode(
  images: [string, string, string],
  orientations: Partial<Record<string, ShotOrientation>>,
): GalleryMode {
  const detected = images.map((src) => orientations[src]).filter(Boolean) as ShotOrientation[];
  if (detected.length < images.length) return 'loading';

  const landscape = detected.filter((o) => o === 'landscape').length;
  return landscape >= 2 ? 'web' : 'mobile';
}

export default function PortfolioGallery({ images, projectName }: Props) {
  const [orientations, setOrientations] = useState<Partial<Record<string, ShotOrientation>>>({});

  const onOrientation = useCallback((src: string, orientation: ShotOrientation) => {
    setOrientations((prev) => (prev[src] === orientation ? prev : { ...prev, [src]: orientation }));
  }, []);

  const mode = useMemo(
    () => resolveGalleryMode(images, orientations),
    [images, orientations],
  );

  return (
    <div
      className={cn(
        'home-project-gallery',
        mode === 'web' && 'home-project-gallery--web',
        mode === 'mobile' && 'home-project-gallery--mobile',
        mode === 'loading' && 'home-project-gallery--loading',
      )}
    >
      {images.map((src, i) => (
        <PortfolioGalleryFrame
          key={`${src}-${i}`}
          src={src}
          alt={i === 0 ? projectName : ''}
          loading="lazy"
          mode={mode}
          onOrientation={onOrientation}
        />
      ))}
    </div>
  );
}
