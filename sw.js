// v2 - Service worker mínimo: permite instalar como app. Sempre busca a versão mais nova na rede.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request.url, {cache: 'no-store'}).catch(() => new Response('<meta charset="utf-8"><p style="font-family:sans-serif;padding:24px">Sem internet. Conecte-se para usar a ferramenta de verbas.</p>', {headers: {'Content-Type': 'text/html; charset=utf-8'}})));
  }
});
