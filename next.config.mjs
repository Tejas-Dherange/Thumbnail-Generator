/** @type {import('next').NextConfig} */
const nextConfig = {
  // Updated configuration for Next.js 15
  serverExternalPackages: ['sharp'],
  
  // Ensure sharp can be properly bundled
  webpack: (config, { isServer }) => {
    if (isServer) {
      // Mark sharp as external to prevent bundling issues
      config.externals.push('sharp');
    }
    return config;
  },
};

export default nextConfig;
