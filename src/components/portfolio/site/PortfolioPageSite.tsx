import { ct } from '@/lib/content-i18n/server';
import fs from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { type Locale, localeConfig } from '@/lib/i18n';
import { getPortfolioProjects } from '@/config/portfolioProjects';
import { localizeDigits } from '@/lib/numerals';
import PortfolioCases, { type CaseItem } from './PortfolioCases';
import { GROUP_LABELS, getShowcaseItems } from '@/config/portfolioShowcase';

const ALIASES: Record<string, string> = { prum: 'piyarum' };

/** Up to three screenshots per project from public/portfoliop/<id>/, preferring .webp copies. */
function shots(id: string, fallback?: string): string[] {
  const folder = ALIASES[id] ?? id;
  const dir = path.join(process.cwd(), 'public', 'portfoliop', folder);
  try {
    const byBase = new Map<string, string>();
    for (const f of fs.readdirSync(dir)) {
      if (!/\.(png|jpe?g|webp)$/i.test(f)) continue;
      const base = f.replace(/\.[^.]+$/, '');
      const cur = byBase.get(base);
      if (!cur || /\.webp$/i.test(f)) byBase.set(base, f);
    }
    const files = [...byBase.values()].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
    if (files.length) return files.slice(0, 3).map((f) => `/portfoliop/${folder}/${f}`);
  } catch {
    /* no folder */
  }
  return fallback ? [fallback] : [];
}

type Msg = Record<string, string>;

export default function PortfolioPageSite({ locale, messages, categories }: { locale: Locale; messages: Msg; categories: Record<string, string> }) {
  const dir = localeConfig[locale].dir;
  const rtl = dir === 'rtl';
  const Arrow = rtl ? ArrowLeft : ArrowRight;
  const projects = ct.l(getPortfolioProjects(locale));
  const t = (k: string, f = '') => messages[`portfolioPage.${k}`] ?? f;
  const groups = ct.l(GROUP_LABELS)[locale];
  const clientItems: CaseItem[] = projects.map((p) => ({
    id: p.id,
    group: 'projects',
    num: p.num,
    year: p.year,
    cat: p.cat,
    catLabel: categories[p.cat] ?? p.cat,
    title: p.title,
    logline: p.logline,
    facts: [
      { label: t('challenge', 'Challenge'), text: p.challenge },
      { label: t('approach', 'Approach'), text: p.approach },
      { label: t('outcome', 'Outcome'), text: p.outcome },
    ],
    tech: p.tech,
    url: p.url,
    external: true,
    images: shots(p.id, p.img),
  }));
  // Scrolling Storytelling sites and widgets, numbered after the client projects
  const showcase: CaseItem[] = getShowcaseItems(locale, messages).map((s, i) => ({
    id: s.id,
    group: s.group,
    num: String(clientItems.length + i + 1).padStart(2, '0'),
    year: s.meta,
    cat: s.group,
    catLabel: groups[s.group],
    title: s.title,
    logline: s.logline,
    facts: s.facts,
    tech: s.tech,
    url: s.url,
    external: s.external,
    visit: s.visit,
    images: s.images,
  }));
  const items: CaseItem[] = [...clientItems, ...showcase];
  const n = localizeDigits(String(items.length), locale);
  const ui = {
    all: categories.All ?? 'All',
    stack: t('techStack', 'Stack'),
    visit: messages['portfolio.visitSite'] ?? 'Visit site',
    count: locale === 'fa' ? ct('{n} نمونه‌کار') : locale === 'ar' ? ct('{n} عملًا') : '{n} works',
    empty: t('noResults', 'No projects in this category.'),
    groups,
    groupsLabel: locale === 'fa' ? ct('نوع نمونه‌کار') : locale === 'ar' ? ct('نوع العمل') : 'Type of work',
    catsLabel: locale === 'fa' ? ct('حوزهٔ پروژه') : locale === 'ar' ? ct('مجال المشروع') : 'Project field',
  };

  return (
    <div className="svc-page pf-page" dir={dir}>
      <section className="svc-hero" aria-labelledby="pf-title">
        <div className="container-proto">
          <span className="sec-eyebrow-proto">{t('eyebrow')}</span>
          <h1 id="pf-title" className="svc-hero__title">
            <span>{t('title')}</span> <span className="svc-hero__accent">{t('titleHighlight')}</span>
            <span className="svc-hero__star" aria-hidden="true">✳</span>
          </h1>
          <p className="svc-hero__sub">{t('sub')}</p>
          <p className="pf-hero__meta">
            {ui.count.replace('{n}', n)} · {t('industries')}
          </p>
        </div>
      </section>

      <section className="pf-list" aria-label={t('title')}>
        <div className="container-proto">
          <PortfolioCases items={items} ui={ui} rtl={rtl} locale={locale} />
        </div>
      </section>

      <section className="svc-cta" aria-labelledby="pf-cta-title">
        <div className="container-proto">
          <div className="svc-cta__card">
            <h2 id="pf-cta-title">
              {t('ctaTitle')} <span className="svc-hero__accent">{t('ctaTitleHighlight')}</span>
            </h2>
            <p>{t('ctaSub')}</p>
            <div className="svc-cta__actions">
              <Link href={`/${locale}/#contact`} className="pill-btn pill-btn--solid">
                <span className="pill-btn__icon" aria-hidden="true"><Arrow size={16} strokeWidth={2.2} /></span>
                <span>{t('ctaBtn1')}</span>
              </Link>
              <Link href={`/${locale}/services/`} className="pill-btn pill-btn--ghost">{t('ctaBtn2')}</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

}
