'use client';

import FadeIn from '../ui/FadeIn';
import AnimatedText from '../ui/AnimatedText';
import ContactButton from '../ui/ContactButton';
import type { PortfolioPageContent } from '../types';

interface Props {
  content: PortfolioPageContent;
}

export default function AboutSection({ content }: Props) {
  const { about, hero, isRtl } = content;
  const [moon, object, lego, group] = about.decor;

  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col items-center justify-center bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <FadeIn delay={0.1} x={isRtl ? 80 : -80} y={0} duration={0.9} className="pointer-events-none absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={moon} alt="" className="w-[120px] rounded-xl object-cover sm:w-[160px] md:w-[210px]" />
      </FadeIn>

      <FadeIn delay={0.25} x={isRtl ? 80 : -80} y={0} duration={0.9} className="pointer-events-none absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={object} alt="" className="w-[100px] rounded-xl object-cover sm:w-[140px] md:w-[180px]" />
      </FadeIn>

      <FadeIn delay={0.15} x={isRtl ? -80 : 80} y={0} duration={0.9} className="pointer-events-none absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={lego} alt="" className="w-[120px] rounded-xl object-cover sm:w-[160px] md:w-[210px]" />
      </FadeIn>

      <FadeIn delay={0.3} x={isRtl ? -80 : 80} y={0} duration={0.9} className="pointer-events-none absolute right-[3%] bottom-[8%] sm:right-[6%] md:right-[10%]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={group} alt="" className="w-[130px] rounded-xl object-cover sm:w-[170px] md:w-[220px]" />
      </FadeIn>

      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading text-center font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              {about.title}
            </h2>
          </FadeIn>
          <AnimatedText text={about.text} />
        </div>
        <ContactButton href={hero.ctaHref} label={hero.ctaLabel} />
      </div>
    </section>
  );
}
