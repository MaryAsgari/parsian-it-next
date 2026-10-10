'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';
import { DEFAULT_REVIEW_AVATARS, type ReviewAvatarGender } from '@/lib/review-avatar';

interface Props {
  gender: ReviewAvatarGender;
  className?: string;
  fill?: boolean;
  sizes?: string;
}

export default function DefaultReviewAvatar({
  gender,
  className,
  fill = false,
  sizes = '(max-width: 768px) 30vw, 200px',
}: Props) {
  const src = DEFAULT_REVIEW_AVATARS[gender];

  return (
    <Image
      src={src}
      alt=""
      fill={fill}
      width={fill ? undefined : 280}
      height={fill ? undefined : 350}
      className={cn('review-avatar-default', fill && 'object-cover object-top', className)}
      sizes={sizes}
      aria-hidden
    />
  );
}
