// Mở được app khi mất mạng: ưu tiên bản mới, lỗi mạng thì dùng bản đã lưu
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open('sotay').then(c => c.put(r, copy)); }
      return res;
    }).catch(() => caches.match(r))
  );
});
