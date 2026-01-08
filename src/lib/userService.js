import prisma from './prisma.js';

export class UserService {
  // Create or get user by Clerk ID
  static async upsertUser(clerkUserId, email = null, metadata = {}) {
    try {
      const user = await prisma.user.upsert({
        where: { clerkUserId },
        update: {
          email: email || undefined,
          lastLoginAt: new Date(),
          updatedAt: new Date(),
        },
        create: {
          clerkUserId,
          email,
          credits: 2, // Starting credits for new users
          role: 'USER', // Default role
          isActive: true,
          lastLoginAt: new Date(),
          metadata,
        },
        include: {
          subscription: true,
        },
      });
      return user;
    } catch (error) {
      console.error('Error upserting user:', error);
      throw error;
    }
  }

  // Get user by Clerk ID (excludes soft-deleted users)
  static async getUserByClerkId(clerkUserId, includeDeleted = false) {
    try {
      const user = await prisma.user.findUnique({
        where: { 
          clerkUserId,
          ...(includeDeleted ? {} : { deletedAt: null }),
        },
        include: {
          subscription: true,
          usages: {
            orderBy: { createdAt: 'desc' },
            take: 10, // Last 10 usage logs
          },
        },
      });
      return user;
    } catch (error) {
      console.error('Error getting user:', error);
      throw error;
    }
  }

  // Update user credits
  static async updateUserCredits(clerkUserId, creditsChange) {
    try {
      const user = await prisma.user.update({
        where: { clerkUserId },
        data: {
          credits: {
            increment: creditsChange,
          },
        },
      });
      return user;
    } catch (error) {
      console.error('Error updating user credits:', error);
      throw error;
    }
  }

  // Log usage
  static async logUsage(clerkUserId, imageId, inputCount, creditsUsed) {
    try {
      // First find the user to get the internal ID
      const user = await prisma.user.findUnique({
        where: { clerkUserId },
        select: { id: true }
      });

      if (!user) {
        throw new Error('User not found');
      }

      const usage = await prisma.usageLog.create({
        data: {
          user: { connect: { id: user.id } },
          imageId,
          inputCount,
          creditsUsed,
        },
      });
      return usage;
    } catch (error) {
      console.error('Error logging usage:', error);
      throw error;
    }
  }

  // Get user usage stats with enhanced analytics
  static async getUserUsageStats(clerkUserId, days = 30) {
    try {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days);

      // Get user first
      const user = await prisma.user.findUnique({
        where: { clerkUserId },
        select: { id: true }
      });

      if (!user) {
        throw new Error('User not found');
      }

      // Basic aggregation
      const stats = await prisma.usageLog.aggregate({
        where: {
          userId: user.id,
          createdAt: { gte: startDate },
        },
        _sum: {
          creditsUsed: true,
          inputCount: true,
        },
        _count: {
          id: true,
        },
      });

      // Daily stats for chart - using Prisma ORM approach
      const allUsageLogs = await prisma.usageLog.findMany({
        where: {
          userId: user.id,
          createdAt: { gte: startDate },
        },
        select: {
          creditsUsed: true,
          inputCount: true,
          createdAt: true,
        },
        orderBy: { createdAt: 'asc' },
      });

      // Group by date manually
      const dailyStatsMap = new Map();
      allUsageLogs.forEach(log => {
        const date = log.createdAt.toISOString().split('T')[0];
        if (!dailyStatsMap.has(date)) {
          dailyStatsMap.set(date, {
            date,
            creditsUsed: 0,
            inputCount: 0,
            sessionCount: 0,
          });
        }
        const dayStats = dailyStatsMap.get(date);
        dayStats.creditsUsed += log.creditsUsed;
        dayStats.inputCount += log.inputCount;
        dayStats.sessionCount += 1;
      });

      const dailyStats = Array.from(dailyStatsMap.values()).sort((a, b) => 
        new Date(a.date) - new Date(b.date)
      );

      // Recent usage logs
      const recentUsage = await prisma.usageLog.findMany({
        where: {
          userId: user.id,
          createdAt: { gte: startDate },
        },
        orderBy: { createdAt: 'desc' },
        take: 10,
        select: {
          id: true,
          creditsUsed: true,
          inputCount: true,
          createdAt: true,
        },
      });

      // Calculate metrics
      const totalCreditsUsed = stats._sum.creditsUsed || 0;
      const totalGenerated = stats._sum.inputCount || 0; // inputCount = number of thumbnails generated
      const averagePerDay = days > 0 ? totalCreditsUsed / days : 0;
      const totalSpent = totalCreditsUsed; // 1 credit = 1 ₹

      return {
        totalCreditsUsed,
        totalGenerated,
        averagePerDay,
        totalSpent,
        dailyStats,
        recentUsage,
        sessionsCount: stats._count.id || 0,
      };
    } catch (error) {
      console.error('Error getting usage stats:', error);
      throw error;
    }
  }

  // Create subscription
  static async createSubscription(clerkUserId, plan, creditsPerMonth) {
    try {
      // First find the user to get the internal ID
      const user = await prisma.user.findUnique({
        where: { clerkUserId },
        select: { id: true }
      });

      if (!user) {
        throw new Error('User not found');
      }

      const subscription = await prisma.subscription.create({
        data: {
          user: { connect: { id: user.id } },
          plan,
          status: 'active',
          creditsPerMonth,
          renewAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
        },
      });
      return subscription;
    } catch (error) {
      console.error('Error creating subscription:', error);
      throw error;
    }
  }

  // Update subscription
  static async updateSubscription(clerkUserId, updates) {
    try {
      // First find the user to get the internal ID
      const user = await prisma.user.findUnique({
        where: { clerkUserId },
        select: { id: true }
      });

      if (!user) {
        throw new Error('User not found');
      }

      const subscription = await prisma.subscription.update({
        where: { userId: user.id },
        data: updates,
      });
      return subscription;
    } catch (error) {
      console.error('Error updating subscription:', error);
      throw error;
    }
  }

  // ============================================================================
  // NEW METHODS FOR RBAC AND ROLE MANAGEMENT
  // ============================================================================

  // Get user by role (excludes soft-deleted users)
  static async getUsersByRole(role) {
    try {
      const users = await prisma.user.findMany({
        where: {
          role,
          deletedAt: null,
          isActive: true,
        },
        include: {
          subscription: true,
        },
      });
      return users;
    } catch (error) {
      console.error('Error getting users by role:', error);
      throw error;
    }
  }

  // Update user role (admin action)
  static async updateUserRole(clerkUserId, newRole) {
    try {
      const validRoles = ['USER', 'ADMIN', 'MODERATOR'];
      if (!validRoles.includes(newRole)) {
        throw new Error(`Invalid role. Must be one of: ${validRoles.join(', ')}`);
      }

      const user = await prisma.user.update({
        where: { clerkUserId },
        data: { role: newRole },
      });
      return user;
    } catch (error) {
      console.error('Error updating user role:', error);
      throw error;
    }
  }

  // Soft delete user (GDPR compliance)
  static async softDeleteUser(clerkUserId) {
    try {
      const user = await prisma.user.update({
        where: { clerkUserId },
        data: {
          deletedAt: new Date(),
          isActive: false,
        },
      });
      return user;
    } catch (error) {
      console.error('Error soft deleting user:', error);
      throw error;
    }
  }

  // Update user metadata
  static async updateUserMetadata(clerkUserId, metadata) {
    try {
      const user = await prisma.user.update({
        where: { clerkUserId },
        data: { metadata },
      });
      return user;
    } catch (error) {
      console.error('Error updating user metadata:', error);
      throw error;
    }
  }

  // ============================================================================
  // ATOMIC CREDIT DEDUCTION (Fixes Race Condition Bug #1)
  // ============================================================================

  /**
   * Atomically deduct credits from user account
   * This method prevents race conditions by using Prisma's atomic operations
   * 
   * @param {string} clerkUserId - Clerk user ID
   * @param {number} creditsToDeduct - Amount of credits to deduct
   * @returns {Promise<{success: boolean, newBalance: number, error?: string}>}
   */
  static async deductCreditsAtomic(clerkUserId, creditsToDeduct) {
    try {
      // First get user's internal ID and current credits
      const user = await prisma.user.findUnique({
        where: { clerkUserId },
        select: { id: true, credits: true },
      });

      if (!user) {
        return { success: false, error: 'User not found' };
      }

      // Check if user has enough credits
      if (user.credits < creditsToDeduct) {
        return {
          success: false,
          error: 'Insufficient credits',
          currentBalance: user.credits,
          required: creditsToDeduct,
        };
      }

      // Atomic update with optimistic locking
      // This will fail if another request modifies credits simultaneously
      const updatedUser = await prisma.user.updateMany({
        where: {
          clerkUserId,
          credits: { gte: creditsToDeduct }, // Only update if credits still sufficient
        },
        data: {
          credits: { decrement: creditsToDeduct },
        },
      });

      // Check if update was successful
      if (updatedUser.count === 0) {
        // Another request modified the credits, retry or fail
        return { success: false, error: 'Credit deduction failed - concurrent modification' };
      }

      // Get updated balance
      const finalUser = await prisma.user.findUnique({
        where: { clerkUserId },
        select: { credits: true },
      });

      return {
        success: true,
        newBalance: finalUser.credits,
      };
    } catch (error) {
      console.error('Error deducting credits:', error);
      return { success: false, error: error.message };
    }
  }
}

export default UserService;
