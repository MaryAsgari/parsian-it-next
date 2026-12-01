import { execSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

execSync(
  'node scripts/clean-next.mjs && node scripts/verify-src.mjs && prisma generate && next build --webpack && node scripts/prepare-standalone.mjs',
  { cwd: root, stdio: 'inherit' },
);
