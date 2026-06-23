import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const locales = ['fa', 'en', 'ar'];

export function middleware(request: NextRequest) {
  const seg = request.nextUrl.pathname.split('/')[1];
  if (seg && !locales.includes(seg)) {
    return new NextResponse(null, { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next|favicon|fonts|portfolio|logo|clients|team|.*\\..*).*)'],
};
