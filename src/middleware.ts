import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const locales = ['fa', 'en', 'ar'];
const publicPrefixes = ['/review', '/admin'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (publicPrefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))) {
    return NextResponse.next();
  }

  const seg = pathname.split('/')[1];
  if (seg && !locales.includes(seg)) {
    // No language in the address: show the 404 page in the default language, at the same URL.
    return NextResponse.rewrite(new URL('/fa/not-found/', request.url), { status: 404 });
  }
  // The 404 page opened by its own address is still a 404, not an indexable page.
  if (/^\/[a-z]{2}\/not-found\/?$/.test(pathname)) {
    return NextResponse.rewrite(request.nextUrl, { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  // Files are skipped by their dot; portfolio, team, ... without a language are missing pages like any other.
  matcher: ['/((?!api|_next|favicon|fonts|.*\\..*).*)'],
};
