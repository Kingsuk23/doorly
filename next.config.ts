import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    /* config options here */
    cacheComponents: true,
    partialPrefetching: true,
    turbopack: {
        rules: {
            '*.css': {
                loaders: ['@tailwindcss/turbopack'],
                as: '*.css',
            },
        },
    },
    images: {
        formats: ['image/avif', 'image/webp'],
        qualities: [60, 75],
        remotePatterns: [
            { protocol: 'https', hostname: 'ik.imagekit.io' },
            { protocol: 'https', hostname: 'images.unsplash.com' },
            { protocol: 'https', hostname: 'plus.unsplash.com' },
            { protocol: 'https', hostname: 'images.pexels.com' },
        ],
    },
    experimental: {
        inlineCss: true,
        agentUpgrade: false,
    },
    agentRules: false,
};

export default nextConfig;
