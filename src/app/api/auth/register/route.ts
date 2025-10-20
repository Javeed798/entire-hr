import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import nodemailer from "nodemailer";
import crypto from "crypto";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      email,
      password,
      name,
      firstName,
      lastName,
      phone,
      dateOfBirth,
      gender,
    } = body;

    // Use transaction to ensure data consistency
    const result = await prisma.$transaction(async (tx) => {
      // Check if user already exists
      const existingUser = await tx.user.findUnique({
        where: { email },
      });

      if (existingUser) {
        throw new Error("User already exists with this email");
      }

      // Create the user with Better Auth
      const authResult = await auth.api.signUpEmail({
        body: {
          email,
          password,
          name: name || `${firstName} ${lastName}`,
        },
        headers: request.headers,
      });

      if (!authResult || !("user" in authResult)) {
        throw new Error("Registration failed");
      }

      const userId = authResult.user.id;

      // Update the user with additional fields
      const updatedUser = await tx.user.update({
        where: { id: userId },
        data: {
          firstName,
          lastName,
          phone,
          dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
          gender: gender || null,
          emailVerified: false,
        },
      });

      // Generate OTP
      const otp = crypto.randomInt(100000, 999999).toString();
      const otpHash = crypto.createHash("sha256").update(otp).digest("hex");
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
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const userName = firstName && lastName ? `${firstName} ${lastName}` : name;

    await transporter.sendMail({
      from: {
        name: "Entire HR Platform",
        address: process.env.SMTP_USER || "noreply@entire.com",
      },
      to: email,
      subject: "Verify Your Email - Entire HR Platform",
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

    return NextResponse.json({
      success: true,
      message:
        "Registration successful. Please check your email for verification.",
      user: {
        id: result.user.id,
        email: result.user.email,
        name: result.user.name,
        emailVerified: false,
      },
    });
  } catch (error: any) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: error.message || "Registration failed" },
      { status: 500 }
    );
  }
}
