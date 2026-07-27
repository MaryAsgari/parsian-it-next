'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import DefaultReviewAvatar from '@/components/ui/DefaultReviewAvatar';
import { normalizeReviewAvatarGender, type ReviewAvatarGender } from '@/lib/review-avatar';
import { cn } from '@/lib/utils';

interface Props {
  name: string;
  src?: string | null;
  gender?: ReviewAvatarGender | null;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  width?: number;
  height?: number;
  fill?: boolean;
  loading?: 'lazy' | 'eager';
  priority?: boolean;
}

export default function ReviewAvatar({
  name,
  src,
  gender,
  className,
  imageClassName,
  sizes = '(max-width: 768px) 30vw, 200px',
  width = 280,
  height = 350,
  fill = false,
  loading = 'lazy',
  priority,
}: Props) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const resolvedGender = normalizeReviewAvatarGender(gender);

  useEffect(() => {
    setPhotoFailed(false);
  }, [src]);

  const showPhoto = Boolean(src) && !photoFailed;

  if (showPhoto) {
    return (
      <Image
        src={src!}
        alt={name}
        fill={fill}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        className={cn(
          'testimonials-photo',
          fill && 'object-cover object-top',
          imageClassName,
          className,
        )}
        sizes={sizes}
        loading={loading}
        priority={priority}
        onError={() => setPhotoFailed(true)}
      />
    );
  }

  return (
    <DefaultReviewAvatar
      gender={resolvedGender}
      fill={fill}
      sizes={sizes}
      className={cn(
        'testimonials-photo testimonials-photo--default',
        fill && 'team-card-proto__img',
        imageClassName,
        className,
      )}
    />
  );
}
