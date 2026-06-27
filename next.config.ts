import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    optimizePackageImports: ['@chakra-ui/react'],
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cms.hhcj.org',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
