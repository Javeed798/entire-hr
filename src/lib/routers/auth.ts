import { z } from 'zod';
import { TRPCError } from '@trpc/server';
import { router, publicProcedure, protectedProcedure } from '../trpc';
import { 
  loginSchema, 
  registerSchema, 
  verifyOtpSchema, 
  forgotPasswordSchema, 
  resetPasswordSchema 
} from '../schemas';
import crypto from 'crypto';
import nodemailer from 'nodemailer';

export const authRouter = router({
  // Test procedure to check if tRPC is working
  test: publicProcedure
    .query(() => {
      return { message: 'tRPC is working!' };
    }),

  // Get current session
  getSession: publicProcedure
    .query(async ({ ctx }) => {
      try {
        if (!ctx.session) {
          return { session: null };
        }

        // Get user with organizations
        const user = await ctx.prisma.user.findUnique({
          where: { id: ctx.session.user.id },
          include: {
            profile: true,
            organizations: {
              include: {
                organization: true,
              },
            },
          },
        });

        if (!user) {
          return { session: null };
        }

        return {
          session: {
            user: {
              id: user.id,
              email: user.email,
              name: user.name,
              firstName: user.firstName,
              lastName: user.lastName,
              role: user.role,
              emailVerified: user.emailVerified,
              profile: user.profile,
              organizations: user.organizations,
            },
          },
        };
      } catch (error) {
        console.error('Get session error:', error);
        return { session: null };
      }
    }),

  // Login procedure
  login: publicProcedure
    .input(loginSchema)
    .mutation(async ({ input, ctx }: { input: any; ctx: any }) => {
      try {
        const { email, password } = input;

        console.log('Login attempt for:', email);

        // Use Better Auth for authentication
        const result = await ctx.auth.api.signInEmail({
          body: { email, password },
          headers: await import('next/headers').then(h => h.headers()),
        });

        if (!result || 'error' in result) {
          throw new TRPCError({
            code: 'UNAUTHORIZED',
            message: result?.error?.message || 'Invalid email or password',
          });
        }

        if (!('user' in result) || !result.user) {
          throw new TRPCError({
            code: 'INTERNAL_SERVER_ERROR',
            message: 'Login failed - no user data returned',
          });
        }

        // Get the full user data with organizations
        const user = await ctx.prisma.user.findUnique({
          where: { id: result.user.id },
          include: {
            profile: true,
            organizations: {
              include: {
                organization: true,
              },
            },
          },
        });

        if (!user) {
          throw new TRPCError({
            code: 'NOT_FOUND',
            message: 'User not found in database',
          });
        }

        return {
          success: true,
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            firstName: user.firstName,
            lastName: user.lastName,
            role: user.role,
            emailVerified: user.emailVerified,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
            profile: user.profile,
            organizations: user.organizations,
          },
        };
      } catch (error) {
        console.error('Login error:', error);
        
        if (error instanceof TRPCError) {
          throw error;
        }
        
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Login failed - please try again',
        });
      }
    }),

  // Register procedure
  register: publicProcedure
    .input(registerSchema)
    .mutation(async ({ input, ctx }: { input: any; ctx: any }) => {
      try {
        const {
          email,
          password,
          name,
          firstName,
          lastName,
          phone,
          dateOfBirth,
          gender,
        } = input;

        // Use transaction to ensure data consistency
        const result = await ctx.prisma.$transaction(async (tx: any) => {
          // Check if user already exists
          const existingUser = await tx.user.findUnique({
            where: { email },
          });

          if (existingUser) {
            throw new TRPCError({
              code: 'CONFLICT',
              message: 'User already exists with this email',
            });
          }

          // Create the user with Better Auth
          const authResult = await ctx.auth.api.signUpEmail({
            body: {
              email,
              password,
              name: name || `${firstName} ${lastName}`,
            },
            headers: await import('next/headers').then(h => h.headers()),
          });

          if (!authResult || !('user' in authResult)) {
            throw new TRPCError({
              code: 'INTERNAL_SERVER_ERROR',
              message: 'Registration failed',
            });
          }

          const userId = authResult.user.id;

          // Update the user with additional fields
          const updatedUser = await tx.user.update({
            where: { id: userId },
            data: {
              firstName,
              lastName,
              phone,
              dateOfBirth: dateOfBirth || null,
              gender: gender || null,
              emailVerified: false,
            },
          });

          // Generate OTP
          const otp = crypto.randomInt(100000, 999999).toString();
          const otpHash = crypto.createHash('sha256').update(otp).digest('hex');
          const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

          // Store OTP in database
          await tx.oTP.upsert({
            where: { email },
            update: {
              otpHash,
              attempts: 0,
              verified: false,
              expiresAt,
            },
            create: {
              email,
              otpHash,
              expiresAt,
            },
          });

          return { user: updatedUser, otp };
        });

        // Send OTP email (outside transaction)
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || 'smtp.gmail.com',
          port: parseInt(process.env.SMTP_PORT || '587'),
          secure: process.env.SMTP_SECURE === 'true',
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        const userName = firstName && lastName ? `${firstName} ${lastName}` : name;

        await transporter.sendMail({
          from: {
            name: 'Entire HR Platform',
            address: process.env.SMTP_USER || 'noreply@entire.com',
          },
          to: email,
          subject: 'Verify Your Email - Entire HR Platform',
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
              <div style="text-align: center; margin-bottom: 30px;">
                <h1 style="color: #402530; font-size: 24px;">Entire</h1>
                <h2>Verify Your Email Address</h2>
              </div>
              
              <p>Hello ${userName},</p>
              
              <p>Thank you for signing up with Entire HR Platform! To complete your registration, please verify your email address using the OTP code below:</p>
              
              <div style="background: #f8f9fa; border: 2px dashed #402530; border-radius: 8px; padding: 20px; text-align: center; margin: 30px 0;">
                <div style="font-size: 32px; font-weight: bold; color: #402530; letter-spacing: 4px; font-family: 'Courier New', monospace;">${result.otp}</div>
              </div>
              
              <p>This code will expire in <strong>10 minutes</strong>. If you didn't request this verification, please ignore this email.</p>
              
              <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; font-size: 14px; color: #666; text-align: center;">
                <p>&copy; 2025 Entire HR Platform. All rights reserved.</p>
              </div>
            </div>
          `,
        });

        return {
          success: true,
          message: 'Registration successful. Please check your email for verification.',
          user: {
            id: result.user.id,
            email: result.user.email,
            name: result.user.name,
            emailVerified: false,
          },
        };
      } catch (error) {
        if (error instanceof TRPCError) {
          throw error;
        }
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Registration failed',
        });
      }
    }),

  // Verify OTP procedure
  verifyOtp: publicProcedure
    .input(verifyOtpSchema)
    .mutation(async ({ input, ctx }: { input: any; ctx: any }) => {
      try {
        const { email, otp } = input;

        // Find OTP record
        const otpRecord = await ctx.prisma.oTP.findUnique({
          where: { email },
        });

        if (!otpRecord) {
          throw new TRPCError({
            code: 'NOT_FOUND',
            message: 'No OTP found for this email',
          });
        }

        // Check if OTP has expired (10 minutes)
        const now = new Date();
        const expiryTime = new Date(otpRecord.createdAt.getTime() + (10 * 60 * 1000));
        if (now > expiryTime) {
          await ctx.prisma.oTP.delete({
            where: { email },
          });
          throw new TRPCError({
            code: 'BAD_REQUEST',
            message: 'OTP has expired. Please request a new one.',
          });
        }

        // Check if already verified
        if (otpRecord.verified) {
          throw new TRPCError({
            code: 'BAD_REQUEST',
            message: 'Email is already verified',
          });
        }

        // Check attempt limit (3 max)
        if (otpRecord.attempts >= 3) {
          await ctx.prisma.oTP.delete({
            where: { email },
          });
          throw new TRPCError({
            code: 'BAD_REQUEST',
            message: 'Too many attempts. Please request a new OTP.',
          });
        }

        // Verify OTP
        const hashedInput = crypto.createHash('sha256').update(otp).digest('hex');
        const isValid = hashedInput === otpRecord.otpHash;

        if (!isValid) {
          // Increment attempts
          await ctx.prisma.oTP.update({
            where: { email },
            data: {
              attempts: otpRecord.attempts + 1,
            },
          });

          throw new TRPCError({
            code: 'BAD_REQUEST',
            message: 'Invalid OTP. Please try again.',
          });
        }

        // Mark OTP as verified
        await ctx.prisma.oTP.update({
          where: { email },
          data: {
            verified: true,
          },
        });

        // Update user email verification status
        await ctx.prisma.user.update({
          where: { email },
          data: {
            emailVerified: true,
          },
        });

        return {
          success: true,
          message: 'Email verified successfully',
        };
      } catch (error) {
        if (error instanceof TRPCError) {
          throw error;
        }
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Failed to verify OTP',
        });
      }
    }),


  // Logout (handled by Better Auth)
  logout: protectedProcedure
    .mutation(async ({ ctx }: { ctx: any }) => {
      // Better Auth handles logout automatically
      return {
        success: true,
        message: 'Logged out successfully',
      };
    }),

  // Forgot password
  forgotPassword: publicProcedure
    .input(forgotPasswordSchema)
    .mutation(async ({ input, ctx }: { input: any; ctx: any }) => {
      try {
        const { email } = input;

        // Check if user exists
        const user = await ctx.prisma.user.findUnique({
          where: { email },
          select: { name: true, firstName: true, lastName: true },
        });

        if (!user) {
          // Don't reveal if user exists or not for security
          return {
            success: true,
            message: 'If an account with that email exists, a password reset link has been sent.',
          };
        }

        // Generate reset token
        const resetToken = crypto.randomBytes(32).toString('hex');
        const tokenHash = crypto.createHash('sha256').update(resetToken).digest('hex');
        const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

        // Store or update reset token in database
        await ctx.prisma.resetToken.upsert({
          where: { email },
          update: {
            tokenHash,
            used: false,
            expiresAt,
          },
          create: {
            email,
            tokenHash,
            expiresAt,
          },
        });

        // Send password reset email
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || 'smtp.gmail.com',
          port: parseInt(process.env.SMTP_PORT || '587'),
          secure: process.env.SMTP_SECURE === 'true',
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        const userName = user.firstName && user.lastName 
          ? `${user.firstName} ${user.lastName}`
          : user.name || 'User';

        const resetUrl = `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;

        await transporter.sendMail({
          from: {
            name: 'Entire HR Platform',
            address: process.env.SMTP_USER || 'noreply@entire.com',
          },
          to: email,
          subject: 'Reset Your Password - Entire HR Platform',
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
              <div style="text-align: center; margin-bottom: 30px;">
                <h1 style="color: #402530; font-size: 24px;">Entire</h1>
                <h2>Reset Your Password</h2>
              </div>
              
              <p>Hello ${userName},</p>
              
              <p>We received a request to reset your password for your Entire HR Platform account.</p>
              
              <p>Click the button below to reset your password:</p>
              
              <div style="text-align: center; margin: 30px 0;">
                <a href="${resetUrl}" style="background: #402530; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block;">Reset Password</a>
              </div>
              
              <p>This link will expire in <strong>1 hour</strong>. If you didn't request this password reset, please ignore this email.</p>
              
              <p>If the button doesn't work, you can copy and paste this link into your browser:</p>
              <p style="word-break: break-all; color: #666;">${resetUrl}</p>
              
              <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; font-size: 14px; color: #666; text-align: center;">
                <p>This email was sent from Entire HR Platform.</p>
                <p>&copy; 2024 Entire HR Platform. All rights reserved.</p>
              </div>
            </div>
          `,
        });

        return {
          success: true,
          message: 'Password reset link sent successfully',
        };
      } catch (error) {
        if (error instanceof TRPCError) {
          throw error;
        }
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Failed to send password reset email',
        });
      }
    }),

  // Reset password
  resetPassword: publicProcedure
    .input(resetPasswordSchema)
    .mutation(async ({ input, ctx }: { input: any; ctx: any }) => {
      try {
        const { token, password } = input;

        // Find reset token record
        const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
        const resetTokenRecord = await ctx.prisma.resetToken.findFirst({
          where: {
            tokenHash,
            used: false,
          },
        });

        if (!resetTokenRecord) {
          throw new TRPCError({
            code: 'BAD_REQUEST',
            message: 'Invalid or expired reset token',
          });
        }

        // Check if token has expired (1 hour)
        const now = new Date();
        const expiryTime = new Date(resetTokenRecord.createdAt.getTime() + (60 * 60 * 1000));
        if (now > expiryTime) {
          await ctx.prisma.resetToken.delete({
            where: { id: resetTokenRecord.id },
          });
          throw new TRPCError({
            code: 'BAD_REQUEST',
            message: 'Reset token has expired',
          });
        }

        // Update user password using Better Auth
        const user = await ctx.prisma.user.findUnique({
          where: { email: resetTokenRecord.email },
        });

        if (!user) {
          throw new TRPCError({
            code: 'NOT_FOUND',
            message: 'User not found',
          });
        }

        // Update password by updating the account record
        // Better Auth stores hashed passwords in the Account model
        const hashedPassword = crypto.createHash('sha256').update(password).digest('hex');
        
        await ctx.prisma.account.updateMany({
          where: { 
            userId: user.id, 
            providerId: 'credential' 
          },
          data: {
            password: hashedPassword,
          },
        });

        // Mark reset token as used
        await ctx.prisma.resetToken.update({
          where: { id: resetTokenRecord.id },
          data: { used: true },
        });

        return {
          success: true,
          message: 'Password reset successfully',
        };
      } catch (error) {
        if (error instanceof TRPCError) {
          throw error;
        }
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Failed to reset password',
        });
      }
    }),

  // Send OTP
  sendOtp: publicProcedure
    .input(z.object({ email: z.string().email(), name: z.string().optional() }))
    .mutation(async ({ input, ctx }: { input: any; ctx: any }) => {
      try {
        const { email, name } = input;

        // Generate 6-digit OTP
        const otp = crypto.randomInt(100000, 999999).toString();
        const otpHash = crypto.createHash('sha256').update(otp).digest('hex');
        const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

        // Store or update OTP in database
        await ctx.prisma.oTP.upsert({
          where: { email },
          update: {
            otpHash,
            attempts: 0,
            verified: false,
            expiresAt,
          },
          create: {
            email,
            otpHash,
            expiresAt,
          },
        });

        // Send OTP email
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || 'smtp.gmail.com',
          port: parseInt(process.env.SMTP_PORT || '587'),
          secure: process.env.SMTP_SECURE === 'true',
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        await transporter.sendMail({
          from: {
            name: 'Entire HR Platform',
            address: process.env.SMTP_USER || 'noreply@entire.com',
          },
          to: email,
          subject: 'Verify Your Email - Entire HR Platform',
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
              <div style="text-align: center; margin-bottom: 30px;">
                <h1 style="color: #402530; font-size: 24px;">Entire</h1>
                <h2>Verify Your Email Address</h2>
              </div>
              
              <p>Hello${name ? ` ${name}` : ''},</p>
              
              <p>Thank you for signing up with Entire HR Platform! To complete your registration, please verify your email address using the OTP code below:</p>
              
              <div style="background: #f8f9fa; border: 2px dashed #402530; border-radius: 8px; padding: 20px; text-align: center; margin: 30px 0;">
                <div style="font-size: 32px; font-weight: bold; color: #402530; letter-spacing: 4px; font-family: 'Courier New', monospace;">${otp}</div>
              </div>
              
              <p>This code will expire in <strong>10 minutes</strong>. If you didn't request this verification, please ignore this email.</p>
              
              <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; font-size: 14px; color: #666; text-align: center;">
                <p>This email was sent from Entire HR Platform.</p>
                <p>&copy; 2024 Entire HR Platform. All rights reserved.</p>
              </div>
            </div>
          `,
        });

        return {
          success: true,
          message: 'OTP sent successfully',
          expiresIn: 10,
        };
      } catch (error) {
        if (error instanceof TRPCError) {
          throw error;
        }
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Failed to send OTP',
        });
      }
    }),

  // Verify reset token
  verifyResetToken: publicProcedure
    .input(z.object({ token: z.string() }))
    .mutation(async ({ input, ctx }: { input: any; ctx: any }) => {
      try {
        const { token } = input;

        // Find reset token record
        const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
        const resetTokenRecord = await ctx.prisma.resetToken.findFirst({
          where: {
            tokenHash,
            used: false,
          },
        });

        if (!resetTokenRecord) {
          throw new TRPCError({
            code: 'BAD_REQUEST',
            message: 'Invalid or expired reset token',
          });
        }

        // Check if token has expired (1 hour)
        const now = new Date();
        const expiryTime = new Date(resetTokenRecord.createdAt.getTime() + (60 * 60 * 1000));
        if (now > expiryTime) {
          await ctx.prisma.resetToken.delete({
            where: { id: resetTokenRecord.id },
          });
          throw new TRPCError({
            code: 'BAD_REQUEST',
            message: 'Reset token has expired',
          });
        }

        return {
          success: true,
          message: 'Reset token is valid',
        };
      } catch (error) {
        if (error instanceof TRPCError) {
          throw error;
        }
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Failed to verify reset token',
        });
      }
    }),
});
