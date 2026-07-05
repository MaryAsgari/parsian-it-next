import { Suspense } from 'react';
import { type Locale } from '@/lib/i18n';
import { getPublishedTestimonials } from '@/lib/review-requests';
import TestimonialsSectionView from '@/components/sections/TestimonialsSectionView';
import TestimonialsSectionSkeleton from '@/components/sections/TestimonialsSectionSkeleton';

interface Props {
  locale: Locale;
  messages: Record<string, string>;
  limit?: number;
  showCTA?: boolean;
}

async function TestimonialsSectionContent({ locale, messages, limit = 3, showCTA = true }: Props) {
  const reviews = await getPublishedTestimonials(limit);

  return (
    <TestimonialsSectionView
      reviews={reviews}
      messages={messages}
      locale={locale}
      showCTA={showCTA}
    />
  );
}

export default function TestimonialsSection(props: Props) {
  return (
    <Suspense fallback={<TestimonialsSectionSkeleton />}>
      <TestimonialsSectionContent {...props} />
    </Suspense>
  );
}
