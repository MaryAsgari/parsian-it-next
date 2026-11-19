import { readFile } from 'fs/promises';
import path from 'path';
import { NextResponse } from 'next/server';
import { getLabsProduct } from '@/config/products';
import { verifyPluginAccessToken } from '@/lib/plugins/token';

/** فایل‌های نصبی در private/plugins/ نگه داشته می‌شوند و هیچ آدرس عمومی مستقیم ندارند. */
export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get('token');
  if (!token) return NextResponse.json({ error: 'missing_token' }, { status: 400 });

  const access = verifyPluginAccessToken(token);
  if (!access) return NextResponse.json({ error: 'invalid_or_expired_token' }, { status: 403 });

  const plan = getLabsProduct(access.product)?.getPlan(access.plan);
  if (!plan?.packageFile) return NextResponse.json({ error: 'package_not_found' }, { status: 404 });

  const safeName = path.basename(plan.packageFile);
  const filePath = path.join(process.cwd(), 'private', 'plugins', safeName);
  try {
    const buffer = await readFile(filePath);
    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': `attachment; filename="${safeName}"`,
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex',
      },
    });
  } catch {
    console.error('[plugins] package file missing:', filePath);
    return NextResponse.json({ error: 'file_not_available' }, { status: 503 });
  }
}
