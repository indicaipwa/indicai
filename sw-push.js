// Avisos no celular (Web Push). Carregado pelo service worker gerado pelo vite-plugin-pwa
// (workbox.importScripts em vite.config.ts). Quem envia é a Edge Function "notificar".

self.addEventListener('push', (e) => {
  let msg = {}
  try {
    msg = e.data ? e.data.json() : {}
  } catch {
    /* aviso sem conteúdo */
  }
  const escopo = self.registration.scope
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((janelas) => {
      // App aberto: atualiza a lista e as sugestões.
      janelas.forEach((j) => j.postMessage({ tipo: 'push', url: msg.url || '' }))
      return self.registration.showNotification(msg.title || 'Indicaí', {
        body: msg.body || '',
        icon: new URL('icons/icon-192.png', escopo).href,
        badge: new URL('icons/badge-96.png', escopo).href,
        image: msg.image,
        tag: msg.tag,
        renotify: !!msg.tag,
        data: { url: msg.url || '#/' },
      })
    }),
  )
})

self.addEventListener('notificationclick', (e) => {
  e.notification.close()
  const url = new URL(e.notification.data?.url || '#/', self.registration.scope).href
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((janelas) => {
      const j = janelas.find((w) => w.url.startsWith(self.registration.scope))
      if (j) return j.focus().then(() => j.navigate(url)).catch(() => self.clients.openWindow(url))
      return self.clients.openWindow(url)
    }),
  )
})
