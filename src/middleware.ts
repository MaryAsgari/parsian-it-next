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
    return new NextResponse(null, { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next|favicon|fonts|portfolio|logo|clients|team|.*\\..*).*)'],
};
