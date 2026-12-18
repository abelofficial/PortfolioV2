import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.datocms-assets.com',
        pathname: '**',
      },
    ],
  },
  // `/` has no page of its own: every route lives under `[locale]`, and a
  // page outside the root layout no longer builds (Next 16.5).
  async redirects() {
    return [{ source: '/', destination: '/en', permanent: false }];
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
};

export default nextConfig;
