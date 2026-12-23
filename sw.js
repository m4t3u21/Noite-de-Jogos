/* Modo offline: guarda os arquivos do site na primeira abertura. */
const CACHE = 'noite-de-jogos-20261223j';
const ARQUIVOS = [
  './',
  'index.html',
  'style.css?v=20261223j',
  'dados.js?v=20261223j',
  'sorteio.js?v=20261223j',
  'duelo.js?v=20261223j',
  'app.js?v=20261223j',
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
  const ehHtml = evento.request.mode === 'navigate' || new URL(evento.request.url).pathname.endsWith('.html');
  if (ehHtml) { evento.respondWith(fetch(evento.request).catch(() => caches.match(evento.request, { ignoreSearch: true }))); return; }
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
