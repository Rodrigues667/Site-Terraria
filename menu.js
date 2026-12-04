/* Menu e busca geral do Guia Terraria. Uso: <div id="menu"></div> no topo e <script src="menu.js"></script> no fim. */
(function(){
var ME=document.currentScript;
var IDX=null,IDXP=null;
var LINKS=[["./","Início"],["armas.html","Armas"],["chefes.html","Chefes"],["enciclopedia.html","Enciclopédia"],["npcs.html","NPCs"],["progressao.html","Progressão"]];
var MAIS=[["armaduras.html","Armaduras"],["mobilidade.html","Asas, ganchos e botas"],["biomas.html","Biomas"],["calculadora.html","Calculadora"],["comparador.html","Comparador de armas"],["conquistas.html","Conquistas"],["construcao.html","Construção"],["criaturas.html","Criaturas"],["dicas.html","Dicas"],["dinheiro.html","Dinheiro e sorte"],["efeitos.html","Efeitos e imunidades"],["eventos.html","Eventos"],["glossario.html","Glossário"],["guia-equipamento.html","Guia de equipamento"],["atualizacoes.html","Linha do tempo"],["lojas.html","Lojas dos NPCs"],["melhorias.html","Melhorias permanentes"],["progresso.html","Meu progresso"],["minerios.html","Minérios e barras"],["modos.html","Modos e multijogador"],["montador.html","Montador"],["montarias.html","Montarias"],["sementes.html","Mundos secretos"],["onde.html","Onde consigo?"],["pesca.html","Pesca"],["pilones.html","Pilones"],["vila.html","Planejador de vilas"],["pocoes.html","Poções"],["prefixos.html","Prefixos"],["projetos.html","Projetos de construção"],["quiz.html","Quiz"],["receitas.html","Receitas"],["sacola.html","Sacola de tesouro"],["sobre.html","Sobre"]];
var MODS=[["calamity.html","Calamity"],["chefes-mods.html","Chefes dos mods"],["enciclopedia-mods.html","Enciclopédia dos mods"],["fargo.html","Fargo's Souls"],["progressao-mods.html","Progressão dos mods"],["spirit.html","Spirit"],["thorium.html","Thorium"]];
var css='.tm{position:sticky;top:env(safe-area-inset-top,0px);z-index:50;background:rgba(12,12,20,.96);border-bottom:2px solid #000;font:600 15px Nunito,system-ui,sans-serif}'+
'.tm-in{max-width:1240px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;padding:8px max(4vw,16px)}'+
'.tm-logo{font:700 22px "Pixelify Sans",Nunito,sans-serif;color:#4cbf3a;text-decoration:none;margin-right:auto}'+
'.tm-links{display:flex;flex-wrap:wrap;gap:2px 11px;align-items:center}'+
'.tm a.l{color:#e7e2d8;text-decoration:none;padding:6px 0}.tm a.l:hover,.tm a.l[aria-current]{color:#ffd23f}'+
'.tm details{position:relative}.tm summary{cursor:pointer;color:#e7e2d8;list-style:none;padding:6px 0}.tm summary::-webkit-details-marker{display:none}'+
'.tm details.mods summary{color:#d9a6ff}.tm details div{position:absolute;right:0;top:100%;background:#16162a;border:2px solid #000;padding:6px 14px;display:grid;min-width:160px;z-index:60}'+
'.tm-s{position:relative;flex:0 1 190px}.tm-s input{width:100%;font:16px Nunito,sans-serif;padding:7px 10px;border:2px solid #000;background:#22233a;color:#fff}'+
'.tm-r{position:absolute;left:0;right:0;top:100%;background:#16162a;border:2px solid #000;max-height:60vh;overflow:auto;z-index:70}'+
'.tm-r a{display:flex;justify-content:space-between;gap:10px;padding:8px 10px;color:#fff;text-decoration:none;border-bottom:1px solid rgba(255,255,255,.08)}'+
'.tm-r a:hover,.tm-r a:focus{background:#2c2d4a}.tm-r small{color:#ffd23f;white-space:nowrap}.tm-r p{margin:0;padding:10px;color:#bbb}'+
'.tm-x{display:flex;gap:6px}.tm-t{font:700 14px Nunito,sans-serif;background:#22233a;color:#fff;border:2px solid #000;padding:6px 10px;min-height:36px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}.tm-t:hover{background:#2c2d4a}'+'.tm-b{display:none;font:600 15px Nunito,sans-serif;background:#22233a;color:#fff;border:2px solid #000;padding:6px 12px;min-height:40px}'+
'@media(max-width:900px){.tm-b{display:block}.tm-links{display:none;width:100%;padding:6px 0}.tm.open .tm-links{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}.tm details{grid-column:1/-1}.tm details div{grid-template-columns:1fr 1fr}.tm-s{flex:1 1 100%;order:3}.tm-x{order:2}.tm details div{position:static;border:0;padding:0 0 0 12px}}'+
'.tm-hl{outline:4px solid #ffd23f;outline-offset:3px;transition:outline-color 2s}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var EXC=['','index.html','terraria.html','fargo.html','calamity.html','404.html'];
var temaOk=EXC.indexOf(location.pathname.split('/').pop()||'')<0;
var tema='escuro';try{tema=localStorage.getItem('tg-tema')||'escuro'}catch(e){}
var lcss=':root[data-tema=claro]{color-scheme:light;--bg:#f4efe4!important;--bg2:#e9e1cf!important;--card:#fffaf1!important;--ink:#1d1a16!important;--soft:#4f473c!important;--line:rgba(0,0,0,.14)!important;--gold:#8a5a00!important}'+
':root[data-tema=claro] h1{color:#1d1a16;text-shadow:3px 3px 0 #c9b98f}'+
':root[data-tema=claro] .anvil,:root[data-tema=claro] .screen,:root[data-tema=claro] .cab,:root[data-tema=claro] .res,:root[data-tema=claro] .shelf,:root[data-tema=claro] .list,:root[data-tema=claro] .baia,:root[data-tema=claro] .verd,:root[data-tema=claro] .node.top,:root[data-tema=claro] .ficha.h,:root[data-tema=claro] .stop span,:root[data-tema=claro] footer{color:#fff;--ink:#fff;--soft:#d8d2c4;--gold:#ffd23f}'+
':root[data-tema=claro] .pick button{color:#1d1a16}:root[data-tema=claro] .pick button[aria-pressed=true]{color:#111}'+
':root[data-tema=claro] .ev .q,:root[data-tema=claro] .drop,:root[data-tema=claro] .pot .ef,:root[data-tema=claro] .pw b,:root[data-tema=claro] .it em,:root[data-tema=claro] .how{color:#1f6a1a}'+
':root[data-tema=claro] select{color:#1d1a16!important;background:#fffaf1!important}:root[data-tema=claro] .list{--card:#2a1c3d}:root[data-tema=claro] .gear{background:#efe6d2}'+':root[data-tema=claro] .chip{color:#111}:root[data-tema=claro] .pick b,:root[data-tema=claro] .stop{color:#1d1a16}';
var lst=document.createElement('style');lst.textContent=lcss;document.head.appendChild(lst);
function aplicaTema(){if(temaOk&&tema==='claro')document.documentElement.setAttribute('data-tema','claro');else document.documentElement.removeAttribute('data-tema')}
aplicaTema();

var here=(location.pathname.split('/').pop()||'');
var EN=document.documentElement.lang==='en';
var PT2EN={'':'en-index.html','index.html':'en-index.html','terraria.html':'en-index.html','progressao.html':'en-progression.html','chefes.html':'en-bosses.html','enciclopedia.html':'en-encyclopedia.html','npcs.html':'en-npcs.html','eventos.html':'en-events.html'};
var EN2PT={'en-index.html':'./','en-progression.html':'progressao.html','en-bosses.html':'chefes.html','en-encyclopedia.html':'enciclopedia.html','en-npcs.html':'npcs.html','en-events.html':'eventos.html'};
if(EN)LINKS=[['en-index.html','Home'],['en-progression.html','Progression'],['en-bosses.html','Bosses'],['en-encyclopedia.html','Encyclopedia'],['en-npcs.html','NPCs'],['en-events.html','Events']];
var web=/^https?:/.test(location.protocol)&&!/claude|localhost|127\.0\.0\.1|translate\.goog/.test(location.hostname);
var lang='';
if(EN)lang='<a class="tm-t" href="'+(EN2PT[here]||'./')+'" title="Ler em português">PT</a>';
else if(PT2EN.hasOwnProperty(here))lang='<a class="tm-t" href="'+PT2EN[here]+'" title="Read this page in English">EN</a>';
else if(web)lang='<a class="tm-t" href="https://translate.google.com/translate?sl=pt&tl=en&u='+encodeURIComponent(location.href)+'" title="Read this page in English (automatic translation)">EN</a>';
function cur(h){return (h==='./'&&(here===''||here==='index.html'||here==='terraria.html'))||h===here}
var nav=document.createElement('nav');nav.className='tm';nav.setAttribute('aria-label',document.documentElement.lang==='en'?'Main menu':'Menu principal');
var h='<div class="tm-in"><a class="tm-logo" href="'+(EN?'en-index.html':'./')+'">Terraria</a><button class="tm-b" type="button" aria-expanded="false">Menu</button><div class="tm-links">';
LINKS.forEach(function(l){h+='<a class="l" href="'+l[0]+'"'+(cur(l[0])?' aria-current="page"':'')+'>'+l[1]+'</a>'});
function grp(n,L,c){var on=L.some(function(l){return cur(l[0])});h+='<details'+(c?' class="'+c+'"':'')+'><summary'+(on?' style="color:#ffd23f"':'')+'>'+n+' ▾</summary><div>';L.forEach(function(l){h+='<a class="l" href="'+l[0]+'"'+(cur(l[0])?' aria-current="page"':'')+'>'+l[1]+'</a>'});h+='</div></details>'}
if(!EN){grp('Mais',MAIS,'mais');grp('Mods',MODS,'mods');}
h+='</div><div class="tm-x">'+(temaOk?'<button type="button" class="tm-t" id="tm-tema"></button>':'')+lang+'</div>'+(EN?'':'<div class="tm-s"><input type="search" id="tm-q" placeholder="Buscar no site…" aria-label="Buscar no site" autocomplete="off"><div class="tm-r" id="tm-r" hidden></div></div>')+'</div>';
nav.innerHTML=h;
var slot=document.getElementById('menu');
if(slot)slot.replaceWith(nav);else document.body.insertBefore(nav,document.body.firstChild);
nav.querySelectorAll('details').forEach(function(d){d.addEventListener('toggle',function(){if(d.open)nav.querySelectorAll('details').forEach(function(o){if(o!==d)o.open=false})})});
document.addEventListener('click',function(e){nav.querySelectorAll('details[open]').forEach(function(d){if(!d.contains(e.target))d.open=false})});
var tb=nav.querySelector('#tm-tema');function rot(){if(!tb)return;tb.textContent=tema==='claro'?'☾':'☀';var l=tema==='claro'?(EN?'Dark mode':'Modo escuro'):(EN?'Light mode':'Modo claro');tb.setAttribute('aria-label',l);tb.dataset.tip=l}rot();if(tb)tb.addEventListener('click',function(){tema=tema==='claro'?'escuro':'claro';try{localStorage.setItem('tg-tema',tema)}catch(e){}aplicaTema();rot()});
var btn=nav.querySelector('.tm-b');
btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
var q=nav.querySelector('#tm-q'),r=nav.querySelector('#tm-r');if(q){
function norm(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function carrega(cb){if(IDX)return cb();if(!IDXP){var base=(ME&&ME.src)?ME.src.replace(/menu\.js(\?.*)?$/,''):'';IDXP=fetch(base+'busca.json').then(function(x){return x.json()}).then(function(j){IDX=j}).catch(function(){IDX=[]})}IDXP.then(cb)}
q.addEventListener('focus',function(){carrega(function(){})});
q.addEventListener('input',function(){if(!IDX){carrega(function(){q.dispatchEvent(new Event('input'))});return}
  var t=norm(q.value.trim());if(t.length<2){r.hidden=true;return}
  var res=IDX.filter(function(e){return norm(e[0]).indexOf(t)>=0}).sort(function(a,b){return norm(a[0]).indexOf(t)-norm(b[0]).indexOf(t)}).slice(0,12);
  r.innerHTML=res.length?res.map(function(e){return '<a href="'+e[1]+'"'+(e[1].indexOf('enciclopedia')===0?' data-q="'+esc(e[0].replace(/ \(.*\)$/,''))+'"':'')+'>'+esc(e[0])+'<small>'+esc(e[2])+'</small></a>'}).join(''):'<p>Nada encontrado.</p>';
  r.hidden=false});
q.addEventListener('keydown',function(e){if(e.key==='Enter'){var a=r.querySelector('a');if(a){if(a.dataset.q){try{sessionStorage.setItem('tg-encq',a.dataset.q)}catch(x){}}location.href=a.getAttribute('href')}}if(e.key==='Escape'){r.hidden=true}});
document.addEventListener('click',function(e){if(!nav.contains(e.target))r.hidden=true});r.addEventListener('click',function(e){var a=e.target.closest('a[data-q]');if(a){try{sessionStorage.setItem('tg-encq',a.dataset.q)}catch(x){}}});}
function jump(){var id=decodeURIComponent(location.hash.slice(1));if(!id)return;var el=document.getElementById(id);if(!el)return;
  el.scrollIntoView({block:'center'});el.classList.add('tm-hl');setTimeout(function(){el.classList.remove('tm-hl')},2500)}
if(/github\.io$/.test(location.hostname)){try{var mf=document.createElement('link');mf.rel='manifest';mf.href='manifest.webmanifest';document.head.appendChild(mf);var tc=document.createElement('meta');tc.name='theme-color';tc.content='#1b2258';document.head.appendChild(tc);if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(function(){})}catch(e){}}
window.addEventListener('hashchange',jump);setTimeout(jump,150);
window.slug=function(s){return 'x-'+norm(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')};
var me=ME&&ME.src;var ex=document.createElement('script');ex.src=me?me.replace(/menu\.js(\?.*)?$/,'extras.js'):'extras.js';document.body.appendChild(ex);
})();
