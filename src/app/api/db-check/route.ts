import { NextResponse } from 'next/server';
import { checkDatabase } from '@/lib/db-health';

export const dynamic = 'force-dynamic';

export async function GET() {
  const db = await checkDatabase();
  const url = process.env.DATABASE_URL ?? '';
  const host = url.match(/@([^/]+)/)?.[1] ?? '(not set)';

  return NextResponse.json({
    ok: db.ready,
    databaseHost: host,
    error: db.error ?? null,
  });
}
