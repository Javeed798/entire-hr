import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import nodemailer from 'nodemailer';
import crypto from 'crypto';

/**
 * Send OTP for email verification
 */
export async function POST(request: NextRequest) {
  try {
    const { email, name } = await request.json();

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // Generate 6-digit OTP
    const otp = crypto.randomInt(100000, 999999).toString();
    const otpHash = crypto.createHash('sha256').update(otp).digest('hex');
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Store or update OTP in database
    await prisma.oTP.upsert({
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

    const mailOptions = {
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
      text: `
        Verify Your Email - Entire HR Platform
        
        Hello${name ? ` ${name}` : ''},
        
        Thank you for signing up with Entire HR Platform! To complete your registration, please verify your email address using the OTP code below:
        
        OTP Code: ${otp}
        
        This code will expire in 10 minutes. If you didn't request this verification, please ignore this email.
        
        ---
        This email was sent from Entire HR Platform.
        © 2024 Entire HR Platform. All rights reserved.
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({
      success: true,
      message: 'OTP sent successfully',
      expiresIn: 10,
    });
  } catch (error: any) {
    console.error('Send OTP error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to send OTP' },
      { status: 500 }
    );
  }
}