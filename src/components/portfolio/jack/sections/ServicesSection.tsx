'use client';

import FadeIn from '../ui/FadeIn';
import type { PortfolioPageContent } from '../types';

interface Props {
  content: PortfolioPageContent;
}

export default function ServicesSection({ content }: Props) {
  const { services, servicesTitle, isRtl } = content;

  return (
    <section
      id="services"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 py-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-32"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <h2
        className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        {servicesTitle}
      </h2>

      <div className="mx-auto max-w-5xl">
        {services.map((item, i) => (
          <FadeIn key={item.num} delay={i * 0.1} y={24}>
            <article
              className="flex flex-col gap-4 border-t border-[#D7E2EA]/15 py-8 sm:flex-row sm:items-start sm:gap-8 sm:py-10 md:py-12"
            >
              <span
                className="shrink-0 font-black text-[#D7E2EA]"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)', lineHeight: 1 }}
              >
                {item.num}
              </span>
              <div className="flex flex-col gap-3">
                <h3
                  className="font-medium uppercase text-[#D7E2EA]"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {item.name}
                </h3>
                <p
                  className="max-w-2xl font-light leading-relaxed text-[#D7E2EA]/60"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {item.desc}
                </p>
              </div>
            </article>
          </FadeIn>
        ))}
        <div className="border-t border-[#D7E2EA]/15" />
      </div>
    </section>
  );
}
