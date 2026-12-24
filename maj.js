// Version iPhone : garde l'application et la progression dans le téléphone, et prend les nouveautés
{const u=f=>new URL(f,location.href.replace(/[^/]*([?#].*)?$/,'')).href,hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const appli=navigator.standalone||matchMedia('(display-mode:standalone)').matches,ios=/iPhone|iPad/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1;
let e;const dit=(t,ok)=>{if(!e){e=document.createElement('div');e.id='maj';e.setAttribute('role','status');document.body.append(e)}e.hidden=!t;e.innerHTML=t;if(ok)setTimeout(()=>{e.hidden=true},ok)};
addEventListener('click',x=>{const b=x.target.closest?.('[data-maj]');if(!b)return;b.dataset.maj=='1'?location.reload():dit('')});
// Seconde copie de la progression, au cas où le téléphone viderait la première
const base=new Promise((ok,ko)=>{const q=indexedDB.open('roi-livre',1);q.onupgradeneeded=()=>q.result.createObjectStore('d');q.onsuccess=()=>ok(q.result);q.onerror=()=>ko(q.error)}),n=s=>Object.keys(s?.f||{}).length+Object.keys(s?.l?.en?.j||{}).length+Object.keys(s?.l?.pt?.j||{}).length;
let to;self.SAUVE=s=>{clearTimeout(to);to=setTimeout(async()=>{try{const b=await base;b.transaction('d','readwrite').objectStore('d').put(JSON.parse(JSON.stringify(s)),'s')}catch{}},300)};
addEventListener('DOMContentLoaded',()=>base.then(b=>{const r=b.transaction('d').objectStore('d').get('s');r.onsuccess=()=>{if(r.result&&n(r.result)>0&&!n(LIVRE.S))LIVRE.S=r.result}}).catch(()=>{}));
let neuf=0,vu=0;
const prend=async()=>{vu=Date.now();let L;const C=await caches.open('roi'),pret=await C.match(u('complet'));try{const r=await fetch(u('fichiers.json'),{cache:'no-store'});if(!r.ok)throw 0;L=await r.json()}catch{if(!pret)dit('Ouvre l’application une fois avec Internet, jusqu’au bout, pour l’enregistrer.',9e3);return}
 if(pret&&await pret.text()==L.v)return;
 const N=pret?await caches.open('roi-neuf'):C,a=async(c,f)=>(await c.match(u(f)))?.headers.get('x-h')==L.f[f][0],F=Object.keys(L.f),T=F.reduce((s,f)=>s+L.f[f][1],0);let fait=0,rate=0,i=0;
 const mot=()=>pret||dit(`Enregistrement dans ton téléphone : ${Math.floor(100*fait/T)} %. Tu peux déjà lire.`);mot();
 const un=async()=>{while(i<F.length&&rate<4){const f=F[i++];try{if(!await a(C,f)&&!(pret&&await a(N,f))){const r=await fetch(u(f)+'?neuf='+L.f[f][0],{cache:'reload'});if(!r.ok)throw 0;const b=await r.arrayBuffer();if(hex(await crypto.subtle.digest('SHA-256',b)).slice(0,16)!=L.f[f][0])throw 0;await N.put(u(f),new Response(b,{headers:{'content-type':r.headers.get('content-type')||'application/octet-stream','x-h':L.f[f][0]}}))}fait+=L.f[f][1];mot()}catch(z){rate++;if(z?.name=='QuotaExceededError')rate=99}}};
 await Promise.all(Array.from({length:6},un));
 if(rate){if(!pret)dit(rate>=99?'Il n’y a plus assez de place dans ton téléphone. Il faut environ 100 Mo libres.':'L’enregistrement s’est interrompu. Rouvre l’application avec Internet, il reprendra.',9e3);return}
 if(pret){for(const q of await N.keys())await C.put(q,await N.match(q));await caches.delete('roi-neuf');const G=new Set([...F.map(u),u('complet')]);for(const q of await C.keys())if(!G.has(q.url))await C.delete(q)}
 await C.put(u('complet'),new Response(L.v));if(pret)neuf=1;
 pret?dit('De nouvelles pages sont arrivées. <button data-maj="1">Les ouvrir</button><button data-maj="0">Plus tard</button>'):dit('C’est enregistré. Tout marche maintenant sans Internet.',4e3)};
addEventListener('load',async()=>{if(ios&&!appli)return dit('Pour l’installer : touche Partager dans Safari, puis « Sur l’écran d’accueil ». <button data-maj="0">D’accord</button>');
 if(!('serviceWorker'in navigator)||!self.caches)return;try{await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready;navigator.storage?.persist?.().catch(()=>{});await prend()}catch{}});
document.addEventListener('visibilitychange',()=>{if(document.hidden||ios&&!appli)return;if(neuf&&document.querySelector('#on button'))return location.reload();if(vu&&Date.now()-vu>18e5)prend().catch(()=>{})});}
