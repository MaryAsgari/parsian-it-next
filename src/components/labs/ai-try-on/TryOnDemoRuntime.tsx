'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { track } from '@/lib/analytics';

type DemoWindow = Window & {
  PVTO?: Record<string, unknown>;
  PVTO_DEMO?: { results: Record<string, string>; api?: string; ownPhoto?: string[]; i18n?: Record<string, string> };
  PVTO_DEMO_BOOT?: () => void;
};

/** Loads the plugin script when the demo comes near the viewport, then lets it take over the server-rendered markup. */
export default function TryOnDemoRuntime({ script, api, ownPhoto, results, i18n, children }: { script: string; api: string; ownPhoto: string[]; results: Record<string, string>; i18n: Record<string, string>; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const w = window as DemoWindow;
    let alive = true;
    let opened = false;

    const boot = () => {
      if (!alive) return;
      const room = el.querySelector('.pvto');
      if (room && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        room.setAttribute('data-pvto', JSON.stringify({ ...JSON.parse(room.getAttribute('data-pvto') || '{}'), fly: false }));
      }
      w.PVTO_DEMO_BOOT?.();
    };
    const load = () => {
      // Same objects across visits: the script keeps a reference to them.
      w.PVTO_DEMO = Object.assign(w.PVTO_DEMO ?? { results: {} }, { results, api, ownPhoto, i18n });
      const strings = Object.assign((w.PVTO?.i18n as Record<string, string>) ?? {}, i18n);
      w.PVTO = Object.assign(w.PVTO ?? {}, { ajaxUrl: '', cartUrl: '', nonce: 'demo', pollInterval: 1500, i18n: strings });
      // "My own photo" appears only while the server can serve it.
      fetch(api)
        .then((r) => r.json())
        .then((d) => alive && el.toggleAttribute('data-ai', d.enabled === true))
        .catch(() => {});
      if (w.PVTO_DEMO_BOOT) return boot();
      let tag = document.querySelector<HTMLScriptElement>(`script[src="${script}"]`);
      if (!tag) {
        tag = document.createElement('script');
        tag.src = script;
        tag.async = true;
        document.body.appendChild(tag);
      }
      tag.addEventListener('load', boot, { once: true });
    };

    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        load();
      },
      { rootMargin: '800px 0px' },
    );
    near.observe(el);

    const visible = new IntersectionObserver(([entry]) => el.toggleAttribute('data-inview', entry.isIntersecting), { rootMargin: '-25% 0px' });
    visible.observe(el);

    const onClick = (e: MouseEvent) => {
      if (opened || !(e.target as Element).closest('.pvto-tryon')) return;
      opened = true;
      track('demo_opened', { product: 'ai-try-on' });
    };
    el.addEventListener('click', onClick);

    return () => {
      alive = false;
      near.disconnect();
      visible.disconnect();
      el.removeEventListener('click', onClick);
      document.documentElement.style.overflow = '';
    };
  }, [script, api, ownPhoto, results, i18n]);

  return (
    <div ref={ref} className="pvto-live">
      {children}
    </div>
  );
}
