// Cache-first so the booth keeps working if the venue Wi-Fi drops.
const CACHE = 'photobooth-v22';
const ASSETS = ['./', './index.html', './style.css', './manifest.json', './qr.js',
  './mediapipe/face_mesh.js', './mediapipe/face_mesh.binarypb', './mediapipe/face_mesh_solution_packed_assets.data', './mediapipe/face_mesh_solution_packed_assets_loader.js',
  './mediapipe/face_mesh_solution_simd_wasm_bin.js', './mediapipe/face_mesh_solution_simd_wasm_bin.wasm', './mediapipe/face_mesh_solution_wasm_bin.js', './mediapipe/face_mesh_solution_wasm_bin.wasm'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
