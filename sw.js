// Giữ file tĩnh của app để mở nhanh và mở được khi mất mạng. Không đụng tới dữ liệu của hai đứa. Đổi BAN mỗi lần cập nhật app.
const BAN='nha-app-1',FILES=['./','app.css','app.js','kho.js','canh.js','map.js','exifr.js','jszip.js','config.js','manifest.webmanifest','icons/icon-192.png','icons/apple-touch-icon.png','fonts/mali-latin-ext-600-normal.woff2','fonts/mali-latin-ext-700-normal.woff2','fonts/nunito-latin-ext-wght-normal.woff2','fonts/mali-vietnamese-600-normal.woff2','fonts/mali-vietnamese-700-normal.woff2','fonts/nunito-vietnamese-wght-normal.woff2','fonts/mali-latin-600-normal.woff2','fonts/mali-latin-700-normal.woff2','fonts/nunito-latin-wght-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(BAN).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nha-app-')&&x!==BAN).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.endsWith('/config.js'))return e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>caches.match('config.js')));
  e.respondWith(caches.open(BAN).then(c=>c.match(e.request.mode==='navigate'?'./':e.request)).then(r=>r||fetch(e.request)));
});
