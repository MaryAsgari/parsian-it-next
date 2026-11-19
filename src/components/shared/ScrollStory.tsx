'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Home-page scroll choreography (in the spirit of a scroll-told portfolio):
 *  1. the hero holds while the services panel slides up over it;
 *  2. a line of service names drifts sideways with the scroll;
 *  3. the process section pins and walks through its steps (desktop);
 *  4. the about statement fills in word-weight as it is read;
 *  5. the CTA holds while the contact panel slides over it;
 *  6. every other section arrives its own way and from its own direction
 *     (services cards one by one from the right, team cards flip in, the FAQ
 *     unrolls, product cards are dealt in, ...).
 * Everything is progressive: without JS or with reduced motion the page is a
 * normal document, and no content is hidden behind an animation.
 */
export default function ScrollStory() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    const root = document.documentElement;

    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        desktop: '(min-width: 900px) and (min-height: 560px)',
      },
      (ctx) => {
        const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;
        root.classList.add('story-on');

        // 1 + 5: a panel covers the pinned section before it
        const cover = (under: Element | null, over: Element | null) => {
          if (!under || !over) return;
          over.classList.add('story-cover');
          ScrollTrigger.create({
            trigger: under,
            start: () => (under.getBoundingClientRect().height > window.innerHeight ? 'bottom bottom' : 'top top'),
            endTrigger: over,
            end: 'top top',
            pin: true,
            pinSpacing: false,
            anticipatePin: 1,
          });
          gsap.fromTo(
            under,
            { '--story-dim': 0, '--story-scale': 1 },
            {
              '--story-dim': 0.55,
              '--story-scale': 0.94,
              ease: 'none',
              scrollTrigger: { trigger: over, start: 'top bottom', end: 'top top', scrub: true },
            },
          );
        };
        const hero = document.querySelector('#hero');
        cover(hero, document.querySelector('#services'));
        hero?.classList.add('story-under');
        const cta = document.querySelector('.cta-banner-proto');
        cta?.classList.add('story-under');
        cover(cta, document.querySelector('#contact'));

        // 2: sideways drift
        document.querySelectorAll<HTMLElement>('.story-drift__row').forEach((row, i) => {
          gsap.fromTo(
            row,
            { xPercent: i % 2 ? -18 : 6 },
            {
              xPercent: i % 2 ? 6 : -18,
              ease: 'none',
              scrollTrigger: { trigger: row.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          );
        });

        // 3: pinned process walk-through
        const proc = document.querySelector<HTMLElement>('.story-process');
        if (proc && desktop) {
          const n = Number(proc.dataset.steps) || proc.querySelectorAll('.story-step').length;
          proc.classList.add('is-pinned');
          const setActive = (i: number) => {
            if (proc.dataset.active === String(i)) return;
            proc.dataset.active = String(i);
          };
          setActive(0);
          ScrollTrigger.create({
            trigger: proc,
            start: 'top top',
            end: () => `+=${Math.round(window.innerHeight * 0.7 * n)}`,
            pin: true,
            scrub: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              proc.style.setProperty('--story-p', self.progress.toFixed(4));
              setActive(Math.min(n - 1, Math.floor(self.progress * n * 0.999)));
            },
          });
        }

        // 4: the statement fills in as it is read
        document.querySelectorAll<HTMLElement>('.about-statement__title').forEach((el) => {
          el.classList.add('story-fill');
          gsap.fromTo(
            el,
            { '--story-fill': '0%' },
            {
              '--story-fill': '100%',
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 38%', scrub: true },
            },
          );
        });

        // 6: every section arrives its own way, from its own direction.
        // Entrances fire from an IntersectionObserver, not from measured scroll
        // positions, so content that loads late (testimonials, lazy images)
        // can never leave an element parked in its start state.
        const vw = window.innerWidth;
        const rtl = document.documentElement.dir === 'rtl';
        const q = (sel: string, scope: ParentNode = document) => Array.from(scope.querySelectorAll<HTMLElement>(sel));
        const CLEAR = 'transform,opacity,filter,clipPath,translate,rotate,scale';
        const observers: IntersectionObserver[] = [];
        const enter = (
          targets: Element[],
          from: gsap.TweenVars,
          to: gsap.TweenVars,
          trigger: Element | null = targets[0] ?? null,
          margin = '-12%',
        ) => {
          if (!targets.length || !trigger) return;
          gsap.set(targets, from);
          // plays in when the trigger reaches the screen, and back out (reversed)
          // when the reader scrolls up past it again
          let shown = false;
          const io = new IntersectionObserver(
            (entries) => {
              const e = entries[entries.length - 1];
              if (e.isIntersecting && !shown) {
                shown = true;
                gsap.to(targets, { ...to, overwrite: true, clearProps: CLEAR });
              } else if (!e.isIntersecting && shown && e.boundingClientRect.top > 0) {
                shown = false;
                gsap.to(targets, { ...from, duration: 0.5, ease: 'power2.in', stagger: 0, overwrite: true });
              }
            },
            { rootMargin: `0px 0px ${margin} 0px` },
          );
          io.observe(trigger);
          observers.push(io);
        };
        const reset = { x: 0, y: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, opacity: 1, filter: 'blur(0px)' };
        const head = (sec: Element | null, from: gsap.TweenVars) => {
          const h = sec?.querySelector('.section-head-proto, .sec-header');
          if (h) enter([h], { ...from, opacity: 0 }, { ...reset, duration: 0.9, ease: 'power3.out' });
        };

        // services: cards come in one by one from the right, filling right → left (scrubbed)
        const services = document.querySelector('#services');
        head(services, { x: 80 });
        const svcCards = q('#services .service-card-proto');
        if (services && svcCards.length) {
          services.classList.add('story-services');
          const tl = gsap.timeline({
            scrollTrigger: { trigger: services, start: 'top 85%', end: desktop ? 'center 55%' : 'bottom 75%', scrub: 0.6 },
          });
          svcCards.forEach((c, i) => {
            tl.fromTo(c, { x: vw * 0.7, opacity: 0, rotate: 3 }, { x: 0, opacity: 1, rotate: 0, ease: 'power2.out', duration: 1 }, i * 0.45);
          });
        }

        // widgets: small cards rise diagonally from the bottom corner
        const widgets = document.querySelector('#widgets');
        head(widgets, { y: 40, x: rtl ? -40 : 40 });
        enter(
          q('#widgets .widget-mini'),
          { x: rtl ? -60 : 60, y: 70, opacity: 0, scale: 0.92 },
          { ...reset, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
          document.querySelector('#widgets .widgets-mini__grid'),
        );

        // projects: heading rises out of a blur, screenshots are uncovered upward
        head(document.querySelector('#projects'), { y: 60, filter: 'blur(10px)' });
        q('#projects .home-project-card').forEach((card) => {
          enter(
            q('img', card),
            { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.08 },
            { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, ease: 'power2.out', stagger: 0.12, duration: 1.1 },
            card,
          );
        });

        // process: heading drops in from above (the pin then walks the steps)
        enter(q('#process .story-process__head'), { y: -60, opacity: 0 }, { ...reset, duration: 0.9, ease: 'power3.out' }, document.querySelector('#process'));

        // tech: heading and the logo band zoom out of the distance
        head(document.querySelector('#tech'), { scale: 0.8 });
        enter(q('#tech .tech-marquee-proto'), { scale: 0.6, opacity: 0, filter: 'blur(14px)' }, { ...reset, duration: 1.2, ease: 'expo.out' });

        // about: points slide in from the left, one after another
        enter(q('#about .about-point'), { x: rtl ? -120 : 120, opacity: 0 }, { ...reset, stagger: 0.14, duration: 0.8, ease: 'power3.out' });

        // team: heading from the left, cards flip in row by row around their vertical axis
        head(document.querySelector('#team'), { x: rtl ? -80 : 80 });
        const tcards = q('#team .team-card-proto');
        if (tcards.length) {
          gsap.set(tcards, { rotateY: rtl ? 75 : -75, opacity: 0, transformPerspective: 900, transformOrigin: rtl ? '100% 50%' : '0% 50%' });
          const seen = new Set<Element>();
          let pending: Element[] = [];
          let raf = 0;
          const io = new IntersectionObserver(
            (entries) => {
              entries.forEach((e) => {
                if (e.isIntersecting && !seen.has(e.target)) {
                  seen.add(e.target);
                  pending.push(e.target);
                } else if (!e.isIntersecting && seen.has(e.target) && e.boundingClientRect.top > 0) {
                  // scrolled back up past the card: fold it away again
                  seen.delete(e.target);
                  gsap.to(e.target, { rotateY: rtl ? 75 : -75, transformPerspective: 900, transformOrigin: rtl ? '100% 50%' : '0% 50%', opacity: 0, duration: 0.45, ease: 'power2.in', overwrite: true });
                }
              });
              if (!raf && pending.length) {
                raf = requestAnimationFrame(() => {
                  gsap.to(pending, { rotateY: 0, opacity: 1, stagger: 0.07, duration: 0.8, ease: 'power3.out', overwrite: true, clearProps: CLEAR });
                  pending = [];
                  raf = 0;
                });
              }
            },
            { rootMargin: '0px 0px -10% 0px' },
          );
          tcards.forEach((c) => io.observe(c));
          observers.push(io);
        }

        // testimonials: the whole band drops from above, tilting back into place
        enter(q('.story-testimonials'), { y: -90, rotateX: 18, transformPerspective: 1200, opacity: 0 }, { ...reset, duration: 1.1, ease: 'power3.out' });

        // shop: product cards are dealt in from the right, one by one
        head(document.querySelector('#shop'), { y: 50 });
        enter(
          q('#shop .shop-card-proto'),
          { x: vw * 0.5, rotate: 8, y: 30, opacity: 0 },
          { ...reset, duration: 0.9, ease: 'back.out(1.2)', stagger: 0.22 },
          document.querySelector('#shop .shop-section-proto__grid'),
        );

        // faq: questions unroll like a curtain, top to bottom
        head(document.querySelector('#faq'), { y: -40 });
        enter(
          q('#faq .faq-item'),
          { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, stagger: 0.1, duration: 0.7, ease: 'power2.inOut' },
        );

        // cta: the banner zooms toward the reader (then holds under the contact panel)
        enter(q('.cta-banner-proto__inner'), { scale: 0.82, opacity: 0 }, { ...reset, duration: 1, ease: 'expo.out' });

        // contact: intro from the side, form rises from below
        enter(q('#contact .contact-intro'), { x: rtl ? 90 : -90, opacity: 0 }, { ...reset, duration: 0.9, ease: 'power3.out' });
        enter(q('#contact .contact-form-card'), { y: 110, opacity: 0 }, { ...reset, duration: 1, ease: 'power3.out' }, document.querySelector('#contact'));

        ScrollTrigger.sort();
        // Lazy images and fonts change the page height after the triggers are
        // measured; re-measure (debounced) whenever the document grows or shrinks.
        let t = 0;
        const refresh = () => {
          window.clearTimeout(t);
          t = window.setTimeout(() => ScrollTrigger.refresh(), 150);
        };
        let lastH = document.body.scrollHeight;
        const ro = new ResizeObserver(() => {
          const h = document.body.scrollHeight;
          if (Math.abs(h - lastH) > 2) {
            lastH = h;
            refresh();
          }
        });
        const main = document.querySelector('main');
        if (main) ro.observe(main);
        window.addEventListener('load', refresh);
        document.fonts?.ready.then(refresh);

        return () => {
          observers.forEach((o) => o.disconnect());
          ro.disconnect();
          window.clearTimeout(t);
          window.removeEventListener('load', refresh);
          root.classList.remove('story-on');
          document.querySelectorAll('.story-cover').forEach((e) => e.classList.remove('story-cover'));
          document.querySelectorAll('.story-under').forEach((e) => e.classList.remove('story-under'));
          document.querySelectorAll('.story-fill').forEach((e) => e.classList.remove('story-fill'));
          document.querySelector('#services')?.classList.remove('story-services');
          proc?.classList.remove('is-pinned');
        };
      },
    );

    return () => mm.revert();
  }, []);

  return null;
}
