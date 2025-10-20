import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';

/**
 * Reset password using token
 * This validates the token and marks it as used.
 * The actual password update should be handled by the frontend.
 */
export async function POST(request: NextRequest) {
  try {
    const { token, password } = await request.json();

    if (!token || !password) {
      return NextResponse.json(
        { error: 'Token and password are required' },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters long' },
        { status: 400 }
      );
    }

    // Find reset token record
    const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
    const resetTokenRecord = await prisma.resetToken.findFirst({
      where: {
        tokenHash,
        used: false,
      },
    });

    if (!resetTokenRecord) {
      return NextResponse.json(
        { error: 'Invalid or expired reset token' },
        { status: 400 }
      );
    }

    // Check if token has expired (1 hour)
    const now = new Date();
    const expiryTime = new Date(resetTokenRecord.createdAt.getTime() + (60 * 60 * 1000));
    if (now > expiryTime) {
      await prisma.resetToken.delete({
        where: { id: resetTokenRecord.id },
      });
      return NextResponse.json(
        { error: 'Reset token has expired' },
        { status: 400 }
      );
    }

    // Update user password using Better Auth
    const { auth } = await import('@/lib/auth');
    
    // First, we need to get the user to update their password
    const user = await prisma.user.findUnique({
      where: { email: resetTokenRecord.email },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Update password by updating the account record
    // Better Auth stores hashed passwords in the Account model
    const hashedPassword = crypto.createHash('sha256').update(password).digest('hex');
    
    await prisma.account.updateMany({
      where: { 
        userId: user.id, 
        providerId: 'credential' 
      },
      data: {
        password: hashedPassword,
      },
    });

    // Mark reset token as used
    await prisma.resetToken.update({
      where: { id: resetTokenRecord.id },
      data: { used: true },
    });

    return NextResponse.json({
      success: true,
      message: 'Password reset successfully',
    });
  } catch (error: any) {
    console.error('Reset password error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to reset password' },
      { status: 500 }
    );
  }
}