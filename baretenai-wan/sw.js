// This service worker ships only in the GitHub Pages folder. Its cache is per project path.
const scope = self.registration.scope
const prefix = 'baretenai-wan:' + encodeURIComponent(scope) + ':'
const cacheName = prefix + '2f542d673c1c50df'
const absolute = path => new URL(path, scope).href
const html = absolute('./index.html')
const ranking = absolute('./ranking.js')
const assets = new Set([html, ranking, absolute('./manifest.webmanifest'),
  ...["./art/favicon-32.png","./art/apple-180.png","./art/icon-192.png","./art/icon-512.png","./art/maskable-512.png"].map(absolute)])

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName)
    await cache.addAll([...assets].map(url => new Request(url, { cache: 'reload' })))
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const obsolete = (await caches.keys()).filter(key => key.startsWith(prefix) && key !== cacheName)
    await Promise.all(obsolete.map(key => caches.delete(key)))
    await self.clients.claim()
  })())
})

async function serve(request, key) {
  const cache = await caches.open(cacheName).catch(() => null)
  const dynamic = key === html || key === ranking
  if (cache && !dynamic) {
    const hit = await cache.match(key)
    if (hit) return hit
  }
  try {
    const response = await fetch(request, { cache: 'no-store' })
    if (cache && response.status === 200 && !response.redirected) {
      await cache.put(key, response.clone()).catch(() => {})
    }
    return response
  } catch (error) {
    const saved = cache && await cache.match(key)
    if (saved) return saved
    throw error
  }
}

self.addEventListener('fetch', event => {
  const request = event.request
  const key = request.url === scope ? html : request.url
  if (request.method !== 'GET' || !assets.has(key) || request.headers.has('Range')) return
  event.respondWith(serve(request, key))
})
