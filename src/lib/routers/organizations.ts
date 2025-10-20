import { TRPCError } from '@trpc/server';
import { router, protectedProcedure, adminProcedure } from '../trpc';
import { 
  createOrganizationSchema,
  updateOrganizationSchema,
  getOrganizationByIdSchema,
  addMemberToOrganizationSchema,
  removeMemberFromOrganizationSchema,
  paginationSchema
} from '../schemas';

export const organizationsRouter = router({
  // Get all organizations
  getAll: protectedProcedure
    .input(paginationSchema)
    .query(async ({ input, ctx }) => {
      const { page, limit } = input;
      const skip = (page - 1) * limit;

      const [organizations, total] = await Promise.all([
        ctx.prisma.organization.findMany({
          skip,
          take: limit,
          include: {
            members: {
              include: {
                user: true,
              },
            },
          },
          orderBy: {
            createdAt: 'desc',
          },
        }),
        ctx.prisma.organization.count(),
      ]);

      return {
        organizations,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      };
    }),

  // Get organization by ID
  getById: protectedProcedure
    .input(getOrganizationByIdSchema)
    .query(async ({ input, ctx }) => {
      const organization = await ctx.prisma.organization.findUnique({
        where: { id: input.id },
        include: {
          members: {
            include: {
              user: true,
            },
          },
        },
      });

      if (!organization) {
        throw new TRPCError({
          code: 'NOT_FOUND',
          message: 'Organization not found',
        });
      }

      return organization;
    }),

  // Create organization
  create: protectedProcedure
    .input(createOrganizationSchema)
    .mutation(async ({ input, ctx }) => {
      const userId = (ctx.user as any)?.id;

      const organization = await ctx.prisma.organization.create({
        data: {
          ...input,
          members: {
            create: {
              userId,
              role: 'OWNER',
            },
          },
        },
        include: {
          members: {
            include: {
              user: true,
            },
          },
        },
      });

      return organization;
    }),

  // Update organization
  update: protectedProcedure
    .input(updateOrganizationSchema)
    .mutation(async ({ input, ctx }) => {
      const { id, ...updateData } = input;
      const userId = (ctx.user as any)?.id;

      // Check if user is a member of the organization
      const membership = await ctx.prisma.organizationMember.findFirst({
        where: {
          organizationId: id,
          userId,
        },
      });

      if (!membership) {
        throw new TRPCError({
          code: 'FORBIDDEN',
          message: 'You are not a member of this organization',
        });
      }

      // Only owners and admins can update organization
      if (!['OWNER', 'ADMIN'].includes(membership.role)) {
        throw new TRPCError({
          code: 'FORBIDDEN',
          message: 'You do not have permission to update this organization',
        });
      }

      const organization = await ctx.prisma.organization.update({
        where: { id },
        data: updateData,
        include: {
          members: {
            include: {
              user: true,
            },
          },
        },
      });

      return organization;
    }),

  // Delete organization
  delete: protectedProcedure
    .input(getOrganizationByIdSchema)
    .mutation(async ({ input, ctx }) => {
      const userId = (ctx.user as any)?.id;

      // Check if user is the owner of the organization
      const membership = await ctx.prisma.organizationMember.findFirst({
        where: {
          organizationId: input.id,
          userId,
          role: 'OWNER',
        },
      });

      if (!membership) {
        throw new TRPCError({
          code: 'FORBIDDEN',
          message: 'Only the owner can delete this organization',
        });
      }

      await ctx.prisma.organization.delete({
        where: { id: input.id },
      });

      return {
        success: true,
        message: 'Organization deleted successfully',
      };
    }),

  // Add member to organization
  addMember: protectedProcedure
    .input(addMemberToOrganizationSchema)
    .mutation(async ({ input, ctx }) => {
      const { organizationId, userId, role } = input;
      const currentUserId = (ctx.user as any)?.id;

      // Check if current user is admin or owner of the organization
      const membership = await ctx.prisma.organizationMember.findFirst({
        where: {
          organizationId,
          userId: currentUserId,
        },
      });

      if (!membership || !['OWNER', 'ADMIN'].includes(membership.role)) {
        throw new TRPCError({
          code: 'FORBIDDEN',
          message: 'You do not have permission to add members to this organization',
        });
      }

      // Check if user exists
      const user = await ctx.prisma.user.findUnique({
        where: { id: userId },
      });

      if (!user) {
        throw new TRPCError({
          code: 'NOT_FOUND',
          message: 'User not found',
        });
      }

      // Check if user is already a member
      const existingMembership = await ctx.prisma.organizationMember.findFirst({
        where: {
          organizationId,
          userId,
        },
      });

      if (existingMembership) {
        throw new TRPCError({
          code: 'CONFLICT',
          message: 'User is already a member of this organization',
        });
      }

      const newMembership = await ctx.prisma.organizationMember.create({
        data: {
          organizationId,
          userId,
          role,
        },
        include: {
          user: true,
          organization: true,
        },
      });

      return newMembership;
    }),

  // Remove member from organization
  removeMember: protectedProcedure
    .input(removeMemberFromOrganizationSchema)
    .mutation(async ({ input, ctx }) => {
      const { organizationId, userId } = input;
      const currentUserId = (ctx.user as any)?.id;

      // Check if current user is admin or owner of the organization
      const membership = await ctx.prisma.organizationMember.findFirst({
        where: {
          organizationId,
          userId: currentUserId,
        },
      });

      if (!membership || !['OWNER', 'ADMIN'].includes(membership.role)) {
        throw new TRPCError({
          code: 'FORBIDDEN',
          message: 'You do not have permission to remove members from this organization',
        });
      }

      // Prevent removing the owner
      const targetMembership = await ctx.prisma.organizationMember.findFirst({
        where: {
          organizationId,
          userId,
        },
      });

      if (targetMembership?.role === 'OWNER') {
        throw new TRPCError({
          code: 'BAD_REQUEST',
          message: 'Cannot remove the owner from the organization',
        });
      }

      await ctx.prisma.organizationMember.deleteMany({
        where: {
          organizationId,
          userId,
        },
      });

      return {
        success: true,
        message: 'Member removed successfully',
      };
    }),

  // Get user's organizations
  getMyOrganizations: protectedProcedure
    .query(async ({ ctx }) => {
      const userId = (ctx.user as any)?.id;

      const memberships = await ctx.prisma.organizationMember.findMany({
        where: { userId },
        include: {
          organization: {
            include: {
              members: {
                include: {
                  user: true,
                },
              },
            },
          },
        },
      });

      return memberships.map(membership => ({
        ...membership.organization,
        userRole: membership.role,
      }));
    }),
});
