import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';

/**
 * Verify OTP for email verification
 */
export async function POST(request: NextRequest) {
  try {
    const { email, otp } = await request.json();

    if (!email || !otp) {
      return NextResponse.json(
        { error: 'Email and OTP are required' },
        { status: 400 }
      );
    }

    // Find OTP record
    const otpRecord = await prisma.oTP.findUnique({
      where: { email },
    });

    if (!otpRecord) {
      return NextResponse.json(
        { error: 'No OTP found for this email' },
        { status: 404 }
      );
    }

    // Check if OTP has expired (10 minutes)
    const now = new Date();
    const expiryTime = new Date(otpRecord.createdAt.getTime() + (10 * 60 * 1000));
    if (now > expiryTime) {
      await prisma.oTP.delete({
        where: { email },
      });
      return NextResponse.json(
        { error: 'OTP has expired. Please request a new one.' },
        { status: 400 }
      );
    }

    // Check if already verified
    if (otpRecord.verified) {
      return NextResponse.json(
        { error: 'Email is already verified' },
        { status: 400 }
      );
    }

    // Check attempt limit (3 max)
    if (otpRecord.attempts >= 3) {
      await prisma.oTP.delete({
        where: { email },
      });
      return NextResponse.json(
        { error: 'Too many attempts. Please request a new OTP.' },
        { status: 400 }
      );
    }

    // Verify OTP
    const hashedInput = crypto.createHash('sha256').update(otp).digest('hex');
    const isValid = hashedInput === otpRecord.otpHash;

    if (!isValid) {
      // Increment attempts
      await prisma.oTP.update({
        where: { email },
        data: {
          attempts: otpRecord.attempts + 1,
        },
      });

      return NextResponse.json(
        { error: 'Invalid OTP. Please try again.' },
        { status: 400 }
      );
    }

    // Mark OTP as verified
    await prisma.oTP.update({
      where: { email },
      data: {
        verified: true,
      },
    });

    // Update user email verification status
    await prisma.user.update({
      where: { email },
      data: {
        emailVerified: true,
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Email verified successfully',
    });
  } catch (error: any) {
    console.error('Verify OTP error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to verify OTP' },
      { status: 500 }
    );
  }
}