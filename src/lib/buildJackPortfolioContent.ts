import { PORTFOLIO, SITE } from '@/config/site';
import { getPortfolioProjects } from '@/config/portfolioProjects';
import { type Locale, localeConfig } from '@/lib/i18n';
import type { PortfolioPageContent } from '@/components/portfolio/jack/types';
import fs from 'node:fs';
import path from 'node:path';

type ServiceItem = { title: string; desc: string };

/** Map project id → portfoliop folder name when they differ */
const PORTFOLIO_FOLDER_ALIASES: Record<string, string> = {
  prum: 'piyarum',
};

const PORTFOLIO_IMAGE_FALLBACK = '/logo-horizontal-dark.png';

function pick<T extends Record<string, unknown>>(obj: T, key: string, fallback = ''): string {
  const v = obj[key];
  return typeof v === 'string' ? v : fallback;
}

function resolvePublicPortfolioImages(projectId: string | undefined, img: string | undefined): string[] {
  const src = img && typeof img === 'string' ? img : PORTFOLIO_IMAGE_FALLBACK;
  if (!src.startsWith('/portfolio/') && !src.startsWith('/portfoliop/')) return [src];

  const publicDir = path.join(process.cwd(), 'public');

  // Preferred: folder-based gallery per project, e.g.
  // /public/portfoliop/ai-agent/smartsales2.png
  if (projectId) {
    const folderName = PORTFOLIO_FOLDER_ALIASES[projectId] ?? projectId;
    const dirPath = path.join(publicDir, 'portfoliop', folderName);
    if (fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory()) {
      // One entry per screenshot; prefer the optimised .webp copy made by
      // scripts/optimize-portfolio-images.py when it sits next to the original.
      const byBase = new Map<string, string>();
      for (const f of fs.readdirSync(dirPath)) {
        if (!/\.(png|jpe?g|webp|gif)$/i.test(f)) continue;
        const base = f.replace(/\.[^.]+$/, '');
        const current = byBase.get(base);
        if (!current || /\.webp$/i.test(f)) byBase.set(base, f);
      }
      const files = Array.from(byBase.values()).sort((a, b) =>
        a.localeCompare(b, 'en', { numeric: true, sensitivity: 'base' }),
      );

      const picked = files.slice(0, 3).map((f) => `/portfoliop/${folderName}/${f}`);
      if (picked.length) return picked;
    }
  }

  const parsed = path.posix.parse(src);
  const base = parsed.name; // e.g. italfit
  const ext = parsed.ext || '';

  // Expecting user-provided variants like:
  // - /public/portfolio/<slug>-1.<ext>, -2, -3 (or _1/_2/_3)
  // - /public/portfoliop/<slug>-1.<ext>, -2, -3 (or _1/_2/_3)
  // - /public/portfoliop/<num>-1.<ext>, -2, -3 (or _1/_2/_3)  (optional)
  const candidates: string[] = [];
  for (const dir of ['/portfoliop', '/portfolio'] as const) {
    candidates.push(
      `${dir}/${base}-1${ext}`,
      `${dir}/${base}-2${ext}`,
      `${dir}/${base}-3${ext}`,
      `${dir}/${base}_1${ext}`,
      `${dir}/${base}_2${ext}`,
      `${dir}/${base}_3${ext}`,
    );
  }

  const existing = candidates.filter((p) => fs.existsSync(path.join(publicDir, p)));

  if (existing.length) return existing;

  const direct = path.join(publicDir, src.replace(/^\//, ''));
  if (fs.existsSync(direct)) return [src];

  return [PORTFOLIO_IMAGE_FALLBACK];
}

export function buildJackPortfolioContent(
  locale: Locale,
  rawMessages: Record<string, unknown>,
): PortfolioPageContent {
  const isRtl = localeConfig[locale].dir === 'rtl';
  const nav = rawMessages.nav as Record<string, string> | undefined;
  const portfolio = rawMessages.portfolio as Record<string, string> | undefined;
  const portfolioPage = rawMessages.portfolioPage as Record<string, unknown> | undefined;
  const categoryLabels = (portfolioPage?.categories as Record<string, string> | undefined) ?? {};
  const servicesRaw = rawMessages.services as { items?: ServiceItem[] } | undefined;
  const contactRaw = rawMessages.contact as Record<string, string> | undefined;

  const projects = getPortfolioProjects(locale)
    .slice()
    .sort((a, b) => Number.parseInt(a.num, 10) - Number.parseInt(b.num, 10))
    .map((p) => {
    const images = resolvePublicPortfolioImages(p.id, p.img);
    return {
      num: p.num,
      name: p.title,
      category: categoryLabels[p.cat] ?? p.cat,
      categoryKey: p.cat,
      url: p.url,
      img: images[0] ?? '/portfolio/ai-agent.png',
      images,
      desc: p.logline || p.challenge,
      tags: p.tech?.length ? p.tech : p.tags,
    };
    });

  const serviceItems = (servicesRaw?.items ?? []).slice(0, 5);
  while (serviceItems.length < 5) {
    serviceItems.push({ title: '—', desc: '' });
  }

  const heroTitles: Record<Locale, string> = {
    fa: 'پارسیان آی‌تی',
    en: 'PARSIAN IT',
    ar: 'بارسيان IT',
  };

  const heroBadges: Record<Locale, string> = {
    fa: `${PORTFOLIO.length} پروژه · از ۱۳۹۸`,
    en: `${PORTFOLIO.length} projects · since 2019`,
    ar: `${PORTFOLIO.length} مشروع · منذ ۲۰۱۹`,
  };

  const heroTaglines: Record<Locale, string> = {
    fa: portfolio?.sub ?? 'راهکارهای دیجیتال از ایده تا محصول نهایی',
    en: portfolio?.sub ?? 'Digital products built for global clients',
    ar: portfolio?.sub ?? 'منتجات رقمية من طهران للعملاء حول العالم',
  };

  const aboutTitles: Record<Locale, string> = {
    fa: 'درباره ما',
    en: 'About us',
    ar: 'من نحن',
  };

  const aboutText =
    pick(portfolioPage ?? {}, 'sub') ||
    (locale === 'fa'
      ? 'پارسیان آی‌تی از سال ۱۳۹۸ محصولات دیجیتال، اپ موبایل، CRM و راهکارهای هوش مصنوعی می‌سازد. کیفیت، برنامه کسب‌وکار ماست.'
      : locale === 'ar'
        ? 'بارسيان IT تبني منتجات رقمية وذكاء اصطناعي منذ ۲۰۱۹.'
        : `${SITE.name} builds web, mobile, CRM, and AI products since 2019. ${SITE.slogan}.`);

  const imgs = PORTFOLIO.map((p) => p.img).filter(Boolean);
  const decor: [string, string, string, string] = [
    imgs[0] ?? PORTFOLIO_IMAGE_FALLBACK,
    imgs[1] ?? imgs[0] ?? PORTFOLIO_IMAGE_FALLBACK,
    imgs[2] ?? imgs[0] ?? PORTFOLIO_IMAGE_FALLBACK,
    imgs[3] ?? imgs[0] ?? PORTFOLIO_IMAGE_FALLBACK,
  ];

  const servicesTitles: Record<Locale, string> = {
    fa: 'خدمات',
    en: 'Services',
    ar: 'الخدمات',
  };

  const projectsTitles: Record<Locale, string> = {
    fa: 'پروژه‌ها',
    en: 'Projects',
    ar: 'المشاريع',
  };

  return {
    locale,
    isRtl,
    brand: SITE.name,
    nav: [
      { href: '#about', label: nav?.about ?? 'About' },
      { href: '#services', label: nav?.services ?? 'Services' },
      { href: '#projects', label: nav?.portfolio ?? 'Projects' },
      { href: '#contact', label: nav?.contact ?? 'Contact' },
    ],
    hero: {
      title: heroTitles[locale],
      tagline: heroTaglines[locale],
      badge: heroBadges[locale],
      portrait: PORTFOLIO_IMAGE_FALLBACK,
      ctaHref: '#contact',
      ctaLabel: nav?.cta ?? 'Get Started',
    },
    marqueeImages: imgs,
    about: {
      title: aboutTitles[locale],
      text: aboutText,
      decor,
    },
    servicesTitle: servicesTitles[locale],
    services: serviceItems.map((item, i) => ({
      num: String(i + 1).padStart(2, '0'),
      name: item.title,
      desc: item.desc,
    })),
    projectsTitle: projectsTitles[locale],
    projects,
    contact: {
      email: SITE.email,
      contactLabel: nav?.contact ?? 'Contact',
      liveLabel: portfolio?.visitSite ?? 'Live Project',
    },
  };
}
