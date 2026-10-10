'use strict';

/**
 * cPanel Node.js startup file (Application startup file: app.js)
 *
 * Build locally:  npm run build:cpanel
 * On server:      Restart app in cPanel (npm install only if node_modules missing)
 * Never run:      npm run dev
 */
const { createServer } = require('http');
const { parse } = require('url');
const path = require('path');
const fs = require('fs');

process.env.NODE_ENV = 'production';
// cPanel / Passenger: listen on all interfaces; do not bind localhost only
process.env.HOSTNAME = '0.0.0.0';

function fatal(msg, err) {
  console.error('[parsian-it]', msg);
  if (err) console.error(err);
  process.exit(1);
}

process.on('uncaughtException', (err) => fatal('Uncaught exception', err));
process.on('unhandledRejection', (err) => fatal('Unhandled rejection', err));

function startStandalone() {
  const standaloneDir = path.join(__dirname, '.next', 'standalone');
  const standaloneServer = path.join(standaloneDir, 'server.js');

  if (!fs.existsSync(standaloneServer)) {
    return false;
  }

  process.chdir(standaloneDir);
  require(standaloneServer);
  return true;
}

function startFlatBundle() {
  const serverFile = path.join(__dirname, 'server.js');
  if (!fs.existsSync(serverFile)) {
    return false;
  }

  const required = ['server.js', '.next', 'public', path.join('node_modules', 'next')];
  for (const item of required) {
    if (!fs.existsSync(path.join(__dirname, item))) {
      fatal(`Missing "${item}" — upload full cpanel-deploy/ folder including node_modules and public/`);
    }
  }

  if (!process.env.PORT) {
    console.warn('[parsian-it] PORT not set — cPanel should inject it. Using 3000 as fallback.');
  }

  require(serverFile);
  return true;
}

function startFullProject() {
  if (!fs.existsSync(path.join(__dirname, 'node_modules', 'next'))) {
    fatal('next is not installed. Upload node_modules/ or run npm install on the server.');
  }

  const next = require('next');
  const hostname = '0.0.0.0';
  const port = parseInt(process.env.PORT, 10) || 3000;

  const app = next({ dev: false, hostname, port, dir: __dirname });
  const handle = app.getRequestHandler();

  app.prepare().then(() => {
    createServer(async (req, res) => {
      try {
        const parsedUrl = parse(req.url, true);
        await handle(req, res, parsedUrl);
      } catch (err) {
        console.error('Error occurred handling', req.url, err);
        res.statusCode = 500;
        res.end('internal server error');
      }
    }).listen(port, hostname, (err) => {
      if (err) fatal('HTTP server failed to start', err);
      console.log(`> Ready on http://${hostname}:${port}`);
    });
  }).catch((err) => fatal('Next.js prepare() failed', err));

  return true;
}

console.log('[parsian-it] Starting… Node', process.version, 'PORT=', process.env.PORT || '(unset)');

if (startFlatBundle()) {
  console.log('[parsian-it] Mode: flat cpanel-deploy bundle');
} else if (startStandalone()) {
  console.log('[parsian-it] Mode: .next/standalone');
} else if (startFullProject()) {
  console.log('[parsian-it] Mode: full project');
} else {
  fatal('No server entry found. Run npm run build:cpanel locally and upload cpanel-deploy/.');
}
