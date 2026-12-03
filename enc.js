/* Enciclopédia em estilo de inventário. A página define window.ENC = {sets:[...]} antes de carregar este arquivo. */
(function(){
var CFG=window.ENC,root=document.getElementById('enc');
var RC={'-1':'#828282','0':'#ffffff','1':'#9696ff','2':'#96ff96','3':'#ffc896','4':'#ff9696','5':'#ff96ff','6':'#d2a0ff','7':'#96ff0a','8':'#ffff0a','9':'#05c8ff','10':'#ff2864','11':'#b428ff','12':'#00ffc8','13':'#00ff00','14':'#2b8cff','15':'#9f40ff','16':'#ff4fa0','17':'#ff3030','-11':'#ffaf00','-12':'rainbow'};
var RN={'rainbow':-12,'expert':-12,'master':-11,'quest':-11,'amber':-11,'gray':-1,'grey':-1,'white':0,'blue':1,'green':2,'orange':3,'light red':4,'pink':5,'light purple':6,'lime':7,'yellow':8,'cyan':9,'red':10,'purple':11,'turquoise':12,'pure green':13,'dark blue':14,'violet':15,'hot pink':16,'calamity red':17,'dark orange':3};
var CLN={melee:'corpo a corpo',ranged:'à distância',magic:'mágico',summon:'de invocação',rogue:'ladino',throwing:'de arremesso',bard:'simfônico (bardo)',healer:'radiante (curandeiro)',other:''};
function rnum(r){if(typeof r==='number')return r;r=String(r||'').toLowerCase().trim();if(/^-?\d+$/.test(r))return +r;return RN.hasOwnProperty(r)?RN[r]:0}
function rcol(r){var c=RC[String(rnum(r))];return c||'#ffffff'}
function vel(u){if(!u)return '';return u<=8?'Insanamente rápido':u<=20?'Muito rápido':u<=25?'Rápido':u<=30?'Velocidade média':u<=35?'Lento':u<=45?'Muito lento':u<=55?'Extremamente lento':'Lentíssimo'}
function rec(k){k=+k||0;return k===0?'Sem recuo':k<=1.5?'Recuo extremamente fraco':k<=3?'Recuo muito fraco':k<=4?'Recuo fraco':k<=6?'Recuo médio':k<=7?'Recuo forte':k<=9?'Recuo muito forte':k<=11?'Recuo extremamente forte':'Recuo insano'}
function moeda(c){c=+c||0;if(!c)return '';var p=Math.floor(c/1e6),o=Math.floor(c%1e6/1e4),pr=Math.floor(c%1e4/100),co=c%100,s=[];if(p)s.push(p+' platina');if(o)s.push(o+' ouro');if(pr)s.push(pr+' prata');if(co)s.push(co+' cobre');return s.join(' ')}
function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function norm(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
var css='.enc-sets{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 12px}'+
'.enc-ctrl{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:12px}.enc-ctrl select,.enc-ctrl input{font:15px Nunito,sans-serif;padding:9px 10px;border:2px solid #000;background:#1b2258;color:#fff;min-height:42px}.enc-ctrl input{flex:1 1 200px;max-width:320px}'+
'.enc-count{font:600 14px "Pixelify Sans",sans-serif;color:#c8d0ff;margin:0 0 10px}'+
'.enc-lay{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:18px;align-items:start}'+
'.enc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--sl),1fr));gap:4px;background:rgba(10,14,50,.55);padding:8px;clip-path:polygon(4px 0,calc(100% - 4px) 0,calc(100% - 4px) 4px,100% 4px,100% calc(100% - 4px),calc(100% - 4px) calc(100% - 4px),calc(100% - 4px) 100%,4px 100%,4px calc(100% - 4px),0 calc(100% - 4px),0 4px,4px 4px);box-shadow:inset 0 0 0 4px #0c1036}'+
'.enc-slot{width:100%;aspect-ratio:1;display:grid;place-items:center;padding:0;border:0;cursor:pointer;background:#34418f;clip-path:polygon(3px 0,calc(100% - 3px) 0,calc(100% - 3px) 3px,100% 3px,100% calc(100% - 3px),calc(100% - 3px) calc(100% - 3px),calc(100% - 3px) 100%,3px 100%,3px calc(100% - 3px),0 calc(100% - 3px),0 3px,3px 3px);box-shadow:inset 0 0 0 3px #0c1036,inset 3px 3px 0 3px #4d60c4,inset -3px -3px 0 3px #26306e}'+
'.enc-slot:hover,.enc-slot:focus-visible{background:#4a5cc0;outline:none}.enc-slot[aria-pressed=true]{box-shadow:inset 0 0 0 3px #ffd23f,inset 3px 3px 0 3px #6a7ee6}'+
'.enc-ic{display:block;image-rendering:pixelated;background-repeat:no-repeat}.enc-ic.none{width:24px!important;height:24px!important;background:none;color:#8a94c8;font:700 18px "Pixelify Sans";display:grid;place-items:center}.enc-ic.none::after{content:"?"}'+
'.enc-tip{position:fixed;z-index:240;pointer-events:none;max-width:340px;background:rgba(18,22,66,.95);border:2px solid #0c1036;box-shadow:inset 0 0 0 2px rgba(120,140,255,.35);padding:8px 12px;color:#fff;font:600 14px/1.4 Nunito,sans-serif;text-shadow:1px 1px 0 #000}'+
'.enc-tip b,.enc-card h3{font:700 17px "Pixelify Sans",sans-serif}.enc-tip p,.enc-card p{margin:2px 0}.enc-tip .tt,.enc-card .tt{color:#cfd6ff;white-space:pre-line;font-style:italic}'+
'.rb{background:linear-gradient(90deg,#ff5a5a,#ffd23f,#7ee0ff,#c07aff,#ff5a5a);-webkit-background-clip:text;background-clip:text;color:transparent!important;background-size:200%;animation:rb 3s linear infinite}@keyframes rb{to{background-position:200% 0}}@media(prefers-reduced-motion:reduce){.rb{animation:none}}'+
'.enc-card{position:sticky;top:80px;background:#34418f;padding:16px 18px;clip-path:polygon(4px 0,calc(100% - 4px) 0,calc(100% - 4px) 4px,100% 4px,100% calc(100% - 4px),calc(100% - 4px) calc(100% - 4px),calc(100% - 4px) 100%,4px 100%,4px calc(100% - 4px),0 calc(100% - 4px),0 4px,4px 4px);box-shadow:inset 0 0 0 4px #0c1036,inset 4px 4px 0 4px #5f73d8,inset -4px -4px 0 4px #26306e;color:#fff}'+
'.enc-card .big{display:grid;place-items:center;height:110px;background:#1f2766;margin-bottom:10px;box-shadow:inset 0 0 0 3px #0c1036}.enc-card .big .enc-ic{transform:scale(2);transform-origin:center}'+
'.enc-card dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:3px 10px;margin:8px 0;font-size:14px}.enc-card dt{color:#ffd23f;font:600 14px "Pixelify Sans",sans-serif}.enc-card dd{margin:0}'+
'.enc-card .vazio{color:#c8d0ff}'+
'.enc-tbl{width:100%;border-collapse:collapse;font-size:14px}.enc-tbl th{position:sticky;top:64px;background:#141a4a;cursor:pointer;white-space:nowrap;color:#ffd23f;text-align:left;padding:8px}.enc-tbl td{padding:5px 8px;border-bottom:1px solid rgba(255,255,255,.08);vertical-align:middle}.enc-tbl td.num{white-space:nowrap;font-variant-numeric:tabular-nums;text-align:right}.enc-tbl tr:hover td{background:rgba(255,255,255,.05)}.enc-tbl .mini{display:inline-block;vertical-align:middle;margin-right:8px;transform:scale(.8)}'+
'.enc-more{display:block;margin:12px auto 0;font:700 16px "Pixelify Sans";background:#34418f;color:#fff;border:2px solid #0c1036;padding:10px 18px;cursor:pointer}'+
'@media(max-width:900px){.enc-lay{grid-template-columns:minmax(0,1fr)}.enc-card{position:static;order:-1}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var cache={},cur=null,data=[],shown=[],sel=-1,selObj=null,view='grade',lim=400;
root.innerHTML='<div class="tabs enc-sets" id="encSets"></div><div class="enc-ctrl" id="encCtrl"></div><p class="enc-count" id="encCount" aria-live="polite"></p><div class="enc-lay"><div id="encMain"></div><aside class="enc-card" id="encCard"><p class="vazio">Passe o mouse num item para ver os atributos, ou clique para fixar a ficha aqui.</p></aside></div>';
var setsEl=root.querySelector('#encSets'),ctrl=root.querySelector('#encCtrl'),main=root.querySelector('#encMain'),card=root.querySelector('#encCard'),count=root.querySelector('#encCount');
setsEl.innerHTML=CFG.sets.map(function(s){return '<button type="button" data-id="'+s.id+'">'+s.label+'</button>'}).join('');
function icon(x,set,scale){var info=set.info;if(x.p==null||x.p<0)return '<span class="enc-ic none" aria-hidden="true"></span>';var c=info.cell,col=info.cols,px=(x.p%col)*c,py=Math.floor(x.p/col)*c;return '<span class="enc-ic" aria-hidden="true" style="width:'+c+'px;height:'+c+'px;background-image:url('+info.sheet+');background-position:-'+px+'px -'+py+'px"></span>'}
function nomeHTML(x){var c=rcol(x.r);return c==='rainbow'?'<b class="rb">'+esc(x.n)+'</b>':'<b style="color:'+c+'">'+esc(x.n)+'</b>'}
function linhas(x,k){var L=[];
 if(k==='weapon'||k==='mod'){if(x.d)L.push(x.d+' de dano'+(CLN[x.c]?' '+CLN[x.c]:''));if(x.cr)L.push(x.cr+'% de chance de crítico');if(x.u)L.push(vel(+x.u));if(x.kb!=null||x.k)L.push(rec(x.kb!=null?x.kb:parseFloat(x.k)));if(x.m)L.push('Usa '+x.m+' de mana')}
 if((k==='acc'||k==='armor')&&x.df)L.push(x.df+' de defesa');
 if(k==='enemy'){L.push('Vida: '+(x.l||0).toLocaleString('pt-BR'));L.push('Dano: '+(x.d||0));L.push('Defesa: '+(x.df||0))}
 return L}
function tipHTML(x,set){var L=linhas(x,set.kind),h=nomeHTML(x)+L.map(function(l){return '<p>'+esc(l)+'</p>'}).join('');
 if(x.t)h+='<p class="tt">'+esc(x.t)+'</p>';if(x.e)h+='<p>'+esc(x.e)+'</p>';if(x.v)h+='<p style="color:#ffd23f">'+(set.kind==='enemy'?'Moedas: ':'Vende por ')+esc(moeda(x.v))+'</p>';return h}
var tipEl=null;
function showTip(x,e){if(!tipEl){tipEl=document.createElement('div');tipEl.className='enc-tip';document.body.appendChild(tipEl)}tipEl.innerHTML=tipHTML(x,cur);tipEl.hidden=false;var w=tipEl.offsetWidth,h=tipEl.offsetHeight;tipEl.style.left=Math.min(innerWidth-w-8,e.clientX+18)+'px';tipEl.style.top=Math.min(innerHeight-h-8,e.clientY+18)+'px'}
function ficha(i){sel=i;var x=shown[i];if(!x)return;selObj=x;var k=cur.kind,dl=[];
 if(x.st)dl.push(['Tipo',x.st]);if(x.c&&CLN[x.c]!==undefined&&k!=='enemy')dl.push(['Classe',{melee:'Corpo a corpo',ranged:'Distância',magic:'Magia',summon:'Invocação',rogue:'Ladino',throwing:'Arremesso',bard:'Bardo',healer:'Curandeiro',other:'Outra'}[x.c]||x.c]);
 if(x.d&&k!=='enemy')dl.push(['Dano',x.d]);if(x.cr)dl.push(['Crítico',x.cr+'%']);if(x.u)dl.push(['Tempo de uso',x.u+' ('+vel(+x.u)+')']);if(k==='weapon'||k==='mod')dl.push(['Recuo',(x.kb!=null?x.kb:x.k||0)+' ('+rec(x.kb!=null?x.kb:parseFloat(x.k))+')']);
 if(k==='enemy'){dl.push(['Vida',(x.l||0).toLocaleString('pt-BR')]);dl.push(['Dano',x.d]);dl.push(['Defesa',x.df]);}else if(x.df!=null&&k!=='weapon')dl.push(['Defesa',x.df]);if(k==='enemy'){if(x.e)dl.push(['Onde',x.e]);if(x.b)dl.push(['Tipo','Chefe'])}
 if(x.h!=null||x.hm!=null)dl.push(['Fase',(x.h||x.hm)?'Hardmode':'Pré-Hardmode']);if(x.s)dl.push(['Como conseguir',x.s]);if(x.v)dl.push([k==='enemy'?'Moedas':'Vende por',moeda(x.v)]);
 card.innerHTML='<div class="big">'+icon(x,cur)+'</div><h3 style="margin:0">'+nomeHTML(x)+'</h3><dl>'+dl.map(function(d){return '<dt>'+d[0]+'</dt><dd>'+esc(d[1])+'</dd>'}).join('')+'</dl>'+(x.t?'<p class="tt">'+esc(x.t)+'</p><p style="font-size:12px;color:#c8d0ff;margin-top:6px">Texto do jogo, em inglês.</p>':'')+(cur.wiki?'<p style="margin-top:10px"><a href="'+cur.wiki+encodeURIComponent(x.n.replace(/ /g,'_'))+'" style="color:#ffd23f">Abrir na wiki →</a></p>':'');
 marca()}
function marca(){main.querySelectorAll('.enc-slot').forEach(function(b){b.setAttribute('aria-pressed',shown[+b.dataset.i]===selObj)})}
function controles(){var k=cur.kind,h='<input type="search" id="encQ" placeholder="Buscar pelo nome…" aria-label="Buscar">';
 if(cur.classes)h+='<select id="encC" aria-label="Classe"><option value="">Todas as classes</option>'+cur.classes.map(function(c){return '<option value="'+c[0]+'">'+c[1]+'</option>'}).join('')+'</select>';
 if(k!=='ench')h+='<select id="encF" aria-label="Fase"><option value="">Todas as fases</option><option value="0">Pré-Hardmode</option><option value="1">Hardmode</option></select>';
 var so=k==='enemy'?[['n','Nome'],['l','Mais vida'],['d','Mais dano'],['df','Mais defesa']]:k==='ench'?[['n','Nome'],['r','Raridade']]:k==='weapon'||k==='mod'?[['n','Nome'],['d','Mais dano'],['u','Mais rápido'],['r','Raridade'],['v','Mais caro']]:[['n','Nome'],['df','Mais defesa'],['r','Raridade'],['v','Mais caro']];
 h+='<select id="encS" aria-label="Ordenar">'+so.map(function(o){return '<option value="'+o[0]+'">Ordenar: '+o[1]+'</option>'}).join('')+'</select>';
 h+='<select id="encV" aria-label="Visualização"><option value="grade">Ver como inventário</option><option value="lista">Ver como lista</option></select>';
 ctrl.innerHTML=h;['encQ','encC','encF','encS','encV'].forEach(function(id){var el=ctrl.querySelector('#'+id);if(el)el.addEventListener(id==='encQ'?'input':'change',function(){lim=400;if(id==='encV')view=el.value;render()})});ctrl.querySelector('#encV').value=view}
function filtra(){var q=norm((ctrl.querySelector('#encQ')||{}).value),c=(ctrl.querySelector('#encC')||{}).value,f=(ctrl.querySelector('#encF')||{}).value,s=(ctrl.querySelector('#encS')||{}).value||'n';
 var L=data.filter(function(x){return (!q||norm(x.n).indexOf(q)>=0)&&(!c||x.c===c||x.g===c)&&(!f||String(+(x.h||x.hm||0))===f)});
 L.sort(function(a,b){if(s==='n')return a.n.localeCompare(b.n);if(s==='u')return (a.u||999)-(b.u||999);if(s==='r')return rnum(b.r)-rnum(a.r);return (+b[s]||0)-(+a[s]||0)});return L}
function render(){shown=filtra();count.textContent='Mostrando '+Math.min(shown.length,lim)+' de '+shown.length+(shown.length!==data.length?' (de '+data.length+' no total)':'');
 var sl=cur.info.cell+14,L=shown.slice(0,lim);
 if(view==='grade'){main.innerHTML='<div class="enc-grid" style="--sl:'+sl+'px">'+L.map(function(x,i){return '<button type="button" class="enc-slot" data-i="'+i+'" aria-label="'+esc(x.n)+'">'+icon(x,cur)+'</button>'}).join('')+'</div>'}
 else{var k=cur.kind,cols=k==='enemy'?[['Vida','l'],['Dano','d'],['Defesa','df']]:k==='weapon'||k==='mod'?[['Dano','d'],['Crít.','cr'],['Uso','u']]:k==='ench'?[]:[['Defesa','df']];
  main.innerHTML='<div class="scroll"><table class="enc-tbl"><thead><tr><th>Nome</th>'+cols.map(function(c){return '<th>'+c[0]+'</th>'}).join('')+'</tr></thead><tbody>'+L.map(function(x,i){return '<tr class="enc-row" data-i="'+i+'" tabindex="0"><td><span class="mini">'+icon(x,cur)+'</span>'+nomeHTML(x)+'</td>'+cols.map(function(c){return '<td class="num">'+(x[c[1]]==null||x[c[1]]===''?'–':esc(x[c[1]]))+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>'}
 if(shown.length>lim)main.insertAdjacentHTML('beforeend','<button type="button" class="enc-more" id="encMore">Mostrar mais '+Math.min(400,shown.length-lim)+'</button>');
 var more=main.querySelector('#encMore');if(more)more.onclick=function(){lim+=400;render()};marca()}
main.addEventListener('mousemove',function(e){var b=e.target.closest('[data-i]');if(b&&shown[+b.dataset.i]&&matchMedia('(hover:hover)').matches)showTip(shown[+b.dataset.i],e);else if(tipEl)tipEl.hidden=true});
main.addEventListener('mouseleave',function(){if(tipEl)tipEl.hidden=true});
main.addEventListener('click',function(e){var b=e.target.closest('[data-i]');if(b){ficha(+b.dataset.i);if(innerWidth<900)card.scrollIntoView({behavior:'smooth',block:'nearest'})}});
main.addEventListener('keydown',function(e){if(e.key==='Enter'){var b=e.target.closest('[data-i]');if(b)ficha(+b.dataset.i)}});
function abre(id){var s=CFG.sets.filter(function(x){return x.id===id})[0]||CFG.sets[0];cur=s;setsEl.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.id===s.id)});
 count.textContent='Carregando…';main.innerHTML='';card.innerHTML='<p class="vazio">Passe o mouse num item para ver os atributos, ou clique para fixar a ficha aqui.</p>';
 var go=function(J){data=s.pick(J);s.info=s.infoOf(J);controles();lim=400;var pq=null;try{pq=sessionStorage.getItem('tg-encq');sessionStorage.removeItem('tg-encq')}catch(x){}if(pq){ctrl.querySelector('#encQ').value=pq}render();if(shown.length)ficha(0)};
 if(cache[s.url])go(cache[s.url]);else fetch(s.url).then(function(r){return r.json()}).then(function(J){cache[s.url]=J;go(J)}).catch(function(){count.textContent='Não foi possível carregar os dados. Recarregue a página.'})}
setsEl.addEventListener('click',function(e){var b=e.target.closest('button');if(b){try{history.replaceState(null,'','#'+b.dataset.id)}catch(x){}abre(b.dataset.id)}});
abre((location.hash||'').slice(1));
})();
