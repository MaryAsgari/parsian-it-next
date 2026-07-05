import 'server-only';

import { randomBytes } from 'node:crypto';
import { parseMongoError } from '@/lib/database-url';
import type { Prisma, ReviewRequest, ReviewRequestStatus } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import type { PublicTestimonial, ReviewFilter } from '@/types/review-request';

function generateToken(): string {
  return randomBytes(24).toString('hex');
}

function resolveStatusAfterSubmit(rating: number, allowPublish: boolean): ReviewRequestStatus {
  if (rating >= 4 && allowPublish) return 'pending_publication';
  if (rating <= 3) return 'internal_only';
  return 'internal_only';
}

import { buildReviewLink } from '@/lib/review-link';

export { buildReviewLink };

export async function getPublishedTestimonials(limit?: number): Promise<PublicTestimonial[]> {
  try {
    const rows = await prisma.reviewRequest.findMany({
      where: {
        status: 'published',
        isPublished: true,
        allowPublish: true,
        rating: { gte: 4 },
        publicComment: { not: null },
      },
      orderBy: { submittedAt: 'desc' },
      take: limit,
    });

    return rows.map(toPublicTestimonial);
  } catch (err) {
    console.error('getPublishedTestimonials error:', err);
    return [];
  }
}

function toPublicTestimonial(row: ReviewRequest): PublicTestimonial {
  return {
    id: row.id,
    customerName: row.customerName ?? 'مشتری',
    projectName: row.projectName ?? undefined,
    customerCompany: row.serviceName ?? undefined,
    comment: row.publicComment ?? '',
    rating: row.rating ?? 5,
  };
}

export async function getReviewRequestByToken(token: string): Promise<ReviewRequest | null> {
  try {
    return await prisma.reviewRequest.findUnique({ where: { token } });
  } catch (err) {
    console.error('getReviewRequestByToken error:', err);
    return null;
  }
}

export async function listReviewRequests(filter: ReviewFilter = 'all'): Promise<ReviewRequest[]> {
  const where: Prisma.ReviewRequestWhereInput = {};

  switch (filter) {
    case 'pending':
      where.status = 'pending';
      break;
    case 'submitted':
      where.status = { in: ['submitted', 'pending_publication', 'internal_only'] };
      break;
    case 'high_rating':
      where.rating = { gte: 4 };
      where.NOT = { status: 'pending' };
      break;
    case 'low_rating':
      where.rating = { lte: 3 };
      break;
    case 'published':
      where.isPublished = true;
      where.status = 'published';
      break;
    default:
      break;
  }

  try {
    return await prisma.reviewRequest.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
  } catch (err) {
    console.error('listReviewRequests error:', err);
    return [];
  }
}

export async function createReviewRequest(input: {
  customerName?: string;
  customerEmail?: string;
  projectName?: string;
  serviceName?: string;
  expiresInDays?: number;
}): Promise<ReviewRequest> {
  try {
    const expiresAt = input.expiresInDays
      ? new Date(Date.now() + input.expiresInDays * 24 * 60 * 60 * 1000)
      : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    let token = generateToken();
    for (let i = 0; i < 5; i += 1) {
      const exists = await prisma.reviewRequest.findUnique({ where: { token } });
      if (!exists) break;
      token = generateToken();
    }

    return await prisma.reviewRequest.create({
      data: {
        token,
        customerName: input.customerName?.trim() || null,
        customerEmail: input.customerEmail?.trim() || null,
        projectName: input.projectName?.trim() || null,
        serviceName: input.serviceName?.trim() || null,
        expiresAt,
        status: 'pending',
      },
    });
  } catch (err) {
    console.error('createReviewRequest error:', err);
    throw new Error(parseMongoError(err));
  }
}

export async function submitCustomerReview(input: {
  token: string;
  customerName: string;
  projectName: string;
  rating: number;
  answerQuality: string;
  answerCommunication: string;
  answerExpectation: string;
  answerRecommendation: string;
  publicComment?: string;
  allowPublish: boolean;
}): Promise<ReviewRequest> {
  const existing = await getReviewRequestByToken(input.token);
  if (!existing) throw new Error('NOT_FOUND');
  if (existing.status !== 'pending') throw new Error('ALREADY_SUBMITTED');
  if (existing.expiresAt && existing.expiresAt < new Date()) throw new Error('EXPIRED');

  const status = resolveStatusAfterSubmit(input.rating, input.allowPublish);

  try {
    return await prisma.reviewRequest.update({
    where: { id: existing.id },
    data: {
      customerName: input.customerName.trim(),
      projectName: input.projectName.trim(),
      rating: input.rating,
      answerQuality: input.answerQuality.trim(),
      answerCommunication: input.answerCommunication.trim(),
      answerExpectation: input.answerExpectation.trim(),
      answerRecommendation: input.answerRecommendation.trim(),
      publicComment: input.publicComment?.trim() || null,
      allowPublish: input.allowPublish,
      status,
      submittedAt: new Date(),
      isPublished: false,
    },
  });
  } catch (err) {
    console.error('submitCustomerReview error:', err);
    throw new Error(parseMongoError(err));
  }
}

export async function approveReviewRequest(id: string): Promise<ReviewRequest> {
  const row = await prisma.reviewRequest.findUnique({ where: { id } });
  if (!row) throw new Error('NOT_FOUND');
  if (!row.allowPublish) throw new Error('PUBLISH_NOT_ALLOWED');
  if ((row.rating ?? 0) < 4) throw new Error('RATING_TOO_LOW');

  return prisma.reviewRequest.update({
    where: { id },
    data: { status: 'approved' },
  });
}

export async function rejectReviewRequest(id: string): Promise<ReviewRequest> {
  return prisma.reviewRequest.update({
    where: { id },
    data: { status: 'rejected', isPublished: false },
  });
}

export async function publishReviewRequest(id: string): Promise<ReviewRequest> {
  const row = await prisma.reviewRequest.findUnique({ where: { id } });
  if (!row) throw new Error('NOT_FOUND');
  if (!row.allowPublish) throw new Error('PUBLISH_NOT_ALLOWED');
  if ((row.rating ?? 0) < 4) throw new Error('RATING_TOO_LOW');
  if (!row.publicComment?.trim()) throw new Error('MISSING_PUBLIC_COMMENT');

  return prisma.reviewRequest.update({
    where: { id },
    data: { status: 'published', isPublished: true },
  });
}

export async function unpublishReviewRequest(id: string): Promise<ReviewRequest> {
  return prisma.reviewRequest.update({
    where: { id },
    data: { status: 'approved', isPublished: false },
  });
}

export async function updateReviewPublicComment(id: string, publicComment: string): Promise<ReviewRequest> {
  return prisma.reviewRequest.update({
    where: { id },
    data: { publicComment: publicComment.trim() },
  });
}

export async function deleteReviewRequest(id: string): Promise<void> {
  await prisma.reviewRequest.delete({ where: { id } });
}
