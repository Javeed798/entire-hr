import { prisma } from './prisma';
import { Prisma } from '@prisma/client';

/**
 * Database Utility Functions
 * 
 * This file contains optimized database queries and utilities
 * for common operations across the application.
 */

// ============================================================================
// USER QUERIES
// ============================================================================

/**
 * Get user with profile information
 */
export async function getUserWithProfile(userId: string) {
  return prisma.user.findUnique({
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
}

/**
 * Get users with pagination and filtering
 */
export async function getUsersWithPagination({
  page = 1,
  limit = 10,
  search,
  role,
  isActive,
}: {
  page?: number;
  limit?: number;
  search?: string;
  role?: string;
  isActive?: boolean;
} = {}) {
  const skip = (page - 1) * limit;
  
  const where: Prisma.UserWhereInput = {};
  
  if (search) {
    where.OR = [
      { name: { contains: search, mode: 'insensitive' } },
      { email: { contains: search, mode: 'insensitive' } },
      { firstName: { contains: search, mode: 'insensitive' } },
      { lastName: { contains: search, mode: 'insensitive' } },
    ];
  }
  
  if (role) {
    where.role = role as any;
  }
  
  if (typeof isActive === 'boolean') {
    where.isActive = isActive;
  }

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        profile: true,
        organizations: {
          include: {
            organization: true,
          },
        },
      },
    }),
    prisma.user.count({ where }),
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
}

// ============================================================================
// ORGANIZATION QUERIES
// ============================================================================

/**
 * Get organization with members
 */
export async function getOrganizationWithMembers(organizationId: string) {
  return prisma.organization.findUnique({
    where: { id: organizationId },
    include: {
      members: {
        include: {
          user: {
            include: {
              profile: true,
            },
          },
        },
        orderBy: { joinedAt: 'asc' },
      },
    },
  });
}

/**
 * Get organizations with pagination and filtering
 */
export async function getOrganizationsWithPagination({
  page = 1,
  limit = 10,
  search,
}: {
  page?: number;
  limit?: number;
  search?: string;
} = {}) {
  const skip = (page - 1) * limit;
  
  const where: Prisma.OrganizationWhereInput = {};
  
  if (search) {
    where.OR = [
      { name: { contains: search, mode: 'insensitive' } },
      { description: { contains: search, mode: 'insensitive' } },
    ];
  }

  const [organizations, total] = await Promise.all([
    prisma.organization.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        members: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                profile: true,
              },
            },
          },
        },
      },
    }),
    prisma.organization.count({ where }),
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
}

/**
 * Check if user is member of organization
 */
export async function isUserMemberOfOrganization(
  userId: string,
  organizationId: string
) {
  const membership = await prisma.organizationMember.findUnique({
    where: {
      userId_organizationId: {
        userId,
        organizationId,
      },
    },
  });
  
  return !!membership;
}

/**
 * Get user's organizations
 */
export async function getUserOrganizations(userId: string) {
  return prisma.organizationMember.findMany({
    where: { userId },
    include: {
      organization: true,
    },
    orderBy: { joinedAt: 'desc' },
  });
}

// ============================================================================
// AUDIT QUERIES
// ============================================================================

/**
 * Get user activity logs (if you implement audit logging)
 */
export async function getUserActivity(userId: string, limit = 50) {
  // This would require an audit log table
  // For now, we'll return session information
  return prisma.session.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    take: limit,
  });
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Soft delete user (mark as inactive)
 */
export async function softDeleteUser(userId: string) {
  return prisma.user.update({
    where: { id: userId },
    data: {
      isActive: false,
      updatedAt: new Date(),
    },
  });
}

/**
 * Restore user (mark as active)
 */
export async function restoreUser(userId: string) {
  return prisma.user.update({
    where: { id: userId },
    data: {
      isActive: true,
      updatedAt: new Date(),
    },
  });
}

/**
 * Update user last login
 */
export async function updateUserLastLogin(userId: string) {
  return prisma.user.update({
    where: { id: userId },
    data: {
      lastLoginAt: new Date(),
    },
  });
}

/**
 * Get database statistics
 */
export async function getDatabaseStats() {
  const [
    totalUsers,
    activeUsers,
    totalOrganizations,
    totalSessions,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { isActive: true } }),
    prisma.organization.count(),
    prisma.session.count(),
  ]);

  return {
    totalUsers,
    activeUsers,
    inactiveUsers: totalUsers - activeUsers,
    totalOrganizations,
    totalSessions,
  };
}
