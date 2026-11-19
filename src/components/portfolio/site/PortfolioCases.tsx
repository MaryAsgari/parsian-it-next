'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import type { Locale } from '@/lib/i18n';
import { localizeDigits } from '@/lib/numerals';
import { GROUP_HASH, PORTFOLIO_GROUPS, type PortfolioGroup } from '@/config/portfolioShowcase';

export interface CaseItem {
  id: string;
  group: PortfolioGroup;
  num: string;
  year: string;
  cat: string;
  catLabel: string;
  title: string;
  logline: string;
  /** Client projects: challenge / approach / outcome. Story sites and widgets: their own facts. */
  facts: { label: string; text: string }[];
  tech: string[];
  url?: string;
  /** Opens in a new tab (client sites, static story sites). Widget pages stay in the site. */
  external?: boolean;
  visit?: string;
  images: string[];
}

interface Ui {
  all: string;
  stack: string;
  visit: string;
  /** e.g. «{n} پروژه» */
  count: string;
  empty: string;
  groups: Record<PortfolioGroup, string>;
  groupsLabel: string;
  catsLabel: string;
}

type GroupKey = 'all' | PortfolioGroup;

function groupFromHash(): GroupKey {
  if (typeof window === 'undefined') return 'all';
  const h = window.location.hash.replace('#', '');
  const found = PORTFOLIO_GROUPS.find((g) => GROUP_HASH[g] === h);
  return found ?? 'all';
}

/** Filterable list of case studies: a screenshot collage beside the story of each project. */
export default function PortfolioCases({ items, ui, rtl, locale }: { items: CaseItem[]; ui: Ui; rtl: boolean; locale: Locale }) {
  const digits = (s: string) => localizeDigits(s, locale);
  const [group, setGroup] = useState<GroupKey>('all');
  const [cat, setCat] = useState('All');

  // Deep links: /portfolio/#storytelling, #widgets, #projects
  useEffect(() => {
    const sync = () => {
      setGroup(groupFromHash());
      setCat('All');
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const pickGroup = (g: GroupKey) => {
    setGroup(g);
    setCat('All');
    const url = `${window.location.pathname}${window.location.search}${g === 'all' ? '' : `#${GROUP_HASH[g]}`}`;
    window.history.replaceState(null, '', url);
  };

  const projects = useMemo(() => items.filter((p) => p.group === 'projects'), [items]);
  const cats = useMemo(() => {
    const seen = new Map<string, string>();
    projects.forEach((p) => seen.set(p.cat, p.catLabel));
    return Array.from(seen.entries());
  }, [projects]);

  const inGroup = group === 'all' ? items : items.filter((p) => p.group === group);
  const shown = group === 'projects' && cat !== 'All' ? inGroup.filter((p) => p.cat === cat) : inGroup;
  const Go = rtl ? ArrowUpLeft : ArrowUpRight;
  const groupTabs: [GroupKey, string][] = [['all', ui.all], ...PORTFOLIO_GROUPS.map((g) => [g, ui.groups[g]] as [GroupKey, string])];

  return (
    <>
      <div className="pf-filters pf-filters--groups" role="group" aria-label={ui.groupsLabel}>
        {groupTabs.map(([key, label]) => {
          const n = key === 'all' ? items.length : items.filter((p) => p.group === key).length;
          return (
            <button key={key} type="button" className="svc-chip pf-group" aria-pressed={group === key} onClick={() => pickGroup(key)}>
              <span dir="auto">{label}</span>
              <span className="svc-chip__num font-en">{digits(String(n))}</span>
            </button>
          );
        })}
        <p className="pf-count" aria-live="polite">{ui.count.replace('{n}', digits(String(shown.length)))}</p>
      </div>

      {group === 'projects' ? (
        <div className="pf-filters pf-filters--cats" role="group" aria-label={ui.catsLabel}>
          {[['All', ui.all] as [string, string], ...cats].map(([key, label]) => {
            const n = key === 'All' ? projects.length : projects.filter((p) => p.cat === key).length;
            return (
              <button key={key} type="button" className="svc-chip" aria-pressed={cat === key} onClick={() => setCat(key)}>
                {label}
                <span className="svc-chip__num font-en">{digits(String(n))}</span>
              </button>
            );
          })}
        </div>
      ) : null}

      {shown.length === 0 ? <p className="pf-empty">{ui.empty}</p> : null}

      <ol className="pf-cases">
        {shown.map((p, i) => (
          <li key={p.id} className="pf-case" data-flip={i % 2 ? 'true' : 'false'} data-group={p.group}>
            <div className="pf-case__media">
              {p.images.slice(0, 3).map((src, k) => (
                <span key={src} className={`pf-shot pf-shot--${k}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={k === 0 ? p.title : ''} loading="lazy" decoding="async" />
                </span>
              ))}
            </div>
            <div className="pf-case__body">
              <p className="pf-case__meta font-en" dir="ltr">
                <span>{p.num}</span>
                <i aria-hidden="true" />
                <span>{p.catLabel}</span>
                <i aria-hidden="true" />
                <span>{p.year}</span>
              </p>
              {p.group === 'projects' ? (
                <h2 className="pf-case__title font-en" dir="ltr">{p.title}</h2>
              ) : (
                <h2 className="pf-case__title" dir="auto">{p.title}</h2>
              )}
              <p className="pf-case__logline">{p.logline}</p>
              <dl className="pf-case__story">
                {p.facts.map((f) => (
                  <div key={f.label}><dt>{f.label}</dt><dd>{f.text}</dd></div>
                ))}
              </dl>
              <ul className="svc-chapter__stack" aria-label={ui.stack}>
                {p.tech.map((t) => (
                  <li key={t} className="font-en" dir="ltr">{t}</li>
                ))}
              </ul>
              {p.url ? (
                p.external === false ? (
                  <a className="pill-btn pill-btn--ghost pf-case__visit" href={p.url}>
                    {p.visit ?? ui.visit} <Go size={15} aria-hidden="true" />
                  </a>
                ) : (
                  <a className="pill-btn pill-btn--ghost pf-case__visit" href={p.url} target="_blank" rel="noopener noreferrer">
                    {p.visit ?? ui.visit} <Go size={15} aria-hidden="true" />
                  </a>
                )
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
