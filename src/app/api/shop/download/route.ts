import { readFile } from 'fs/promises';
import path from 'path';
import { NextResponse } from 'next/server';
import { getBook } from '@/config/books';
import { verifyDownloadToken } from '@/lib/shop-token';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get('token');

  if (!token) {
    return NextResponse.json({ error: 'missing_token' }, { status: 400 });
  }

  const payload = verifyDownloadToken(token);
  if (!payload) {
    return NextResponse.json({ error: 'invalid_or_expired_token' }, { status: 403 });
  }

  const book = getBook(payload.bookId);
  if (!book) {
    return NextResponse.json({ error: 'book_not_found' }, { status: 404 });
  }

  const filePath = path.join(process.cwd(), 'private', 'books', book.fileName);

  try {
    const buffer = await readFile(filePath);
    const downloadName = `${book.title.fa.replace(/\s+/g, '-')}.pdf`;

    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(downloadName)}`,
        'Cache-Control': 'no-store',
      },
    });
  } catch {
    return NextResponse.json({ error: 'file_not_available' }, { status: 503 });
  }
}
