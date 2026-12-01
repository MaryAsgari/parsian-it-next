import type { NextConfig } from 'next';
import path from 'path';
import { fileURLToPath } from 'url';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const srcDir = path.join(projectRoot, 'src');

const nextConfig: NextConfig = {
  output: 'standalone',
  images: { unoptimized: true },
  trailingSlash: true,
  async redirects() {
    return [
      // Branch Locator moved from the web-design menu to the widgets menu.
      { source: '/:locale/web-design/branch-locator/', destination: '/:locale/plugins/branch-locator/', permanent: true },
      // static demos are folders with index.html; Next does not serve folder indexes
      { source: '/labs/hair-color/', destination: '/labs/hair-color/index.html', permanent: false },
      { source: '/labs/lip-studio/', destination: '/labs/lip-studio/index.html', permanent: false },
      { source: '/labs/coffee-slider/demo/', destination: '/labs/coffee-slider/demo/index.html', permanent: false },
      // Jewelry virtual try-on (3D rings, necklaces, bracelets) + short link
      { source: '/labs/jewelry-tryon/', destination: '/labs/jewelry-tryon/index.html', permanent: false },
      { source: '/tryon/', destination: '/labs/jewelry-tryon/index.html', permanent: false },
    ];
  },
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
