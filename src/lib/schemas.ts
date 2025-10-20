import { z } from 'zod';

/**
 * Validation Schemas for tRPC Procedures
 * 
 * These schemas provide type-safe input validation for all API endpoints.
 * Each schema includes comprehensive validation rules and helpful error messages.
 */

// ============================================================================
// AUTH SCHEMAS
// ============================================================================

/**
 * Login credentials validation
 */
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address')
    .max(255, 'Email is too long'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .max(128, 'Password is too long'),
});

/**
 * User registration validation
 */
export const registerSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address')
    .max(255, 'Email is too long'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password is too long')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one uppercase letter, one lowercase letter, and one number'),
  name: z
    .string()
    .min(1, 'Name is required')
    .max(100, 'Name is too long')
    .regex(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces'),
  firstName: z
    .string()
    .min(1, 'First name is required')
    .max(50, 'First name is too long')
    .regex(/^[a-zA-Z\s]+$/, 'First name can only contain letters and spaces')
    .optional(),
  lastName: z
    .string()
    .min(1, 'Last name is required')
    .max(50, 'Last name is too long')
    .regex(/^[a-zA-Z\s]+$/, 'Last name can only contain letters and spaces')
    .optional(),
  phone: z
    .string()
    .regex(/^\+?[\d\s\-\(\)]+$/, 'Please enter a valid phone number')
    .max(20, 'Phone number is too long')
    .optional(),
  dateOfBirth: z
    .string()
    .datetime('Please enter a valid date')
    .transform((val) => new Date(val))
    .refine((date) => date < new Date(), 'Date of birth must be in the past')
    .refine((date) => {
      const age = new Date().getFullYear() - date.getFullYear();
      return age >= 13 && age <= 120;
    }, 'You must be between 13 and 120 years old')
    .optional(),
  gender: z
    .enum(['MALE', 'FEMALE', 'OTHER', 'PREFER_NOT_TO_SAY'])
    .optional(),
});

/**
 * OTP verification validation
 */
export const verifyOtpSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  otp: z
    .string()
    .length(6, 'OTP must be exactly 6 digits')
    .regex(/^\d{6}$/, 'OTP must contain only numbers'),
});

/**
 * Forgot password validation
 */
export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
});

/**
 * Reset password validation
 */
export const resetPasswordSchema = z.object({
  token: z
    .string()
    .min(1, 'Reset token is required')
    .max(255, 'Invalid reset token'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password is too long')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one uppercase letter, one lowercase letter, and one number'),
});

// ============================================================================
// USER SCHEMAS
// ============================================================================

/**
 * User update validation
 */
export const updateUserSchema = z.object({
  id: z
    .string()
    .cuid('Invalid user ID'),
  firstName: z
    .string()
    .min(1, 'First name is required')
    .max(50, 'First name is too long')
    .regex(/^[a-zA-Z\s]+$/, 'First name can only contain letters and spaces')
    .optional(),
  lastName: z
    .string()
    .min(1, 'Last name is required')
    .max(50, 'Last name is too long')
    .regex(/^[a-zA-Z\s]+$/, 'Last name can only contain letters and spaces')
    .optional(),
  phone: z
    .string()
    .regex(/^\+?[\d\s\-\(\)]+$/, 'Please enter a valid phone number')
    .max(20, 'Phone number is too long')
    .optional(),
  dateOfBirth: z
    .string()
    .datetime('Please enter a valid date')
    .transform((val) => new Date(val))
    .refine((date) => date < new Date(), 'Date of birth must be in the past')
    .refine((date) => {
      const age = new Date().getFullYear() - date.getFullYear();
      return age >= 13 && age <= 120;
    }, 'You must be between 13 and 120 years old')
    .optional(),
  gender: z
    .enum(['MALE', 'FEMALE', 'OTHER', 'PREFER_NOT_TO_SAY'])
    .optional(),
  role: z
    .enum(['ADMIN', 'HR', 'EMPLOYEE', 'USER'])
    .optional(),
});

export const getUserByIdSchema = z.object({
  id: z.string().cuid(),
});

// ============================================================================
// ORGANIZATION SCHEMAS
// ============================================================================

/**
 * Organization creation validation
 */
export const createOrganizationSchema = z.object({
  name: z
    .string()
    .min(1, 'Organization name is required')
    .max(100, 'Organization name is too long')
    .regex(/^[a-zA-Z0-9\s\-_&.]+$/, 'Organization name contains invalid characters'),
  description: z
    .string()
    .max(500, 'Description is too long')
    .optional(),
  logo: z
    .string()
    .url('Please enter a valid logo URL')
    .max(500, 'Logo URL is too long')
    .optional(),
});

/**
 * Organization update validation
 */
export const updateOrganizationSchema = z.object({
  id: z
    .string()
    .cuid('Invalid organization ID'),
  name: z
    .string()
    .min(1, 'Organization name is required')
    .max(100, 'Organization name is too long')
    .regex(/^[a-zA-Z0-9\s\-_&.]+$/, 'Organization name contains invalid characters')
    .optional(),
  description: z
    .string()
    .max(500, 'Description is too long')
    .optional(),
  logo: z
    .string()
    .url('Please enter a valid logo URL')
    .max(500, 'Logo URL is too long')
    .optional(),
});

export const getOrganizationByIdSchema = z.object({
  id: z.string().cuid(),
});

export const addMemberToOrganizationSchema = z.object({
  organizationId: z.string().cuid(),
  userId: z.string().cuid(),
  role: z.enum(['OWNER', 'ADMIN', 'MEMBER']).default('MEMBER'),
});

export const removeMemberFromOrganizationSchema = z.object({
  organizationId: z.string().cuid(),
  userId: z.string().cuid(),
});

// Pagination schemas
export const paginationSchema = z.object({
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(10),
});

// Search schemas
export const searchSchema = z.object({
  query: z.string().min(1, 'Search query is required'),
  ...paginationSchema.shape,
});

// Export types
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type GetUserByIdInput = z.infer<typeof getUserByIdSchema>;
export type CreateOrganizationInput = z.infer<typeof createOrganizationSchema>;
export type UpdateOrganizationInput = z.infer<typeof updateOrganizationSchema>;
export type GetOrganizationByIdInput = z.infer<typeof getOrganizationByIdSchema>;
export type AddMemberToOrganizationInput = z.infer<typeof addMemberToOrganizationSchema>;
export type RemoveMemberFromOrganizationInput = z.infer<typeof removeMemberFromOrganizationSchema>;
export type PaginationInput = z.infer<typeof paginationSchema>;
export type SearchInput = z.infer<typeof searchSchema>;
