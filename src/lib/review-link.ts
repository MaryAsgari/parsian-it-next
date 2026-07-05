export function buildReviewLink(token: string): string {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3002';
  return `${base.replace(/\/$/, '')}/review/${token}/`;
}
