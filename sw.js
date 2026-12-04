const C="mathe-q1-v2", F=["index.html", "vektoren-bestimmen.html", "vektor-laenge.html", "vektor-winkel.html", "gerade-aufstellen.html", "punktprobe-gerade.html", "lagebeziehung-geraden.html", "lgs2.html", "lgs3.html", "ebene.html", "gerade-punkt.html", "punktprobe.html", "manifest.json", "icon-192.png", "icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener("fetch",e=>{e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{});return r;}).catch(()=>caches.match(e.request)));});
