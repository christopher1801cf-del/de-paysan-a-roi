// Version enregistrée dans le téléphone : la progression reste sur l'appareil, aucune IA, aucun envoi
{const base=new Promise((ok,ko)=>{const q=indexedDB.open('paysan-a-roi',1);q.onupgradeneeded=()=>q.result.createObjectStore('d');q.onsuccess=()=>ok(q.result);q.onerror=()=>ko(q.error)});
const op=async(mode,f)=>{const b=await base;return new Promise((ok,ko)=>{const t=b.transaction('d',mode),r=f(t.objectStore('d'));t.oncomplete=()=>ok(r?.result);t.onerror=t.onabort=()=>ko(t.error)})};
const nom=p=>p.split('/').pop(),tout=async()=>{const k=await op('readonly',s=>s.getAllKeys()),v=await op('readonly',s=>s.getAll());return k.map((id,i)=>({id,data:v[i]}))};
const db={collection:()=>({get:async()=>({metadata:{fromCache:false},docs:(await tout()).map(o=>({id:o.id,data:()=>o.data}))})}),doc:p=>({set:v=>op('readwrite',s=>s.put(v,nom(p))),delete:()=>op('readwrite',s=>s.delete(nom(p)))})};
self.claude={use:async n=>n=='db'?db:n=='user'?{id:async()=>'moi'}:null};
// La sauvegarde en un code à copier : elle permet de changer de téléphone, ou de reprendre la progression d'ailleurs
const flux=async(o,T)=>new Uint8Array(await new Response(new Blob([o]).stream().pipeThrough(T)).arrayBuffer());
const code=async()=>{const u=await flux(JSON.stringify(Object.fromEntries((await tout()).map(o=>[o.id,o.data]))),new CompressionStream('deflate-raw'));let s='';u.forEach(b=>s+=String.fromCharCode(b));return'ROI1.'+btoa(s)};
const lireCode=async t=>{t=t.replace(/\s+/g,'');if(!t.startsWith('ROI1.'))throw 0;const o=JSON.parse(new TextDecoder().decode(await flux(Uint8Array.from(atob(t.slice(5)),c=>c.charCodeAt(0)),new DecompressionStream('deflate-raw'))));if(!o||typeof o!='object'||!Object.keys(o).length||!Object.entries(o).every(([k,v])=>/^[\w-]{1,60}$/.test(k)&&v&&typeof v=='object'))throw 0;return o};
const el=i=>document.getElementById(i),dit=(t,c='')=>{const e=el('loc');if(e){e.hidden=!t;e.className=c;e.innerHTML=t?`<p role="status">${t}</p>`:''}};
self.SAUV=()=>`<section class="gsa" id="sauv"><h2>Ta sauvegarde</h2><p>Ta progression est enregistrée dans cet appareil seulement. Si tu supprimes l’appli, elle disparaît. Copie ton code de temps en temps et garde-le dans tes notes.</p><button data-loc="copie">Copier mon code</button><p id="lmsg" role="status"></p>
 <details><summary>Reprendre une progression</summary><p>Colle ici ton code. Il commence par ROI1. et il remplace la progression de cet appareil.</p><label class="hid" for="lcode">Ton code de sauvegarde</label><textarea id="lcode" rows="4" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ROI1.…"></textarea><button data-loc="reprend">Reprendre cette progression</button></details></section>`;
document.addEventListener('click',async e=>{const a=e.target.closest?.('[data-loc]')?.dataset.loc;if(!a)return;e.stopPropagation();const m=el('lmsg');
 if(a=='ferme')return void dit('');if(a=='maj')return void location.reload();
 if(a=='copie'){try{const p=code();try{await navigator.clipboard.write([new ClipboardItem({'text/plain':p.then(t=>new Blob([t],{type:'text/plain'}))})])}catch{await navigator.clipboard.writeText(await p)}m.textContent='Ton code est copié. Colle-le dans tes notes.';const n=(await tout()).find(x=>x.id=='f-ia')?.data?.nb||0;try{localStorage.setItem('roi:copie',n)}catch{}}catch{const t=el('lcode');t.closest('details').open=true;t.value=await code();t.select();m.textContent='La copie n’a pas marché. Ton code est affiché ci-dessous, copie-le à la main.'}}
 if(a=='reprend')try{await self.REPRISE(el('lcode').value)}catch{m.textContent='Ce code n’est pas complet. Copie-le en entier, du début à la fin.'}},true);
self.REPRISE=async t=>{const o=await lireCode(t),n=d=>d?.nb||0,ici=n((await tout()).find(x=>x.id=='f-ia')?.data),la=n(o['f-ia']);
 if(ici&&!confirm(`Cet appareil a ${ici} bonnes réponses, le code en a ${la}. Remplacer la progression de cet appareil ?`))return false;
 await op('readwrite',s=>{s.clear();for(const[k,v]of Object.entries(o))s.put(v,k)});try{localStorage.setItem('roi:venu','1')}catch{}location.hash='ecole';location.reload();return true};
// Les pages qui ne vivent qu'avec l'IA ramènent à l'accueil
const garde=()=>{if(/^#(defi|actus|salle-maitre|plus)$/.test(location.hash))location.replace('#ecole')};garde();addEventListener('hashchange',garde);
// L'enregistrement des fichiers, avec vérification de chacun
const appli=navigator.standalone||matchMedia('(display-mode:standalone)').matches,ios=/iPhone|iPad/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1;
const url=f=>new URL(f,document.baseURI.replace(/[^/]*([?#].*)?$/,'')).href,hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
self.HORSAPP=()=>ios&&!appli;let neuf=0,vuA=0;
async function prend(){vuA=Date.now();let L;try{const r=await fetch(url('fichiers.json'),{cache:'no-store'});if(!r.ok)throw 0;L=await r.json()}catch{if(!await(await caches.open('roi')).match(url('complet')))dit('L’appli n’est pas encore enregistrée. Ouvre-la une fois avec Internet, jusqu’au bout.','al');return}
 const C=await caches.open('roi'),pret=await C.match(url('complet'));if(pret&&await pret.text()==L.v)return;
 const N=pret?await caches.open('roi-neuf'):C,a=async(c,f)=>(await c.match(url(f)))?.headers.get('x-h')==L.f[f][0],F=Object.keys(L.f),T=F.reduce((n,f)=>n+L.f[f][1],0);let fait=0,rate=0,i=0;
 const vu=()=>pret||dit(`<b>Enregistrement dans ton téléphone : ${Math.floor(100*fait/T)} %</b> Tu peux déjà jouer, mais garde l’appli ouverte.<i style="width:${100*fait/T}%"></i>`);vu();
 const un=async()=>{while(i<F.length&&rate<4){const f=F[i++];try{if(!await a(C,f)&&!(pret&&await a(N,f))){const r=await fetch(url(f)+'?neuf='+L.f[f][0],{cache:'reload'});if(!r.ok)throw 0;const b=await r.arrayBuffer();if(hex(await crypto.subtle.digest('SHA-256',b)).slice(0,16)!=L.f[f][0])throw 0;await N.put(url(f),new Response(b,{headers:{'content-type':r.headers.get('content-type')||'application/octet-stream','x-h':L.f[f][0]}}))}fait+=L.f[f][1];vu()}catch(z){rate++;if(z?.name=='QuotaExceededError')rate=99}}};
 await Promise.all(Array.from({length:6},un));
 if(rate){if(!pret)dit(rate>=99?'Il n’y a plus assez de place dans ton téléphone. Il faut environ 60 Mo libres.':'L’enregistrement s’est interrompu. Ferme l’appli et rouvre-la avec Internet, il reprendra où il en était.','al');return}
 if(pret){for(const q of await N.keys())await C.put(q,await N.match(q));await caches.delete('roi-neuf');const G=new Set([...F.map(url),url('complet')]);for(const q of await C.keys())if(!G.has(q.url))await C.delete(q)}
 await C.put(url('complet'),new Response(L.v));
 if(pret)neuf=1;dit(pret?'Une nouvelle version est prête. <button data-loc="maj">L’ouvrir</button>':'<b>C’est enregistré.</b> L’appli marche maintenant sans Internet. <button data-loc="ferme">D’accord</button>','ok')}
addEventListener('load',async()=>{if(ios&&!appli)return dit('<b>Pour l’installer :</b> touche le bouton Partager de Safari, puis « Sur l’écran d’accueil ». Ouvre-la ensuite depuis son icône, c’est là que tout s’enregistre.');
 if(!('serviceWorker'in navigator)||!self.caches)return;try{await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready;navigator.storage?.persist?.().catch(()=>{});await prend()}catch{}});
// De retour dans l'appli : elle prend seule la nouvelle version, sauf en pleine lecture ou en plein test
document.addEventListener('visibilitychange',()=>{if(document.hidden||self.HORSAPP())return;if(neuf&&!document.body.classList.contains('lec'))return location.reload();if(vuA&&Date.now()-vuA>18e5)prend().catch(()=>{})});}
