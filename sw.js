// Nowy przedmiot: dopisz jego pliki do PLIKI. Po zmianie listy podbij numer.
const CACHE = 'egzaminy-v17';
const PLIKI = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './plan/', './plan/index.html', './statystyka/', './statystyka/index.html', './statystyka/zadania.js', './wspolczesne/', './wspolczesne/index.html', './wspolczesne/pytania.js', './metodologia/', './metodologia/index.html', './metodologia/pytania.js', './przedsiebiorczosc/', './przedsiebiorczosc/index.html', './przedsiebiorczosc/pytania.js', './makro/', './makro/index.html', './makro/pytania.js', './r/', './r/index.html', './r/pytania.js'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(PLIKI.map(u => new Request(u, { cache: 'reload' }))))); });
// Kasuje tylko własne stare wersje. Pod tą samą domeną są też apki hiszpańska i angielska.
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('egzaminy-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
// Najpierw sieć, bez sieci kopia z pamięci
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});
