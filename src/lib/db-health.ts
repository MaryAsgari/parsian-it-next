import 'server-only';

import { normalizeDatabaseUrl, parseMongoError } from '@/lib/database-url';
import { prisma } from '@/lib/prisma';

export async function isDatabaseReady(): Promise<boolean> {
  const result = await checkDatabase();
  return result.ready;
}

export async function checkDatabase(): Promise<{ ready: boolean; error?: string }> {
  normalizeDatabaseUrl();

  if (!process.env.DATABASE_URL) {
    return { ready: false, error: 'DATABASE_URL در Environment Variables تنظیم نشده است.' };
  }

  try {
    await prisma.reviewRequest.count({ take: 1 });

    const hello = (await prisma.$runCommandRaw({ hello: 1 })) as { setName?: string | null };
    if (!hello?.setName) {
      return {
        ready: false,
        error:
          'MongoDB replica set نیست — Prisma برای ایجاد/ویرایش نظر به replica set نیاز دارد. MongoDB Atlas (رایگان) یا rs.initiate() روی سرور.',
      };
    }

    return { ready: true };
  } catch (err) {
    const error = parseMongoError(err);
    console.error('checkDatabase error:', err);
    return { ready: false, error };
  }
}

export const DB_UNAVAILABLE_MESSAGE =
  'اتصال به MongoDB برقرار نیست. DATABASE_URL را در cPanel بررسی کنید (فقط connection string، بدون DATABASE_URL=).';

export { parseMongoError } from '@/lib/database-url';
