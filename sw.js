// Endereço antigo: substitui o app guardado no aparelho e mantém os avisos chegando
// até a pessoa ligar os avisos no endereço novo.
importScripts('sw-push.js')
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
