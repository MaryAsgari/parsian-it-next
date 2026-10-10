'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const [ring, setRing] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40 });
  const sy = useSpring(y, { stiffness: 500, damping: 40 });

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const desktop = window.innerWidth >= 1024;
    if (reduced || !fine || !desktop) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as HTMLElement | null;
      const card = target?.closest('[data-cursor="view"]');
      const drag = target?.closest('.drag-carousel__strip, .service-strip');
      const link = target?.closest('a, button, [role="button"]');
      setRing(!!(card || drag || link));
      setLabel(card ? 'VIEW' : drag ? 'DRAG' : '');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      className="custom-cursor"
      style={{ left: sx, top: sy }}
      animate={{
        width: ring ? (label ? 72 : 40) : 8,
        height: ring ? (label ? 32 : 40) : 8,
        borderRadius: label ? '999px' : '50%',
      }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
    >
      {label && <span className="custom-cursor__label font-en">{label}</span>}
    </motion.div>
  );
}
