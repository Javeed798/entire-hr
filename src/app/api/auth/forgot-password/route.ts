import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import nodemailer from 'nodemailer';
import crypto from 'crypto';

/**
 * Send password reset email
 */
export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { email },
      select: { name: true, firstName: true, lastName: true },
    });

    if (!user) {
      // Don't reveal if user exists or not for security
      return NextResponse.json({
        success: true,
        message: 'If an account with that email exists, a password reset link has been sent.',
      });
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    const tokenHash = crypto.createHash('sha256').update(resetToken).digest('hex');
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    // Store or update reset token in database
    await prisma.resetToken.upsert({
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

    const mailOptions = {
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
      text: `
        Reset Your Password - Entire HR Platform
        
        Hello ${userName},
        
        We received a request to reset your password for your Entire HR Platform account.
        
        Click the link below to reset your password:
        ${resetUrl}
        
        This link will expire in 1 hour. If you didn't request this password reset, please ignore this email.
        
        ---
        This email was sent from Entire HR Platform.
        © 2024 Entire HR Platform. All rights reserved.
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({
      success: true,
      message: 'Password reset link sent successfully',
    });
  } catch (error: any) {
    console.error('Forgot password error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to send password reset email' },
      { status: 500 }
    );
  }
}