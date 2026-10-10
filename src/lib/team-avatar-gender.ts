import type { ReviewAvatarGender } from '@/lib/review-avatar';

/** Guess avatar style from Persian/English team member names. */
export function guessTeamAvatarGender(fa: string, en: string): ReviewAvatarGender {
  const name = `${fa} ${en}`;
  if (/مریم|آزاده|آیه|مطهره|ماهگل|هدیه|احسن|عسکری|پدرام|خدابخشی|محمدی|تجویدی|Maryam|Azadeh|Ayeh|Mahgol|Hedieh|Pedram|Ahsan|Askari/i.test(name)) {
    return 'female';
  }
  return 'male';
}
