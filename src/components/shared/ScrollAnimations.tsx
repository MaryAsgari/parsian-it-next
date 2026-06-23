'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

function getHorizontalScrollMax(el: HTMLElement) {
  return Math.max(0, el.scrollWidth - el.clientWidth);
}

export default function ScrollAnimations() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('.gsap-stagger').forEach((wrap) => {
        const items = wrap.querySelectorAll(':scope > *');
        gsap.fromTo(
          items,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: wrap,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          },
        );
      });

      const setupHorizontalPin = () => {
        if (window.innerWidth < 1024) return;

        gsap.utils.toArray<HTMLElement>('[data-horizontal-pin]').forEach((section) => {
          const strip = section.querySelector<HTMLElement>('[data-horizontal-strip]');
          if (!strip) return;

          const max = getHorizontalScrollMax(strip);
          if (max <= 0) return;

          const rtl = document.documentElement.dir === 'rtl';

          gsap.to(strip, {
            scrollLeft: rtl ? -max : max,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              pin: true,
              scrub: 1,
              start: 'top top',
              end: () => `+=${max + window.innerHeight * 0.25}`,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });
        });
      };

      setupHorizontalPin();
      window.addEventListener('resize', () => ScrollTrigger.refresh());
    });

    return () => ctx.revert();
  }, []);

  return null;
}
