import { NextResponse } from 'next/server';
import { PORTFOLIO } from '@/config/site';

export const dynamic = 'force-dynamic';

/**
 * Is each portfolio website reachable right now? Checked from our server, so the
 * answer matches what visitors in Iran will see. Cached for 15 minutes; the
 * portfolio links read this to show «دسترسی به وب‌سایت این مشتری هم‌اکنون امکان‌پذیر نیست»
 * instead of sending visitors to a dead or parked domain.
 */
const TTL_MS = 15 * 60 * 1000;
const TIMEOUT_MS = 8000;
// hosts that sell or park domains: landing there means the client's site is gone
const PARKED = /(^|\.)(godaddy\.com|sedo\.com|dan\.com|afternic\.com|hugedomains\.com|parkingcrew\.net|bodis\.com|sav\.com|namecheap\.com|domainmarket\.com|undeveloped\.com)$/i;

type Status = Record<string, boolean>;
let cache: { at: number; data: Status } | null = null;
let pending: Promise<Status> | null = null;

const hostOf = (u: string) => new URL(u).hostname.replace(/^www\./, '').toLowerCase();

async function check(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; ParsianIT-PortfolioCheck/1.0; +https://parsianitco.com)' },
    });
    res.body?.cancel().catch(() => {});
    const finalHost = hostOf(res.url || url);
    if (PARKED.test(finalHost)) return false;
    // 401/403/429 usually mean a bot wall in front of a live site
    if (res.status >= 500 || res.status === 404 || res.status === 410) return false;
    return true;
  } catch {
    return false;
  }
}

async function checkAll(): Promise<Status> {
  const urls = PORTFOLIO.flatMap((p) => ('url' in p && p.url ? [p.url as string] : []));
  const results = await Promise.all(urls.map(async (u) => [hostOf(u), await check(u)] as const));
  return Object.fromEntries(results);
}

export async function GET() {
  if (!cache || Date.now() - cache.at > TTL_MS) {
    pending ??= checkAll().finally(() => { pending = null; });
    cache = { at: Date.now(), data: await pending };
  }
  return NextResponse.json(
    { checkedAt: new Date(cache.at).toISOString(), sites: cache.data },
    { headers: { 'Cache-Control': 'public, max-age=300' } },
  );
}
