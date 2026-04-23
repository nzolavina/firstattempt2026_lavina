const VERSION = 'v5'
const APP_SHELL_CACHE = `app-shell-${VERSION}`
const RUNTIME_CACHE = `runtime-${VERSION}`
const IMAGE_CACHE = `images-${VERSION}`

const APP_SHELL_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json?v=4',
  '/favicon.svg',
  '/icons/university-seal-192.png?v=4',
  '/icons/university-seal-512.png?v=4',
  '/avatars/profile-random.jpg',
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(APP_SHELL_CACHE).then((cache) => cache.addAll(APP_SHELL_ASSETS)),
  )
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => ![APP_SHELL_CACHE, RUNTIME_CACHE, IMAGE_CACHE].includes(key))
          .map((key) => caches.delete(key)),
      ),
    ),
  )
  self.clients.claim()
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') {
    return
  }

  const url = new URL(request.url)

  // Ignore unsupported schemes (e.g., chrome-extension://) and cross-origin requests.
  if (!url.protocol.startsWith('http') || url.origin !== self.location.origin) {
    return
  }

  // Network-first for app icons so branding updates are seen immediately.
  if (url.pathname.startsWith('/icons/')) {
    event.respondWith(networkFirstAsset(request, IMAGE_CACHE))
    return
  }

  // Cache-first for static images/icons.
  if (request.destination === 'image') {
    event.respondWith(cacheFirst(request, IMAGE_CACHE))
    return
  }

  // Stale-while-revalidate for scripts/styles/fonts for instant repeat loads.
  if (
    request.destination === 'script' ||
    request.destination === 'style' ||
    request.destination === 'font'
  ) {
    event.respondWith(staleWhileRevalidate(request, RUNTIME_CACHE))
    return
  }

  // Network-first for HTML navigations with offline fallback to cached shell.
  if (request.mode === 'navigate' || request.destination === 'document') {
    event.respondWith(networkFirst(request, APP_SHELL_CACHE, '/index.html'))
    return
  }

  // Default strategy for same-origin GET requests.
  if (url.origin === self.location.origin) {
    event.respondWith(staleWhileRevalidate(request, RUNTIME_CACHE))
  }
})

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName)
  const cached = await cache.match(request)
  if (cached) {
    return cached
  }

  const response = await fetch(request)
  cache.put(request, response.clone())
  return response
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName)
  const cached = await cache.match(request)

  const networkPromise = fetch(request)
    .then((response) => {
      if (response && response.status === 200) {
        cache.put(request, response.clone())
      }
      return response
    })
    .catch(() => cached)

  return cached || networkPromise
}

async function networkFirst(request, cacheName, fallbackUrl) {
  const cache = await caches.open(cacheName)

  try {
    const response = await fetch(request)
    if (response && response.status === 200) {
      cache.put(request, response.clone())
    }
    return response
  } catch {
    const cached = await cache.match(request)
    if (cached) {
      return cached
    }

    const fallback = await cache.match(fallbackUrl)
    if (fallback) {
      return fallback
    }

    return new Response('Offline', {
      status: 503,
      statusText: 'Offline',
      headers: { 'Content-Type': 'text/plain' },
    })
  }
}

async function networkFirstAsset(request, cacheName) {
  const cache = await caches.open(cacheName)

  try {
    const response = await fetch(request)
    if (response && response.status === 200) {
      cache.put(request, response.clone())
    }
    return response
  } catch {
    const cached = await cache.match(request)
    if (cached) {
      return cached
    }

    return new Response('', {
      status: 504,
      statusText: 'Gateway Timeout',
    })
  }
}
