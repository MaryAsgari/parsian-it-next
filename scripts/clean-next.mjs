/**
 * Remove stale .next output (fixes ENOTEMPTY rmdir errors on rebuild).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const nextDir = path.join(root, '.next');

if (!fs.existsSync(nextDir)) {
  process.exit(0);
}

try {
  fs.rmSync(nextDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  console.log('Removed .next/');
} catch (err) {
  console.error('Could not remove .next/ — stop any running `next dev` or `start:standalone` process, then retry.');
  console.error(err.message);
  process.exit(1);
}
