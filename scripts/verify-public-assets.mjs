/**
 * Lists static assets referenced in code that are missing from public/.
 * Run: node scripts/verify-public-assets.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const publicDir = path.join(root, 'public');

const REQUIRED = [
  '/logo-horizontal-dark.png',
  '/logo-horizontal-light.png',
  '/logo.png',
  '/clients/forootan.png',
  '/clients/kaboorani.png',
  '/clients/ghorbani.png',
  '/favicon.png',
  '/android-chrome-192x192.png',
  '/books/zan-modir-cover.jpeg',
  '/books/pm-ai-cover.jpeg',
  '/avatars/default-male.png',
  '/avatars/default-female.png',
];

const PORTFOLIO_PATHS = [
  '/portfoliop/usedconex/uc0.png',
  '/portfoliop/ai-agent/ai-agent.png',
  '/portfoliop/italfit/italfit1.jpg',
  '/portfoliop/hel3y/hel3y.png',
  '/portfoliop/taxiboard/taxiboard1.png',
  '/portfoliop/mska/mska1.png',
  '/portfoliop/rezvanglass/rezvanglass1.png',
  '/portfoliop/psyiran/iran1.png',
  '/portfoliop/shiindokht/shindokht1.png',
  '/portfoliop/yektashimi/yektashimi1.png',
];

const TEAM_FILES = [
  'maryam.png',
  'maryam-ahsan.png',
  'reza.png',
  'saman.png',
  'javad.png',
  'erfan.png',
  'morteza.png',
  'mahdi.png',
  'sarkeshik.png',
  'mj-delavari.png',
  'kamalzadeh.png',
  'aghajanian.png',
  'mostafa.png',
  'sohrabi.png',
  'azadeh.png',
  'ayeh.png',
  'motahareh.png',
  'mahgol.png',
  'emad.png',
  'vahid.png',
  'hedieh.png',
];

const TEAM_GLOB = fs.existsSync(path.join(publicDir, 'team'))
  ? fs.readdirSync(path.join(publicDir, 'team')).filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
  : [];

let missing = 0;

function check(label, relPath) {
  const full = path.join(publicDir, relPath.replace(/^\//, ''));
  if (!fs.existsSync(full)) {
    console.log(`MISSING ${label}: ${relPath}`);
    missing += 1;
  }
}

console.log('=== Core assets ===');
for (const p of REQUIRED) check('core', p);

console.log('\n=== Portfolio (site.ts) ===');
for (const p of PORTFOLIO_PATHS) check('portfolio', p);

console.log('\n=== Team photos ===');
for (const file of TEAM_FILES) {
  check('team', `/team/${file}`);
}
if (TEAM_GLOB.length > TEAM_FILES.length) {
  console.log(`NOTE team/: ${TEAM_GLOB.length} files on disk (${TEAM_FILES.length} used by site.ts)`);
}

console.log(missing ? `\n${missing} issue(s) — upload missing files before deploy.` : '\nAll checked assets present.');
process.exit(missing ? 1 : 0);
