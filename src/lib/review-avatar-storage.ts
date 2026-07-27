import 'server-only';

import { randomBytes } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads', 'reviews');
const MAX_BYTES = 2 * 1024 * 1024;
const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

function extForMime(mime: string): string {
  if (mime === 'image/png') return 'png';
  if (mime === 'image/webp') return 'webp';
  return 'jpg';
}

export async function saveReviewAvatarFile(reviewId: string, file: File): Promise<string> {
  if (!ALLOWED_TYPES.has(file.type)) {
    throw new Error('INVALID_AVATAR_TYPE');
  }
  if (file.size > MAX_BYTES) {
    throw new Error('AVATAR_TOO_LARGE');
  }

  await fs.mkdir(UPLOAD_DIR, { recursive: true });

  const ext = extForMime(file.type);
  const filename = `${reviewId}-${randomBytes(6).toString('hex')}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(UPLOAD_DIR, filename), buffer);

  return `/uploads/reviews/${filename}`;
}

export async function deleteReviewAvatarFile(url: string | null | undefined): Promise<void> {
  if (!url?.startsWith('/uploads/reviews/')) return;

  const full = path.join(process.cwd(), 'public', url.replace(/^\//, ''));
  try {
    await fs.unlink(full);
  } catch {
    /* file may already be gone */
  }
}
