/**
 * Start the standalone server (cwd = .next/standalone so private/books resolves correctly).
 */
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const standaloneDir = path.join(root, '.next', 'standalone');
const server = path.join(standaloneDir, 'server.js');

if (!fs.existsSync(server)) {
  console.error('Missing .next/standalone/server.js — run: npm run build');
  process.exit(1);
}

if (!process.env.PORT) {
  console.error('PORT is not set. On cPanel, remove any manual PORT variable — the panel assigns it automatically.');
  process.exit(1);
}

console.log(`Starting standalone server on ${process.env.HOSTNAME || '0.0.0.0'}:${process.env.PORT}`);

const child = spawn(process.execPath, [server], {
  cwd: standaloneDir,
  stdio: 'inherit',
  env: process.env,
});

child.on('exit', (code) => process.exit(code ?? 0));
