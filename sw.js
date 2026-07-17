/* =========================================================
   Service Worker — Keuangan Keluarga · Tumbuh Jenius Kids
   Naikkan VERSI setiap kali index.html diubah, supaya pengguna
   mendapat versi baru dan cache lama dibersihkan.
   ========================================================= */
const VERSI = 'v1.0.0';
const CACHE_INTI = 'tjk-keuangan-inti-' + VERSI;
const CACHE_LUAR = 'tjk-keuangan-luar-' + VERSI;

/* Berkas yang harus tersedia meski tanpa internet */
const INTI = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png'
];

/* ---------- PASANG ---------- */
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_INTI)
      .then(c => c.addAll(INTI))
      .then(() => self.skipWaiting())
  );
});

/* ---------- AKTIFKAN: buang cache versi lama ---------- */
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(k => Promise.all(
        k.filter(n => n.startsWith('tjk-keuangan-') && n !== CACHE_INTI && n !== CACHE_LUAR)
         .map(n => caches.delete(n))
      ))
      .then(() => self.clients.claim())
  );
});

/* ---------- AMBIL BERKAS ---------- */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  const seasal = url.origin === self.location.origin;

  /* 1. Membuka halaman: coba jaringan dulu supaya versi baru cepat masuk,
        kalau gagal (offline) ambil dari cache. */
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(res => {
          const salinan = res.clone();
          caches.open(CACHE_INTI).then(c => c.put('./index.html', salinan));
          return res;
        })
        .catch(() => caches.match('./index.html').then(r => r || caches.match('./')))
    );
    return;
  }

  /* 2. Berkas milik sendiri (ikon, manifest): cache dulu, cepat dan hemat. */
  if (seasal) {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        if (res && res.status === 200) {
          const salinan = res.clone();
          caches.open(CACHE_INTI).then(c => c.put(req, salinan));
        }
        return res;
      }).catch(() => hit))
    );
    return;
  }

  /* 3. Berkas luar (Google Fonts): pakai cache sambil diperbarui diam-diam.
        Kalau offline, huruf jatuh ke font bawaan sistem. Aplikasi tetap jalan. */
  e.respondWith(
    caches.open(CACHE_LUAR).then(c =>
      c.match(req).then(hit => {
        const segar = fetch(req).then(res => {
          if (res && (res.status === 200 || res.type === 'opaque')) c.put(req, res.clone());
          return res;
        }).catch(() => hit);
        return hit || segar;
      })
    )
  );
});

/* ---------- PESAN DARI HALAMAN ---------- */
self.addEventListener('message', e => {
  if (e.data === 'lewati-antrean') self.skipWaiting();
});
