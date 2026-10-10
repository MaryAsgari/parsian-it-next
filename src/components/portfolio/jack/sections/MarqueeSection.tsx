'use client';

import { useEffect, useRef } from 'react';

interface Props {
  images: string[];
}

export default function MarqueeSection({ images }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  const mid = Math.ceil(images.length / 2);
  const row1 = images.slice(0, mid);
  const row2 = images.slice(mid);
  const triple1 = [...row1, ...row1, ...row1];
  const triple2 = [...row2, ...row2, ...row2];

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const next = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      if (row1Ref.current) {
        row1Ref.current.style.transform = `translateX(${next - 200}px)`;
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translateX(${-(next - 200)}px)`;
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (images.length === 0) return null;

  return (
    <section ref={sectionRef} className="overflow-x-clip bg-[#0C0C0C] pt-24 pb-10 sm:pt-32 md:pt-40" aria-hidden>
      <div className="flex flex-col gap-3">
        <div ref={row1Ref} className="flex gap-3" style={{ willChange: 'transform' }}>
          {triple1.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={`r1-${src}-${i}`}
              src={src}
              alt=""
              loading="lazy"
              className="h-[270px] w-[420px] shrink-0 rounded-2xl object-cover object-top"
            />
          ))}
        </div>
        {triple2.length > 0 && (
          <div ref={row2Ref} className="flex gap-3" style={{ willChange: 'transform' }}>
            {triple2.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={`r2-${src}-${i}`}
                src={src}
                alt=""
                loading="lazy"
                className="h-[270px] w-[420px] shrink-0 rounded-2xl object-cover object-top"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
