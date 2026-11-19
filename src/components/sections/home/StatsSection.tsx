'use client';

import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COMPANY_STATS } from '@/config/site';
import { type Locale } from '@/lib/i18n';
import { localizeDigits } from '@/lib/numerals';

interface Props {
  locale: Locale;
  messages: Record<string, string>;
}

function formatStat(value: number, locale: Locale, suffix: string) {
  const raw = `${Math.round(value)}${suffix}`;
  return localizeDigits(raw, locale);
}

export default function StatsSection({ locale, messages }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const numRefs = useRef<(HTMLDivElement | null)[]>([]);

  const items = useMemo(() => [
    { label: messages['stats.proto1Label'] ?? 'Projects', suffix: '', target: COMPANY_STATS.projects },
    { label: messages['stats.proto2Label'] ?? 'Mobile Apps', suffix: '', target: COMPANY_STATS.mobileApps },
    { label: messages['stats.proto3Label'] ?? 'Years', suffix: '+', target: COMPANY_STATS.years },
    { label: messages['stats.proto4Label'] ?? 'Team', suffix: '', target: COMPANY_STATS.team },
  ], [messages]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      numRefs.current.forEach((el, i) => {
        if (el) el.textContent = formatStat(items[i].target, locale, items[i].suffix);
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const counters = { v0: 0, v1: 0, v2: 0, v3: 0 };

      gsap.to(counters, {
        v0: items[0].target,
        v1: items[1].target,
        v2: items[2].target,
        v3: items[3].target,
        duration: 2.2,
        ease: 'power2.out',
        snap: { v0: 1, v1: 1, v2: 1, v3: 1 },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        onUpdate: () => {
          const vals = [counters.v0, counters.v1, counters.v2, counters.v3];
          numRefs.current.forEach((el, i) => {
            if (!el) return;
            el.textContent = formatStat(vals[i], locale, items[i].suffix);
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [locale, items]);

  return (
    <section id="stats" className="stats-proto stats-proto--4" ref={sectionRef}>
      <div className="stats-proto__grid gsap-stagger">
        {items.map((item, i) => (
          <div key={i} className="stat-card-proto">
            <div
              className="stat-card-proto__num font-num"
              ref={(el) => { numRefs.current[i] = el; }}
            >
              0{item.suffix}
            </div>
            <div className="stat-card-proto__label">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
