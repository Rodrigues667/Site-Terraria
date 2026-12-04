/* Extras do Guia Terraria: visual inspirado na interface do jogo e recursos dinâmicos.
   Carregado automaticamente pelo menu.js. */
(function(){
var EN=document.documentElement.lang==='en';
var here=(location.pathname.split('/').pop()||'');
var reduz=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 1. Visual estilo interface do jogo (só no modo escuro) ---------- */
var D='html:not([data-tema=claro]) ';
var slot='background:#34418f!important;border:0!important;border-radius:0!important;clip-path:polygon(4px 0,calc(100% - 4px) 0,calc(100% - 4px) 4px,100% 4px,100% calc(100% - 4px),calc(100% - 4px) calc(100% - 4px),calc(100% - 4px) 100%,4px 100%,4px calc(100% - 4px),0 calc(100% - 4px),0 4px,4px 4px)!important;box-shadow:inset 0 0 0 4px #0c1036,inset 4px 4px 0 4px #5f73d8,inset -4px -4px 0 4px #26306e!important;padding:calc(var(--pp,14px) + 4px) calc(var(--pp,16px) + 4px)';
var sel=['.panel','.card','.ficha','.f','.wep','.it','.pot','.herb','.etapa','.tool','.mini li','.req li','.steps li','.node','.a','.r','.st .tx','.modsel button','.ring','.bio','.pal article','.char article','.pw div','.sel div','.all button','.gear','.cred article','.facts div','.ev','.bix','.seeds div','.trivia li','.tips li','.leg li','.mood','.bosses li','.ladder li','.forces div','.plist li','.year div','.stats div','.proj .info','.res','.verd'];
var css=[
 D+sel.join(','+D)+'{'+slot+'}',
 D+'.tabs button,'+D+'.cls button,'+D+'.pick button,'+D+'.tabs2 button,'+D+'.sw button,'+D+'.dica button,'+D+'.placa button,'+D+'.go,'+D+'.btn2{background:#34418f!important;border:0!important;border-radius:0!important;clip-path:polygon(4px 0,calc(100% - 4px) 0,calc(100% - 4px) 4px,100% 4px,100% calc(100% - 4px),calc(100% - 4px) calc(100% - 4px),calc(100% - 4px) 100%,4px 100%,4px calc(100% - 4px),0 calc(100% - 4px),0 4px,4px 4px)!important;box-shadow:inset 0 0 0 4px #0c1036,inset 3px 3px 0 4px #6a7ee6,inset -3px -3px 0 4px #252e6a!important;color:#fff!important;font-family:"Pixelify Sans",Nunito,sans-serif!important;padding:10px 16px!important}',
 D+'.tabs button[aria-pressed=true],'+D+'.cls button[aria-pressed=true],'+D+'.pick button[aria-pressed=true],'+D+'.tabs2 button[aria-pressed=true],'+D+'.sw button[aria-pressed=true]{background:#4d5fc4!important;box-shadow:inset 0 0 0 4px #ffd23f,inset 3px 3px 0 4px #8fa0ff,inset -3px -3px 0 4px #2d3880!important}',
 D+'.search,'+D+'select,'+D+'.tm-s input,'+D+'textarea,'+D+'input[type=number]{border-radius:0!important;border:0!important;clip-path:polygon(4px 0,calc(100% - 4px) 0,calc(100% - 4px) 4px,100% 4px,100% calc(100% - 4px),calc(100% - 4px) calc(100% - 4px),calc(100% - 4px) 100%,4px 100%,4px calc(100% - 4px),0 calc(100% - 4px),0 4px,4px 4px)!important;box-shadow:inset 0 0 0 4px #0c1036,inset -3px -3px 0 4px #5f73d8!important;background:#1b2258!important;color:#fff!important;padding:10px 12px!important}',
 D+'h1,'+D+'h2,'+D+'h3{text-shadow:-2px -2px 0 #000,2px -2px 0 #000,-2px 2px 0 #000,2px 2px 0 #000,0 4px 0 rgba(0,0,0,.45)}',
 D+'h1{letter-spacing:.01em}',
 /* fundo de paredes em pixel, tingido pela cor de cada página */
 D+'body{background-image:url(img/fundo-parede.png);background-size:48px 48px;background-blend-mode:multiply;image-rendering:pixelated}',
 D+'.band.alt,'+D+'section.alt{background-image:url(img/fundo-terra.png);background-size:48px 48px;background-blend-mode:multiply}',
 /* fonte pixel na interface */
 D+'dt,'+D+'.chip,'+D+'.tag,'+D+'th,'+D+'label.ck,'+D+'.tm a.l,'+D+'.tm summary,'+D+'.note b,'+D+'.card b,'+D+'.wep b,'+D+'.it b,'+D+'.npc b,'+D+'.st b,'+D+'.a b,'+D+'.r b,'+D+'small{font-family:"Pixelify Sans",Nunito,sans-serif!important;letter-spacing:.01em}',
 D+'.chip{clip-path:polygon(2px 0,calc(100% - 2px) 0,100% 2px,100% calc(100% - 2px),calc(100% - 2px) 100%,2px 100%,0 calc(100% - 2px),0 2px);border:0;box-shadow:inset 0 0 0 2px rgba(0,0,0,.45)}',
 /* molduras das imagens como slots de inventário */
 D+'.pic,'+D+'.i,'+D+'.n,'+D+'.pi,'+D+'.track button,'+D+'.stop span,'+D+'.st .pic,'+D+'.strip a,'+D+'.wep .i,'+D+'.it .i,'+D+'.bix .sp,'+D+'.av{background:#1f2766!important;border:0!important;clip-path:polygon(4px 0,calc(100% - 4px) 0,calc(100% - 4px) 4px,100% 4px,100% calc(100% - 4px),calc(100% - 4px) calc(100% - 4px),calc(100% - 4px) 100%,4px 100%,4px calc(100% - 4px),0 calc(100% - 4px),0 4px,4px 4px);box-shadow:inset 0 0 0 4px #0c1036,inset 3px 3px 0 4px #2a3480,inset -3px -3px 0 4px #3a48a0!important}',
 D+'.panel,'+D+'.card{--pp:16px}',
 /* barra de rolagem pixel */
 'html{scrollbar-color:#5f73d8 #0c1036}',
 /* itens flutuam ao passar o mouse, como itens soltos no chão do jogo */
 '@media (hover:hover){.card img,.wep img,.it img,.pot img,.bix .sp,.pic img,.node img,.av,.herb img,.plist img,.mini img,.fl img{transition:transform .25s}.card:hover img,.wep:hover img,.it:hover img,.pot:hover img,.bix:hover .sp,.ficha:hover .pic img,.f:hover .pic img,.node:hover img,.npc:hover .av,.herb:hover img,.plist li:hover img,.mini li:hover img{transform:translateY(-4px) scale(1.06)}}',
 /* menu no estilo da barra de itens */
 '.tm{background:#141a4a!important;border-bottom:0!important;box-shadow:inset 0 -4px 0 #0c1036,inset 0 -8px 0 #3a48a0!important;padding-bottom:6px}',
 '.tm-logo{display:inline-flex;align-items:center;gap:8px;text-shadow:-2px -2px 0 #000,2px -2px 0 #000,-2px 2px 0 #000,2px 2px 0 #000}.tm-logo img{width:30px;height:30px;image-rendering:pixelated}',
 '.tm-t,.tm-b{border-radius:0!important;background:#34418f!important;border:0!important;clip-path:polygon(4px 0,calc(100% - 4px) 0,calc(100% - 4px) 4px,100% 4px,100% calc(100% - 4px),calc(100% - 4px) calc(100% - 4px),calc(100% - 4px) 100%,4px 100%,4px calc(100% - 4px),0 calc(100% - 4px),0 4px,4px 4px);box-shadow:inset 0 0 0 3px #0c1036,inset 3px 3px 0 3px #6a7ee6,inset -3px -3px 0 3px #252e6a!important;font-family:"Pixelify Sans",sans-serif!important}',
 '.tm a.l:hover{transform:scale(1.08)}.tm a.l{transition:transform .12s,color .12s;display:inline-block}',
 /* corações de vida */
 '.tg-life{display:inline-flex;gap:1px;align-items:center;text-decoration:none;padding:4px 6px;border-radius:6px}.tg-life:hover{background:rgba(255,255,255,.08)}.tg-life svg{width:12px;height:12px}',
 /* dica flutuante */
 '.tg-tip{position:fixed;z-index:200;pointer-events:none;max-width:280px;background:rgba(20,22,60,.94);border:2px solid #0d1233;border-radius:6px;box-shadow:inset 0 0 0 2px rgba(150,170,255,.3);color:#fff;font:700 14px Nunito,sans-serif;padding:6px 10px;text-shadow:1px 1px 0 #000}',
 /* aviso de progresso */
 '.tg-toast{position:fixed;right:max(16px,env(safe-area-inset-right,0px));bottom:max(16px,env(safe-area-inset-bottom,0px));z-index:210;display:grid;grid-template-columns:44px minmax(0,1fr);gap:10px;align-items:center;min-width:240px;max-width:min(360px,calc(100vw - 32px));background:linear-gradient(180deg,rgba(63,78,160,.97),rgba(30,38,100,.97));border:2px solid #0d1233;border-radius:8px;box-shadow:inset 0 0 0 2px #ffd23f,0 6px 20px rgba(0,0,0,.5);color:#fff;padding:10px 14px;font:600 14px Nunito,sans-serif;transform:translateY(130%);transition:transform .35s cubic-bezier(.2,1.4,.4,1)}',
 '.tg-toast.on{transform:none}.tg-toast b{display:block;font:700 16px "Pixelify Sans",sans-serif;color:#ffd23f;text-shadow:1px 1px 0 #000}.tg-toast img{width:40px;height:40px;object-fit:contain;image-rendering:pixelated}',
 /* voltar ao topo */
 '.tg-top{position:fixed;left:max(16px,env(safe-area-inset-left,0px));bottom:max(16px,env(safe-area-inset-bottom,0px));z-index:120;width:48px;height:48px;border-radius:8px;border:2px solid #0d1233;background:linear-gradient(180deg,rgba(63,78,160,.95),rgba(40,50,118,.95));box-shadow:inset 0 0 0 2px rgba(150,170,255,.3);color:#fff;font:700 22px "Pixelify Sans",sans-serif;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .25s}.tg-top.on{opacity:1;pointer-events:auto}',
 /* próxima e anterior */
 '.tg-nx{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:1240px;margin:0 auto;padding:22px max(5vw,16px)}.tg-nx a{display:block;text-decoration:none;color:#fff;border-radius:8px;border:2px solid #0d1233;background:linear-gradient(180deg,rgba(63,78,160,.92),rgba(40,50,118,.94));box-shadow:inset 0 0 0 2px rgba(150,170,255,.3);padding:12px 16px}.tg-nx a:hover{box-shadow:inset 0 0 0 2px #ffd23f}.tg-nx small{display:block;color:#c8d0ff;font:600 13px Nunito,sans-serif}.tg-nx b{font:700 19px "Pixelify Sans",sans-serif;text-shadow:1px 1px 0 #000}.tg-nx .n{text-align:right;grid-column:2}',
 /* faíscas */
 '.tg-spark{position:fixed;width:6px;height:6px;pointer-events:none;z-index:220}',
 '@media(min-width:901px){.tm-s{flex:0 1 180px!important}}.tm-in{gap:4px 12px!important}.tm-links{gap:2px 12px!important}@media(max-width:1180px) and (min-width:901px){.tg-life{display:none}}@media(max-width:600px){.tg-life svg{width:11px;height:11px}.tg-nx b{font-size:16px}}'
].join('\n');
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* cursor em pixel, original */
if(window.matchMedia&&matchMedia('(pointer:fine)').matches){
 var cur="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" shape-rendering="crispEdges"><path d="M2 2h3v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v2h-5v1h1v1h1v2h1v2h-3v-1h-1v-2h-1v-1h-1v1h-1v1h-2z" fill="#111"/><path d="M3 4h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h-4v1h1v1h1v2h1v1h-1v-1h-1v-2h-1v-1h-2v1h-1v1h-1z" fill="#ffb02a"/><path d="M3 4h1v9h-1z" fill="#ffe08a"/></svg>');
 var cs=document.createElement('style');cs.textContent='html,body{cursor:url("'+cur+'") 2 2,auto}a,button,summary,label,select,.ring,[role=button],.r,.st{cursor:url("'+cur+'") 2 2,pointer}';document.head.appendChild(cs);
}

/* ---------- 2. Ícone no logo e favicon extra ---------- */
function prep(){
 var logo=document.querySelector('.tm-logo');
 if(logo&&!logo.querySelector('img')){var i=document.createElement('img');i.src='favicon-64.png';i.alt='';logo.insertBefore(i,logo.firstChild);logo.lastChild.textContent=' Terraria'}
 if(!document.querySelector('link[rel=apple-touch-icon]')){var l=document.createElement('link');l.rel='apple-touch-icon';l.href='apple-touch-icon.png';document.head.appendChild(l)}
}

/* ---------- 3. Barra de vida: progresso geral em corações ---------- */
var T=[["tg-chefes",17],["tg-prog",39],["tg-conq",137],["tg-modprog-calamity",42],["tg-modprog-fargo",25],["tg-modprog-thorium",28],["tg-modprog-spirit",25]];
function geral(){var a=0,m=0;T.forEach(function(t){var n=0;try{n=Object.keys(JSON.parse(localStorage.getItem(t[0])||'{}')||{}).length}catch(e){}a+=Math.min(n,t[1]);m+=t[1]});return a/m}
function heart(f){var id='h'+Math.random().toString(36).slice(2,7);return '<svg viewBox="0 0 7 6" shape-rendering="crispEdges" aria-hidden="true"><defs><clipPath id="'+id+'"><rect width="'+(7*f)+'" height="6"/></clipPath></defs><path d="M1 0h2v1h1V0h2v1h1v2H6v1H5v1H4v1H3V5H2V4H1V3H0V1h1z" fill="#3a1418" stroke="#000" stroke-width=".25"/><path clip-path="url(#'+id+')" d="M1 0h2v1h1V0h2v1h1v2H6v1H5v1H4v1H3V5H2V4H1V3H0V1h1z" fill="#ff3b4a"/><rect x="1" y="1" width="1" height="1" fill="#ffb0b8" clip-path="url(#'+id+')"/></svg>'}
var life;
function vida(){var x=document.querySelector('.tm-x');if(!x)return;if(!life){life=document.createElement('a');life.className='tg-life';life.href='progresso.html';x.insertBefore(life,x.firstChild)}
 var p=geral(),h='';for(var i=0;i<10;i++){h+=heart(Math.max(0,Math.min(1,p*10-i)))}life.innerHTML=h;
 var pct=Math.round(p*100);life.setAttribute('aria-label',(EN?'Overall progress: ':'Progresso geral: ')+pct+'%');life.dataset.tip=(EN?'Overall progress ':'Progresso geral no site: ')+pct+'%'}

/* ---------- 4. Dicas flutuantes (title e data-tip) ---------- */
var tip=null;
function showTip(t,x,y){if(!tip){tip=document.createElement('div');tip.className='tg-tip';document.body.appendChild(tip)}tip.textContent=t;tip.hidden=false;var w=tip.offsetWidth,h=tip.offsetHeight;tip.style.left=Math.min(innerWidth-w-8,x+16)+'px';tip.style.top=Math.min(innerHeight-h-8,y+18)+'px'}
if(window.matchMedia&&matchMedia('(hover:hover)').matches){
 document.addEventListener('mouseover',function(e){var el=e.target.closest&&e.target.closest('[title],[data-tip]');if(!el)return;if(el.hasAttribute('title')){el.dataset.tip=el.getAttribute('title');el.removeAttribute('title')}});
 document.addEventListener('mousemove',function(e){var el=e.target.closest&&e.target.closest('[data-tip]');if(el&&el.dataset.tip)showTip(el.dataset.tip,e.clientX,e.clientY);else if(tip)tip.hidden=true});
 document.addEventListener('scroll',function(){if(tip)tip.hidden=true},{passive:true});
}

/* ---------- 5. Aviso ao marcar progresso ---------- */
var toast,tt;
function avisa(tit,txt,img){if(!toast){toast=document.createElement('div');toast.className='tg-toast';toast.setAttribute('role','status');document.body.appendChild(toast)}
 toast.innerHTML='<img alt="" src="'+(img||'favicon-64.png')+'"><div><b></b><span></span></div>';toast.querySelector('b').textContent=tit;toast.querySelector('span').textContent=txt;
 requestAnimationFrame(function(){toast.classList.add('on')});clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('on')},2600)}
document.addEventListener('change',function(e){var c=e.target;if(!c||c.type!=='checkbox'||!c.dataset||!c.dataset.k)return;
 var box=c.closest('label,article,li,.st')||c.parentNode;var nome=(box.querySelector('b')||box).textContent.trim().slice(0,60);
 var im=box.querySelector('img');var src=im?im.getAttribute('src'):null;
 if(c.checked)avisa(EN?'Progress saved!':'Progresso salvo!',nome,src);
 setTimeout(vida,50)});

/* ---------- 6. Faíscas ao clicar ---------- */
if(!reduz)document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button,.ring,.st,.a');if(!b)return;
 var cores=['#ffd23f','#7ee0ff','#ff8ab0','#8bd46a'];for(var i=0;i<8;i++){(function(i){var s=document.createElement('i');s.className='tg-spark';s.style.background=cores[i%4];s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';document.body.appendChild(s);
 var a=Math.random()*Math.PI*2,d=20+Math.random()*26;s.animate([{transform:'translate(0,0)',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+(Math.sin(a)*d-10)+'px)',opacity:0}],{duration:420+Math.random()*200,easing:'ease-out'}).onfinish=function(){s.remove()}})(i)}});

/* ---------- 7. Voltar ao topo e atalho de busca ---------- */
var top=document.createElement('button');top.type='button';top.className='tg-top';top.textContent='▲';top.setAttribute('aria-label',EN?'Back to top':'Voltar ao topo');top.dataset.tip=EN?'Back to top':'Voltar ao topo';
top.onclick=function(){scrollTo({top:0,behavior:reduz?'auto':'smooth'})};
addEventListener('scroll',function(){top.classList.toggle('on',scrollY>900)},{passive:true});
document.addEventListener('keydown',function(e){if(e.key==='/'&&!/input|textarea|select/i.test((document.activeElement||{}).tagName||'')){var q=document.getElementById('tm-q');if(q){e.preventDefault();q.focus()}}});

/* ---------- 8. Página anterior e próxima ---------- */
var ORD=EN?[["en-index.html","Home"],["en-progression.html","Progression"],["en-bosses.html","Bosses"],["en-npcs.html","Town NPCs"],["en-events.html","Events"],["en-encyclopedia.html","Encyclopedia"]]:
 [["./","Início"],["progressao.html","Progressão"],["chefes.html","Chefes"],["sacola.html","Sacola de tesouro"],["npcs.html","NPCs"],["vila.html","Planejador de vilas"],["enciclopedia.html","Enciclopédia"],["guia-equipamento.html","Guia de equipamento"],["montador.html","Montador"],["armaduras.html","Armaduras"],["calculadora.html","Calculadora"],["onde.html","Onde consigo?"],["comparador.html","Comparador de armas"],["mobilidade.html","Mobilidade"],["minerios.html","Minérios e barras"],["pilones.html","Pilones"],["efeitos.html","Efeitos e imunidades"],["melhorias.html","Melhorias permanentes"],["lojas.html","Lojas dos NPCs"],["dinheiro.html","Dinheiro e sorte"],["biomas.html","Biomas"],["eventos.html","Eventos"],["criaturas.html","Criaturas"],["armas.html","Armas"],["prefixos.html","Prefixos"],["receitas.html","Receitas"],["pocoes.html","Poções"],["pesca.html","Pesca"],["montarias.html","Montarias"],["construcao.html","Construção"],["projetos.html","Projetos"],["sementes.html","Mundos secretos"],["modos.html","Modos de jogo"],["conquistas.html","Conquistas"],["dicas.html","Dicas"],["glossario.html","Glossário"],["quiz.html","Quiz"],["enciclopedia-mods.html","Enciclopédia dos mods"],["progressao-mods.html","Progressão dos mods"],["chefes-mods.html","Chefes dos mods"],["calamity.html","Calamity"],["fargo.html","Fargo's Souls"],["thorium.html","Thorium"],["spirit.html","Spirit"],["progresso.html","Meu progresso"],["atualizacoes.html","Linha do tempo"],["sobre.html","Sobre"]];
function nx(){var i=ORD.findIndex(function(o){return o[0]===here||(o[0]==='./'&&(here===''||here==='index.html'||here==='terraria.html'))});if(i<0)return;
 var f=document.querySelector('footer');if(!f||document.querySelector('.tg-nx'))return;var d=document.createElement('nav');d.className='tg-nx';d.setAttribute('aria-label',EN?'Next and previous pages':'Páginas anterior e próxima');
 var h='';if(i>0)h+='<a href="'+ORD[i-1][0]+'"><small>← '+(EN?'Previous':'Anterior')+'</small><b>'+ORD[i-1][1]+'</b></a>';
 if(i<ORD.length-1)h+='<a class="n" href="'+ORD[i+1][0]+'"><small>'+(EN?'Next':'Próxima')+' →</small><b>'+ORD[i+1][1]+'</b></a>';
 d.innerHTML=h;f.parentNode.insertBefore(d,f)}

function init(){prep();vida();nx();document.body.appendChild(top);
 var v=null;try{v=localStorage.getItem('tg-visto')}catch(x){}
 if(!v){setTimeout(function(){avisa(EN?'Welcome, Terrarian!':'Bem-vindo, terrariano!',EN?'Tip: press / to search the whole site.':'Dica: aperte / para buscar no site inteiro, e passe o mouse nas coisas.')},900);try{localStorage.setItem('tg-visto','1')}catch(x){}}}
/* surpresa: ↑ ↑ ↓ ↓ ← → ← → B A faz chover slimes */
var KC=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'],kp=0;
document.addEventListener('keydown',function(e){var k=e.key.length==1?e.key.toLowerCase():e.key;kp=(k===KC[kp])?kp+1:(k===KC[0]?1:0);if(kp===KC.length){kp=0;chuva()}});
function chuva(){avisa(EN?'Slime Rain!':'Chuva de Slimes!',EN?'You found the secret.':'Você achou o segredo do site.','img/slimeazul.png');if(reduz)return;
 var im=['img/slimeverde.png','img/slimeazul.png','img/slimelava.png','img/b-rei.png'];for(var i=0;i<36;i++){(function(i){setTimeout(function(){var s=document.createElement('img');s.src=im[i%4==3&&i%12!=3?i%3:i%4];s.alt='';var z=i%12==3?90:34+Math.random()*20;s.style.cssText='position:fixed;top:-100px;left:'+(Math.random()*96)+'vw;width:'+z+'px;z-index:230;pointer-events:none;image-rendering:pixelated';document.body.appendChild(s);
 s.animate([{transform:'translateY(0)'},{transform:'translateY('+(innerHeight+200)+'px)'}],{duration:2200+Math.random()*1500,easing:'cubic-bezier(.4,0,.8,1)'}).onfinish=function(){s.remove()}},i*110)})(i)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
addEventListener('storage',vida);
window.tgAvisa=avisa;
})();
