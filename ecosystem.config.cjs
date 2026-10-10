/** PM2 — from project root: pm2 start ecosystem.config.cjs */
const path = require('path');

module.exports = {
  apps: [
    {
      name: 'parsian-it',
      script: 'server.js',
      cwd: path.join(__dirname, '.next', 'standalone'),
      instances: 1,
      autorestart: true,
      max_memory_restart: '512M',
      env: {
        NODE_ENV: 'production',
        HOSTNAME: '0.0.0.0',
      },
    },
  ],
};
