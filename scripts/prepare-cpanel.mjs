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
require('./server.js');
`;

const PKG = {
  name: 'parsian-next',
  version: '0.1.0',
  private: true,
  engines: { node: '>=20.9.0' },
  scripts: {
    start: 'node app.js',
    postinstall: 'node -e "console.log(\\"Deps OK — do not run npm run dev on server\\")"',
  },
  dependencies: {
    next: '16.2.7',
    react: '19.2.4',
    'react-dom': '19.2.4',
  },
};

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

fs.writeFileSync(path.join(outDir, 'app.js'), APP_JS);
fs.writeFileSync(path.join(outDir, 'package.json'), `${JSON.stringify(PKG, null, 2)}\n`);

if (fs.existsSync(path.join(root, '.env.example'))) {
  fs.copyFileSync(path.join(root, '.env.example'), path.join(outDir, '.env.example'));
}

const readme = `# Parsian IT — cPanel deploy bundle

This folder is ready to upload to cPanel Node.js application root.

## Steps
1. Upload ALL files in this folder (keep \`public/\` — do not delete it).
2. In cPanel → Setup Node.js App → Run NPM Install (or SSH: npm install).
3. Set Application startup file to: app.js
4. Add environment variables from .env.example in cPanel (or upload .env).
5. Do NOT run \`npm run dev\` or \`npm run build\` on the server.
6. Restart / Reload the application.

## Local rebuild
From project root on your computer:
  npm run build:cpanel
Then re-upload this folder.
`;

fs.writeFileSync(path.join(outDir, 'README-CPANEL.txt'), readme);

console.log(`\ncPanel bundle ready: ${path.relative(root, outDir)}/`);
console.log('Upload everything inside cpanel-deploy/ to your cPanel app directory.');
