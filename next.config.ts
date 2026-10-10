import type { NextConfig } from 'next';
import path from 'path';
import { fileURLToPath } from 'url';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const srcDir = path.join(projectRoot, 'src');

const nextConfig: NextConfig = {
  output: 'standalone',
  images: { unoptimized: true },
  trailingSlash: true,
  experimental: {
    serverActions: {
      // Avatar uploads allow up to 2MB; multipart adds overhead beyond raw file size.
      bodySizeLimit: '3mb',
    },
  },
  outputFileTracingIncludes: {
    '/*': [
      './node_modules/.prisma/client/**/*',
      './node_modules/@prisma/client/**/*',
    ],
  },
  turbopack: {
    root: projectRoot,
    resolveAlias: {
      '@': srcDir,
    },
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': srcDir,
    };
    return config;
  },
};

export default nextConfig;
