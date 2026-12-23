import type { Metadata } from 'next';
import { normalizeLocale } from '@/lib/content-i18n/core';
import { NOT_FOUND_TEXT } from './text';

export async function notFoundMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: { absolute: NOT_FOUND_TEXT[normalizeLocale(locale)].metaTitle }, robots: { index: false } };
}
