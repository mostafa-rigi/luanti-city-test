/*
 * Cross-origin isolation + cache helper.
 * Same-origin game files live under an immutable release directory, so they
 * are cache-first. The entry page itself stays network-first so fixes arrive.
 */
'use strict';

const CACHE = 'luanti-light-touch-v2-663f7017ad2a';

self.addEventListener('install', () => { self.skipWaiting(); });

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('luanti-light-touch-') && k !== CACHE)
      .map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

function withIsolation(response) {
  if (!response || response.status === 0 || response.type === 'opaque') return response;
  const headers = new Headers(response.headers);
  headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
  headers.set('Cross-Origin-Resource-Policy', 'same-origin');
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const immutable = /\/663f7017ad2a\//.test(url.pathname);
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (immutable) {
      const hit = await cache.match(request, {ignoreSearch:true});
      if (hit) return withIsolation(hit.clone());
    }
    try {
      const response = await fetch(request);
      if (immutable && response.ok) {
        event.waitUntil(cache.put(request, response.clone()).catch(() => {}));
      }
      return withIsolation(response);
    } catch (err) {
      const hit = await cache.match(request, {ignoreSearch:true});
      if (hit) return withIsolation(hit.clone());
      throw err;
    }
  })());
});
