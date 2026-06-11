// PM2 Ecosystem file for ZaloCRM v3.3.4
module.exports = {
  apps: [
    {
      name: 'zalocrm-api',
      cwd: './backend',
      script: 'npm',
      args: 'start',
      env: { NODE_ENV: 'production', PORT: 3000 },
      max_memory_restart: '512M',
      autorestart: true,
      watch: false,
    },
    {
      name: 'zalocrm-minio',
      script: 'minio',
      args: 'server minio-data --console-address :9001',
      env: { MINIO_ROOT_USER: 'minioadmin', MINIO_ROOT_PASSWORD: 'minioadmin' },
      autorestart: true,
    },
  ],
};
