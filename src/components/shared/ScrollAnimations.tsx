'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ScrollAnimations() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Section entrances live in ScrollStory (each section has its own);
      // this component keeps only the hero drift.
      // hero: the copy drifts up and the subject sinks slightly as you scroll away
      const hero = document.querySelector<HTMLElement>('.dusk-hero');
      if (hero) {
        const st = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to('.dusk-hero__copy', { yPercent: -18, opacity: 0.2, ease: 'none', scrollTrigger: st });
        gsap.to('.dusk-hero__subject .folded-stage', { y: 60, ease: 'none', scrollTrigger: st });
      }

      window.addEventListener('resize', () => ScrollTrigger.refresh());
    });

    return () => ctx.revert();
  }, []);

  return null;
}
