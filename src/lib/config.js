// Environment configuration utility
export const config = {
  // Razorpay Configuration
  razorpay: {
    keyId: process.env.RAZORPAY_KEY_ID || '',
    keySecret: process.env.RAZORPAY_KEY_SECRET || '',
    isConfigured: !!(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET),
  },
  
  // Clerk Configuration
  clerk: {
    publishableKey: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || '',
    secretKey: process.env.CLERK_SECRET_KEY || '',
    isConfigured: !!(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY),
  },
  
  // Database Configuration
  database: {
    url: process.env.DATABASE_URL || '',
    isConfigured: !!process.env.DATABASE_URL,
  },
  
  // AI Services Configuration
  ai: {
    openaiApiKey: process.env.OPENAI_API_KEY || '',
    geminiApiKey: process.env.GEMINI_API_KEY || '',
    isOpenAIConfigured: !!process.env.OPENAI_API_KEY,
    isGeminiConfigured: !!process.env.GEMINI_API_KEY,
  },
  
  // Authorized emails
  auth: {
    authorizedEmails: process.env.NEXT_PUBLIC_AUTHORIZED_MAILS 
      ? process.env.NEXT_PUBLIC_AUTHORIZED_MAILS.split(',').map(email => email.toLowerCase().trim())
      : ['tejudherange2182@gmail.com', 'tejasdherange0099@gmail.com'],
  },
  
  // App Configuration
  app: {
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    isDevelopment: process.env.NODE_ENV === 'development',
    isProduction: process.env.NODE_ENV === 'production',
  },
};

// Validation helper
export const validateConfig = () => {
  const errors = [];
  
  if (!config.razorpay.isConfigured) {
    errors.push('Razorpay credentials (RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET) are not configured');
  }
  
  if (!config.clerk.isConfigured) {
    errors.push('Clerk credentials are not configured');
  }
  
  if (!config.database.isConfigured) {
    errors.push('Database URL is not configured');
  }
  
  if (!config.ai.isGeminiConfigured) {
    errors.push('Gemini API key is not configured');
  }
  
  return errors;
};

export default config;
