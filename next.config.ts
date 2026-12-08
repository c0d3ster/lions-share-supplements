import type { NextConfig } from 'next'

import withBundleAnalyzer from '@next/bundle-analyzer'

// Define the base Next.js configuration
const baseConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // type-graphql + reflect-metadata break when bundled/minified (invalid GraphQL names like "$").
  serverExternalPackages: [
    '@apollo/server',
    '@as-integrations/next',
    'graphql',
    'graphql-scalars',
    'graphql-query-complexity',
    'reflect-metadata',
    'type-graphql',
  ],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.clerk.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.clerk.dev',
        port: '',
        pathname: '/**',
      },
    ],
  },
}

// Conditionally enable bundle analysis
let configWithPlugins = baseConfig
if (process.env.ANALYZE === 'true') {
  configWithPlugins = withBundleAnalyzer()(baseConfig)
}

const nextConfig = configWithPlugins
export default nextConfig
