'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type LenisLike = { scrollTo: (target: number, opts?: { immediate?: boolean; force?: boolean }) => void };

/**
 * Links such as «درخواست مشاورهٔ رایگان» point to /fa/#contact from other pages.
 * After a client-side navigation the home page is still laying out (pinned GSAP
 * sections, lazy images), so the browser's own jump lands near the top.
 * This waits for the target, then scrolls to it and corrects the position a few
 * times while the layout settles.
 */
function scrollToHash(hash: string) {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  if (!id) return () => {};
  let cancelled = false;
  const timers: number[] = [];

  const jump = () => {
    if (cancelled) return;
    const el = document.getElementById(id);
    if (!el) return;
    const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - margin);
    if (Math.abs(window.scrollY - top) < 4) return;
    const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
    if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
    else window.scrollTo({ top, behavior: 'auto' });
  };

  // first jump as soon as the element exists, then re-check while the layout settles
  [0, 120, 350, 700, 1200, 2000].forEach((ms) =>
    timers.push(
      window.setTimeout(() => {
        try { ScrollTrigger.refresh(); } catch { /* not registered on this page */ }
        jump();
      }, ms),
    ),
  );

  // stop correcting as soon as the visitor scrolls on their own
  const stop = () => { cancelled = true; };
  window.addEventListener('wheel', stop, { passive: true, once: true });
  window.addEventListener('touchstart', stop, { passive: true, once: true });
  window.addEventListener('keydown', stop, { once: true });

  return () => {
    cancelled = true;
    timers.forEach((t) => window.clearTimeout(t));
    window.removeEventListener('wheel', stop);
    window.removeEventListener('touchstart', stop);
    window.removeEventListener('keydown', stop);
  };
}

export default function HashScroll() {
  const pathname = usePathname();
  useEffect(() => {
    if (!window.location.hash) return;
    return scrollToHash(window.location.hash);
  }, [pathname]);
  return null;
}
