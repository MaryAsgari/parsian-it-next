import { z } from 'zod';

const avatarGenderSchema = z.enum(['female', 'male']);

export const createReviewRequestSchema = z.object({
  customerName: z.string().trim().max(120).optional(),
  customerEmail: z.string().trim().email().max(200).optional().or(z.literal('')),
  projectName: z.string().trim().max(160).optional(),
  serviceName: z.string().trim().max(160).optional(),
  expiresInDays: z.number().int().min(1).max(90).optional(),
  avatarGender: avatarGenderSchema.optional(),
});

export const updateReviewAvatarGenderSchema = z.object({
  id: z.string().min(1),
  avatarGender: avatarGenderSchema,
});

export const removeReviewAvatarSchema = z.object({
  id: z.string().min(1),
});

export const customerReviewSubmitSchema = z.object({
  token: z.string().min(16),
  customerName: z.string().trim().min(2).max(120),
  projectName: z.string().trim().min(2).max(160),
  rating: z.number().int().min(1).max(5),
  answerQuality: z.string().trim().min(3).max(2000),
  answerCommunication: z.string().trim().min(3).max(2000),
  answerExpectation: z.string().trim().min(3).max(2000),
  answerRecommendation: z.string().trim().min(3).max(2000),
  publicComment: z.string().trim().max(2000).optional(),
  allowPublish: z.boolean(),
});

export const updatePublicCommentSchema = z.object({
  id: z.string().min(1),
  publicComment: z.string().trim().max(2000),
});

export const adminLoginSchema = z.object({
  password: z.string().min(1),
});
