#!/usr/bin/env node
/**
 * Push to GitLab and follow the CI/CD deploy until the new build is live.
 *
 *   npm run ship                     push the commits already made
 *   npm run ship -- -m "پیام"        commit every change first, then push
 *   npm run ship -- --no-wait        push only, don't wait for the site
 *
 * The push to main starts the pipeline (.gitlab-ci.yml → deploy on the sahand
 * server). This script then polls https://parsianitco.com/api/health/ until it
 * reports the pushed commit. With GITLAB_TOKEN set (a personal access token with
 * read_api) it also follows the pipeline and stops early if a job fails.
 */
import { execSync, spawnSync } from 'node:child_process';

const SITE = process.env.SITE_URL || 'https://parsianitco.com';
const GITLAB = process.env.GITLAB_URL || 'https://git.parsianitco.com';
const PROJECT = process.env.GITLAB_PROJECT || 'm.asgari/parsian-next-site';
const REMOTE = process.env.DEPLOY_REMOTE || 'origin';
const BRANCH = 'main';
const TIMEOUT_MIN = Number(process.env.DEPLOY_TIMEOUT_MIN || 20);

const args = process.argv.slice(2);
const msgIdx = args.findIndex((a) => a === '-m' || a === '--message');
const message = msgIdx >= 0 ? args[msgIdx + 1] : null;
const noWait = args.includes('--no-wait');

const c = { g: (s) => `\x1b[32m${s}\x1b[0m`, r: (s) => `\x1b[31m${s}\x1b[0m`, y: (s) => `\x1b[33m${s}\x1b[0m`, d: (s) => `\x1b[2m${s}\x1b[0m` };
const log = (s) => console.log(`${c.d(new Date().toLocaleTimeString('en-GB'))}  ${s}`);
const die = (s) => { console.error(c.r(`✖ ${s}`)); process.exit(1); };
const sh = (cmd) => execSync(cmd, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const run = (cmd, a) => {
  log(c.d(`$ ${cmd} ${a.join(' ')}`));
  const r = spawnSync(cmd, a, { stdio: 'inherit' });
  if (r.status !== 0) die(`${cmd} ${a.join(' ')} failed`);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// 1) working tree and branch
const branch = sh('git rev-parse --abbrev-ref HEAD');
if (branch !== BRANCH) die(`you are on "${branch}"; deploys go from ${BRANCH}. Run: git checkout ${BRANCH}`);

const dirty = sh('git status --porcelain');
if (dirty) {
  if (!message) {
    console.log(dirty);
    die('there are uncommitted changes. Commit them, or run: npm run ship -- -m "what changed"');
  }
  run('git', ['add', '-A']);
  run('git', ['commit', '-m', message]);
}

// 2) bring in what is already on GitLab (e.g. CI changes), then push
// Skip the rebase when GitLab has nothing we lack (e.g. main was updated from
// GitHub): a plain --rebase would flatten merge commits and replay their conflicts.
run('git', ['fetch', REMOTE, BRANCH]);
const behind = Number(sh(`git rev-list --count HEAD..${REMOTE}/${BRANCH}`));
if (behind > 0) run('git', ['pull', '--rebase=merges', REMOTE, BRANCH]);
const ahead = Number(sh(`git rev-list --count ${REMOTE}/${BRANCH}..HEAD`));
if (ahead === 0) log(c.y('nothing new to push — checking that the live site runs this commit'));
else {
  log(`${ahead} commit(s) to deploy:`);
  console.log(c.d(sh(`git log --oneline ${REMOTE}/${BRANCH}..HEAD`)));
  run('git', ['push', REMOTE, BRANCH]);
}

const sha = sh('git rev-parse --short=8 HEAD');
log(`pipeline: ${GITLAB}/${PROJECT}/-/pipelines`);
if (noWait) process.exit(0);

// 3) follow the deploy
const token = process.env.GITLAB_TOKEN;
const api = (p) => fetch(`${GITLAB}/api/v4/projects/${encodeURIComponent(PROJECT)}${p}`, { headers: { 'PRIVATE-TOKEN': token } }).then((r) => r.json());

async function liveBuild() {
  try {
    const r = await fetch(`${SITE}/api/health/?t=${Date.now()}`, { cache: 'no-store', signal: AbortSignal.timeout(10000) });
    if (!r.ok) return `HTTP ${r.status}`;
    return (await r.json()).build ?? '?';
  } catch (e) { return 'unreachable'; }
}

log(`waiting for ${SITE} to run ${sha} (up to ${TIMEOUT_MIN} min)…`);
const deadline = Date.now() + TIMEOUT_MIN * 60_000;
let lastNote = '';
while (Date.now() < deadline) {
  const build = await liveBuild();
  if (build === sha) {
    log(c.g(`✔ live: ${SITE} is running ${sha}`));
    process.exit(0);
  }
  let note = `live build: ${build}`;
  if (token) {
    try {
      const [p] = await api(`/pipelines?sha=${sha}&per_page=1`);
      if (p) {
        note += ` · pipeline #${p.id}: ${p.status}`;
        if (['failed', 'canceled'].includes(p.status)) die(`pipeline #${p.id} ${p.status}: ${p.web_url}`);
      }
    } catch { /* token or network problem: keep polling the site */ }
  }
  if (note !== lastNote) { log(note); lastNote = note; }
  await sleep(10_000);
}
die(`the site still doesn't run ${sha} after ${TIMEOUT_MIN} min. Check the pipeline: ${GITLAB}/${PROJECT}/-/pipelines (the deploy rolls back by itself if the new build is unhealthy)`);
