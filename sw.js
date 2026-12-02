// 예전 '빛글 전광판' 서비스 워커를 정리하고 스스로 해제합니다. (같은 주소의 폰 브릿지 캐시는 건드리지 않음)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('bitgeul-')).map(k => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach(c => c.navigate('/phone-bridge/').catch(() => {}));
  })());
});
