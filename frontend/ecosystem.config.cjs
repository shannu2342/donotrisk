module.exports = {
  apps: [
    {
      name: 'donotrisk-frontend',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3013',
      cwd: '/var/www/apps/donotrisk/frontend',
      exec_mode: 'fork',
      instances: 1,
      env: { NODE_ENV: 'production', PORT: '3013' },
      autorestart: true,
      watch: false,
      max_memory_restart: '700M',
      error_file: '/var/www/apps/donotrisk/logs/frontend-error.log',
      out_file: '/var/www/apps/donotrisk/logs/frontend-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      merge_logs: true
    }
  ]
};
