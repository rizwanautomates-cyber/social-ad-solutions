const C="sas-dashboard-v8";const HOME="/dashboard-app";const A=[HOME,"/dashboard-app/manifest.webmanifest","/api/sas-dash-icon-192","/api/sas-dash-icon-512"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(A.map(u=>fetch(u,{cache:"reload"}).then(r=>{if(r.ok&&!r.redirected)return c.put(u,r.clone());})))));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET")return;const u=new URL(q.url);if(u.origin!==location.origin)return;
if(q.mode==="navigate"){e.respondWith(fetch(q,{cache:"no-store"}).then(r=>{if(r.ok&&!r.redirected){const cl=r.clone();caches.open(C).then(c=>c.put(HOME,cl));}return r;}).catch(()=>caches.match(HOME).then(r=>r||new Response("<h1>Offline</h1><p>Internet on karke dobara kholein.</p>",{headers:{"Content-Type":"text/html"}}))));return;}
e.respondWith(fetch(q).then(r=>{if(r.ok&&!r.redirected){const cl=r.clone();caches.open(C).then(c=>c.put(q,cl));}return r;}).catch(()=>caches.match(q)));});
