module.exports = {
  apps: [
    {
      name: 'norma-web',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p ' + (process.env.PORT || '3001'),
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      watch: false,
      max_memory_restart: '512M',
      env: {
        NODE_ENV: 'production',
        PORT: process.env.PORT || '3001',
      },
    },
  ],
}
