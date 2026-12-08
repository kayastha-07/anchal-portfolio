import path from 'node:path';
import { defineConfig, loadEnv, type ViteDevServer } from 'vite';
import react from '@vitejs/plugin-react';

// Serve the same extensionless awards route locally as the Vercel rewrite.
function serveAwards(server: Pick<ViteDevServer, 'middlewares'>) {
  server.middlewares.use((req, _res, next) => {
    req.url = req.url?.replace(/^\/achievements(?=\?|$)/, '/achievements/index.html');
    next();
  });
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const publicCaptchaKey = env.VITE_RECAPTCHA_SITE_KEY || env.RECAPTCHA_SITE_KEY || '';
  return {
    appType: 'mpa',
    server: { port: 3000, host: '0.0.0.0' },
    plugins: [react(), { name: 'awards-route', configureServer: serveAwards, configurePreviewServer: serveAwards }],
    define: {
      'import.meta.env.VITE_RECAPTCHA_SITE_KEY': JSON.stringify(publicCaptchaKey),
    },
    build: {
      rollupOptions: {
        input: {
          portfolio: path.resolve(__dirname, 'index.html'),
          achievements: path.resolve(__dirname, 'achievements/index.html'),
        },
      },
    },
    resolve: { alias: { '@': path.resolve(__dirname, '.') } },
  };
});
