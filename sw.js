/* Service worker sederhana: dipakai halaman untuk menampilkan notifikasi (wajib di Android/HP) */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
    if (list.length && list[0].focus) return list[0].focus();
    if (self.clients.openWindow) return self.clients.openWindow("./");
  }));
});
