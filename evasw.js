// Service worker removed 31 Dec 2026 (ads turned off). It unregisters itself.
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.registration.unregister()); });
