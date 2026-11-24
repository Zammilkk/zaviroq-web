import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from "next";
import { OLD_TO_NEW } from './data/redirects';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  // Config options here
  allowedDevOrigins: ['10.189.219.18', 'cold-moose-shine.loca.lt', '10.166.244.18'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'xsoycjalskziznvzpddh.supabase.co',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '**.supabase.co',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.simpleicons.org',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'img.icons8.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    const existingRedirects = [
      {
        source: '/:path*',
        has: [
          {
            type: 'host' as const,
            value: 'zaviroq.com',
          },
        ],
        destination: 'https://www.zaviroq.com/:path*',
        permanent: true,
      },
    ];

    const mappedRedirects = Object.entries(OLD_TO_NEW).flatMap(([from, to]) =>
      ['', '/en', '/ar'].map((prefix) => ({
        source: prefix + from,
        destination: to,
        permanent: true,
      }))
    );

    return [...existingRedirects, ...mappedRedirects];
  },
};

export default withNextIntl(nextConfig);
