import { TRPCError } from '@trpc/server';
import { router, protectedProcedure, adminProcedure } from '../trpc';
import { 
  updateUserSchema, 
  getUserByIdSchema, 
  paginationSchema 
} from '../schemas';

export const usersRouter = router({
  // Get all users (admin only)
  getAll: adminProcedure
    .input(paginationSchema)
    .query(async ({ input, ctx }) => {
      const { page, limit } = input;
      const skip = (page - 1) * limit;

      const [users, total] = await Promise.all([
        ctx.prisma.user.findMany({
          skip,
          take: limit,
          include: {
            profile: true,
            organizations: {
              include: {
                organization: true,
              },
            },
          },
          orderBy: {
            createdAt: 'desc',
          },
        }),
        ctx.prisma.user.count(),
      ]);

      return {
        users,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      };
    }),

  // Get user by ID
  getById: protectedProcedure
    .input(getUserByIdSchema)
    .query(async ({ input, ctx }) => {
      const user = await ctx.prisma.user.findUnique({
        where: { id: input.id },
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
        throw new TRPCError({
          code: 'NOT_FOUND',
          message: 'User not found',
        });
      }

      // Users can only view their own profile unless they're admin
      const currentUserId = (ctx.user as any)?.id;
      const isAdmin = (ctx.user as any)?.role === 'ADMIN';
      
      if (user.id !== currentUserId && !isAdmin) {
        throw new TRPCError({
          code: 'FORBIDDEN',
          message: 'You can only view your own profile',
        });
      }

      return user;
    }),

  // Update user
  update: protectedProcedure
    .input(updateUserSchema)
    .mutation(async ({ input, ctx }) => {
      const { id, ...updateData } = input;
      
      // Users can only update their own profile unless they're admin
      const currentUserId = (ctx.user as any)?.id;
      const isAdmin = (ctx.user as any)?.role === 'ADMIN';
      
      if (id !== currentUserId && !isAdmin) {
        throw new TRPCError({
          code: 'FORBIDDEN',
          message: 'You can only update your own profile',
        });
      }

      const user = await ctx.prisma.user.update({
        where: { id },
        data: updateData,
        include: {
          profile: true,
          organizations: {
            include: {
              organization: true,
            },
          },
        },
      });

      return user;
    }),

  // Delete user (admin only)
  delete: adminProcedure
    .input(getUserByIdSchema)
    .mutation(async ({ input, ctx }) => {
      const user = await ctx.prisma.user.findUnique({
        where: { id: input.id },
      });

      if (!user) {
        throw new TRPCError({
          code: 'NOT_FOUND',
          message: 'User not found',
        });
      }

      // Prevent admin from deleting themselves
      const currentUserId = (ctx.user as any)?.id;
      if (user.id === currentUserId) {
        throw new TRPCError({
          code: 'BAD_REQUEST',
          message: 'You cannot delete your own account',
        });
      }

      await ctx.prisma.user.delete({
        where: { id: input.id },
      });

      return {
        success: true,
        message: 'User deleted successfully',
      };
    }),

  // Get current user profile
  getProfile: protectedProcedure
    .query(async ({ ctx }) => {
      const userId = (ctx.user as any)?.id;
      
      const user = await ctx.prisma.user.findUnique({
        where: { id: userId },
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
        throw new TRPCError({
          code: 'NOT_FOUND',
          message: 'User not found',
        });
      }

      return user;
    }),

  // Update current user profile
  updateProfile: protectedProcedure
    .input(updateUserSchema.omit({ id: true }))
    .mutation(async ({ input, ctx }) => {
      const userId = (ctx.user as any)?.id;
      
      const user = await ctx.prisma.user.update({
        where: { id: userId },
        data: input,
        include: {
          profile: true,
          organizations: {
            include: {
              organization: true,
            },
          },
        },
      });

      return user;
    }),
});
