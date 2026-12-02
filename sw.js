/**
 * 墨韻雅言 — PWA Service Worker (sw.js)
 * 策略：
 * - 同源靜態資源採用 Network-First（確保線上即時取得 GitHub Pages 最新版本，離線自動回退快取）
 * - 外部 AI API（Gemini / OpenAI / GitHub Models 等）完全直通網路，絕不快取
 */

const CACHE_NAME = 'wenyan-chat-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './wenyan-engine.js',
  './favicon.svg',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  // 只處理 GET 請求；POST（例如 AI API 呼叫）一律直接走網路
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // 外部跨網域請求不攔截，讓瀏覽器正常處理（避免干擾 API 或字體載入）
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        if (request.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return new Response('離線狀態下無法載入此資源', { status: 503 });
      })
  );
});
