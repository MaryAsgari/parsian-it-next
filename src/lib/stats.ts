import { COMPANY_STATS } from '@/config/site';
import type { Locale } from '@/lib/i18n';
import { localizeDigits } from '@/lib/numerals';

export const HERO_STAT_IDS = ['projects', 'mobileApps', 'years', 'team'] as const;
export const ABOUT_STAT_IDS = ['projects', 'years', 'clients', 'team'] as const;

type StatId = (typeof HERO_STAT_IDS)[number] | 'clients';

const LABEL_KEYS: Record<StatId, string> = {
  projects: 'hero.stat1',
  mobileApps: 'hero.stat2',
  years: 'hero.stat3',
  team: 'hero.stat4',
  clients: 'hero.statClients',
};

function formatStatValue(id: StatId, locale: Locale): string {
  let raw: string;
  switch (id) {
    case 'projects':
      raw = String(COMPANY_STATS.projects);
      break;
    case 'mobileApps':
      raw = String(COMPANY_STATS.mobileApps);
      break;
    case 'years':
      raw = `${COMPANY_STATS.years}+`;
      break;
    case 'team':
      raw = String(COMPANY_STATS.team);
      break;
    case 'clients':
      raw = String(COMPANY_STATS.clients);
      break;
  }
  return localizeDigits(raw, locale);
}

export function buildStatItems(
  messages: Record<string, string>,
  ids: readonly StatId[],
  locale: Locale = 'fa',
): [string, string][] {
  return ids.map((id) => [formatStatValue(id, locale), messages[LABEL_KEYS[id]] ?? id]);
}
