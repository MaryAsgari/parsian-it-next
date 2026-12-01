'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import FoldedMark from './FoldedMark';

const FoldedMarkScene = dynamic(() => import('@/components/three/FoldedMarkScene'), {
  ssr: false,
});

type Mode = 'poster' | 'loading' | 'live';

interface Props {
  pointerTarget?: React.RefObject<HTMLElement | null>;
  /** lighting preset for the 3D scene */
  mood?: 'studio' | 'dusk';
}

/** Decide whether this device should get the WebGL scene at all. */
function canRender3D(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  // Phones and touch devices get the SVG poster: the 3D bundle is large and costly on mobile CPUs.
  if (window.matchMedia('(max-width: 820px), (pointer: coarse)').matches) return false;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };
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

/**
 * The hero visual. The SVG poster is server-rendered and always present,
 * so the hero is complete before (and without) any JavaScript. On capable
 * devices the 3D scene is loaded when the browser is idle and fades in
 * over the poster.
 */
export default function FoldedStage({ pointerTarget, mood = 'studio' }: Props) {
  const [mode, setMode] = useState<Mode>('poster');

  useEffect(() => {
    if (!canRender3D()) return;
    type IdleWindow = Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const w = window as IdleWindow;
    const go = () => setMode('loading');
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(go, { timeout: 1800 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(go, 900);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="folded-stage" data-mode={mode} aria-hidden="true">
      <FoldedMark className="folded-stage__poster" />
      {mode !== 'poster' ? (
        <FoldedMarkScene
          pointerTarget={pointerTarget}
          mood={mood}
          onReady={() => setMode('live')}
          onFail={() => setMode('poster')}
        />
      ) : null}
    </div>
  );
}
