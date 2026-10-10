export type ReviewAvatarGender = 'female' | 'male';

export const DEFAULT_REVIEW_AVATARS: Record<ReviewAvatarGender, string> = {
  male: '/avatars/default-male.png',
  female: '/avatars/default-female.png',
};

export const REVIEW_AVATAR_GENDERS: { value: ReviewAvatarGender; label: string }[] = [
  { value: 'female', label: 'خانم' },
  { value: 'male', label: 'آقا' },
];

export function normalizeReviewAvatarGender(
  value: ReviewAvatarGender | null | undefined,
): ReviewAvatarGender {
  return value === 'male' ? 'male' : 'female';
}
