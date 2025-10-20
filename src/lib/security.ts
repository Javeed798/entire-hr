import { NextRequest, NextResponse } from 'next/server';
import { rateLimiters, getRateLimitHeaders } from './rate-limiter';

/**
 * Security configuration constants
 */
export const SECURITY_CONFIG = {
  // Request size limits
  MAX_REQUEST_SIZE: 10 * 1024 * 1024, // 10MB
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  
  // Timeout limits
  REQUEST_TIMEOUT: 30000, // 30 seconds
  
  // Blocked IPs (in production, use Redis or database)
  BLOCKED_IPS: new Set<string>(),
  
  // Suspicious patterns for attack detection
  SUSPICIOUS_PATTERNS: [
    /\.\./, // Directory traversal
    /<script/i, // XSS attempts
    /union.*select/i, // SQL injection
    /javascript:/i, // JavaScript injection
    /eval\(/i, // Code injection
    /document\.cookie/i, // Cookie manipulation
    /window\.location/i, // Location manipulation
    /alert\(/i, // Alert injection
    /onload=/i, // Event handler injection
    /onerror=/i, // Error handler injection
  ],
  
  // Allowed file types for uploads
  ALLOWED_FILE_TYPES: [
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
    'application/pdf',
    'text/plain',
    'application/json',
  ],
} as const;

/**
 * Security headers for all responses
 */
export const SECURITY_HEADERS = {
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'X-XSS-Protection': '1; mode=block',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://cdn.jsdelivr.net",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "img-src 'self' data: https: blob:",
    "font-src 'self' https://fonts.gstatic.com",
    "connect-src 'self' https: wss:",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; '),
} as const;

/**
 * CORS configuration for cross-origin requests
 */
export const CORS_CONFIG = {
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://yourdomain.com', 'https://www.yourdomain.com']
    : ['http://localhost:3000', 'http://localhost:3001'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: [
    'Content-Type',
    'Authorization',
    'X-Requested-With',
    'X-Request-ID',
    'X-User-ID',
    'X-User-Role',
  ],
  credentials: true,
  maxAge: 86400, // 24 hours
} as const;

/**
 * Extracts the client IP address from the request headers
 * @param request - The Next.js request object
 * @returns The client IP address
 */
export function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const realIP = request.headers.get('x-real-ip');
  const cfConnectingIP = request.headers.get('cf-connecting-ip');
  
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  
  if (realIP) {
    return realIP;
  }
  
  if (cfConnectingIP) {
    return cfConnectingIP;
  }
  
  return '127.0.0.1';
}

/**
 * Validates if the request size is within acceptable limits
 * @param request - The Next.js request object
 * @returns True if request size is valid, false otherwise
 */
export function validateRequestSize(request: NextRequest): boolean {
  const contentLength = request.headers.get('content-length');
  if (contentLength && parseInt(contentLength) > SECURITY_CONFIG.MAX_REQUEST_SIZE) {
    return false;
  }
  return true;
}

// Detect suspicious activity
export function detectSuspiciousActivity(request: NextRequest): {
  isSuspicious: boolean;
  reason?: string;
} {
  const userAgent = request.headers.get('user-agent') || '';
  const url = request.url;
  const referer = request.headers.get('referer') || '';
  
  // Check for suspicious patterns in URL
  for (const pattern of SECURITY_CONFIG.SUSPICIOUS_PATTERNS) {
    if (pattern.test(url)) {
      return { isSuspicious: true, reason: 'Suspicious URL pattern detected' };
    }
  }
  
  // Check User-Agent for suspicious patterns
  for (const pattern of SECURITY_CONFIG.SUSPICIOUS_PATTERNS) {
    if (pattern.test(userAgent)) {
      return { isSuspicious: true, reason: 'Suspicious User-Agent detected' };
    }
  }
  
  // Check for common attack headers (only in production)
  if (process.env.NODE_ENV === 'production') {
    const suspiciousHeaders = [
      'x-originating-ip',
      'x-remote-ip',
      'x-remote-addr',
    ];
    
    for (const header of suspiciousHeaders) {
      if (request.headers.get(header)) {
        return { isSuspicious: true, reason: `Suspicious header detected: ${header}` };
      }
    }
  }
  
  // Check for SQL injection patterns in query parameters
  const urlObj = new URL(url);
  const queryString = urlObj.search;
  const sqlPatterns = [
    /union.*select/i,
    /drop.*table/i,
    /insert.*into/i,
    /delete.*from/i,
    /update.*set/i,
    /or.*1=1/i,
    /and.*1=1/i,
  ];
  
  for (const pattern of sqlPatterns) {
    if (pattern.test(queryString)) {
      return { isSuspicious: true, reason: 'SQL injection attempt detected' };
    }
  }
  
  return { isSuspicious: false };
}

// Validate file upload
export function validateFileUpload(
  contentType: string,
  fileSize: number
): { valid: boolean; reason?: string } {
  // Check file type
  if (!SECURITY_CONFIG.ALLOWED_FILE_TYPES.includes(contentType as any)) {
    return { valid: false, reason: 'File type not allowed' };
  }
  
  // Check file size
  if (fileSize > SECURITY_CONFIG.MAX_FILE_SIZE) {
    return { valid: false, reason: 'File too large' };
  }
  
  return { valid: true };
}

// Create secure response with headers
export function createSecureResponse(
  body: any,
  status: number = 200,
  additionalHeaders: Record<string, string> = {}
): NextResponse {
  const response = NextResponse.json(body, { status });
  
  // Add security headers
  Object.entries(SECURITY_HEADERS).forEach(([key, value]) => {
    response.headers.set(key, value);
  });
  
  // Add additional headers
  Object.entries(additionalHeaders).forEach(([key, value]) => {
    response.headers.set(key, value);
  });
  
  return response;
}

// Create CORS response
export function createCORSResponse(
  body: any,
  status: number = 200,
  origin?: string
): NextResponse {
  const response = NextResponse.json(body, { status });
  
  // Add CORS headers
  const allowedOrigin = origin && CORS_CONFIG.origin.includes(origin) 
    ? origin 
    : CORS_CONFIG.origin[0];
    
  response.headers.set('Access-Control-Allow-Origin', allowedOrigin);
  response.headers.set('Access-Control-Allow-Methods', CORS_CONFIG.methods.join(', '));
  response.headers.set('Access-Control-Allow-Headers', CORS_CONFIG.allowedHeaders.join(', '));
  response.headers.set('Access-Control-Allow-Credentials', CORS_CONFIG.credentials.toString());
  response.headers.set('Access-Control-Max-Age', CORS_CONFIG.maxAge.toString());
  
  return response;
}

// Rate limiting middleware
export async function applyRateLimit(
  request: NextRequest,
  limiterType: keyof typeof rateLimiters
): Promise<{
  allowed: boolean;
  response?: NextResponse;
  headers?: Record<string, string>;
}> {
  const limiter = rateLimiters[limiterType];
  const result = await limiter.check(request);
  
  if (!result.allowed) {
    const headers = getRateLimitHeaders(result, limiter['config'].maxRequests);
    const response = NextResponse.json(
      { error: 'Too Many Requests', retryAfter: result.retryAfter },
      { status: 429, headers }
    );
    
    return { allowed: false, response, headers };
  }
  
  return { allowed: true, headers: getRateLimitHeaders(result, limiter['config'].maxRequests) };
}

// Block IP address
export function blockIP(ip: string, duration: number = 24 * 60 * 60 * 1000): void {
  SECURITY_CONFIG.BLOCKED_IPS.add(ip);
  
  // Auto-unblock after duration
  setTimeout(() => {
    SECURITY_CONFIG.BLOCKED_IPS.delete(ip);
  }, duration);
}

// Check if IP is blocked
export function isIPBlocked(ip: string): boolean {
  return SECURITY_CONFIG.BLOCKED_IPS.has(ip);
}

// Generate secure random string
export function generateSecureToken(length: number = 32): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  const randomArray = new Uint8Array(length);
  crypto.getRandomValues(randomArray);
  
  for (let i = 0; i < length; i++) {
    result += chars[randomArray[i] % chars.length];
  }
  
  return result;
}

// Sanitize input
export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, '') // Remove angle brackets
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .trim();
}

// Validate email format
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validate password strength
export function validatePassword(password: string): {
  valid: boolean;
  score: number;
  feedback: string[];
} {
  const feedback: string[] = [];
  let score = 0;
  
  if (password.length < 8) {
    feedback.push('Password must be at least 8 characters long');
  } else {
    score += 1;
  }
  
  if (!/[a-z]/.test(password)) {
    feedback.push('Password must contain at least one lowercase letter');
  } else {
    score += 1;
  }
  
  if (!/[A-Z]/.test(password)) {
    feedback.push('Password must contain at least one uppercase letter');
  } else {
    score += 1;
  }
  
  if (!/[0-9]/.test(password)) {
    feedback.push('Password must contain at least one number');
  } else {
    score += 1;
  }
  
  if (!/[^a-zA-Z0-9]/.test(password)) {
    feedback.push('Password must contain at least one special character');
  } else {
    score += 1;
  }
  
  return {
    valid: score >= 4,
    score,
    feedback,
  };
}
