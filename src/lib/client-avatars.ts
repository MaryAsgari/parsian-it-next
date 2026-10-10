/** Static client headshots for the testimonials section (تجربه همکاری). */
export const CLIENT_AVATARS = {
  forootan: '/clients/forootan.png',
  kaboorani: '/clients/kaboorani.png',
  ghorbani: '/clients/ghorbani.png',
} as const;

const BY_CUSTOMER_NAME: Record<string, string> = {
  'صابر فروتن': CLIENT_AVATARS.forootan,
  'مسعود کبورانی': CLIENT_AVATARS.kaboorani,
  'امیرحسین قربانی': CLIENT_AVATARS.ghorbani,
};

const BY_COMPANY: Record<string, string> = {
  UsedConex: CLIENT_AVATARS.forootan,
  TaxiBoard: CLIENT_AVATARS.kaboorani,
  Hel3y: CLIENT_AVATARS.ghorbani,
};

export function resolveClientAvatar(input: {
  customerName?: string | null;
  customerCompany?: string | null;
  projectName?: string | null;
  avatarUrl?: string | null;
}): string | undefined {
  const uploaded = input.avatarUrl?.trim();
  if (uploaded) return uploaded;

  const name = input.customerName?.trim();
  if (name && BY_CUSTOMER_NAME[name]) return BY_CUSTOMER_NAME[name];

  const company = input.customerCompany?.trim() || input.projectName?.trim();
  if (company && BY_COMPANY[company]) return BY_COMPANY[company];

  return undefined;
}
