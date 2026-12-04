// Guia Terraria: funciona sem internet depois da primeira visita.
const V='tg-v7';
const CORE=['./','index.html','comum.css','menu.js','extras.js','busca.json','favicon.png','progressao.html','chefes.html','npcs.html','eventos.html','criaturas.html','biomas.html','armas.html','enciclopedia.html','enc.js','enc-vanilla.json','calculadora.html','sacola.html','vila.html','comparador.html','onde.html','guia-equipamento.html','mobilidade.html','minerios.html','pilones.html','efeitos.html','lojas.html','melhorias.html','dinheiro.html','dicas.html','calamity.html','fargo.html','thorium.html','spirit.html','img/enc-materiais.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>{
  const net=fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res}).catch(()=>hit||(r.mode==='navigate'?c.match('index.html'):undefined));
  return hit||net})))});
