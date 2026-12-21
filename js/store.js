// 端末の中（IndexedDB）だけに保存する小さなデータベース。外部には何も送らない。
{
let idb;const docs=new Map(),subs=new Set(),chan='BroadcastChannel' in self?new BroadcastChannel('kippu'):null;
const wait=q=>new Promise((ok,ng)=>{q.onsuccess=()=>ok(q.result);q.onerror=()=>ng(q.error)});
const load=async()=>{const t=idb.transaction('docs').objectStore('docs'),[k,v]=await Promise.all([wait(t.getAllKeys()),wait(t.getAll())]);docs.clear();k.forEach((x,i)=>docs.set(x,v[i]))};
const fire=()=>subs.forEach(f=>f()),meta={fromCache:false};
const snap=p=>({id:p.split('/').pop(),exists:docs.has(p),data:()=>docs.get(p),metadata:meta});
const write=fn=>new Promise((ok,ng)=>{const t=idb.transaction(['docs','files'],'readwrite',{durability:'strict'});t.oncomplete=ok;t.onerror=t.onabort=()=>ng({code:t.error?.name==='QuotaExceededError'?'quota_exceeded':'unavailable'});fn(t)});
const put=async list=>{const c=list.map(([p,v])=>[p,JSON.parse(JSON.stringify(v))]);await write(t=>{for(const [p,v] of c)t.objectStore('docs').put(v,p)});for(const [p,v] of c)docs.set(p,v);fire();chan?.postMessage(1)};
const listen=(f,read)=>{const g=()=>f(read());subs.add(g);queueMicrotask(g);return()=>subs.delete(g)};
window.Store={
  async open(){const q=indexedDB.open('kippu',1);q.onupgradeneeded=()=>{q.result.createObjectStore('docs');q.result.createObjectStore('files')};idb=await wait(q);await load();navigator.storage?.persist?.().catch(()=>{});if(chan)chan.onmessage=()=>load().then(fire)},
  doc:p=>({set:v=>put([[p,v]]),delete:async()=>{await write(t=>t.objectStore('docs').delete(p));docs.delete(p);fire();chan?.postMessage(1)},onSnapshot:f=>listen(f,()=>snap(p))}),
  collection:c=>({onSnapshot:f=>listen(f,()=>({docs:[...docs.keys()].filter(k=>k.startsWith(c+'/')).map(snap),metadata:meta}))}),
  putAll:put,
  getFile:k=>wait(idb.transaction('files').objectStore('files').get(k)),
  setFile:(k,v)=>write(t=>t.objectStore('files').put(v,k)),
};
}
