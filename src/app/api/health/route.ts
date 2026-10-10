import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    ok: true,
    node: process.version,
    env: process.env.NODE_ENV,
    hasDbUrl: Boolean(process.env.DATABASE_URL),
    hasAdminSecret: Boolean(process.env.ADMIN_SESSION_SECRET),
    hasAdminPassword: Boolean(process.env.ADMIN_PASSWORD),
  });
}
