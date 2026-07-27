import type { ReviewRequest, ReviewRequestStatus } from '@prisma/client';

export type { ReviewRequest, ReviewRequestStatus };

export interface PublicTestimonial {
  id: string;
  customerName: string;
  customerCompany?: string;
  projectName?: string;
  comment: string;
  rating: number;
  avatarUrl?: string;
  avatarGender?: 'female' | 'male';
}

export type ReviewFilter =
  | 'all'
  | 'pending'
  | 'submitted'
  | 'high_rating'
  | 'low_rating'
  | 'published';

export const REVIEW_QUESTIONS = [
  'کیفیت همکاری با ما چطور بود؟',
  'کیفیت ارتباط و پاسخگویی تیم چطور بود؟',
  'نتیجه نهایی پروژه چقدر با انتظار شما هماهنگ بود؟',
  'آیا همکاری با ما را به دیگران پیشنهاد می‌کنید؟',
] as const;
