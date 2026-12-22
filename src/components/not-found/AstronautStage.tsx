'use client';

import { useEffect, useRef, useState } from 'react';

interface Props {
  code: string;
  oxygen: string;
  label: string;
  hint: string;
}

type Device = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

/** The still picture is enough for visitors who asked for less motion or data, and for weak devices. */
function wantsStill() {
  const nav = navigator as Device;
  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    nav.connection?.saveData === true ||
    (nav.deviceMemory ?? 8) <= 2
  );
}

/**
 * The robot's place on the page. A still picture is there from the first paint; the 3D scene
 * loads when the browser is idle and fades in over it. Without WebGL the picture simply stays.
 */
export default function AstronautStage({ code, oxygen, label, hint }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (wantsStill()) return;
    let cancelled = false;
    let stop: (() => void) | undefined;

    const start = async () => {
      try {
        const { startAstronaut } = await import('./astronautScene');
        const canvas = canvasRef.current;
        if (cancelled || !canvas) return;
        stop = startAstronaut(canvas, {
          code,
          oxygen,
          fontFamily: getComputedStyle(canvas).fontFamily,
          maxPixelRatio: window.innerWidth < 768 ? 1.5 : 2,
          onReady: () => setLive(true),
        });
      } catch {
        // no WebGL, or the chunk did not load: the still picture stays
      }
    };

    const idle = typeof window.requestIdleCallback === 'function';
    const handle = idle ? window.requestIdleCallback(start, { timeout: 1500 }) : window.setTimeout(start, 200);
    return () => {
      cancelled = true;
      if (idle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      stop?.();
    };
  }, [code, oxygen]);

  return (
    <div className={live ? 'nf-stage nf-stage--live' : 'nf-stage'} role="img" aria-label={label}>
      <div className="nf-stage__glow" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="nf-stage__still" src="/images/not-found/astronaut.webp" alt="" width={1000} height={1000} fetchPriority="high" draggable={false} />
      <canvas ref={canvasRef} className="nf-stage__canvas" />
      <p className="nf-stage__hint">{hint}</p>
    </div>
  );
}
