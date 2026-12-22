// 通信がないときも開けるように、画面の部品を端末に置いておく
const V='kippu-v12',FILES=['./','index.html','css/style.css','js/xlsx.js','js/store.js','js/app.js','manifest.webmanifest','icons/line2-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kippu-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open(V).then(async c=>await c.match(e.request)||fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r})));return}
  if(u.origin!==location.origin)return;
  // 新しい版を優先し、3秒で届かなければ手元の版を使う
  e.respondWith(caches.open(V).then(async c=>{
    const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}),hit=await c.match(e.request,{ignoreSearch:true});
    if(!hit)return net;net.catch(()=>{});return Promise.race([net.then(r=>r.ok?r:hit).catch(()=>hit),new Promise(r=>setTimeout(()=>r(hit),3000))]);
  }));
});
