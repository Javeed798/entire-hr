import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    console.log("Login attempt for email:", email);

    // Use Better Auth to authenticate the user
    const result = await auth.api.signInEmail({
      body: {
        email,
        password,
      },
      headers: request.headers,
    });

    console.log("Better Auth signInEmail result:", result);

    if (!result || "error" in result) {
      console.error("Better Auth login error:", result);
      const errorMessage = (result as any)?.error?.message || "Invalid credentials";
      return NextResponse.json(
        { error: errorMessage },
        { status: 401 }
      );
    }

    if (!("user" in result)) {
      console.error("No user in result:", result);
      return NextResponse.json(
        { error: "Login failed - no user data" },
        { status: 500 }
      );
    }

    // Get the full user data from database
    const user = await prisma.user.findUnique({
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
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    console.log("Login successful for user:", user.email);

    return NextResponse.json({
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
    });
  } catch (error) {
    console.error("Login API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
