#!/usr/bin/env node
/**
 * Zero-SSH deploy to a cPanel "Setup Node.js App" (Passenger) using the cPanel API.
 *
 *   node scripts/deploy/cpanel-deploy.mjs check              # verify API access + paths, change nothing
 *   node scripts/deploy/cpanel-deploy.mjs deploy release.tar.gz
 *   node scripts/deploy/cpanel-deploy.mjs rollback           # put the previous release back live
 *   node scripts/deploy/cpanel-deploy.mjs health             # just probe the live site
 *
 * Flow (deploy):
 *   upload tarball → extract into RELEASES/next-<sha> → copy runtime data
 *   (book PDFs, plugin ZIPs, review avatars) from the live app → swap folders by
 *   rename → restart Passenger → health check (/api/health must report this sha)
 *   → if unhealthy, swap the previous folder back automatically and fail.
 *
 * Env (set as masked CI/CD variables — never commit them):
 *   CPANEL_HOST        e.g. sahand.example.com (no scheme)   CPANEL_PORT (default 2083)
 *   CPANEL_USER        cPanel username                       CPANEL_TOKEN  API token
 *   CPANEL_APP_ROOT    absolute app root, e.g. /home/parsian4/parsianitco
 *   CPANEL_RELEASES    (optional) default <home>/parsian-releases
 *   SITE_URL           e.g. https://parsianitco.com
 *   BUILD_SHA          commit sha baked into the build (NEXT_PUBLIC_BUILD_SHA)
 *   KEEP_RELEASES      old releases to keep for rollback (default 2)
 *   HEALTH_TIMEOUT_SEC default 240
 */
import fs from 'node:fs';
import path from 'node:path';

const env = process.env;
const need = (k) => {
  const v = env[k];
  if (!v) die(`Missing env ${k}`);
  return v;
};
function die(msg) {
  console.error(`✖ ${msg}`);
  process.exit(1);
}
const log = (...a) => console.log(`[deploy ${new Date().toISOString().slice(11, 19)}]`, ...a);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const HOST = need('CPANEL_HOST');
const PORT = env.CPANEL_PORT || '2083';
const USER = need('CPANEL_USER');
const TOKEN = need('CPANEL_TOKEN');
const APP_ROOT = need('CPANEL_APP_ROOT').replace(/\/+$/, '');
const HOME = env.CPANEL_HOME || `/home/${USER}`;
const RELEASES = (env.CPANEL_RELEASES || `${HOME}/parsian-releases`).replace(/\/+$/, '');
const SITE_URL = need('SITE_URL').replace(/\/+$/, '');
const SHA = (env.BUILD_SHA || 'unknown').slice(0, 12);
const KEEP = Math.max(1, parseInt(env.KEEP_RELEASES || '2', 10));
const HEALTH_TIMEOUT = parseInt(env.HEALTH_TIMEOUT_SEC || '240', 10) * 1000;
const BASE = `https://${HOST}:${PORT}`;
const AUTH = { Authorization: `cpanel ${USER}:${TOKEN}` };

// Runtime data that lives only on the server and must survive every deploy.
const SHARED_DIRS = ['private/books', 'private/plugins', 'public/uploads/reviews'];
const SHARED_ROOT_FILES = ['.htaccess', '.env'];

if (!APP_ROOT.startsWith(`${HOME}/`) || !RELEASES.startsWith(`${HOME}/`)) {
  die(`CPANEL_APP_ROOT and CPANEL_RELEASES must be inside ${HOME}`);
}

// ---------- cPanel API helpers ----------
async function req(url, init = {}) {
  let last;
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(url, { ...init, headers: { ...AUTH, ...(init.headers || {}) } });
      const text = await res.text();
      if (res.status === 401 || res.status === 403) die(`cPanel auth failed (${res.status}) — check CPANEL_USER/CPANEL_TOKEN`);
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${text.slice(0, 300)}`);
      return JSON.parse(text);
    } catch (e) {
      last = e;
      if (init.body && i === 0 && init.noRetry) break;
      await sleep(2000 * (i + 1));
    }
  }
  throw last;
}

async function uapi(mod, fn, params = {}) {
  const q = new URLSearchParams(params).toString();
  const j = await req(`${BASE}/execute/${mod}/${fn}${q ? `?${q}` : ''}`);
  if (!j.status) throw new Error(`UAPI ${mod}::${fn} failed: ${(j.errors || []).join('; ')}`);
  return j.data;
}

async function api2(mod, fn, params = {}) {
  const q = new URLSearchParams({
    cpanel_jsonapi_user: USER,
    cpanel_jsonapi_apiversion: '2',
    cpanel_jsonapi_module: mod,
    cpanel_jsonapi_func: fn,
    ...params,
  });
  const j = await req(`${BASE}/json-api/cpanel?${q}`);
  const r = j.cpanelresult || {};
  const row = Array.isArray(r.data) ? r.data[0] : undefined;
  if (r.error || (r.event && r.event.result === 0) || (row && row.result === 0)) {
    throw new Error(`API2 ${mod}::${fn} failed: ${r.error || row?.reason || row?.err || JSON.stringify(r).slice(0, 300)}`);
  }
  return r.data;
}

const fileop = (op, sourcefiles, destfiles) =>
  api2('Fileman', 'fileop', { op, sourcefiles, ...(destfiles ? { destfiles } : {}), doubledecode: '0' });

async function list(dir) {
  try {
    return await uapi('Fileman', 'list_files', { dir, include_mime: '0', show_hidden: '1' });
  } catch {
    return null; // missing directory
  }
}
const exists = async (dir, name) => Boolean((await list(dir))?.some((f) => f.file === name));

async function mkdirp(abs) {
  const rel = abs.slice(HOME.length + 1).split('/');
  let cur = HOME;
  for (const part of rel) {
    if (!(await exists(cur, part))) await api2('Fileman', 'mkdir', { path: cur, name: part });
    cur = `${cur}/${part}`;
  }
}

async function writeFile(dir, file, content) {
  await uapi('Fileman', 'save_file_content', { dir, file, content, fallback: '1' });
}

async function upload(dir, localFile) {
  const form = new FormData();
  form.append('dir', dir);
  form.append('overwrite', '1');
  form.append('file-1', await fs.openAsBlob(localFile), path.basename(localFile));
  const res = await fetch(`${BASE}/execute/Fileman/upload_files`, { method: 'POST', headers: AUTH, body: form });
  const j = await res.json().catch(() => ({}));
  if (!res.ok || !j.status) throw new Error(`upload failed: HTTP ${res.status} ${(j.errors || []).join('; ')}`);
}

// ---------- state ----------
const STATE_FILE = 'state.json';
async function readState() {
  try {
    const d = await uapi('Fileman', 'get_file_content', { dir: RELEASES, file: STATE_FILE });
    return JSON.parse(d.content);
  } catch {
    return { current: null, history: [] };
  }
}
const saveState = (s) => writeFile(RELEASES, STATE_FILE, JSON.stringify(s, null, 2));

// ---------- health ----------
async function probe(expectSha) {
  try {
    const ctrl = AbortSignal.timeout(15000);
    const h = await fetch(`${SITE_URL}/api/health/?t=${Date.now()}`, { signal: ctrl, headers: { 'cache-control': 'no-cache' } });
    if (!h.ok) return `health HTTP ${h.status}`;
    const j = await h.json();
    if (!j.ok) return 'health ok=false';
    if (expectSha && j.build !== expectSha) return `running build ${j.build}, waiting for ${expectSha}`;
    const home = await fetch(`${SITE_URL}/fa/`, { signal: AbortSignal.timeout(20000), redirect: 'follow' });
    if (!home.ok) return `homepage HTTP ${home.status}`;
    return null;
  } catch (e) {
    return `unreachable: ${e.message}`;
  }
}

async function waitHealthy(expectSha, timeout = HEALTH_TIMEOUT) {
  const until = Date.now() + timeout;
  let why;
  while (Date.now() < until) {
    why = await probe(expectSha);
    if (!why) return true;
    log(`… not ready: ${why}`);
    await sleep(8000);
  }
  log(`✖ health check timed out: ${why}`);
  return false;
}

const restart = async (root) => {
  await mkdirp(`${root}/tmp`);
  await writeFile(`${root}/tmp`, 'restart.txt', String(Date.now()));
};

async function swapIn(newDir, retiredName) {
  const retired = `${RELEASES}/${retiredName}`;
  const liveExists = await exists(path.posix.dirname(APP_ROOT), path.posix.basename(APP_ROOT));
  if (liveExists) await fileop('rename', APP_ROOT, retired);
  try {
    await fileop('rename', newDir, APP_ROOT);
  } catch (e) {
    if (liveExists) await fileop('rename', retired, APP_ROOT); // put it back
    throw e;
  }
  return liveExists ? retired : null;
}

// ---------- commands ----------
async function check() {
  log(`cPanel ${BASE} as ${USER}`);
  const live = await list(APP_ROOT);
  if (!live) die(`App root ${APP_ROOT} not found`);
  const names = live.map((f) => f.file);
  log(`App root OK (${names.length} entries): ${names.slice(0, 15).join(', ')}`);
  if (!names.includes('app.js')) log('⚠ app.js not found in app root — is CPANEL_APP_ROOT right?');
  for (const d of SHARED_DIRS) {
    const l = await list(`${APP_ROOT}/${d}`);
    log(`  ${d}: ${l ? `${l.length} files` : 'missing'}`);
  }
  log(`Releases dir: ${RELEASES} ${(await list(RELEASES)) ? '(exists)' : '(will be created)'}`);
  const why = await probe(null);
  log(why ? `⚠ live site: ${why}` : '✔ live site healthy');
}

async function copyShared(fromRoot, toRoot) {
  for (const d of SHARED_DIRS) {
    const files = (await list(`${fromRoot}/${d}`)) || [];
    const toCopy = files.filter((f) => f.type === 'file' && !['.gitkeep', 'README.md'].includes(f.file));
    if (!toCopy.length) continue;
    await mkdirp(`${toRoot}/${d}`);
    const present = new Set(((await list(`${toRoot}/${d}`)) || []).map((f) => f.file));
    for (const f of toCopy) {
      if (present.has(f.file)) continue;
      await fileop('copy', `${fromRoot}/${d}/${f.file}`, `${toRoot}/${d}`);
    }
    log(`  kept ${toCopy.length} file(s) in ${d}`);
  }
  const top = new Set(((await list(fromRoot)) || []).map((f) => f.file));
  for (const f of SHARED_ROOT_FILES) if (top.has(f)) await fileop('copy', `${fromRoot}/${f}`, toRoot);
}

async function prune(state) {
  const keep = new Set([state.current?.dir, ...state.history.slice(0, KEEP).map((h) => h.retired)].filter(Boolean));
  const entries = (await list(RELEASES)) || [];
  for (const e of entries) {
    const full = `${RELEASES}/${e.file}`;
    if (e.file === STATE_FILE || keep.has(full)) continue;
    if (/^(prev|failed|next|rolledback)-/.test(e.file) || /\.tar\.gz$/.test(e.file)) {
      await fileop('unlink', full).catch((err) => log(`⚠ could not remove ${e.file}: ${err.message}`));
      log(`  pruned ${e.file}`);
    }
  }
  state.history = state.history.slice(0, KEEP);
}

async function deploy(tarball) {
  if (!tarball || !fs.existsSync(tarball)) die(`tarball not found: ${tarball}`);
  const ts = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14);
  const nextDir = `${RELEASES}/next-${ts}-${SHA}`;
  const tarName = `release-${ts}-${SHA}.tar.gz`;
  const state = await readState();

  log(`1/6 upload ${(fs.statSync(tarball).size / 1e6).toFixed(1)} MB`);
  await mkdirp(RELEASES);
  const localTar = path.join(path.dirname(tarball), tarName);
  fs.copyFileSync(tarball, localTar);
  await upload(RELEASES, localTar);

  log('2/6 extract');
  await mkdirp(nextDir);
  await fileop('extract', `${RELEASES}/${tarName}`, nextDir);
  await fileop('unlink', `${RELEASES}/${tarName}`).catch(() => {});
  const got = new Set(((await list(nextDir)) || []).map((f) => f.file));
  for (const must of ['app.js', 'server.js', '.next', 'node_modules', 'public']) {
    if (!got.has(must)) die(`extracted release is missing ${must} — aborting, live site untouched`);
  }

  log('3/6 carry over server-only data (books, plugins, avatars)');
  if (await list(APP_ROOT)) await copyShared(APP_ROOT, nextDir);

  log('4/6 swap release in');
  const retired = await swapIn(nextDir, `prev-${ts}-${state.current?.sha || 'initial'}`);
  await restart(APP_ROOT);

  log('5/6 health check');
  if (await waitHealthy(SHA)) {
    if (retired) state.history.unshift({ sha: state.current?.sha || 'initial', retired, at: ts });
    state.current = { sha: SHA, dir: APP_ROOT, at: ts };
    log('6/6 prune old releases');
    await prune(state);
    await saveState(state);
    log(`✔ ${SHA} is live at ${SITE_URL}`);
    return;
  }

  log('✖ new release unhealthy — rolling back');
  if (!retired) die('no previous release to roll back to (first deploy) — check cPanel → Node.js App logs');
  await fileop('rename', APP_ROOT, `${RELEASES}/failed-${ts}-${SHA}`);
  await fileop('rename', retired, APP_ROOT);
  await restart(APP_ROOT);
  const ok = await waitHealthy(null, 180000);
  await saveState(state);
  die(ok ? `rolled back to ${state.current?.sha || 'previous'} — site is up, deploy FAILED` : 'rollback done but site still unhealthy — manual check needed');
}

async function rollback() {
  const state = await readState();
  const prev = state.history[0];
  if (!prev) die('no previous release recorded');
  if (!(await exists(RELEASES, path.posix.basename(prev.retired)))) die(`${prev.retired} no longer exists`);
  const ts = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14);
  log(`rolling back ${state.current?.sha} → ${prev.sha}`);
  await fileop('rename', APP_ROOT, `${RELEASES}/rolledback-${ts}-${state.current?.sha || 'x'}`);
  await fileop('rename', prev.retired, APP_ROOT);
  await restart(APP_ROOT);
  state.history.shift();
  state.current = { sha: prev.sha, dir: APP_ROOT, at: ts };
  await saveState(state);
  if (!(await waitHealthy(null))) die('site unhealthy after rollback');
  log(`✔ rolled back to ${prev.sha}`);
}

const [cmd, arg] = process.argv.slice(2);
const run = { check, deploy: () => deploy(arg), rollback, health: async () => { const w = await probe(null); if (w) die(w); log('✔ healthy'); } }[cmd];
if (!run) die('usage: cpanel-deploy.mjs check|deploy <tar.gz>|rollback|health');
run().catch((e) => die(e.stack || e.message));
