import { withPayload } from '@payloadcms/next/withPayload';
import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  trailingSlash: false,
  // The site and the CMS have separate root layouts, so unknown addresses need a page of their own
  experimental: { globalNotFound: true },
  // Files the server reads by name, which the build cannot see for itself
  outputFileTracingIncludes: { '/share/[...path]': ['./src/assets/*'], '/blog': ['./src/scripts/pictures/*'] },
  images: { formats: ['image/avif', 'image/webp'], qualities: [60, 75, 85], minimumCacheTTL: 31536000 },
  async headers() {
    return [
      { source: '/film/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // This address only: other subdomains belong to the product, and browsers remember this for a year
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};
export default withPayload(config, { devBundleServerPackages: false });
