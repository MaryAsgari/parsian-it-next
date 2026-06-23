'use client';

import { ArrowRight } from 'lucide-react';
import HeroVideoBackground from './HeroVideoBackground';
import LiquidGlassCard from './LiquidGlassCard';
import CodeNestHeader from './CodeNestHeader';

export default function CodeNestHero() {
  return (
    <section
      id="hero"
      className="codenest-hero relative min-h-screen w-full overflow-hidden bg-[#070b0a] text-white"
    >
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <HeroVideoBackground />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070b0a] via-[#070b0a]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070b0a] via-[#070b0a]/35 to-transparent" />
      </div>

      <div className="pointer-events-none absolute inset-0 z-[1] hidden lg:block" aria-hidden>
        <div className="absolute inset-y-0 left-1/4 w-px bg-white/10" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-white/10" />
        <div className="absolute inset-y-0 left-3/4 w-px bg-white/10" />
      </div>

      <svg
        className="pointer-events-none absolute left-1/2 top-[12%] z-[1] h-[280px] w-[min(90vw,720px)] -translate-x-1/2"
        viewBox="0 0 720 280"
        fill="none"
        aria-hidden
      >
        <defs>
          <filter id="codenest-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="25" />
          </filter>
        </defs>
        <ellipse
          cx="360"
          cy="140"
          rx="320"
          ry="90"
          fill="rgba(94,210,156,0.22)"
          filter="url(#codenest-glow)"
        />
        <ellipse cx="360" cy="140" rx="260" ry="70" fill="rgba(16,120,90,0.18)" filter="url(#codenest-glow)" />
      </svg>

      <CodeNestHeader />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-5 pb-16 pt-28 text-center md:px-10 lg:px-14">
        <LiquidGlassCard />

        <p className="mb-4 font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold uppercase tracking-[0.22em] text-[#5ed29c]">
          Career-Ready Curriculum
        </p>

        <h1 className="max-w-4xl font-[family-name:var(--font-inter)] text-[40px] font-extrabold uppercase leading-[0.95] tracking-tight md:text-[56px] lg:text-[72px]">
          Launch Your Coding Career
          <span className="text-[#5ed29c]">.</span>
        </h1>

        <p className="mt-6 max-w-lg font-[family-name:var(--font-inter)] text-[14px] leading-relaxed text-white/70">
          Master in-demand coding skills with hands-on projects, mentor feedback, and a curriculum
          designed to get you hired — not just certified.
        </p>

        <a
          id="get-started"
          href="#get-started"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#5ed29c] px-7 py-3.5 font-[family-name:var(--font-inter)] text-sm font-bold uppercase tracking-wide text-[#070b0a] transition-transform hover:scale-[1.02]"
        >
          Get Started
          <ArrowRight size={18} aria-hidden />
        </a>
      </div>
    </section>
  );
}
