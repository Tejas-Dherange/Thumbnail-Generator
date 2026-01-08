/** @type {import('next').NextConfig} */
const nextConfig = {
  // Updated configuration for Next.js 15 with @napi-rs/image
   serverExternalPackages: ['@napi-rs/image'],
  
  // Ensure @napi-rs/image can be properly bundled
  webpack: (config, { isServer }) => {
    if (isServer) {
      // Mark @napi-rs/image as external to prevent bundling issues
      config.externals.push({
        '@napi-rs/image': '@napi-rs/image'
      });
    }
    return config;
  },
};

export default nextConfig;
