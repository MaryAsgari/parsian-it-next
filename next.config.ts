import type { NextConfig } from 'next';
import type { Redirect } from 'next/dist/lib/load-custom-routes';
import path from 'path';
import { fileURLToPath } from 'url';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const srcDir = path.join(projectRoot, 'src');

const WWW = [{ type: 'host' as const, value: 'www.parsianitco.com' }];

const nextConfig: NextConfig = {
  output: 'standalone',
  images: { unoptimized: true },
  trailingSlash: true,
  // /llms.txt is built by src/app/llms-txt/route.ts (a folder named llms.txt clashes with the [locale] route).
  async rewrites() {
    return [{ source: '/llms.txt', destination: '/llms-txt' }];
  },
  async redirects(): Promise<Redirect[]> {
    return [
      // SEO: one host only. www.parsianitco.com/* -> parsianitco.com/* in a single 301, so Google stops indexing both.
      // Pages keep their trailing slash (no second redirect); files such as /logo.png do not get one.
      { source: '/', has: WWW, destination: 'https://parsianitco.com/', statusCode: 301 },
      { source: '/:path((?!.*\\.).+)', has: WWW, destination: 'https://parsianitco.com/:path/', statusCode: 301 },
      { source: '/:path*', has: WWW, destination: 'https://parsianitco.com/:path*', statusCode: 301 },
      // SEO: Persian is the fixed default locale, so / -> /fa/ is a permanent 301 in one hop.
      { source: '/', destination: '/fa/', statusCode: 301 },
      // No general checkout page exists: plugins are bought from the buttons in their own pricing section.
      { source: '/checkout/', destination: '/fa/plugins/shoppable-reels/#pricing', permanent: false },
      { source: '/:locale(fa|en|ar)/checkout/', destination: '/:locale/plugins/shoppable-reels/#pricing', permanent: false },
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
  // SEO: the static demos under /labs/ are embedded in the /{locale}/plugins/ pages. Keep the bare demo
  // files out of Google's index so the plugin pages (in en/ar/fa) are the ones that rank.
  async headers() {
    return [
      // only the demo pages (.html); images and og images under /labs/ stay indexable
      { source: '/labs/:path(.*\\.html)', headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }] },
      // same for the story-site demos under /showcase/, shown on the /{locale}/web-design/ page
      { source: '/showcase/:path(.*\\.html)', headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }] },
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
