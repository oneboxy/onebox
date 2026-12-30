// Keep the startup placeholder visible while offering retry after a stall.
const CACHE = 'onebox-v1622';
const APP_SHELL = [
  './',
  'index.html',
  'ticket-wallet-layout.js?v=2.18.768',
  'dev-json-editor.js?v=2.18.761',
  'style.css?v=2.18.1296',
  'app.js?v=2.18.1296',
  'track-module.js?v=1.0.25',
  'track-module.css?v=1.0.22',
  'page-surface-flat.css?v=1.0.307',
  'calendar-dialog-repair.css?v=1.0.12',
  'weather-surface-clean.css?v=1.0.1',
  'dev-mobile-layout.css?v=1.0.33',
  'timestamp-country-cards.css?v=1.0.23',
  'navigation-rail-fix.css?v=1.0.1',
  'developer-canvas-clean.css?v=1.0.1',
  'dev-json-workbench-clean.css?v=1.0.13',
  'timestamp-workbench-clean.css?v=1.0.6',
  'converter-mobile-fix.js?v=2.18.810',
  'converter-select-popup.js?v=2.18.885',
  'converter-result-fit.js?v=2.18.895',
  'converter-row-drag.js?v=2.18.893',
  'reader-enhancements-core.js?v=2.18.783',
  'reader-enhancements.js?v=2.18.825',
  'reader-enhancements.css?v=2.18.954',
  'dev-editor-controls.css?v=2.18.904',
  'dev-pane-inline-actions.js?v=2.18.905',
  'vendor/reader-formats/mobi.mjs?v=2.18.780',
  'vendor/reader-formats/fb2.mjs?v=2.18.780',
  'vendor/reader-formats/fflate.mjs?v=2.18.780',
  'timestamp-layout.js?v=2.18.885',
  'timestamp-city-compact.js?v=2.18.821',
  'converter-clean.css?v=2.18.894',
  'dev-mode-picker.css?v=1.0.1',
  'dev-output-mobile.css?v=1.0.4',
  'timestamp-clean.css?v=2.18.874',
  'select-focus-clean.css?v=2.18.829',
  'navigation-icon-refinement.css?v=2.18.3',
    'timestamp-input-output-frame.js?v=2.18.955',
  'timestamp-city-row.js?v=2.18.12',
  'timestamp-city-auto-height.js?v=2.18.819',
  'timestamp-date-time-control.js?v=2.18.884',
  'timestamp-layout-restore.css?v=2.18.816',
  'pet-cloud-backup.js?v=2.18.761',
  'calendar-data.js?v=2.18.761',
  'reader-sync-config.js?v=2.18.761',
  'reader-cloud-sync.js?v=2.18.761',
  'cloud-sync.js?v=2.18.764',
  'cloud-sync.html',
  'cloud-sync.css?v=1.0.1',
  'cloud-migration.js',
  'manifest.webmanifest',
  'manifest.webmanifest?v=2.18.761',
  'favicon-v317.ico?v=2.18.761',
  'apple-touch-icon.png',
  'apple-touch-icon-precomposed.png',
  'apple-touch-icon.png?v=2.18.761',
  'icons/onebox-brand-v317-16.png?v=2.18.761',
  'icons/onebox-brand-v317-32.png?v=2.18.761',
  'icons/onebox-brand-v317-48.png?v=2.18.761',
  'icons/onebox-brand-v317-64.png?v=2.18.761',
  'icons/onebox-brand-v317-128.png?v=2.18.761',
  'icons/onebox-brand-v317-120.png?v=2.18.761',
  'icons/onebox-brand-v317-152.png?v=2.18.761',
  'icons/onebox-brand-v317-167.png?v=2.18.761',
  'icons/onebox-brand-v317-180.png?v=2.18.761',
  'icons/onebox-brand-v317-192.png?v=2.18.761',
  'icons/onebox-brand-v317-256.png?v=2.18.761',
  'icons/onebox-brand-v317-512.png?v=2.18.761',
  'icons/onebox-brand-v317-1024.png?v=2.18.761',
  'icons/mascot-fox-full-reactions.png',
  'icons/mascot-fox-full-reactions.png?v=2.18.311',
  'icons/mascot-fox-full.png',
  'icons/mascot-fox-full.png?v=2.18.311',
  'icons/bell.svg',
  'icons/bell-192.png',
  'icons/weibo.png',
  'icons/guancha.png?v=2.18.311',
  'icons/ithome.svg',
  'icons/ithome.svg?v=2.18.311',
  'icons/bilibili.ico',
  'icons/bilibili.ico?v=2.18.311',
  'icons/bilibili.svg',
  'icons/bilibili.svg?v=2.18.311',
  'icons/spotify.svg?v=2.18.761',
  'icons/qq-mail.svg?v=2.18.898',
  'icons/cafe-brand-luckin.png',
  'icons/cafe-brand-starbucks.png',
  'icons/cafe-brand-cotti.png',
  'icons/cafe-brand-mixue.png',
  'icons/hupu.ico',
  'icons/hupu.ico?v=2.18.311',
  'ticket-wallet-tiles.css?v=2.18.767',
  'calendar-grid-fixed.css?v=2.18.772',
  'ticket-wallet-grid.js?v=2.18.766',
  'mine-top-spacing.css?v=1.0.1',
];
const CORE_APP_SHELL = [...APP_SHELL.slice(0, 10), 'popup-theme.css?v=1.0.13', 'calculator-visual-refinement.css?v=1.0.2', 'pet-account-levels.css?v=1.0.3', 'mine-top-spacing.css?v=1.0.1'];
const OPTIONAL_APP_SHELL = APP_SHELL.slice(7);
const OPEN_METEO = /(^|\.)open-meteo\.com$/;
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE)
    .then((cache) => cache.addAll(CORE_APP_SHELL)
      .then(() => Promise.all(OPTIONAL_APP_SHELL.map((asset) => cache.add(asset).catch(() => null)))))
    .then(() => self.skipWaiting())
    .then(() => undefined));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') event.waitUntil(self.skipWaiting());
});
self.addEventListener('push', (event) => {
  let payload = {};
  try { payload = event.data?.json() || {}; } catch { payload = { body: event.data?.text() || 'OneBox' }; }
  event.waitUntil(self.registration.showNotification(payload.title || 'OneBox', {
    body: payload.body || payload.text || 'OneBox 有新的消息',
    tag: payload.tag || 'onebox-push-' + Date.now(),
    icon: 'icons/bell-192.png',
    badge: 'icons/bell-192.png',
    renotify: true,
    data: payload.data || {},
  }));
});
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.pathname.endsWith('/sw.js')) return;
  // Sync requests must read the current Gist, including changes from another
  // device. Never serve private GitHub responses from the PWA asset cache.
  if (url.hostname === 'api.github.com' || url.hostname === 'gist.githubusercontent.com' || event.request.headers.has('Authorization')) return;
  const isAppShellRequest = event.request.mode === 'navigate'
    || url.pathname.endsWith('/index.html')
    || url.pathname.endsWith('/app.js')
    || url.pathname.endsWith('/style.css')
    || url.pathname.endsWith('/reader-enhancements.js')
    || url.pathname.endsWith('/reader-enhancements.css')
    || url.pathname.endsWith('/calendar-data.js')
    || url.pathname.endsWith('/reader-sync-config.js')
    || url.pathname.endsWith('/reader-cloud-sync.js')
    || url.pathname.endsWith('/cloud-sync.js')
    || url.pathname.endsWith('/cloud-sync.html')
    || url.pathname.endsWith('/cloud-sync.css')
    || url.pathname.endsWith('/cloud-migration.js');
  // Cloudflare APIs and the live RSS reader proxy must never become part
  // of the static PWA cache. Fetch no-store requests without a Cache Storage
  // lookup so a previously cached feed cannot mask newer articles.
  if (url.pathname.startsWith('/v1/') || url.hostname === 'r.jina.ai') return;
  if (isAppShellRequest) {
    event.respondWith(fetch(event.request, { cache: 'no-store' })
      .then((response) => {
        // Treat deployment-time 404/5xx responses like network failures. This
        // lets an exact-version cached asset serve while Pages finishes publishing.
        if (!response.ok) throw new Error('App shell HTTP ' + response.status);
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(event.request, copy)).catch(() => {});
        return response;
      })
      .catch(async (error) => {
        const cached = await caches.match(event.request);
        if (cached) return cached;
        // Never return the cached HTML shell as JavaScript or CSS. That made
        // the app script fail with a syntax error and left the boot splash up.
        if (event.request.mode === 'navigate' || url.pathname.endsWith('/index.html')) {
          const shell = await caches.match('./') || await caches.match('index.html');
          if (shell) return shell;
        }
        return new Response('OneBox app asset is unavailable offline: ' + error.message, {
          status: 504,
          statusText: 'Gateway Timeout',
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'no-store',
          },
        });
      }));
    return;
  }
  if (OPEN_METEO.test(url.hostname)) {
    event.respondWith(fetch(event.request).then((response) => { const copy = response.clone(); caches.open(CACHE).then((cache) => cache.put(event.request, copy)); return response; }).catch(() => caches.match(event.request)));
    return;
  }
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => { const copy = response.clone(); caches.open(CACHE).then((cache) => cache.put(event.request, copy)); return response; }).catch(() => caches.match('./'))));
});
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windows) => {
    const target = windows.find((client) => 'focus' in client);
    return target ? target.focus() : clients.openWindow('./');
  }));
});
