// Simple subscription utility functions for client-side plan validation
// In a real application, these checks should also be enforced on the server side

export const PLAN_LIMITS = {
  free: {
    thumbnailsPerMonth: 15,
    maxVariants: 4,
    formats: ['youtube', 'shorts'], // Both formats
    watermark: false,
    cloudStorage: true,
    bulkGeneration: true,
  },
  pro: {
    thumbnailsPerMonth: 100,
    maxVariants: 10,
    formats: ['youtube', 'shorts'], // Both 16:9 and 9:16
    watermark: false,
    cloudStorage: true,
    bulkGeneration: true,
  },
  premium: {
    thumbnailsPerMonth: -1, // Unlimited
    maxVariants: -1, // Unlimited
    formats: ['youtube', 'shorts'], // Both formats
    watermark: false,
    cloudStorage: true,
    bulkGeneration: true,
  },
};

export const checkPlanLimits = (plan, action, current = {}) => {
  const limits = PLAN_LIMITS[plan] || PLAN_LIMITS.free;
  
  switch (action) {
    case 'generate_thumbnail':
      if (limits.thumbnailsPerMonth !== -1 && current.thumbnailsGenerated >= limits.thumbnailsPerMonth) {
        return {
          allowed: false,
          message: `You've reached your monthly limit of ${limits.thumbnailsPerMonth} thumbnails. Upgrade to generate more.`,
          upgradeRequired: true,
        };
      }
      return { allowed: true };
      
    case 'variant_count':
      if (limits.maxVariants !== -1 && current.variantCount > limits.maxVariants) {
        return {
          allowed: false,
          message: `Your plan allows up to ${limits.maxVariants} variants. Upgrade for unlimited variants.`,
          upgradeRequired: true,
        };
      }
      return { allowed: true };
      
    case 'format_shorts':
      if (!limits.formats.includes('shorts')) {
        return {
          allowed: false,
          message: 'Shorts format (9:16) is only available in Pro and Premium plans.',
          upgradeRequired: true,
        };
      }
      return { allowed: true };
      
    case 'save_thumbnail':
      if (!limits.cloudStorage) {
        return {
          allowed: false,
          message: 'Cloud storage is only available in Pro and Premium plans.',
          upgradeRequired: true,
        };
      }
      return { allowed: true };
      
    case 'bulk_generation':
      if (!limits.bulkGeneration) {
        return {
          allowed: false,
          message: 'Bulk generation is only available in Pro and Premium plans.',
          upgradeRequired: true,
        };
      }
      return { allowed: true };
      
    default:
      return { allowed: true };
  }
};

export const getPlanDisplayName = (plan) => {
  const names = {
    free: 'Free',
    pro: 'Pro',
    premium: 'Premium',
  };
  return names[plan] || 'Free';
};

export const getPlanColor = (plan) => {
  const colors = {
    free: 'text-gray-400',
    pro: 'text-purple-400',
    premium: 'text-yellow-400',
  };
  return colors[plan] || 'text-gray-400';
};

export const shouldShowUpgradePrompt = (plan) => {
  return plan === 'free';
};

// Mock function to get user's current usage
// In a real app, this would come from your database
export const getCurrentUsage = async (userId) => {
  // This is mock data - replace with actual API call
  return {
    thumbnailsGenerated: 2,
    storageUsed: 0,
    variantsGenerated: 4,
    lastResetDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString(),
  };
};
