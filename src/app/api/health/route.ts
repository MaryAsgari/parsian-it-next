import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

// Set at build time by CI (NEXT_PUBLIC_* is inlined), so the deploy job can
// confirm the server is actually running the commit it just shipped.
const BUILD_SHA = process.env.NEXT_PUBLIC_BUILD_SHA || 'local';

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      build: BUILD_SHA,
      node: process.version,
      env: process.env.NODE_ENV,
      uptimeSec: Math.round(process.uptime()),
      hasDbUrl: Boolean(process.env.DATABASE_URL),
      hasAdminSecret: Boolean(process.env.ADMIN_SESSION_SECRET),
      hasAdminPassword: Boolean(process.env.ADMIN_PASSWORD),
    },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
