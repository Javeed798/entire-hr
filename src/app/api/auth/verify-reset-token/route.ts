import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';

/**
 * Verify password reset token
 */
export async function POST(request: NextRequest) {
  try {
    const { token } = await request.json();

    if (!token) {
      return NextResponse.json({ error: 'Token is required' }, { status: 400 });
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

    return NextResponse.json({
      success: true,
      message: 'Reset token is valid',
    });
  } catch (error: any) {
    console.error('Verify reset token error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to verify reset token' },
      { status: 500 }
    );
  }
}