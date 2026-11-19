'use client';

import Link from 'next/link';
import PortfolioGallery from '@/components/ui/PortfolioGallery';
import SafeImg from '@/components/ui/SafeImg';
import { useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ContactButton from '../ui/ContactButton';
import LiveProjectButton from '../ui/LiveProjectButton';
import type { PortfolioPageContent, PortfolioProjectItem } from '../types';
import SectionTitle from '@/components/ui/SectionTitle';
import { localizeDigits } from '@/lib/numerals';
import type { Locale } from '@/lib/i18n';

interface Props {
  content: PortfolioPageContent;
  variant?: 'site' | 'jack';
  messages?: Record<string, string>;
  /** home page: show only the first N projects and link to the full list */
  limit?: number;
  allHref?: string;
  locale?: Locale;
}

function ProjectCard({
  project,
  index,
  total,
  liveLabel,
  variant,
}: {
  project: PortfolioProjectItem;
  index: number;
  total: number;
  liveLabel: string;
  variant: 'site' | 'jack';
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = variant === 'site' ? 1 - (total - 1 - index) * 0.015 : 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  const img0 = project.images?.[0] ?? project.img;
  const img1 = project.images?.[1] ?? img0;
  const img2 = project.images?.[2] ?? img1;

  const isSite = variant === 'site';

  return (
    <div
      ref={containerRef}
      className={isSite ? 'home-project-card-wrap' : 'relative h-[85vh]'}
    >
      <motion.article
        style={{ scale, top: isSite ? `${index * 16}px` : `${index * 28}px` }}
        className={
          isSite
            ? 'home-project-card sticky top-24 sm:top-28'
            : 'sticky top-24 rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:top-32 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8'
        }
      >
        <div
          className={
            isSite
              ? 'mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(167,139,250,0.12)] pb-5'
              : 'mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#D7E2EA]/15 pb-6'
          }
        >
          <div className="flex flex-wrap items-end gap-4 md:gap-6">
            <span className={isSite ? 'home-project-card__num font-num' : 'font-black leading-none text-[#D7E2EA]'} style={isSite ? undefined : { fontSize: 'clamp(3rem, 10vw, 120px)' }}>
              {project.num}
            </span>
            <div>
              <p className={isSite ? 'home-project-card__cat' : 'text-sm font-medium uppercase tracking-widest text-[#D7E2EA]/60'}>
                {project.category}
              </p>
              <h3 className={isSite ? 'home-project-card__title' : 'font-medium uppercase text-[#D7E2EA]'} style={isSite ? undefined : { fontSize: 'clamp(1.25rem, 3vw, 2.5rem)' }}>
                {project.name}
              </h3>
              <p className={isSite ? 'home-project-card__desc' : 'mt-2 max-w-xl text-sm leading-relaxed text-[#D7E2EA]/55'}>
                {project.desc}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tags.slice(0, 4).map((tag) => (
                  <span key={tag} className={isSite ? 'tag-pill-proto text-[10px]' : 'rounded-full border border-[#D7E2EA]/20 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#D7E2EA]/70'}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
          {project.url ? (
            isSite ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost text-xs sm:text-sm"
              >
                {liveLabel}
              </a>
            ) : (
              <LiveProjectButton href={project.url} label={liveLabel} />
            )
          ) : (
            <span className={isSite ? 'tag-pill-proto opacity-60' : 'rounded-full border-2 border-[#D7E2EA]/30 px-8 py-3 text-sm uppercase tracking-widest text-[#D7E2EA]/40'}>
              {project.category}
            </span>
          )}
        </div>

        {isSite ? (
          <PortfolioGallery
            images={[img0, img1, img2]}
            projectName={project.name}
          />
        ) : (
          <div className="flex flex-col gap-3 md:flex-row md:gap-4">
            <div className="flex w-full flex-col gap-3 md:w-[40%]">
              <SafeImg src={img1} alt="" className="w-full rounded-[40px] object-cover object-top sm:rounded-[50px] md:rounded-[60px]" style={{ height: 'clamp(130px, 16vw, 230px)' }} />
              <SafeImg src={img2} alt="" className="w-full rounded-[40px] object-cover object-center sm:rounded-[50px] md:rounded-[60px]" style={{ height: 'clamp(160px, 22vw, 340px)' }} />
            </div>
            <div className="w-full md:w-[60%]">
              <SafeImg src={img0} alt={project.name} className="h-full min-h-[280px] w-full rounded-[40px] object-cover object-top sm:rounded-[50px] md:min-h-[480px] md:rounded-[60px]" />
            </div>
          </div>
        )}
      </motion.article>
    </div>
  );
}

export default function ProjectsSection({ content, variant = 'jack', messages, limit, allHref, locale = 'en' }: Props) {
  const { projects, projectsTitle, contact, isRtl } = content;
  const [active, setActive] = useState<string>('All');
  const isSite = variant === 'site';

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of projects) map.set(p.categoryKey, p.category);
    const keys = Array.from(map.keys()).sort((a, b) => a.localeCompare(b));
    return { keys: ['All', ...keys], labels: map };
  }, [projects]);

  const allLabel = messages?.['portfolioPage.categories.All'] ?? 'All';

  const isPreview = typeof limit === 'number' && limit < projects.length;

  const visibleProjects = useMemo(() => {
    if (isPreview) return projects.slice(0, limit);
    if (active === 'All') return projects;
    return projects.filter((p) => p.categoryKey === active);
  }, [active, projects, isPreview, limit]);

  return (
    <section
      id="projects"
      className={
        isSite
          ? 'section section--proto home-projects'
          : 'relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 py-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-28'
      }
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className={isSite ? 'container-proto' : undefined}>
        {isSite ? (
          <div className="section-head-proto">
            <div>
              <span className="sec-eyebrow-proto">{messages?.['portfolio.label'] ?? projectsTitle}</span>
              <SectionTitle title={messages?.['portfolio.title'] ?? projectsTitle} />
            </div>
            <p className="section-desc-proto">{messages?.['portfolio.sub']}</p>
          </div>
        ) : (
          <h2
            className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            {projectsTitle}
          </h2>
        )}

        {isPreview ? null : (
        <div className={isSite ? 'home-project-filters' : 'mx-auto mb-10 flex max-w-6xl flex-wrap items-center justify-center gap-2 sm:mb-14'}>
          {categories.keys.map((c) => {
            const selected = c === active;
            const label = c === 'All' ? allLabel : categories.labels.get(c) ?? c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setActive(c)}
                aria-pressed={selected}
                className={selected ? 'home-project-filter home-project-filter--active' : 'home-project-filter'}
              >
                {label}
              </button>
            );
          })}
        </div>
        )}

        <div className={isSite ? 'home-project-list' : 'mx-auto max-w-6xl'}>
          {visibleProjects.map((project, i) => (
            <ProjectCard
              key={project.num + project.name}
              project={project}
              index={i}
              total={visibleProjects.length}
              liveLabel={contact.liveLabel}
              variant={variant}
            />
          ))}
        </div>

        <div className={isSite ? 'mt-14 flex justify-center' : 'mt-20 flex justify-center pb-10 sm:mt-28'}>
          {isSite && isPreview && allHref ? (
            <div className="fold-projects-more">
              <p>
                {(messages?.['portfolio.moreCount'] ?? '')
                  .replace('{shown}', localizeDigits(String(visibleProjects.length), locale))
                  .replace('{total}', localizeDigits(String(projects.length), locale))}
              </p>
              <Link href={allHref} className="fold-btn fold-btn--quiet">
                {messages?.['portfolio.viewAll'] ?? 'All projects'}
              </Link>
            </div>
          ) : isSite ? (
            <Link href="#contact" className="btn-primary">
              {contact.contactLabel}
            </Link>
          ) : (
            <ContactButton href={`mailto:${contact.email}`} label={contact.contactLabel} />
          )}
        </div>
      </div>
    </section>
  );
}
