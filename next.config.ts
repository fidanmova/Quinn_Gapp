import type { NextConfig } from 'next';
import { sanity } from 'next-sanity/live/cache-life';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Sanity Live revalidates cached content on publish, so the default
  // `'use cache'` lifetime can be long (see src/sanity/lib/live.ts).
  cacheLife: {
    default: sanity,
  },
  // There is no contact page: old /contact links land on the footer Contact block.
  async redirects() {
    return [{ source: '/contact', destination: '/#contact', permanent: false }];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io', pathname: '/images/**' }],
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
