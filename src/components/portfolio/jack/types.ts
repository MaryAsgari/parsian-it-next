import type { Locale } from '@/lib/i18n';

export interface PortfolioNavLink {
  href: string;
  label: string;
}

export interface PortfolioServiceItem {
  num: string;
  name: string;
  desc: string;
}

export interface PortfolioProjectItem {
  num: string;
  name: string;
  category: string;
  categoryKey: string;
  url?: string;
  img: string;
  images: string[];
  desc: string;
  tags: string[];
}

export interface PortfolioPageContent {
  locale: Locale;
  isRtl: boolean;
  brand: string;
  nav: PortfolioNavLink[];
  hero: {
    title: string;
    tagline: string;
    badge: string;
    portrait: string;
    ctaHref: string;
    ctaLabel: string;
  };
  marqueeImages: string[];
  about: {
    title: string;
    text: string;
    decor: [string, string, string, string];
  };
  servicesTitle: string;
  services: PortfolioServiceItem[];
  projectsTitle: string;
  projects: PortfolioProjectItem[];
  contact: {
    email: string;
    contactLabel: string;
    liveLabel: string;
  };
}
