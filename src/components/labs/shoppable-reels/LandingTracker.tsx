'use client';

import { useEffect } from 'react';
import { captureUtm, channelOf, track } from '@/lib/analytics';

/** ثبت UTM کمپین (اینستاگرام ریلز / دایرکت / تلگرام / ارگانیک) و رویداد بازدید صفحه */
export default function LandingTracker({ product }: { product?: string }) {
  useEffect(() => {
    const utm = captureUtm();
    track('landing_view', { channel: channelOf(utm), ...(product ? { product } : {}) });
  }, [product]);
  return null;
}
