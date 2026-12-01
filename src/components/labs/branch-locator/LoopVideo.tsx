'use client';

import { useEffect, useRef } from 'react';
import { track } from '@/lib/analytics';

/**
 * Muted looping product video for the hero. Plays only while on screen and
 * never auto-plays for visitors who ask for reduced motion (they get the poster
 * and the browser controls).
 */
export default function LoopVideo({
  src,
  poster,
  width,
  height,
  label,
  product,
}: {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
  product: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.controls = true;
      return;
    }
    let tracked = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          void v.play().catch(() => {
            v.controls = true;
          });
          if (!tracked) {
            tracked = true;
            track('demo_video_played', { product, from: 'hero-loop' });
          }
        } else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [product]);

  return (
    <video
      ref={ref}
      className="lb-bl__video"
      src={src}
      poster={poster}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
    />
  );
}
