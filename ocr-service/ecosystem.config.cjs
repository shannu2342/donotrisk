module.exports = {
  apps: [
    {
      name: 'donotrisk-ocr',
      script: '.venv/bin/python',
      args: '-m uvicorn app.main:app --host 127.0.0.1 --port 3014',
      cwd: '/var/www/apps/donotrisk/ocr-service',
      exec_mode: 'fork',
      instances: 1,
      env: { PYTHONUNBUFFERED: '1' },
      autorestart: true,
      watch: false,
      max_memory_restart: '500M',
      error_file: '/var/www/apps/donotrisk/logs/ocr-error.log',
      out_file: '/var/www/apps/donotrisk/logs/ocr-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      merge_logs: true
    }
  ]
};
