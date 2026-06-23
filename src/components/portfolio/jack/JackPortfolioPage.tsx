'use client';

import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';
import type { PortfolioPageContent } from './types';

interface Props {
  content: PortfolioPageContent;
}

export default function JackPortfolioPage({ content }: Props) {
  return (
    <div
      className="jack-portfolio overflow-x-clip bg-[#0C0C0C] font-[family-name:var(--font-kanit)] text-[#D7E2EA]"
      dir={content.isRtl ? 'rtl' : 'ltr'}
    >
      <HeroSection content={content} />
      <MarqueeSection images={content.marqueeImages} />
      <AboutSection content={content} />
      <ServicesSection content={content} />
      <ProjectsSection content={content} />
    </div>
  );
}
