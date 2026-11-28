'use client';

import { useMemo, useState } from 'react';
import ReviewAvatar from '@/components/ui/ReviewAvatar';
import { guessTeamAvatarGender } from '@/lib/team-avatar-gender';
import { type Locale } from '@/lib/i18n';
import type { TEAM } from '@/config/site';
import { cn } from '@/lib/utils';
import { useCt } from '@/lib/content-i18n/client';

/** Persian names in Arabic letters for the ar page (ی→ي، ک→ك) */
const arName = (s: string) => s.replace(/ی/g, 'ي').replace(/ک/g, 'ك').replace(/\u200c/g, ' ');
import SectionTitle from '@/components/ui/SectionTitle';

type TeamMember = (typeof TEAM)[number];
type TeamDept = 'leadership' | 'frontend' | 'backend' | 'ai' | 'mobile' | 'wordpress' | 'admin';
type TeamFilter = 'all' | TeamDept;

const FILTER_ORDER: TeamFilter[] = [
  'all',
  'leadership',
  'frontend',
  'backend',
  'ai',
  'mobile',
  'wordpress',
  'admin',
];

function getTeamDept(member: TeamMember): TeamDept {
  const role = `${member.role_en} ${member.role_fa}`.toLowerCase();

  if (/ceo|founder|مدیر عامل|بنیان/.test(role)) return 'leadership';
  if (/assistant|دستیار|executive/.test(role)) return 'admin';
  if (/\bai\b|هوش مصنوعی/.test(role)) return 'ai';
  if (/android|kotlin/.test(role)) return 'mobile';
  if (/wordpress|web & seo|وب و سئو|\bseo\b/.test(role)) return 'wordpress';
  if (/frontend|فرانت|ui implementation|پیاده‌سازی ui/.test(role)) return 'frontend';
  if (/backend|full stack|python/.test(role)) return 'backend';

  return 'backend';
}

interface Props {
  locale: Locale;
  messages: Record<string, string>;
  members: TeamMember[];
}

export default function TeamSection({ locale, messages, members }: Props) {
  const ct = useCt();
  const nameOf = (m: { fa: string; en: string }) => (locale === 'en' ? m.en : locale === 'ar' ? arName(m.fa) : m.fa);
  const roleOf = (m: { role_fa: string; role_en: string }) => (locale === 'en' ? m.role_en : locale === 'ar' ? ct(m.role_fa) : m.role_fa);
  const [activeFilter, setActiveFilter] = useState<TeamFilter>('all');

  const deptCounts = useMemo(() => {
    const counts: Record<TeamFilter, number> = {
      all: members.length,
      leadership: 0,
      frontend: 0,
      backend: 0,
      ai: 0,
      mobile: 0,
      wordpress: 0,
      admin: 0,
    };

    for (const member of members) {
      counts[getTeamDept(member)] += 1;
    }

    return counts;
  }, [members]);

  const visibleFilters = useMemo(
    () => FILTER_ORDER.filter((key) => key === 'all' || deptCounts[key] > 0),
    [deptCounts],
  );

  const filteredMembers = useMemo(() => {
    if (activeFilter === 'all') return members;
    return members.filter((member) => getTeamDept(member) === activeFilter);
  }, [activeFilter, members]);

  const filterLabel = (key: TeamFilter) => messages[`team.filters.${key}`] ?? key;

  return (
    <section id="team" className="section section--proto team-section">
      <div className="container-proto">
        <span className="sec-eyebrow-proto">{messages['team.label']}</span>
        <div className="section-head-proto">
          <SectionTitle
            title={messages['team.title']}
            className="team-section__title gsap-reveal"
          />
          <p className="section-desc-proto">{messages['team.sub']}</p>
        </div>

        <div className="team-toolbar">
          <div className="team-filters" role="tablist" aria-label={messages['team.label']}>
            {visibleFilters.map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeFilter === key}
                className={cn('team-filter', activeFilter === key && 'team-filter--active')}
                onClick={() => setActiveFilter(key)}
              >
                {filterLabel(key)}
                <span className="team-filter__count">{deptCounts[key]}</span>
              </button>
            ))}
          </div>
          <p className="team-toolbar__meta">
            {messages['team.showing']?.replace('{count}', String(filteredMembers.length)) ??
              `${filteredMembers.length} members`}
          </p>
        </div>

        <div className="team-grid" key={activeFilter}>
          {filteredMembers.map((member, i) => (
            <article key={`${member.en}-${i}`} className="team-card-proto team-card-proto--grid">
              <div className="team-card-proto__media team-card-proto__media--compact">
                <ReviewAvatar
                  key={member.img}
                  name={nameOf(member)}
                  src={member.img}
                  gender={guessTeamAvatarGender(member.fa, member.en)}
                  fill
                  imageClassName="team-card-proto__img"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  loading={i < 6 ? 'eager' : 'lazy'}
                  priority={i < 4}
                />
                <div className="team-card-proto__overlay" />
              </div>
              <div className="team-card-proto__body team-card-proto__body--compact">
                <h3>{nameOf(member)}</h3>
                <p>{roleOf(member)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
