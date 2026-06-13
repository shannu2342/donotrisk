module.exports = {
  apps: [
    {
      name: 'donotrisk-backend',
      script: 'src/index.js',
      cwd: '/var/www/apps/donotrisk/backend',
      exec_mode: 'fork',
      instances: 1,
      env: { NODE_ENV: 'production' },
      autorestart: true,
      watch: false,
      max_memory_restart: '500M',
      error_file: '/var/www/apps/donotrisk/logs/backend-error.log',
      out_file: '/var/www/apps/donotrisk/logs/backend-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      merge_logs: true
    }
  ]
};
