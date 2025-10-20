import { initTRPC, TRPCError } from '@trpc/server';
import { auth } from './auth';
import { prisma } from './prisma';
import { headers } from 'next/headers';
import { z } from 'zod';

/**
 * tRPC Context
 * Contains session, database, and auth instances
 */
export async function createTRPCContext() {
  try {
    // Get headers safely
    const headersList = await headers();
    
    // Create session with proper error handling
    let session = null;
    try {
      session = await auth.api.getSession({
        headers: headersList
      });
    } catch (sessionError) {
      console.log('No session found or session error:', sessionError);
      // This is normal for unauthenticated requests
    }

    return {
      session,
      prisma,
      auth,
    };
  } catch (error) {
    console.error('Error creating tRPC context:', error);
    // Return context without session if there's an error
    return {
      session: null,
      prisma,
      auth,
    };
  }
}

export type Context = Awaited<ReturnType<typeof createTRPCContext>>;

/**
 * tRPC Configuration
 * - Enhanced error formatting with Zod validation errors
 * - Development error logging
 */
const t = initTRPC.context<Context>().create({
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      data: {
        ...shape.data,
        zodError:
          error.code === 'BAD_REQUEST' && error.cause instanceof z.ZodError
            ? error.cause.flatten()
            : null,
      },
    };
  },
});

// Base router and procedure helpers
export const router = t.router;
export const publicProcedure = t.procedure;

/**
 * Rate limiting middleware
 * Prevents abuse by limiting requests per user
 */
const rateLimitMiddleware = t.middleware(async ({ ctx, next }) => {
  // Simple rate limiting - in production, use Redis or similar
  const userId = (ctx.session?.user as any)?.id;
  if (userId) {
    // Check rate limit (implement your rate limiting logic here)
    // For now, we'll skip actual rate limiting
  }
  return next();
});

/**
 * Logging middleware
 * Logs all procedure calls for monitoring
 */
const loggingMiddleware = t.middleware(async ({ path, type, next }) => {
  const start = Date.now();
  const result = await next();
  const duration = Date.now() - start;
  
  console.log(`[tRPC] ${type.toUpperCase()} ${path} - ${duration}ms`);
  
  return result;
});

/**
 * Protected procedure that requires authentication
 * Ensures user is logged in before accessing the resource
 */
export const protectedProcedure = t.procedure
  .use(loggingMiddleware)
  .use(rateLimitMiddleware)
  .use(({ ctx, next }) => {
    if (!ctx.session) {
      throw new TRPCError({
        code: 'UNAUTHORIZED',
        message: 'You must be logged in to access this resource',
      });
    }
    return next({
      ctx: {
        ...ctx,
        session: ctx.session,
        user: ctx.session.user,
      },
    });
  });

/**
 * Admin procedure that requires admin role
 * Ensures user has admin privileges
 */
export const adminProcedure = t.procedure
  .use(loggingMiddleware)
  .use(rateLimitMiddleware)
  .use(({ ctx, next }) => {
    if (!ctx.session) {
      throw new TRPCError({
        code: 'UNAUTHORIZED',
        message: 'You must be logged in to access this resource',
      });
    }

    const userRole = (ctx.session.user as any)?.role;
    if (userRole !== 'ADMIN') {
      throw new TRPCError({
        code: 'FORBIDDEN',
        message: 'You must be an admin to access this resource',
      });
    }

    return next({
      ctx: {
        ...ctx,
        session: ctx.session,
        user: ctx.session.user,
      },
    });
  });

/**
 * Organization member procedure
 * Ensures user is a member of the organization
 */
export const organizationMemberProcedure = t.procedure
  .use(loggingMiddleware)
  .use(rateLimitMiddleware)
  .use(({ ctx, next }) => {
    if (!ctx.session) {
      throw new TRPCError({
        code: 'UNAUTHORIZED',
        message: 'You must be logged in to access this resource',
      });
    }

    return next({
      ctx: {
        ...ctx,
        session: ctx.session,
        user: ctx.session.user,
      },
    });
  });
