import prisma from './prisma.js';

export class UserService {
  // Create or get user by Clerk ID
  static async upsertUser(clerkUserId, email = null) {
    try {
      const user = await prisma.user.upsert({
        where: { clerkUserId },
        update: {
          email: email || undefined,
          updatedAt: new Date(),
        },
        create: {
          clerkUserId,
          email,
          credits: 2, // Starting credits for new users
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

  // Get user by Clerk ID
  static async getUserByClerkId(clerkUserId) {
    try {
      const user = await prisma.user.findUnique({
        where: { clerkUserId },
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
}

export default UserService;
