import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

export default defineConfig(({command}) => {
  return {
    base: command === 'build' ? './' : '/',
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        filename: 'sw.js',
        includeAssets: [
          'icon.svg',
          'app-logo.png',
          'app-logo-512x512.png',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
          'screenshot-narrow.png',
          'screenshot-wide.png',
          'manifest.json',
          'widget-template.json',
          'widget-data.json',
        ],
        manifest: false,
        workbox: {
          skipWaiting: true,
          clientsClaim: true,
          cleanupOutdatedCaches: true,
          navigateFallbackDenylist: [/\.well-known\//, /privacy-policy/],
          globPatterns: ['**/*.{js,css,html,ico,png,svg,jpg,jpeg,woff,woff2}'],
          globIgnores: [
            '**/assets/aistudio/Screenshot_*',
            '**/assets/aistudio/manifest__*',
            '**/assets/aistudio/noorappindex_*',
            '**/assets/aistudio/7fe50cdcfb65cd37066cdcd57e50d5da__1__*',
            '**/node_modules/**',
          ],
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 },
                cacheableResponse: { statuses: [0, 200] },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: { maxEntries: 15, maxAgeSeconds: 60 * 60 * 24 * 365 },
                cacheableResponse: { statuses: [0, 200] },
              },
            },
            {
              urlPattern: /(?:src\/assets\/images|assets\/aistudio)\/.*\.(?:jpg|jpeg|png)$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'noor-wallpapers-cache',
                expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 90 },
                cacheableResponse: { statuses: [0, 200] },
              },
            },
          ],
        },
        devOptions: {
          enabled: false,
          type: 'module',
        },
      }),
      {
        name: 'serve-well-known-dev',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (req.url === '/.well-known/assetlinks.json') {
              const filePath = path.resolve(__dirname, 'public/.well-known/assetlinks.json');
              if (fs.existsSync(filePath)) {
                res.setHeader('Content-Type', 'application/json; charset=utf-8');
                res.end(fs.readFileSync(filePath, 'utf-8'));
                return;
              }
            }
            next();
          });
        },
      },
      // Copies src/assets into dist/ so relative URLs like
      // "./src/assets/images/..." still resolve in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      {
        name: 'enhance-sw-capabilities',
        apply: 'build',
        enforce: 'post',
        closeBundle: {
          order: 'post',
          sequential: true,
          handler(error?: Error): void {
            if (error) {
              return;
            }
            const swPath = path.resolve(__dirname, 'dist/sw.js');
            if (!fs.existsSync(swPath)) {
              return;
            }
            const existing = fs.readFileSync(swPath, 'utf-8');
            if (existing.includes('/* al-hikmah-sw-capabilities */')) {
              return;
            }
            const extra = `
/* al-hikmah-sw-capabilities */
self.addEventListener('sync', function (event) {
  if (event.tag === 'al-hikmah-sync') {
    event.waitUntil(
      caches.open('al-hikmah-widget-cache').then(function (cache) {
        return cache.addAll(['./widget-data.json', './manifest.json']).catch(function () {});
      })
    );
  }
});

self.addEventListener('periodicsync', function (event) {
  if (event.tag === 'al-hikmah-daily-refresh') {
    event.waitUntil(
      caches.open('al-hikmah-widget-cache').then(function (cache) {
        return cache.addAll(['./widget-data.json']).catch(function () {});
      })
    );
  }
});

self.addEventListener('push', function (event) {
  var data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = { title: 'Al Hikmah App', body: event.data ? event.data.text() : 'Time for daily remembrance & reflection.' };
  }
  var title = data.title || 'Al Hikmah App';
  var options = {
    body: data.body || 'Open Al Hikmah for your daily Ayah, Hadith & Adhkar.',
    icon: './pwa-192x192.png',
    badge: './pwa-192x192.png',
    tag: data.tag || 'al-hikmah-reminder',
    data: { page: data.page || 'home' }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var page = (event.notification.data && event.notification.data.page) || 'home';
  var targetUrl = './?page=' + encodeURIComponent(page);
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (clientList) {
      for (var i = 0; i < clientList.length; i++) {
        var client = clientList[i];
        if ('focus' in client) {
          client.focus();
          client.postMessage({ type: 'navigate', page: page });
          return;
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    })
  );
});
`;
            fs.writeFileSync(swPath, existing + '\n' + extra, 'utf-8');
          },
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
