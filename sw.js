/* Modo offline: guarda os arquivos do site na primeira abertura. */
const CACHE = 'noite-de-jogos-20261222c';
const ARQUIVOS = [
  './',
  'index.html',
  'style.css?v=20261222c',
  'dados.js?v=20261222c',
  'sorteio.js?v=20261222c',
  'app.js?v=20261222c',
  'manifest.webmanifest',
  'icon.svg'
];

self.addEventListener('install', evento => {
  evento.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', evento => {
  evento.waitUntil(
    caches.keys()
      .then(chaves => Promise.all(chaves.filter(c => c !== CACHE).map(c => caches.delete(c))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', evento => {
  if (evento.request.method !== 'GET') return;
  evento.respondWith(
    caches.match(evento.request, { ignoreSearch: true }).then(guardado => {
      const rede = fetch(evento.request).then(resposta => {
        if (resposta.ok && new URL(evento.request.url).origin === self.location.origin) {
          const copia = resposta.clone();
          caches.open(CACHE).then(cache => cache.put(evento.request, copia));
        }
        return resposta;
      }).catch(() => guardado || caches.match('index.html'));
      // Mostra o guardado na hora e atualiza por trás; sem guardado, espera a rede.
      return guardado || rede;
    })
  );
});
