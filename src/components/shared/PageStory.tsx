'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Parts of a page that run their own motion or must stay put. */
const SKIP = '[data-no-story], form, nav, table, video, canvas, iframe, dialog, .gr, #gr-demo, .poa-app, .lb-demo, .lb-reel, .lb-sticky, .lb-tryon__shot';

type Preset = { head: gsap.TweenVars; items: gsap.TweenVars; stagger: number; ease: string };

/**
 * Scroll story for every page other than home (home has ScrollStory):
 *  - the first section holds while the next one slides over it (when it fits the screen);
 *  - every later section enters in its own way and from its own direction:
 *    heading and the section's main collection of cards, cycling through
 *    right, left, rise, zoom, flip and deal.
 * Entrances fire from IntersectionObserver, clear their styles afterwards, and reverse when scrolled back up.
 * Nothing happens with reduced motion, and nothing is hidden without JS.
 */
export default function PageStory() {
  const pathname = usePathname();

  useEffect(() => {
    if (document.querySelector('.dusk-hero')) return; // home page: ScrollStory owns it
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    const root = document.documentElement;
    const observers: IntersectionObserver[] = [];

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const main = document.querySelector('main');
      if (!main) return;
      root.classList.add('story-on');
      const rtl = root.dir === 'rtl';
      const vw = window.innerWidth;
      const CLEAR = 'transform,opacity,filter,translate,rotate,scale';
      const reset = { x: 0, y: 0, rotate: 0, rotateX: 0, scale: 1, opacity: 1, filter: 'blur(0px)' };
      const presets: Preset[] = [
        { head: { x: rtl ? 90 : -90 }, items: { x: rtl ? 140 : -140 }, stagger: 0.1, ease: 'power3.out' },
        { head: { x: rtl ? -90 : 90 }, items: { x: rtl ? -140 : 140 }, stagger: 0.1, ease: 'power3.out' },
        { head: { y: 70, filter: 'blur(10px)' }, items: { y: 100 }, stagger: 0.09, ease: 'power3.out' },
        { head: { scale: 0.86 }, items: { scale: 0.78 }, stagger: 0.08, ease: 'expo.out' },
        { head: { y: -50 }, items: { rotateX: -65, transformPerspective: 900, transformOrigin: '50% 0%' }, stagger: 0.08, ease: 'power3.out' },
        { head: { y: 40 }, items: { x: vw * 0.45, rotate: 7, y: 30 }, stagger: 0.16, ease: 'back.out(1.2)' },
      ];

      const enter = (targets: Element[], from: gsap.TweenVars, to: gsap.TweenVars, trigger: Element) => {
        if (!targets.length) return;
        const start = { ...from, opacity: 0 };
        gsap.set(targets, start);
        let shown = false;
        const io = new IntersectionObserver(
          (entries) => {
            const e = entries[entries.length - 1];
            if (e.isIntersecting && !shown) {
              shown = true;
              gsap.to(targets, { ...reset, ...to, overwrite: true, clearProps: CLEAR });
            } else if (!e.isIntersecting && shown && e.boundingClientRect.top > 0) {
              // scrolled back up past it: reverse, so it plays again next time
              shown = false;
              gsap.to(targets, { ...start, duration: 0.5, ease: 'power2.in', overwrite: true });
            }
          },
          { rootMargin: '0px 0px -12% 0px' },
        );
        io.observe(trigger);
        observers.push(io);
      };

      const sections = Array.from(main.querySelectorAll<HTMLElement>('section')).filter(
        (s) => !s.parentElement?.closest('section') && !s.closest(SKIP) && s.offsetHeight > 80,
      );

      // first section holds while the second slides over it
      const [first, second] = sections;
      if (first && second && first.offsetHeight <= window.innerHeight * 1.15 && !first.querySelector(SKIP)) {
        const bg = getComputedStyle(second).backgroundColor;
        const pageBg = getComputedStyle(main).backgroundColor;
        const fallback = getComputedStyle(document.body).backgroundColor;
        const solid = (c: string) => c && c !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(c);
        second.classList.add('story-cover');
        second.style.backgroundColor = solid(bg) ? bg : solid(pageBg) ? pageBg : fallback;
        first.classList.add('story-under');
        ScrollTrigger.create({ trigger: first, start: 'top top', endTrigger: second, end: 'top top', pin: true, pinSpacing: false });
        gsap.fromTo(
          first,
          { '--story-dim': 0, '--story-scale': 1 },
          { '--story-dim': 0.45, '--story-scale': 0.95, ease: 'none', scrollTrigger: { trigger: second, start: 'top bottom', end: 'top top', scrub: true } },
        );
      }

      // entrances for every later section
      sections.slice(1).forEach((sec, i) => {
        const p = presets[i % presets.length];
        const h = sec.querySelector<HTMLElement>('h1, h2');
        const headBox = h?.closest<HTMLElement>('header, .lb-head, .section-head-proto, .sec-header') ?? h;
        if (headBox && sec.contains(headBox) && !headBox.closest(SKIP)) {
          enter([headBox], p.head, { duration: 0.9, ease: 'power3.out' }, headBox);
        }
        const groups = Array.from(sec.querySelectorAll<HTMLElement>('ul, ol, div')).filter((el) => {
          if (el.closest(SKIP) || (headBox && headBox.contains(el))) return false;
          const kids = Array.from(el.children) as HTMLElement[];
          if (kids.length < 3) return false;
          const d = getComputedStyle(el).display;
          if (!/grid|flex/.test(d)) return false;
          return kids.every((k) => k.offsetHeight > 48);
        });
        const group = groups[0];
        if (group && group.children.length > 6) {
          // long lists: each item arrives on its own as it reaches the screen
          Array.from(group.children).forEach((child) => enter([child], p.items, { duration: 0.85, ease: p.ease }, child));
        } else if (group) {
          enter(Array.from(group.children), p.items, { duration: 0.85, stagger: p.stagger, ease: p.ease }, group);
        } else {
          // no collection: the section's content block arrives as one piece
          const block = Array.from(sec.querySelectorAll<HTMLElement>('p, figure, .lb-free, .lb-faq, .lb-plans')).find(
            (el) => !el.closest(SKIP) && !(headBox && headBox.contains(el)),
          );
          if (block) enter([block], p.head, { duration: 0.9, ease: 'power3.out' }, block);
        }
      });

      let t = 0;
      const ro = new ResizeObserver(() => {
        window.clearTimeout(t);
        t = window.setTimeout(() => ScrollTrigger.refresh(), 200);
      });
      ro.observe(main);

      return () => {
        ro.disconnect();
        window.clearTimeout(t);
        observers.forEach((o) => o.disconnect());
        root.classList.remove('story-on');
        document.querySelectorAll<HTMLElement>('.story-cover').forEach((e) => {
          e.classList.remove('story-cover');
          e.style.backgroundColor = '';
        });
        document.querySelectorAll('.story-under').forEach((e) => e.classList.remove('story-under'));
      };
    });

    return () => mm.revert();
  }, [pathname]);

  return null;
}
