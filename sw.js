/* 브로 오피스 서비스 워커
 * - data.json 은 항상 네트워크에서 새로 가져온다(캐시 금지).
 * - 화면(index.html)은 network-first: 온라인이면 항상 최신, 오프라인일 때만 캐시.
 * - 그 밖의 정적 파일(아이콘·이미지)은 캐시 우선.
 * 파일을 바꿀 때는 아래 CACHE 이름의 v 번호를 올린다.
 */
const CACHE = 'bro-office-v5';
const SHELL = ['./', './index.html', './manifest.json', './assets/icon-192.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(SHELL).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  // 현황 데이터는 언제나 네트워크 우선, 캐시에 남기지 않는다.
  if (url.pathname.endsWith('/data.json') || url.pathname.endsWith('data.json')) {
    event.respondWith(fetch(req.url, { cache: 'no-store' }));
    return;
  }

  // 페이지 이동은 network-first (오프라인일 때만 캐시된 화면)
  if (req.mode === 'navigate') {
    event.respondWith(
      // 화면(HTML)은 브라우저 HTTP 캐시도 건너뛰고 항상 새로 받는다.
      fetch(req, { cache: 'no-store' })
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match('./index.html').then((hit) => hit || caches.match('./')))
    );
    return;
  }

  // 정적 자원은 캐시 우선 후 갱신
  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      });
    })
  );
});
