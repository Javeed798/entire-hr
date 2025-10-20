import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import {
  getClientIP,
  validateRequestSize,
  detectSuspiciousActivity,
  isIPBlocked,
  SECURITY_HEADERS,
  CORS_CONFIG,
} from "@/lib/security";
import { applyRateLimit } from "@/lib/security";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Handle CORS preflight requests
  if (request.method === "OPTIONS") {
    return new NextResponse(null, {
      status: 200,
      headers: {
        "Access-Control-Allow-Origin": CORS_CONFIG.origin[0],
        "Access-Control-Allow-Methods": CORS_CONFIG.methods.join(", "),
        "Access-Control-Allow-Headers": CORS_CONFIG.allowedHeaders.join(", "),
        "Access-Control-Allow-Credentials": CORS_CONFIG.credentials.toString(),
        "Access-Control-Max-Age": CORS_CONFIG.maxAge.toString(),
      },
    });
  }

  // Skip middleware for static files and API routes that don't need auth
  if (
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/favicon.ico") ||
    pathname.startsWith("/api/auth/") ||
    pathname.startsWith("/api/trpc/") || // Allow tRPC routes
    pathname === "/api/health" ||
    pathname === "/api/debug" || // Allow debug endpoint
    pathname === "/" // Home page is public
  ) {
    return NextResponse.next();
  }

  // Get client IP
  const clientIP = getClientIP(request);

  // Check if IP is blocked
  if (isIPBlocked(clientIP)) {
    return new NextResponse("IP Blocked", { status: 403 });
  }

  // Validate request size
  if (!validateRequestSize(request)) {
    return new NextResponse("Request too large", { status: 413 });
  }

  // Check for suspicious activity
  const suspiciousCheck = detectSuspiciousActivity(request);
  if (suspiciousCheck.isSuspicious) {
    console.warn(
      `Suspicious activity detected from IP: ${clientIP} - ${suspiciousCheck.reason}`
    );
    return new NextResponse("Forbidden", { status: 403 });
  }

  // Rate limiting
  const isAuthRequest =
    pathname.includes("/api/auth/") ||
    pathname.includes("/login") ||
    pathname.includes("/register");

  const rateLimitType = isAuthRequest ? "auth" : "api";
  const rateLimitResult = await applyRateLimit(request, rateLimitType);

  if (!rateLimitResult.allowed) {
    return (
      rateLimitResult.response ||
      new NextResponse("Too Many Requests", { status: 429 })
    );
  }

  // Create response with security headers
  const response = NextResponse.next();

  // Add security headers
  Object.entries(SECURITY_HEADERS).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  // Add CORS headers
  response.headers.set("Access-Control-Allow-Origin", CORS_CONFIG.origin[0]);
  response.headers.set(
    "Access-Control-Allow-Methods",
    CORS_CONFIG.methods.join(", ")
  );
  response.headers.set(
    "Access-Control-Allow-Headers",
    CORS_CONFIG.allowedHeaders.join(", ")
  );
  response.headers.set(
    "Access-Control-Allow-Credentials",
    CORS_CONFIG.credentials.toString()
  );
  response.headers.set("Access-Control-Max-Age", CORS_CONFIG.maxAge.toString());

  // Add rate limit headers if available
  if (rateLimitResult.headers) {
    Object.entries(rateLimitResult.headers).forEach(([key, value]) => {
      response.headers.set(key, value);
    });
  }

  // Add request ID for tracking
  response.headers.set("X-Request-ID", crypto.randomUUID());

  // Handle authentication for protected routes
  if (pathname.startsWith("/api/") && !pathname.startsWith("/api/auth/") && !pathname.startsWith("/api/trpc/") && pathname !== "/api/debug") {
    try {
      const session = await auth.api.getSession({
        headers: request.headers,
      });

      if (!session) {
        return new NextResponse("Unauthorized", { status: 401 });
      }

      // Add user info to headers for API routes
      response.headers.set("X-User-ID", session.user.id);
      response.headers.set("X-User-Role", (session.user as any).role || "USER");
    } catch (error) {
      console.error("Auth middleware error:", error);
      return new NextResponse("Authentication failed", { status: 401 });
    }
  }

  // Check authentication for ALL routes except public ones
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    // If user is authenticated
    if (session) {
      // Redirect authenticated users away from auth pages
      if (
        pathname.startsWith("/login") ||
        pathname.startsWith("/register") ||
        pathname.startsWith("/verify-email") ||
        pathname.startsWith("/reset-password")
      ) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
      }

      // Check role-based access for admin routes
      if (pathname.startsWith("/admin")) {
        const userRole = (session.user as any).role;
        if (userRole !== "ADMIN") {
          return NextResponse.redirect(new URL("/dashboard", request.url));
        }
      }
    } else {
      // If user is NOT authenticated, redirect to login for protected routes
      if (
        pathname.startsWith("/dashboard") ||
        pathname.startsWith("/admin") ||
        pathname.startsWith("/organization/") ||
        pathname.startsWith("/create-organization")
      ) {
        return NextResponse.redirect(new URL("/login", request.url));
      }
    }
  } catch (error) {
    console.error("Auth middleware error:", error);
    // If auth check fails, redirect to login for protected routes
    if (
      pathname.startsWith("/dashboard") ||
      pathname.startsWith("/admin") ||
      pathname.startsWith("/organization/") ||
      pathname.startsWith("/create-organization")
    ) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
