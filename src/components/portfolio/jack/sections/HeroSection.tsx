'use client';

import Link from 'next/link';
import FadeIn from '../ui/FadeIn';
import Magnet from '../ui/Magnet';
import ContactButton from '../ui/ContactButton';
import type { PortfolioPageContent } from '../types';

interface Props {
  content: PortfolioPageContent;
}

export default function HeroSection({ content }: Props) {
  const { hero, nav, brand, locale, isRtl } = content;

  return (
    <section
      className="relative flex h-screen flex-col overflow-x-clip bg-[#0C0C0C]"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <FadeIn delay={0} y={-20} duration={0.7}>
        <nav className="flex items-center justify-between px-6 pt-6 md:px-10 md:pt-8" aria-label="Portfolio">
          <Link
            href={`/${locale}/`}
            className="text-sm font-semibold uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-base"
          >
            {brand}
          </Link>
          <div className="flex flex-1 items-center justify-end gap-4 sm:gap-8 md:gap-12 lg:gap-16">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </FadeIn>

      <div className="relative z-20 flex flex-1 flex-col">
        <FadeIn delay={0.15} y={40} className="mt-6 overflow-hidden sm:mt-4 md:-mt-5">
          <h1
            className={`hero-heading w-full font-black uppercase leading-none tracking-tight ${
              isRtl ? 'text-[12vw] sm:text-[13vw] md:text-[14vw]' : 'whitespace-nowrap text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]'
            }`}
          >
            {hero.title}
          </h1>
        </FadeIn>

        <div className="relative z-20 mt-auto flex items-end justify-between gap-6 px-6 pb-7 sm:px-8 sm:pb-8 md:px-10 md:pb-10">
          <FadeIn delay={0.35} y={20} className="max-w-[70%]">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#802392] sm:text-xs">
              {hero.badge}
            </p>
            <p
              className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[280px] md:max-w-[360px]"
              style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
            >
              {hero.tagline}
            </p>
          </FadeIn>
          <FadeIn delay={0.5} y={20}>
            <ContactButton href={hero.ctaHref} label={hero.ctaLabel} />
          </FadeIn>
        </div>
      </div>

      <FadeIn delay={0.6} y={30}>
        <Magnet
          padding={150}
          strength={3}
          className="pointer-events-auto absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:top-auto sm:bottom-0 sm:translate-y-0 sm:w-[360px] md:w-[440px] lg:w-[520px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={hero.portrait}
            alt={brand}
            className="h-auto w-full rounded-2xl object-cover object-top"
            draggable={false}
          />
        </Magnet>
      </FadeIn>
    </section>
  );
}
