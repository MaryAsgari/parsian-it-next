/**
 * Build a flat upload folder for cPanel shared hosting.
 *
 * Usage (after local build):
 *   npm run build:cpanel
 *
 * Upload contents of `cpanel-deploy/` to your cPanel Node app root,
 * then Run NPM Install and Restart the app.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const standaloneDir = path.join(root, '.next', 'standalone');
const outDir = path.join(root, 'cpanel-deploy');

const APP_JS = `'use strict';

/**
 * cPanel startup file — production only. Do NOT run npm run dev on the server.
 */
process.env.NODE_ENV = 'production';
process.env.HOSTNAME = '0.0.0.0';

process.on('uncaughtException', (err) => {
  console.error('[parsian-it] Uncaught exception:', err);
  process.exit(1);
});

process.on('unhandledRejection', (err) => {
  console.error('[parsian-it] Unhandled rejection:', err);
  process.exit(1);
});

const fs = require('fs');
const path = require('path');

const required = ['server.js', '.next', 'public', path.join('node_modules', 'next')];
for (const item of required) {
  if (!fs.existsSync(path.join(__dirname, item))) {
    console.error('[parsian-it] Missing required path:', item);
    console.error('Upload the FULL cpanel-deploy folder (node_modules + public + .next).');
    process.exit(1);
  }
}

if (!process.env.PORT) {
  console.warn('[parsian-it] PORT not set by cPanel — using fallback 3000');
}

console.log('[parsian-it] Starting… Node', process.version, 'PORT=', process.env.PORT || '(unset)');
try {
  require('./server.js');
} catch (err) {
  if (err && err.code === 'MODULE_NOT_FOUND') {
    console.error('[parsian-it] Module not found:', err.message);
    console.error('Fix: re-upload the FULL cpanel-deploy/ folder (including node_modules/).');
    console.error('If you ran npm install on the server, rebuild locally and upload again.');
  }
  throw err;
}
`;

function buildCpanelPackageJson() {
  const standalonePkgPath = path.join(standaloneDir, 'package.json');
  const pkg = JSON.parse(fs.readFileSync(standalonePkgPath, 'utf8'));
  const dependencies = { ...(pkg.dependencies || {}) };
  dependencies.prisma = dependencies['@prisma/client']?.match(/^[\d.]+/)?.[0] ?? '6.19.2';
  return {
    name: pkg.name || 'parsian-next',
    version: pkg.version || '0.1.0',
    private: true,
    engines: pkg.engines || { node: '>=20.9.0' },
    scripts: {
      start: 'node app.js',
      'prisma:generate': 'prisma generate',
    },
    dependencies,
  };
}

function rmDir(dir) {
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 });
  }
}

function copyDir(src, dest) {
  fs.cpSync(src, dest, { recursive: true });
}

if (!fs.existsSync(path.join(standaloneDir, 'server.js'))) {
  console.error('Missing .next/standalone/server.js — run: npm run build');
  process.exit(1);
}

console.log('Preparing cPanel deploy bundle…');
rmDir(outDir);
fs.mkdirSync(outDir, { recursive: true });

copyDir(standaloneDir, outDir);

// Standalone build may omit assets added after `next build` — always sync full public/
copyDir(path.join(root, 'public'), path.join(outDir, 'public'));

copyDir(path.join(root, 'prisma'), path.join(outDir, 'prisma'));

const setupPrisma = `#!/bin/bash
set -e
cd "$(dirname "$0")"
echo "=== Parsian IT: Prisma fix for Linux server ==="
if [ ! -f prisma/schema.prisma ]; then
  echo "ERROR: prisma/schema.prisma not found. Upload the prisma/ folder first."
  exit 1
fi
echo "Generating Prisma client..."
npx --yes prisma@6.19.2 generate
echo ""
echo "Linux binaries:"
ls -la node_modules/.prisma/client/libquery_engine*.so* 2>/dev/null || echo "WARNING: no .so binary found"
echo ""
echo "Done. Now run: pm2 restart all   (or Restart in cPanel)"
`;
fs.writeFileSync(path.join(outDir, 'setup-prisma.sh'), setupPrisma, { mode: 0o755 });

const setupDb = `#!/bin/bash
set -e
cd "$(dirname "$0")"
if [ -z "$DATABASE_URL" ]; then
  echo "ERROR: DATABASE_URL is not set."
  echo "Export it first, e.g.:"
  echo '  export DATABASE_URL="mongodb://USER:PASS@127.0.0.1:27017/parsian4_reviews?authSource=parsian4_reviews"'
  exit 1
fi
echo "=== Parsian IT: MongoDB setup ==="
npx --yes prisma@6.19.2 generate
npx --yes prisma@6.19.2 db push
node -e "
const { PrismaClient } = require('@prisma/client');
const p = new PrismaClient();
p.reviewRequest.count()
  .then((n) => console.log('OK — MongoDB connected, documents:', n))
  .catch((e) => { console.error('FAIL:', e.message); process.exit(1); })
  .finally(() => p.\\\$disconnect());
"
echo "Done. Restart Node app in cPanel."
`;
fs.writeFileSync(path.join(outDir, 'setup-db.sh'), setupDb, { mode: 0o755 });

fs.writeFileSync(path.join(outDir, 'app.js'), APP_JS);
fs.writeFileSync(path.join(outDir, 'package.json'), `${JSON.stringify(buildCpanelPackageJson(), null, 2)}\n`);

if (fs.existsSync(path.join(root, '.env.example'))) {
  fs.copyFileSync(path.join(root, '.env.example'), path.join(outDir, '.env.example'));
}

const readme = `# Parsian IT — cPanel deploy bundle

This folder is ready to upload to cPanel Node.js application root.

## Steps
1. Upload ALL files in this folder (keep \`public/\`, \`node_modules/\`, \`.next/\`, \`prisma/\`).
2. Set Application startup file to: app.js
3. Add environment variables from .env.example in cPanel.
4. **SSH (once):** \`bash setup-prisma.sh\` — builds Prisma for Linux server
5. Restart the Node app in cPanel
6. Do NOT run \`npm run dev\` or \`npm run build\` on the server.

## Local rebuild
From project root on your computer:
  npm run build:cpanel
Then re-upload this folder.
`;

fs.writeFileSync(path.join(outDir, 'README-CPANEL.txt'), readme);

console.log(`\ncPanel bundle ready: ${path.relative(root, outDir)}/`);
console.log('Upload everything inside cpanel-deploy/ to your cPanel app directory.');
