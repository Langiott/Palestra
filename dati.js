// Archivio sul telefono (IndexedDB), con la stessa interfaccia usata dalla pagina
{
const open=new Promise((ok,no)=>{const q=indexedDB.open("scheda-palestra",1);q.onupgradeneeded=()=>q.result.createObjectStore("d");q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
open.catch(()=>{});
const tx=async(mode,f)=>{const d=await open;return new Promise((ok,no)=>{const x=d.transaction("d",mode),q=f(x.objectStore("d"));x.oncomplete=()=>ok(q?.result);x.onerror=x.onabort=()=>no({code:x.error?.name=="QuotaExceededError"?"quota_exceeded":"unavailable"})})};
const range=c=>IDBKeyRange.bound(c+"/",c+"/\uffff");
const subs={},read=async c=>{const[k,v]=await Promise.all([tx("readonly",s=>s.getAllKeys(range(c))),tx("readonly",s=>s.getAll(range(c)))]);return{docs:k.map((p,i)=>({id:p.slice(c.length+1),data:()=>v[i]})),empty:!k.length,metadata:{fromCache:false}}};
const db={
 doc:p=>({set:v=>tx("readwrite",s=>s.put(v,p)),delete:()=>tx("readwrite",s=>s.delete(p))}),
 collection:c=>({onSnapshot(f,no){read(c).then(f,no)}})};
window.claude={use:async n=>{if(n!="db")return null;await open;return db}};

const all=async()=>{const[k,v]=await Promise.all([tx("readonly",s=>s.getAllKeys()),tx("readonly",s=>s.getAll())]);return Object.fromEntries(k.map((p,i)=>[p,v[i]]))};
const okPath=p=>/^(pesi|note|foto|cal|fatte|testi|mie)\/[\w.~-]{1,120}$/.test(p);
addEventListener("DOMContentLoaded",()=>{
 const $=i=>document.getElementById(i),say=m=>$("bkM").textContent=m;
 $("bkS").onclick=async()=>{try{const d=new Date,n="scheda-palestra-"+[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,"0")).join("-")+".json";
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify({app:"scheda-palestra",v:1,dati:await all()})],{type:"application/json"}));a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);say("Copia salvata nei download: "+n)}catch{say("Copia non riuscita, riprova.")}};
 $("bkF").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;let o;try{o=JSON.parse(await f.text())}catch{}
  if(o?.app!="scheda-palestra"||!o.dati||typeof o.dati!="object")return say("Questo file non è una copia della scheda.");
  const L=Object.entries(o.dati).filter(([p,v])=>okPath(p)&&v&&typeof v=="object");
  try{const ora=await all();// tiene il dato più recente tra copia e telefono
   const nuovi=L.filter(([p,v])=>!(ora[p]?.t>v.t));await tx("readwrite",s=>{for(const[p,v]of nuovi)s.put(v,p)});
   say(`Ripristinati ${nuovi.length} dati.`);setTimeout(()=>location.reload(),900)}catch{say("Ripristino non riuscito: nessun dato cambiato.")}};
});
if("serviceWorker"in navigator&&location.protocol!="file:")navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{});
}
