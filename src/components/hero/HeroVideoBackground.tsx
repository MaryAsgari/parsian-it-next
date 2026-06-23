'use client';

import { useEffect, useRef } from 'react';
import { HERO_VIDEO_DESKTOP, HERO_VIDEO_MOBILE, HERO_VIDEO_PLAYBACK_RATE } from '@/config/hero';

function useLoopingVideo(src: string) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const prepare = () => {
      video.playbackRate = HERO_VIDEO_PLAYBACK_RATE;
      video.play().catch(() => {});
    };

    video.addEventListener('loadeddata', prepare);
    prepare();

    return () => {
      video.pause();
      video.removeEventListener('loadeddata', prepare);
    };
  }, [src]);

  return ref;
}

export default function HeroVideoBackground() {
  const desktopRef = useLoopingVideo(HERO_VIDEO_DESKTOP);
  const mobileRef = useLoopingVideo(HERO_VIDEO_MOBILE);

  return (
    <>
      <video
        ref={desktopRef}
        className="hero-cinematic__video hero-cinematic__video--desktop"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
      >
        <source src={HERO_VIDEO_DESKTOP} type="video/mp4" />
      </video>
      <video
        ref={mobileRef}
        className="hero-cinematic__video hero-cinematic__video--mobile"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
      >
        <source src={HERO_VIDEO_MOBILE} type="video/mp4" />
      </video>
      <div className="hero-cinematic__scrim" aria-hidden />
    </>
  );
}
