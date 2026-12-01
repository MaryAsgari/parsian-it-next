'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { MARK_BOX, RIBBONS, ribbonPath } from '@/lib/folded-mark';

const HeroComputerScene = dynamic(() => import('@/components/three/HeroComputerScene'), { ssr: false });

type Mode = 'poster' | 'loading' | 'live';

function canRender3D(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  // Phones and touch devices get the SVG poster: the 3D bundle is large and costly on mobile CPUs.
  if (window.matchMedia('(max-width: 820px), (pointer: coarse)').matches) return false;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };
  if (nav.connection?.saveData) return false;
  if (nav.connection?.effectiveType && /(^|-)2g$/.test(nav.connection.effectiveType)) return false;
  if ((nav.deviceMemory ?? 8) < 4) return false;
  if ((nav.hardwareConcurrency ?? 8) < 4) return false;
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/** Flat SVG of the same computer with the folded P on its screen: poster and no-WebGL fallback. */
function ComputerPoster() {
  const s = 92 / MARK_BOX.height;
  return (
    <svg className="folded-stage__poster hero-pc__poster" viewBox="0 0 340 330" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="hpc-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#16143a" />
          <stop offset="1" stopColor="#0a0918" />
        </linearGradient>
        <linearGradient id="hpc-shell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2f0ec" />
          <stop offset="1" stopColor="#cfcbc4" />
        </linearGradient>
      </defs>
      <rect x="40" y="290" width="70" height="14" rx="5" fill="#bdb8b0" />
      <rect x="230" y="290" width="70" height="14" rx="5" fill="#bdb8b0" />
      <rect x="5" y="10" width="330" height="285" rx="30" fill="url(#hpc-shell)" />
      <rect x="27" y="28" width="286" height="210" rx="18" fill="#802392" />
      <rect x="35" y="36" width="270" height="194" rx="14" fill="#15142b" />
      <rect x="47" y="47" width="246" height="172" rx="8" fill="url(#hpc-screen)" />
      <g transform={`translate(${110 - (MARK_BOX.width * s) / 2} ${133 - (MARK_BOX.height * s) / 2}) scale(${s})`}>
        {RIBBONS.map((r) => (
          <path key={r.id} d={ribbonPath(r.points)} fill={r.color} />
        ))}
      </g>
      <g fill="#45e6cb" fontFamily="ui-monospace, Menlo, monospace" fontSize="11" fontWeight="600">
        <text x="172" y="112" direction="ltr">{'> parsian.init()'}</text>
        <text x="172" y="134" direction="ltr" fill="#b9b6dc">web · app · ai</text>
        <text x="172" y="156" direction="ltr">{'> launch()'}</text>
      </g>
      <rect x="68" y="252" width="128" height="14" rx="4" fill="#15142b" />
      <rect x="232" y="250" width="26" height="18" rx="4" fill="#e85d2f" />
      <circle cx="282" cy="259" r="6" fill="#00c9a7" />
    </svg>
  );
}

/**
 * Hero subject: a 3D computer that rises onto the horizon with the folded
 * P on its screen. The SVG poster is server-rendered, so the hero is
 * complete without JavaScript or WebGL; the scene loads when idle.
 */
export default function HeroComputer({ pointerTarget, dir }: { pointerTarget?: React.RefObject<HTMLElement | null>; dir: 'rtl' | 'ltr' }) {
  const [mode, setMode] = useState<Mode>('poster');
  useEffect(() => {
    if (!canRender3D()) return;
    type IdleWindow = Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    const w = window as IdleWindow;
    const go = () => setMode('loading');
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(go, { timeout: 1500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(go, 800);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="folded-stage hero-pc" data-mode={mode} aria-hidden="true">
      <ComputerPoster />
      {mode !== 'poster' ? (
        <HeroComputerScene pointerTarget={pointerTarget} dir={dir} onReady={() => setMode('live')} onFail={() => setMode('poster')} />
      ) : null}
    </div>
  );
}
