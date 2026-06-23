/**
 * Fail fast with a clear message if the deploy upload is missing source files.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

const required = [
  'tsconfig.json',
  'src/components/layout/Navbar.tsx',
  'src/components/layout/Footer.tsx',
  'src/lib/messages.ts',
  'src/lib/i18n.ts',
];

const missing = required.filter((rel) => !fs.existsSync(path.join(root, rel)));

if (missing.length > 0) {
  console.error('\nBuild aborted: required source files are missing.');
  console.error('Upload the full project (including src/) and run npm run build from the project root.\n');
  for (const file of missing) {
    console.error(`  ✗ ${file}`);
  }
  console.error('');
  process.exit(1);
}
