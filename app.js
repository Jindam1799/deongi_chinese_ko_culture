/* © 2026 JINDAM LANGUAGE LAB (WONJU) · 덩이의 중국 한 바퀴
 * 아래 메뉴: 홈(성 지도 home → 성 자세히 prov) · 여행 한마디(phr → word, 간판 읽기 signs) · 깊이 배우기(learn) · 여행팁(tips) · 중국 한 바퀴(도장첩 · 덩어리장)
 * 화면: 여행(travel) · 이야기(story) · 도시(city) · 만나기 · 늘리기 · 대화 · 내 문장 · 퀴즈 · 1초 툭 · 도장첩 · 덩어리장 · 다시 만나기 */
(function(){
'use strict';
var CFG=window.CULTURE_CONFIG,C=window.CITIES,ST=window.STORY,app=document.getElementById('app'),BY={};C.forEach(function(c){BY[c.id]=c});
// 도시 수는 어디에도 적지 않음. data/cities.js 에 더하면 저절로 늘어남. 이야기·그림이 아직 없으면 기본 이야기와 art 에 적은 그림을 씀
var N=C.length;function ART(id){return(BY[id]&&BY[id].art)||id}
function tale(id){if(ST[id])return ST[id];var c=BY[id],f=[c.hero[0],c.hero[1]];return{ride:'train',who:c.who||'그 도시 사람',at:ART(id),npc:ART(id),go:'이번에는 <b>'+ro(c.ko)+'</b> 가요!',a:[['n','<b>'+c.ko+'</b>에 도착했어요! '+esc(c.sub),0,function(s){s.wide(0);s.walk('d',440,705,1500)}],['p','어서 와요! 무엇을 도와줄까요?',0,function(s){s.to('p',{o:1},10);s.walk('p',585,712,1300)}],['d','덩어리를 몇 개 챙겨서 말해 볼게요!',0,function(s){s.anim('d','a-jump',700);s.emo('d','!')}]],z:[['p','아주 잘 통했어요!',0,function(s){s.to('d',{x:440},10);s.to('p',{x:585,o:1},10);s.anim('p','a-nod',900);s.fx('spark')}],['d',c.hero[2]||'덩어리로 말하니 툭 나왔어요!',f,function(s){s.anim('d','a-jump',700);s.emo('d','♥')}]],bye:'할머니, '+c.ko+'에 다녀왔어요!',next:'다음엔 어디로 가 볼까요?'}}
var KEY='deongiCNculture1',S={loc:'home',seen:{},steps:{},stamps:{},miss:{},mine:{},py:true,rate:1,mute:false,bgm:true,song:'',intro:false,outro:false};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function apply(){window.RATE=S.rate;window.MUTE=S.mute;BGM.on(S.bgm!==false);document.documentElement.classList.toggle('nopy',!S.py)}apply();
function $(s,r){return(r||app).querySelector(s)}function $$(s,r){return[].slice.call((r||app).querySelectorAll(s))}
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
function ro(w){var j=(w.charCodeAt(w.length-1)-44032)%28;return w+(j&&j!==8?'으로':'로')}
function svg(d){return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'}
var I={spk:'<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.4 9.3c0-.8.6-1.4 1.4-1.4h2.6l4.5-3.5c.9-.7 2.1-.1 2.1 1v13.2c0 1.1-1.2 1.7-2.1 1l-4.5-3.5H4.8c-.8 0-1.4-.6-1.4-1.4z" fill="currentColor"/><path class="w1" d="M16.7 9.3c1.5 1.5 1.5 3.900 0 5.4"/><path class="w2" d="M19.3 6.7c2.9 2.9 2.9 7.700 0 10.6"/></svg>',
 home:svg('M4 11.500L12 4.500l8 7M6.500 10v9.500h11V10M10 19.500v-5h4v5'),phr:svg('M4 5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-1-2V7a2 2 0 0 1 1-2zM20 9.500a2 2 0 0 1 1 2V16a2 2 0 0 1-1 2v2.500L17 18h-5'),learn:svg('M12 6.500C10 4.800 7 4.300 3.500 4.800V18.500C7 18 10 18.500 12 20.200C14 18.500 17 18 20.500 18.500V4.800C17 4.300 14 4.800 12 6.500zM12 6.500V20'),tips:svg('M9 18h6M10 21h4M8.500 15c-1.800-1.300-3-3-3-5.300a6.500 6.500 0 0 1 13 0c0 2.300-1.200 4-3 5.300z'),trip:svg('M12 3.500a8.500 8.500 0 1 0 0 17a8.500 8.500 0 1 0 0-17M15.500 8.500l-2 5-5 2 2-5z'),
 x:svg('M6 6l12 12M18 6L6 18'),back:svg('M15 5l-7 7 7 7'),menu:svg('M4 7h16M4 12h16M4 17h16'),map:svg('M3.500 6.500L9 4l6 2.500 5.500-2.500v13.500L15 20l-6-2.500L3.500 20zM9 4v13.500M15 6.500V20'),
 stamp:svg('M5 20.500h14M6 17v-2.500a1.500 1.500 0 0 1 1.500-1.500H10c.6-2-1.500-3.500-1.500-6a3.500 3.500 0 0 1 7 0c0 2.500-2.100 4-1.500 6h2.500a1.500 1.500 0 0 1 1.500 1.500V17z'),book:svg('M12 6.500C10 4.800 7 4.300 3.500 4.800V18.500C7 18 10 18.500 12 20.200C14 18.500 17 18 20.500 18.500V4.800C17 4.300 14 4.800 12 6.500zM12 6.500V20'),
 again:svg('M19.500 12a7.500 7.500 0 1 1-2.300-5.400M19.800 3.500v4.300h-4.300'),all:svg('M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'),ok:svg('M5 12.500l4.500 4.500L19 7.500'),play:svg('M8 5.500v13l10.500-6.500z'),plus:svg('M12 5v14M5 12h14'),minus:svg('M5 12h14')};
function pic(id){return'<img class="scn" src="art/s-'+ART(id)+'.webp" alt="" loading="lazy">'+((window.FRONTS||[]).indexOf(ART(id))>=0?'<img class="scn" src="art/f-'+ART(id)+'.webp" alt="" loading="lazy">':'')}
function band(id,c){return'<div class="band">'+pic(id)+dg(c||'bob')+'</div>'}
// 도시마다 그 고장 민요. 새 도시에 노래를 정하지 않으면 목록에서 하나를 골라 줌
function tune(id,s){var K=Object.keys(SONGS);BGM.set((BY[id]&&BY[id].song)||CITYSONG[id]||K[C.indexOf(BY[id])%K.length],s)}
function NV(id){return BY[id]&&BY[id].voice==='f'?'xiaoyi':'yunxi'}
function dg(c){return'<span class="dgw '+(c||'')+'">'+DEONGI()+'</span>'}
function say(hz,npc,sm){return'<button class="say'+(sm?' sm':'')+'" type="button" data-say="'+esc(hz)+'"'+(npc?' data-npc="'+npc+'"':'')+' aria-label="듣기">'+I.spk+'</button>'}
app.addEventListener('click',function(e){var b=e.target.closest('[data-say]');if(b){e.stopPropagation();SAY(b.dataset.say,{npc:b.dataset.npc,btn:b})}});
function hzpy(h,p,cls){return'<span class="hz '+(cls||'')+'" lang="zh-CN">'+h+'</span><span class="py" lang="zh-Latn">'+esc(p)+'</span>'}
var STEPS=[
 ['meet','짝꿍 덩어리 만나기','만나기','M12 4a4 4 0 0 1 4 4v3a4 4 0 0 1-8 0V8a4 4 0 0 1 4-4zM5 11a7 7 0 0 0 14 0M12 18v3'],
 ['grow','덩어리 늘리기','늘리기','M4 20v-5h5v-5h5V5h6M4 20h16V5'],
 ['talk','여행 대화','대화','M4 5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-1-2V7a2 2 0 0 1 1-2zM20 9.500a2 2 0 0 1 1 2V16a2 2 0 0 1-1 2v2.500L17 18h-5'],
 ['mine','나만의 문장','내 문장','M4 20l1-4.500L16.500 4l3.500 3.500L8.500 19zM14 6.500l3.500 3.500'],
 ['quiz','도장 퀴즈','도장 퀴즈','M5 20.500h14M6 17v-2.500a1.500 1.500 0 0 1 1.500-1.500H10c.6-2-1.500-3.500-1.500-6a3.500 3.500 0 0 1 7 0c0 2.500-2.100 4-1.500 6h2.500a1.500 1.500 0 0 1 1.500 1.500V17z'],
 ['flash','1초 툭!','1초 툭!','M13 3L5 14h6l-1 7 8-11h-6z']];
var RUN;
function done(id,k){return!!(S.steps[id]&&S.steps[id][k])}
function mark(id,k){(S.steps[id]=S.steps[id]||{})[k]=1;save()}
function nstep(id){return STEPS.filter(function(s){return done(id,s[0])}).length}
function nextCity(){var c=C.find(function(c){return!S.stamps[c.id]});return c&&c.id}
var view=null;
function show(html,cls){SAY.stop();endTurn();onsize=null;if(view){var v=view;view=null;v()}app.innerHTML='<section class="screen '+(cls||'')+'">'+html+'</section>'}
// 어느 화면도 스크롤하지 않음: 내용이 넘치면 글자를 조금 줄이고(.fitb), 목록은 쪽으로 넘김(pager)
function fit(b){var f=b.firstElementChild,z=app.clientWidth>=600?1.32:1;if(!f)return;f.style.zoom=z;while(b.scrollHeight>b.clientHeight+1&&z>.56){z-=.04;f.style.zoom=z}}
var rq=0;function refit(){cancelAnimationFrame(rq);rq=requestAnimationFrame(function(){$$('.fitb').forEach(fit)})}
new MutationObserver(refit).observe(app,{childList:true,subtree:true});
var rz=0;addEventListener('resize',function(){refit();clearTimeout(rz);rz=setTimeout(function(){if(onsize)onsize()},150)});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(refit);
var onsize=null;
function pager(host,items,cols,rowH,at){var page=0,per=1,pages=1;host.classList.add('pager');host.innerHTML='<div class="pgrid" style="--c:'+cols+'"></div><div class="pnav"><button type="button" class="icon" data-p="-1" aria-label="앞 쪽">'+I.back+'</button><span></span><button type="button" class="icon fwd" data-p="1" aria-label="다음 쪽">'+I.back+'</button></div>';
 var g=$('.pgrid',host),n=$('.pnav',host);
 function lay(k){n.hidden=false;var h=g.clientHeight,rows=Math.max(1,Math.floor((h+8)/(rowH+8)));if(Math.ceil(items.length/(rows*cols))<2){n.hidden=true;rows=Math.max(1,Math.floor((g.clientHeight+8)/(rowH+8)))}per=rows*cols;pages=Math.max(1,Math.ceil(items.length/per));page=Math.max(0,Math.min(pages-1,Math.floor((k||0)/per)));g.style.setProperty('--r',rows);draw()}
 function draw(){g.innerHTML=items.slice(page*per,page*per+per).join('');$('span',n).innerHTML=pages<9?Array(pages).fill(0).map(function(_,i){return'<i class="'+(i===page?'on':'')+'"></i>'}).join(''):page+1+' / '+pages;$$('button',n).forEach(function(b){b.disabled=+b.dataset.p<0?!page:page>=pages-1})}
 function go(d){if(page+d<0||page+d>=pages)return;page+=d;FX('tap');draw()}
 $$('button',n).forEach(function(b){b.onclick=function(){go(+b.dataset.p)}});swipe(g,go);lay(at);onsize=function(){if(host.isConnected)lay(page*per)}}
function swipe(el,f){var x=null,y=0;el.addEventListener('pointerdown',function(e){x=e.clientX;y=e.clientY});el.addEventListener('pointerup',function(e){if(x==null)return;var d=e.clientX-x;x=null;if(Math.abs(d)>44&&Math.abs(d)>Math.abs(e.clientY-y)*1.4){el.addEventListener('click',function(c){c.stopPropagation();c.preventDefault()},{capture:true,once:true});setTimeout(function(){f(d<0?1:-1)},0)}})}
function tabs(on){var n=Object.keys(S.miss).length;return'<nav class="tabbar">'+[['home','홈'],['phr','여행 한마디'],['learn','깊이 배우기'],['tips','여행팁'],['trip','중국 한 바퀴']].map(function(t){return'<button type="button" data-tab="'+t[0]+'" class="'+(t[0]===on?'on':'')+(t[0]==='learn'&&n?' dot':'')+'"'+(t[0]===on?' aria-current="page"':'')+'>'+I[t[0]]+'<span>'+t[1]+'</span></button>'}).join('')+'</nav>'}
function seg2(on){return'<div class="seg" role="group">'+[['stamp','도장첩'],['book','덩어리장']].map(function(t){return'<button type="button" data-tab="'+t[0]+'" aria-pressed="'+(t[0]===on)+'">'+t[1]+'</button>'}).join('')+'</div>'}
var trip='stamp';
function top(){return'<header class="top"><div class="brandL" role="img" aria-label="덩이">'+DLOGO+'</div><b class="slog">중국 한 바퀴</b><button class="hmenu" type="button" data-menu aria-label="메뉴">'+I.menu+'</button></header>'}
app.addEventListener('click',function(e){var t=e.target.closest('[data-tab]');if(t){FX('tap');({home:home,phr:phr,sign:signs,learn:learn,tips:tips,trip:function(){trip==='book'?chunkBook():stampBook()},stamp:stampBook,book:chunkBook,again:again})[t.dataset.tab]()}if(e.target.closest('[data-menu]'))menu()});
function sheet(html){var w=document.createElement('div');w.className='sheet-wrap';w.innerHTML='<div class="sheet" role="dialog" aria-modal="true">'+html+'</div>';app.appendChild(w);return w}

/* ---------- 첫 화면 ---------- */
function start(){
 show('<div class="splash" id="sp"><div class="stbg">'+pic('home')+'</div><div class="sptx"><div class="splogo" role="img" aria-label="덩이">'+DLOGO+'</div><div class="spt"><b>중국 한 바퀴</b><span>'+N+'개 도시</span></div><p>덩어리로 익히면, 중국어가 툭!</p><button class="spgo" type="button">'+(S.intro?'이어서 여행하기':'화면을 눌러 시작하기')+'</button></div><div class="spdg">'+dg('bob')+'</div><small class="spc">© 2026 JINDAM LANGUAGE LAB (WONJU)</small></div>','bleed');
 $('#sp').onclick=function(){FX('go');home()};
}
/* ---------- 홈: 성(省) 지도 ---------- */
var sel=null,psel=null,dgAt='',PB={},PC={};PROV.forEach(function(p){PB[p.id]=p;(p.city||[]).forEach(function(c){PC[c]=p.id})});
function im0(n,c){return'<img class="'+(c||'')+'" src="art/'+n+'.webp" alt="">'}
function size(a){var k=a/10.04;if(a<.2){k=a*1e4/605;return'서울의 약 '+(k>1?k.toFixed(1)+'배':Math.round(1/k)+'분의 1')}return k>=1.4?'대한민국의 약 '+(k<3?k.toFixed(1).replace('.0',''):Math.round(k))+'배':k>=.75?'대한민국과 비슷':'대한민국의 약 '+Math.round(1/k)+'분의 1'}
function home(){
 if(!S.intro)return story('intro','a',function(){S.intro=true;save();home()});
 show('<div class="map pmap" id="map"></div><div class="hud"><div class="brandL" role="img" aria-label="덩이">'+DLOGO+'</div><button class="icon" type="button" id="za" aria-label="지도 전체 보기">'+I.all+'</button><button class="icon" type="button" data-menu aria-label="설정">'+I.menu+'</button></div><div class="dock"><div id="pk"></div>'+tabs('home')+'</div>','home bleed');
 BGM.set(MAPSONGS);
 var reg='',pk=$('#pk'),mv=PMapView($('#map'),{top:function(){var h=$('.hud');return h?h.offsetTop+h.offsetHeight:0},pad:function(){var d=$('.dock');return d?d.offsetHeight:0},done:function(p){return(p.city||[]).some(function(c){return S.stamps[c]})},pick:function(id){hold();if(id)pick(id);else if(psel)close()}});
 function rows(){pk.className='regs';pk.innerHTML='<p class="lead ce">가고 싶은 성을 눌러 보세요</p><div class="rg8">'+[['','전체','#fff']].concat(Object.keys(REGION).map(function(k){return[k].concat(REGION[k])})).map(function(r){return'<button type="button" data-r="'+r[0]+'" aria-pressed="'+(r[0]===reg)+'" style="--c:'+r[2]+'">'+r[1]+'</button>'}).join('')+'</div>';
  $$('[data-r]',pk).forEach(function(b){b.onclick=function(){hold();FX('tap');reg=b.dataset.r;rows();mv.region(reg)}})}
 function pick(id){FX('tap');psel=id;reg='';var p=PB[id];pk.className='pcard';pk.innerHTML='<div class="pin1"><button class="pico" type="button" data-v aria-label="'+p.ko+' 자세히 보기">'+im0(p.ic)+'</button><div class="cinfo"><div class="cname"><b>'+(/자치구/.test(p.ko)?p.nm:p.ko)+'</b><span lang="zh-CN">'+p.hz.replace(/(壮族|回族|维吾尔)?自治区/,'')+'</span></div><p>'+esc(p.one)+'</p></div><button class="icon" type="button" id="pc" aria-label="닫기">'+I.x+'</button></div><div class="btns"><button class="secondary" type="button" data-say="'+p.hz+'" aria-label="듣기">'+I.spk+'</button><button class="primary" type="button" data-v>자세히 보기</button></div>';
  $('#pc').onclick=function(){FX('tap');close()};$$('[data-v]',pk).forEach(function(b){b.onclick=function(){FX('go');prov(id)}});mv.region('',0);mv.size();mv.sel(id);dgAt=id}
 function close(){psel=null;rows();mv.size();mv.sel(null);mv.near(600)}
 var ft=0;function hold(){clearTimeout(ft)}
 rows();mv.size();mv.stand(dgAt||PC[S.loc]||'bj');mv.jump(560,548,mv.minZ);if(psel)pick(psel);else ft=setTimeout(function(){mv.near(1300)},1100);
 view=function(){hold();mv.stop()};$('#map').addEventListener('pointerdown',hold);$('#za').onclick=function(){hold();FX('tap');psel=null;reg='';rows();mv.size();mv.sel(null);mv.region('')};
}
/* 성 자세히: 둘러보기(풍경 + 그림) · 지도(가 볼 곳) · 알아보기(이름 풀이 + 크기 + 중심 도시) */
function prov(id,m,pl){
 var p=PB[id],q=PINFO[id],i=PROV.indexOf(p),c=(p.city||[]).map(function(k){return BY[k]});psel=id;m=m||0;
 show('<div class="phead"><button class="icon" id="bk" type="button" aria-label="지도로">'+I.back+'</button><div class="ptt"><h1>'+p.ko+' <span lang="zh-CN">'+p.hz+'</span></h1><span class="py">'+p.py+'</span></div>'+say(p.hz)+'</div><div class="seg s3" role="group">'+['둘러보기','지도','알아보기'].map(function(t,k){return'<button type="button" data-m="'+k+'" aria-pressed="'+(k===m)+'">'+t+'</button>'}).join('')+'</div><div class="pbody" id="pb"></div><div class="btns pnv"><button class="icon" type="button" data-d="-1" aria-label="앞 성">'+I.back+'</button>'+(c.length?c.map(function(x){return'<button class="primary" type="button" data-c="'+x.id+'">'+x.ko+(c.length>1?' 여행':' 여행하며 배우기')+'</button>'}).join(''):'<span class="pnote">여행 이야기는 준비 중이에요</span>')+'<button class="icon fwd" type="button" data-d="1" aria-label="다음 성">'+I.back+'</button></div>','prov');
 var b=$('#pb');
 // 지도에서 장소를 고르면 '去 + 장소' 덩어리가 아래 칸에 나옴
 if(m===1){b.innerHTML='<div class="onem" id="om"></div><div class="pgo" id="pg"></div>';
  var strip=function(k){var t=q.pl[k];endTurn();$('#pg').innerHTML='<div class="pcr"><div>'+hzpy('<em>去</em>'+t[1],'qù '+t[2],'lgz')+'<span class="ko">'+t[0]+'에 가다</span></div><button class="say" type="button" aria-label="듣고 따라 말하기">'+I.spk+'</button></div>'+REP;var go=function(){endTurn();echo('去'+t[1],{btn:$('#pg .say')},$('#pg'))};$('#pg .say').onclick=go;go()};
  var one=POne($('#om'),p,{pic:function(k){item(id,k)},go:function(k){FX('tap');strip(k)}});
  if(pl>=0){one.on(pl);strip(pl)}else $('#pg').innerHTML='<p class="lead ce"><i class="rd"></i>빨간 점을 누르면 그곳에 가는 말을 해 봐요'+(p.it?'<br>동그란 그림도 눌러 보세요':'')+'</p>'}
 else if(m===2){var hm=id==='hk'||id==='mo';b.innerHTML='<div class="kcard nmc"><small>이름에 담긴 뜻</small><div class="hjs">'+q.g.map(function(g){var t=g[1].split(' '),s=t.pop();return'<div class="hj"><b lang="zh-CN">'+g[0]+'</b><span>'+t.join(' ')+' <em>'+s+'</em></span>'+(g[2]?'<i lang="zh-TW">'+g[2]+'</i>':'')+'</div>'}).join('')+'</div><p>우리말 소리로 읽으면 <em>'+q.kr+'</em>'+'. '+esc(q.m)+'</p></div><div class="kcard szc"><small>크기 견주기</small><div class="szs" id="sz0"></div><p><b>'+size(p.a)+'</b></p></div><div class="ksp"><div class="kcard cpc"><small>'+(hm?'많이 쓰는 말':'중심 도시')+'</small><div class="pcr"><div><b>'+(hm?'광둥어':p.cap[0])+'</b><span class="hz" lang="zh-CN">'+(hm?'广东话':p.cap[1])+'</span></div>'+say(hm?'广东话':p.cap[1],0,1)+'</div></div><div class="kcard plc"><small>'+(hm?'한 글자 이름':'자동차 번호판의 한 글자')+'</small>'+(hm?'<div class="plate one"><b lang="zh-CN">'+p.s+'</b></div>':'<div class="plate"><b lang="zh-CN">'+p.s.replace('内蒙古','蒙')+'</b>A<i></i>88888</div>')+'</div></div>';var z0=$('#sz0'),fz=function(){z0.innerHTML='';if(z0.clientHeight)z0.innerHTML=PSIZE(p,z0.clientWidth/z0.clientHeight,z0.clientHeight)};fz();onsize=fz}
 else b.innerHTML='<div class="phero" style="--c:'+REGION[p.r][1]+'">'+(p.hero?im0('s-'+p.hero,'scn')+((window.FRONTS||[]).indexOf(p.hero)>=0?im0('f-'+p.hero,'scn'):''):im0('d-'+id+'0','scn full1'))+dg('bob')+'<p>'+esc(p.one)+'</p></div>'+(p.it?'<div class="pits">'+p.it.map(function(t,k){return'<button type="button" data-it="'+k+'">'+im0('d-'+id+(k+1))+'<b>'+t[0]+'</b></button>'}).join('')+'</div>':'<div class="ppl">'+q.pl.map(function(t,k){return'<button type="button" data-pl="'+k+'"><i class="rd"></i><span class="ppn"><b>'+t[0]+'</b><span><span lang="zh-CN">'+t[1]+'</span> <span class="py">'+t[2]+'</span></span></span>'+I.back+'</button>'}).join('')+'</div>');
 if(!m){$$('[data-it]',b).forEach(function(x){x.onclick=function(){item(id,+x.dataset.it)}});$$('[data-pl]',b).forEach(function(x){x.onclick=function(){FX('tap');prov(id,1,+x.dataset.pl)}})}
 $('#bk').onclick=home;$$('.seg [data-m]').forEach(function(x){x.onclick=function(){FX('tap');prov(id,+x.dataset.m)}});$$('[data-d]').forEach(function(x){x.onclick=function(){FX('tap');prov(PROV[(i+ +x.dataset.d+PROV.length)%PROV.length].id,m)}});$$('[data-c]').forEach(function(x){x.onclick=function(){go1(x.dataset.c)}});
}
function item(id,k){var p=PB[id],w=sheet('');w.classList.add('pit');FX('tap');
 function draw(){var t=p.it[k],e=t[4];endTurn();$('.sheet',w).innerHTML='<div class="pbig">'+im0('d-'+id+(k+1))+'<button class="icon" type="button" id="ix" aria-label="닫기">'+I.x+'</button></div><div class="fitb"><div class="fi"><div class="ptn"><div><b>'+t[0]+'</b>'+hzpy(t[1],t[2])+'</div>'+say(t[1],0,1)+'</div><p class="ptx">'+esc(t[3])+'</p><div class="pch"><small>짝꿍 덩어리</small><div class="pcr"><div>'+hzpy(e[0],e[1],'lgz')+'<span class="ko">'+e[2]+'</span></div><button class="say" type="button" id="es" aria-label="듣고 따라 말하기">'+I.spk+'</button></div>'+REP+'</div></div></div><div class="btns eq"><button class="secondary" type="button" data-k="-1">이전 그림</button><button class="primary" type="button" data-k="1">다음 그림</button></div>';
  $('#ix',w).onclick=x;$('#es',w).onclick=function(){endTurn();echo(e[0],{btn:$('#es',w)},w)};$$('[data-k]',w).forEach(function(b){b.onclick=function(){SAY.stop();FX('tap');k=(k+ +b.dataset.k+p.it.length)%p.it.length;draw()}})}
 function x(){SAY.stop();endTurn();w.remove()}
 w.onclick=function(e){if(e.target===w)x()};draw()}
/* ---------- 배우기: 이어서 하기 + 도시 목록 ---------- */
function go1(id){FX('go');sel=id;if(S.loc===id&&S.seen[id])city(id);else travel(id)}
function dots(id){var n=nstep(id);return'<span class="dots" role="img" aria-label="6단계 중 '+n+'단계 했어요">'+STEPS.map(function(s){return'<i class="'+(done(id,s[0])?'f':'')+'"></i>'}).join('')+'</span>'}
function learn(){BGM.set(MAPSONGS);var nx=(BY[S.loc]&&nstep(S.loc)<6&&!S.stamps[S.loc]?S.loc:nextCity())||C[0].id,c=BY[nx],n=Object.keys(S.miss).filter(function(k){return build(k)}).length,km=kmOf(S.loc,nx),at=S.loc===nx&&S.seen[nx],j=STEPS.find(function(s){return!done(nx,s[0])});
 show(top()+'<button class="lnow" type="button" id="nw"><span class="cpic">'+pic(nx)+dg('bob')+'</span><span class="lnt"><small>'+(at?'이어서 하기':'다음 여행')+'</small><b>'+c.ko+' <span lang="zh-CN">'+c.hz+'</span></b><em>'+(at&&j?j[1]:km?'덩이와 출발! '+km.toLocaleString()+'km':'덩이와 출발!')+'</em>'+dots(nx)+'</span>'+I.back+'</button><div class="hrow"><h2 class="hph">깊이 있게 배우기</h2><button class="gchip'+(n?' hot':'')+'" type="button" data-tab="again">다시 만나기'+(n?' <b>'+n+'</b>':'')+'</button></div><div class="pgh" id="pg1"></div>'+tabs('learn'));
 $('#nw').onclick=function(){go1(nx)};
 pager($('#pg1'),C.map(function(c){return'<button type="button" class="lcell" data-c="'+c.id+'"><span class="cpic">'+pic(c.id)+'</span><span class="lct"><b>'+c.ko+'</b>'+dots(c.id)+'</span>'+(S.stamps[c.id]?seal(c):'')+'</button>'}),app.clientWidth>600?3:2,112,0);
 $('#pg1').addEventListener('click',function(e){var b=e.target.closest('[data-c]');if(b)go1(b.dataset.c)})}
/* ---------- 여행 한마디: 상황별 짧은 말 · 보여 주기 · 간판 읽기 ---------- */
var WHO={'plane':'air','taxi':'beijing','bag':'guangzhou','bowl':'lanzhou','cash':'yiwu','map2':'zhangjiajie','train':'rail','camera':'shenzhen','aid':'doc'},PALL=[],sgG=0,phrM='phr';
PHRASE.forEach(function(s,k){s[3].forEach(function(_,i){PALL.push([k,i])})});
function seg3(on){return'<div class="seg" role="group">'+[['phr','한마디'],['sign','간판 읽기']].map(function(t){return'<button type="button" data-tab="'+t[0]+'" aria-pressed="'+(t[0]===on)+'">'+t[1]+'</button>'}).join('')+'</div>'}
function phr(){BGM.set(MAPSONGS);phrM='phr';var d=new Date(),n=Math.floor((d-d.getTimezoneOffset()*6e4)/864e5),a=PALL[n*13%PALL.length],t=PHRASE[a[0]][3][a[1]].p;
 show(top()+seg3('phr')+'<div class="day"><button type="button" class="dayb" id="dy"><small>오늘의 한마디 · '+PHRASE[a[0]][1]+'</small>'+hzpy(t[0],t[1])+'<span class="ko">'+t[2]+'</span></button>'+say(t[0])+'</div><div class="sit">'+PHRASE.map(function(s,k){var n=s[0];return'<button type="button" class="tcell" data-k="'+k+'"><img src="art/x-'+n+'.webp" alt=""><b>'+s[1]+'</b></button>'}).join('')+'</div>'+tabs('phr'));
 $('#dy').onclick=function(){FX('tap');word(a[0],a[1])};$$('[data-k]').forEach(function(b){b.onclick=function(){FX('tap');word(+b.dataset.k,0)}})}
// 말 한 장: 덩이(나)와 상대가 주고받음. 상대가 먼저 묻는 말이면 순서를 바꿈
function word(k,i){var s=PHRASE[k],L=s[3],t=L[i],n=s[0],w=WHO[n];
 var me='<div class="bb me"><span class="av">'+DEONGI()+'</span><div class="bbt"><small>'+(t.q?'이렇게 답해요':'내가 하는 말')+'</small>'+hzpy(t.p[0],t.p[1],'big')+'<span class="ko">'+t.p[2]+'</span><div class="row2"><button class="secondary" type="button" id="es">'+I.spk+'<span>듣고 말하기</span></button><button class="primary" type="button" id="sw">'+I.all+'<span>보여 주기</span></button></div>'+REP+'</div></div>';
 var he='<div class="bb he"><span class="av"><img src="art/p-'+w+'.webp" alt=""></span><div class="bbt"><small>'+(t.q?'이렇게 물어봐요':'이런 대답이 들려요')+'</small><div class="pcr"><div>'+hzpy(t.h[0],t.h[1])+'<span class="ko">'+t.h[2]+'</span></div>'+say(t.h[0],'yunxi',1)+'</div></div></div>';
 show('<div class="whd"><button class="icon" id="bk" type="button" aria-label="여행 한마디로">'+I.back+'</button><div><h1>'+s[1]+' <span lang="zh-CN">'+s[2]+'</span></h1><span class="wdots" role="img" aria-label="'+L.length+'개 가운데 '+(i+1)+'번째">'+L.map(function(_,j){return'<i class="'+(j===i?'on':'')+'"></i>'}).join('')+'</span></div></div><div class="fitb wbd"><div class="fi"><div class="wim"><img src="art/x-'+n+'.webp" alt=""></div>'+(t.q?he+me:me+he)+(t.n?'<p class="wnt">'+I.tips+'<span>'+t.n+'</span></p>':'')+'</div></div><div class="btns eq"><button class="secondary" type="button" data-d="-1">'+(i?'이전 말':'상황 고르기')+'</button><button class="primary" type="button" data-d="1">'+(i<L.length-1?'다음 말':'다른 상황 보기')+'</button></div>','word');
 refit();function go(d){var j=i+d;FX('tap');if(j<0||j>=L.length)phr();else word(k,j)}
 $('#bk').onclick=function(){FX('tap');phr()};$$('[data-d]').forEach(function(b){b.onclick=function(){go(+b.dataset.d)}});swipe($('.wbd'),function(d){if(i+d>=0&&i+d<L.length)go(d)});
 $('#es').onclick=function(){endTurn();echo(t.p[0],{btn:$('#es')},$('.me'))};$('#sw').onclick=function(){showCard(t)}}
// 줄 나누기: 짧은 말은 한 줄, 긴 말은 data/phrases.js 의 SHOWL 대로. 줄 끝의 쉼표와 마침표는 뺌(글자가 가운데에서 밀리지 않게)
function zl(t){return'<i>'+esc(t.replace(/[，。、]$/,'')).replace(/([？！：])$/,'<s>$1</s>')+'</i>'}
function showZh(z){var l=SHOWL.find(function(a){return a.replace('|','')===z});return(l||z).split('|').map(zl).join('')}
// 주소: 시 · 구 · 길과 번호 · 건물 이름이 줄 가운데에서 끊기지 않게
function wrapAd(t){var P=t.match(/.+?(?:省|自治区|市|区|县|镇|街道|(?:大街|大道|胡同|路|街|巷|弄)(?:[0-9０-９甲乙-]+(?:号院?|弄))?(?:[0-9０-９]+号楼)?|号楼|[，,\s]+|$)/g)||[];return P.map(function(w){return'<u'+(w.length>12?' class="lg"':'')+'>'+esc(w.trim())+'</u>'}).join('<wbr>')}
// 보여 주기: 중국어를 화면 가득. 주소가 필요한 말은 적어 두면 함께 보임(이 기기에만 저장)
function showCard(t){SAY.stop();endTurn();FX('go');var w=document.createElement('div'),z=t.s||t.p[0];w.className='shw';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');
 w.innerHTML='<div class="shh"><span>이 화면을 보여 주세요</span><button class="icon" type="button" id="sx" aria-label="닫기">'+I.x+'</button></div><div class="shb"><div class="shi" lang="zh-CN">'+(/^谢谢/.test(z)?'':'<span class="hi">您好！</span>')+'<b>'+showZh(z)+'</b>'+(t.ad?'<b class="adr" id="ad"></b>':'')+(/^谢谢/.test(z)?'':'<span class="hi">谢谢！</span>')+'</div></div>'+(t.ad?'<label class="adl"><span>중국어 주소를 여기에 붙여 넣으면 크게 보여요</span><textarea id="ai" rows="2" lang="zh-CN" maxlength="80" placeholder="예: 北京市东城区王府井大街">'+esc(S.addr||'')+'</textarea></label>':'')+'<div class="shf"><span>'+t.p[2]+'</span>'+say(z)+'</div>';
 app.appendChild(w);var b=$('.shb',w),f=$('.shi',w);
 function fitS(){var z=Math.min(app.clientWidth*.235,130);f.style.fontSize=z+'px';while((f.scrollHeight>b.clientHeight||f.scrollWidth>b.clientWidth)&&z>20){z-=2;f.style.fontSize=z+'px'}}
 function put(){if(t.ad){$('#ad',w).innerHTML=wrapAd((S.addr||'').trim());w.classList.toggle('noad',!(S.addr||'').trim())}fitS()}
 put();if(document.fonts)document.fonts.ready.then(fitS);onsize=fitS;
 if(t.ad)$('#ai',w).oninput=function(){S.addr=this.value.slice(0,80);save();put()};
 $('#sx',w).onclick=function(){SAY.stop();onsize=null;w.remove()}}
/* 간판 읽기: 간판을 쭉 펼쳐 놓고, 누르면 뜻과 소리. 본 간판에는 뜻이 적힘. '맞혀 보기'는 따로 */
function P24(d){return'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="'+d+'"/></svg>'}
var PIC={in:P24('M26 8h14v32H26M6 24h22M20 15l9 9-9 9'),out:P24('M22 8H8v32h14M18 24h24M33 15l9 9-9 9'),run:P24('M28 8a3 3 0 1 0 .1 0M26 16l-8 8 7 6-3 11M26 16l7 6 7-1M18 24l-9 1M25 30l-8 2-5 7M40 8h-6M44 8v32h-8'),wc:P24('M14 7a3 3 0 1 0 .1 0M34 7a3 3 0 1 0 .1 0M8 17h12v11h-3v13h-6V28H8zM34 16l-7 15h4v10h6V31h4zM24 8v32'),push:P24('M10 10h13v28H10M28 24h12M34 17l7 7-7 7M17 24h1'),pull:P24('M25 10h13v28H25M21 24H7M14 17l-7 7 7 7M31 24h-1'),slip:P24('M24 5L44 41H4zM20 20a2.200 2.200 0 1 0 .1 0M21 25l6 3 5-2M27 28l-7 7M27 28l4 6 5 1M14 36h10'),smoke:P24('M24 5a19 19 0 1 0 .1 0M11 11l26 26M12 27h17v5H12zM33 27v5M33 22c0-4-5-3-5-7'),photo:P24('M24 5a19 19 0 1 0 .1 0M11 11l26 26M13 19h6l2-3h6l2 3h6v13H13zM24 21a4.500 4.500 0 1 0 .1 0'),cross:P24('M18 7h12v11h11v12H30v11H18V30H7V18h11z'),open:P24('M7 18h34M10 18v22h28V18M9 18L12 8h24l3 10M19 40V27h10v13'),hi:P24('M24 6a4 4 0 1 0 .1 0M14 42V26q0-9 10-9t10 9v16M14 28l-7 5M34 28l7-9'),pay:P24('M6 34h36v6H6zM11 34V18h17v16M15 23h9M15 28h9M32 34V26h6v8M14 18v-7h11v7'),sale:P24('M14 12a4.500 4.500 0 1 0 .1 0M34 27a4.500 4.500 0 1 0 .1 0M37 9L11 39'),gift:P24('M8 17h32v8H8zM11 25h26v16H11zM24 17v24M24 17q-12 0-9-7 5-4 9 7 4-11 9-7 3 7-9 7'),cart:P24('M5 8h6l5 21h20l5-15H13M19 35a3 3 0 1 0 .1 0M33 35a3 3 0 1 0 .1 0'),fork:P24('M14 6v36M8 6v11q0 5 6 5t6-5V6M33 42V6q-7 5-7 17h7'),pill:P24('M10 28L28 10a7.700 7.700 0 0 1 11 11L21 39a7.700 7.700 0 0 1-11-11M19 19l11 11'),bank:P24('M5 18L24 7l19 11zM9 22v14M19 22v14M29 22v14M39 22v14M5 41h38'),metro:P24('M13 7h22q4 0 4 5v18q0 5-5 5H14q-5 0-5-5V12q0-5 4-5M9 23h30M24 9v14M16 29h1M31 29h1M15 35l-5 7M33 35l5 7'),taxi:P24('M5 33V24l6-3 5-9h17l5 9 5 3v9zM12 21h25M19 12V7h11v5M13 33a3.500 3.500 0 1 0 .1 0M35 33a3.500 3.500 0 1 0 .1 0'),bus:P24('M9 9h30v28H9zM9 25h30M24 9v16M15 31h1M32 31h1M13 37v4M35 37v4'),ticket:P24('M6 14h36v7a3.500 3.500 0 0 0 0 7v7H6v-7a3.500 3.500 0 0 0 0-7zM30 15v4M30 23v4M30 31v3M13 21h10M13 28h7'),gate:P24('M8 42V12h9v30zM31 42V12h9v30zM17 24h6M31 24h-6M12 18h1M35 18h1'),wait:P24('M9 42V29h30v13M13 29V16h22v13M24 29V16M9 35h30M18 5h12M24 5v6'),plane:P24('M5 27l38-15q3 4-2 7L16 31l-7-1zM20 20L10 9h6l15 7M10 41h29'),bag:P24('M10 17h28v24H10zM18 17V8h12v9M17 17v24M31 17v24'),ask:P24('M24 5a19 19 0 1 0 .1 0M18 19q0-7 6.500-7t6.500 6q0 4-6.500 7v4M24.500 35v.5')};
function sdone(z){return!!(S.sign&&S.sign[z])}
function shz(s){return s[3].map(function(g){return g[0].split(' ').pop()}).join('')}
function sread(s){S.sign=S.sign||{};if(!S.sign[s[0]]){S.sign[s[0]]=1;save()}}
function plate(s){return'<div class="plt '+s[4]+' n'+s[3].length+'">'+(PIC[s[5]]||'')+'<b lang="zh-CN">'+s[0]+'</b></div>'}
function tiles(s){return'<div class="hjs">'+s[3].map(function(g,j){var t=g[0].split(' '),e=t.pop();return'<div class="hj"><b lang="zh-CN">'+s[0][j]+'</b><span>'+t.join(' ')+' <em>'+e+'</em></span>'+(g[1]?'<i lang="zh-TW">'+g[1]+'</i>':'')+'</div>'}).join('')+'</div>'}
function sscene(G,s){return'<div class="sgb g'+G[1]+'"><img class="scn" src="art/d-sg'+G[1]+'.webp" alt="">'+plate(s)+dg('bob')+'</div>'}
function shead(G,t,d,n){return'<div class="whd"><button class="icon" id="bk" type="button" aria-label="간판 목록으로">'+I.back+'</button><div><h1>'+t+'</h1><span class="wdots" role="img" aria-label="'+n+'개 가운데 '+(d+1)+'번째">'+(n>12?'<small>'+(d+1)+' / '+n+'</small>':Array.from({length:n},function(_,j){return'<i class="'+(j===d?'on':'')+'"></i>'}).join(''))+'</span></div></div>'}
// 간판 자료의 여덟째 칸 {d:'더한 날', u:1(여행자가 알려 준 간판)}. 열흘 남짓은 '새'로 보임
function fresh(s){var d=s[7]&&s[7].d;return!!d&&Date.now()-Date.parse(d)<14*864e5}
function byMe(s){return(S.sent||[]).some(function(q){return q.z&&(q.z===s[0]||q.z.indexOf(s[0])>=0||SIGNX[q.z]===s[0])&&s[7]&&s[7].u})}
var sgP=0;
function signs(){BGM.set(MAPSONGS);phrM='sign';var G=SIGNS[sgG],A=G[2],big=A.length>10,pn=big?Math.ceil(A.length/9):1;sgP=Math.max(0,Math.min(pn-1,sgP));var at=big?sgP*9:0,L=big?A.slice(at,at+9):A;
 show(top()+seg3('sign')+'<div class="sgs">'+SIGNS.map(function(g,k){return'<button type="button" data-g="'+k+'" aria-pressed="'+(k===sgG)+'">'+g[0]+(g[2].some(function(s){return fresh(s)&&!sdone(s[0])})?'<i class="nd" aria-label="새 간판 있음"></i>':'')+'</button>'}).join('')+'</div><div class="slist g'+G[1]+(!big&&L.length%3?' odd':'')+'">'+L.map(function(s,i){var o=sdone(s[0]),n=fresh(s);return'<button type="button" class="sgc w'+(i%4)+(o?' seen':'')+'" data-s="'+(at+i)+'" aria-label="'+s[0]+(o?', '+s[2]:' 간판')+'"><span class="sgw">'+plate(s)+'</span>'+(o?'<em>'+s[2]+'</em>':'<i class="qm'+(n?' nw':'')+'">'+(n?'새':'?')+'</i>')+'</button>'}).join('')+'<div class="sgz'+(big?' pg':'')+'">'+(big?'<button type="button" class="pv" data-p="-1" aria-label="앞 간판들"'+(sgP?'':' disabled')+'>'+I.back+'</button>':'')+'<button type="button" id="sp1"><img src="art/x-camera.webp" alt=""><b>사진으로 찾기</b></button><button type="button" id="sq">'+dg('bob')+'<b>맞혀 보기</b></button>'+(big?'<button type="button" class="pv fwd" data-p="1" aria-label="다음 간판들"'+(sgP<pn-1?'':' disabled')+'>'+I.back+'</button>':'')+'</div></div>'+tabs('phr'));
 $$('[data-g]').forEach(function(b){b.onclick=function(){FX('tap');sgG=+b.dataset.g;sgP=0;signs()}});$$('[data-p]').forEach(function(b){b.onclick=function(){FX('tap');sgP+=+b.dataset.p;signs()}});
 $('.slist').onclick=function(e){var b=e.target.closest('[data-s]');if(b){FX('go');sign1(sgG,+b.dataset.s)}};
 $('#sq').onclick=function(){FX('go');squiz(sgG)};$('#sp1').onclick=function(){FX('go');photo()};swipe($('.slist'),function(d){if(big&&sgP+d>=0&&sgP+d<pn)sgP+=d;else{sgG=(sgG+d+SIGNS.length)%SIGNS.length;sgP=d>0?0:99}signs()});thanks()}
// 내가 알려 준 간판이 앱에 들어오면 한 번 알려 줌
function thanks(){var D=S.sentOk||[],N=[];SIGNS.forEach(function(G){G[2].forEach(function(s){if(byMe(s)&&D.indexOf(s[0])<0)N.push(s)})});if(!N.length)return;S.sentOk=D.concat(N.map(function(s){return s[0]}));save();
 var w=sheet('<div class="shdg">'+DEONGI()+'</div><h2>알려 주신 간판이<br>들어왔어요!</h2><div class="sgr">'+N.slice(0,6).map(function(s){return'<span><b lang="zh-CN">'+s[0]+'</b> '+s[2]+'</span>'}).join('')+'</div><p class="thx">덕분에 다른 여행자도 이 간판을 읽을 수 있어요.</p><button class="primary" type="button" id="tk">좋아요</button>');FX('stamp');$('#tk',w).onclick=function(){FX('tap');w.remove()}}
// 간판 하나: 뜻, 글자 풀이, 소리
function sign1(k,i){var G=SIGNS[k],L=G[2],s=L[i];sread(s);
 show(shead(G,G[0],i,L.length)+sscene(G,s)+'<div class="sgq">'+tiles(s)+'<div id="sa" class="tell"><div class="pcr"><div><b class="ans">'+s[2]+'</b><span class="py" lang="zh-Latn">'+s[1]+'</span></div></div>'+(s[6]?'<p>'+s[6]+'</p>':'')+(s[7]&&s[7].u?'<p class="usr">'+(byMe(s)?'내가 알려 준 간판이에요':'여행자가 알려 준 간판이에요')+'</p>':'')+'<button class="secondary sgl" type="button" id="es">'+I.spk+'<span>듣고 말하기</span></button>'+REP+'</div></div><div class="btns eq"><button class="secondary" type="button" id="sb">목록 보기</button><button class="primary" type="button" id="sn">'+(i<L.length-1?'다음 간판':'다 봤어요')+'</button></div>','word sgn');
 function go(d){var j=i+d;FX('tap');if(j<0||j>=L.length)signs();else sign1(k,j)}
 $('#bk').onclick=$('#sb').onclick=function(){FX('tap');signs()};$('#sn').onclick=function(){go(1)};$('#es').onclick=function(){endTurn();echo(s[0],{btn:$('#es')},$('.sgq'))};
 swipe($('.sgb'),function(d){if(i+d>=0&&i+d<L.length)go(d)})}
// 사진으로 찾기: 찍거나 고른 사진에서 목록에 있는 간판을 찾아 뜻을 보여 줌
function photo(){var me={};photo.now=me;
 show('<div class="whd"><button class="icon" id="bk" type="button" aria-label="간판 목록으로">'+I.back+'</button><div><h1>사진으로 간판 찾기</h1></div></div><div class="phs"><div class="phc"><img src="art/x-camera.webp" alt="">'+dg('bob')+'</div><h2>간판을 찍으면<br>무슨 뜻인지 찾아 줄게요</h2><p>글자가 크고 또렷하게 나오도록 가까이에서 찍어 주세요.</p></div><div class="btns eq"><label class="secondary">사진 고르기<input type="file" accept="image/*" id="f2"></label><label class="primary">간판 찍기<input type="file" accept="image/*" capture="environment" id="f1"></label></div><p class="phn" id="pn"><span>'+(CFG.report?'사진은 이 휴대폰 안에서만 읽어요. 직접 보내기 전에는 어디로도 가지 않아요.':'사진은 이 휴대폰 안에서만 읽어요. 어디로도 보내지 않아요.')+'</span><button type="button" class="lnk" id="pre">글자 읽는 도구 미리 받기 (12MB)</button></p>','word');
 $('#bk').onclick=function(){FX('tap');photo.now=null;signs()};
 var pre=$('#pre');function okk(){pre.outerHTML='<em>글자 읽는 도구가 준비됐어요</em>'}
 PHOTO.has().then(function(y){if(y&&photo.now===me&&pre.isConnected)okk()});
 pre.onclick=function(){pre.disabled=true;PHOTO.load(function(p){if(pre.isConnected)pre.textContent='받는 중이에요 '+Math.round(p*100)+'%'}).then(function(){if(pre.isConnected)okk()},function(){if(pre.isConnected){pre.disabled=false;pre.textContent='받지 못했어요. 다시 눌러 주세요'}})};
 ['#f1','#f2'].forEach(function(q){$(q).onchange=function(){if(this.files&&this.files[0]){FX('go');photoRun(this.files[0])}}})}
function photoRun(file){var me={};photo.now=me;
 show('<div class="whd"><button class="icon" id="bk" type="button" aria-label="그만하기">'+I.back+'</button><div><h1>사진으로 간판 찾기</h1></div></div><div class="phs">'+dg('bob')+'<h2 id="pm" aria-live="polite">사진을 열고 있어요</h2><div class="phb"><i id="pi"></i></div><p id="ps"></p></div>','word');
 $('#bk').onclick=function(){FX('tap');photo.now=null;photo()};
 PHOTO.find(file,function(p){if(photo.now!==me)return;$('#pm').textContent=p<1?'글자 읽는 도구를 받고 있어요':'간판을 읽고 있어요';$('#ps').textContent=p<1?'처음 한 번만 받아요. '+Math.round(p*100)+'%':'';$('#pi').style.width=Math.round(p*100)+'%';$('.phb').classList.toggle('go',p>=1)}).then(function(o){if(photo.now===me)photoDone(o,0)},function(){if(photo.now!==me)return;photo.now=null;
  show('<div class="whd"><button class="icon" id="bk" type="button" aria-label="간판 목록으로">'+I.back+'</button><div><h1>사진으로 간판 찾기</h1></div></div><div class="phs">'+dg('bob')+'<h2>지금은 사진을 읽지 못했어요</h2><p>인터넷이 연결되어 있는지 확인하고 다시 해 보세요. 간판 목록에서 바로 찾아도 돼요.</p></div><div class="btns eq"><button class="secondary" type="button" id="sb">목록 보기</button><button class="primary" type="button" id="sn">다시 하기</button></div>','word');
  $('#bk').onclick=$('#sb').onclick=function(){FX('tap');signs()};$('#sn').onclick=function(){FX('tap');photo()}})}
// 사진에서 찾은 글자 둘레를 크게 보여 줌
function photoView(o,f){var w=o.c.width,h=o.c.height,x=0,y=0,vw=w,vh=h,b=f&&f.b,box='';o.u=o.u||o.c.toDataURL('image/jpeg',.85);
 if(b){var c=Math.abs(Math.cos(b.a)),s=Math.abs(Math.sin(b.a)),bw=b.w*c+b.h*s,bh=b.w*s+b.h*c,z=Math.max(bw*1.25,bh*2.4,Math.min(w,h)*.3);vw=Math.min(w,z);vh=Math.min(h,vw/1.25);x=Math.min(Math.max(0,b.x-vw/2),w-vw);y=Math.min(Math.max(0,b.y-vh/2),h-vh);box='<rect x="'+(-b.w/2)+'" y="'+(-b.h/2)+'" width="'+b.w+'" height="'+b.h+'" rx="'+b.h*.12+'" transform="translate('+b.x+' '+b.y+') rotate('+b.a*180/Math.PI+')" stroke-width="'+vw*.011+'"/>'}
 return'<div class="phv"><svg viewBox="'+[x,y,vw,vh].join(' ')+'" preserveAspectRatio="xMidYMid meet" role="img" aria-label="찍은 사진"><image href="'+o.u+'" width="'+w+'" height="'+h+'"/>'+box+'</svg></div>'}
function photoDone(o,at){var F=o.F,f=F[at],s=f&&SIGNS[f.k][2][f.i],hd='<div class="whd"><button class="icon" id="bk" type="button" aria-label="간판 목록으로">'+I.back+'</button><div><h1>'+(s?(f.sure?'찾았어요!':'이 간판 같아요'):o.L.length?'아직 목록에 없는 간판이에요':'글자를 찾지 못했어요')+'</h1></div></div>',rp=!s&&CFG.report,ft='<div class="btns eq">'+(rp?'<button class="secondary" type="button" id="sn">다시 찍기</button><button class="primary" type="button" id="rp">덩이에게 알려 주기</button>':'<button class="secondary" type="button" id="sb">목록 보기</button><button class="primary" type="button" id="sn">다른 간판 찍기</button>')+'</div>';
 if(s){if(!at)FX('ok');sread(s);show(hd+photoView(o,f)+(F.length>1?'<div class="pht">'+F.map(function(q,i){return'<button type="button" data-f="'+i+'" aria-pressed="'+(i===at)+'" lang="zh-CN">'+q.z+'</button>'}).join('')+'</div>':'')+'<div class="sgq">'+tiles(s)+'<div id="sa" class="tell"><div class="pcr"><div><b class="ans">'+s[2]+'</b><span class="py" lang="zh-Latn">'+s[1]+'</span></div></div>'+(f.sure?(f.z!==s[0]&&!/^[人八九]口$/.test(f.z)?'<p>사진에는 <span lang="zh-CN">'+f.z+'</span>라고 적혀 있어요. 같은 뜻이에요.</p>':s[6]?'<p>'+s[6]+'</p>':''):'<p>글자가 조금 흐려요. 사진과 견주어 보세요.</p>')+'<button class="secondary sgl" type="button" id="es">'+I.spk+'<span>듣고 말하기</span></button>'+REP+'</div></div>'+ft,'word sgn');
  $('#es').onclick=function(){endTurn();echo(s[0],{btn:$('#es')},$('.sgq'))};$$('[data-f]').forEach(function(b){b.onclick=function(){FX('tap');photoDone(o,+b.dataset.f)}})}
 else{show(hd+photoView(o)+(o.L.length?'<div class="sgq phl"><p>사진에서 읽은 글자예요. 누르면 소리가 나와요.</p><div>'+o.L.map(function(z){return'<button type="button" data-say="'+esc(z)+'" lang="zh-CN">'+esc(z)+'</button>'}).join('')+'</div><button type="button" class="lnk" id="cp">글자 복사하기</button></div>':'<div class="sgq phl"><p>간판 하나가 화면에 크게 나오도록 조금 더 가까이에서 찍어 볼까요?</p></div>')+ft,'word sgn');var cp=$('#cp');if(cp)cp.onclick=function(){try{navigator.clipboard.writeText(o.L.join(' ')).then(function(){cp.textContent='복사했어요'},function(){cp.textContent='복사하지 못했어요'})}catch(e){cp.textContent='복사하지 못했어요'}}}
 $('#bk').onclick=function(){FX('tap');signs()};if($('#sb'))$('#sb').onclick=$('#bk').onclick;if(rp)$('#rp').onclick=function(){FX('go');report(o)};$('#sn').onclick=function(){FX('tap');photo()}}
// 덩이에게 알려 주기: 네모 안에 보이는 부분과 적은 글만 보냄. 받는 곳은 config.js 의 report (tools/jebo 참고)
function report(o){var c=o.c,iw=c.width,ih=c.height,B=(o.R||[]).filter(function(q){return/[\u4e00-\u9fff]/.test(q.t)}).map(function(q){return q.b}),x0=iw*.1,x1=iw*.9,y0=ih*.2,y1=ih*.8;
 if(B.length){x0=y0=1e9;x1=y1=-1e9;B.forEach(function(b){var q=Math.max(b.w,b.h)/2,a=Math.abs(Math.cos(b.a)),d=Math.abs(Math.sin(b.a)),hw=b.w/2*a+b.h/2*d,hh=b.w/2*d+b.h/2*a;x0=Math.min(x0,b.x-hw);x1=Math.max(x1,b.x+hw);y0=Math.min(y0,b.y-hh);y1=Math.max(y1,b.y+hh)})}
 var v={w:Math.max((x1-x0)*1.25,(y1-y0)*1.25*4/3,iw*.15),x:(x0+x1)/2,y:(y0+y1)/2},mw=Math.max(iw,ih*4/3),g=3;
 show('<div class="whd"><button class="icon" id="bk" type="button" aria-label="사진 결과로">'+I.back+'</button><div><h1>덩이에게 간판 알려 주기</h1></div></div><div class="rpv"><canvas width="960" height="720" id="cv" role="img" aria-label="보낼 사진"></canvas><div class="rpz"><button type="button" data-z=".8" aria-label="크게">+</button><button type="button" data-z="1.25" aria-label="작게">−</button></div></div><p class="rpn"><b>네모 안에 보이는 부분만 보내요.</b><br>사람 얼굴이 나오지 않게 손가락으로 맞춰 주세요.</p><div class="rpf"><label><span>간판 글자</span><input id="rz" lang="zh-CN" maxlength="30" autocomplete="off" placeholder="읽기 어려우면 비워 두세요"></label><label><span>본 곳</span><input id="rm" maxlength="40" autocomplete="off" placeholder="예: 상하이 지하철역 (안 적어도 돼요)"></label><div class="rpg" role="group" aria-label="어떤 간판인가요">'+SIGNS.map(function(G,k){return'<button type="button" data-k="'+k+'" aria-pressed="false">'+G[0]+'</button>'}).join('')+'<button type="button" data-k="3" aria-pressed="true">몰라요</button></div></div><p class="rpn">이름과 위치는 보내지 않아요. 받은 사진은 90일 안에 지워요.<br>앱에는 덩이 그림으로 새로 그려 넣어요.</p><div class="btns one"><button class="primary" type="button" id="go">보내기</button></div>','word rpt');
 $('#rz').value=(o.L||[]).join(' ').slice(0,30);var cv=$('#cv'),x=cv.getContext('2d');
 function draw(){v.w=Math.min(mw,Math.max(iw*.06,v.w));var h=v.w*.75;v.x=v.w>=iw?iw/2:Math.min(iw-v.w/2,Math.max(v.w/2,v.x));v.y=h>=ih?ih/2:Math.min(ih-h/2,Math.max(h/2,v.y));x.fillStyle='#f3e4d6';x.fillRect(0,0,960,720);x.imageSmoothingQuality='high';var k=960/v.w;x.drawImage(c,(0-v.x)*k+480,(0-v.y)*k+360,iw*k,ih*k)}
 draw();var P={},D=0;cv.onpointerdown=function(e){P[e.pointerId]=[e.clientX,e.clientY];try{cv.setPointerCapture(e.pointerId)}catch(q){}D=0};
 cv.onpointermove=function(e){var p=P[e.pointerId];if(!p)return;var K=Object.keys(P),k=v.w/cv.clientWidth;if(K.length<2){v.x-=(e.clientX-p[0])*k;v.y-=(e.clientY-p[1])*k}P[e.pointerId]=[e.clientX,e.clientY];if(K.length>1){var a=P[K[0]],b=P[K[1]],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(D)v.w*=D/d;D=d}draw()};
 cv.onpointerup=cv.onpointercancel=function(e){delete P[e.pointerId];D=0};
 $$('[data-z]').forEach(function(b){b.onclick=function(){FX('tap');v.w*=+b.dataset.z;draw()}});
 $$('[data-k]').forEach(function(b){b.onclick=function(){FX('tap');g=+b.dataset.k;$$('[data-k]').forEach(function(q){q.setAttribute('aria-pressed',q===b)})}});
 $('#bk').onclick=function(){FX('tap');photoDone(o,0)};
 $('#go').onclick=function(){var b=this,t=new Date().toISOString().slice(0,10),N=(S.sent||[]).filter(function(q){return q.t===t}).length;if(N>=10){b.textContent='오늘은 열 장까지 보낼 수 있어요';b.disabled=true;return}
  var q=.82,u=cv.toDataURL('image/jpeg',q);while(u.length>42e4&&q>.4){q-=.1;u=cv.toDataURL('image/jpeg',q)}
  var z=$('#rz').value.trim(),m={v:1,img:u.split(',')[1],z:z,g:g<3?SIGNS[g][0]:'',m:$('#rm').value.trim(),a:CFG.version};b.disabled=true;b.textContent='보내고 있어요';
  var tm=new Promise(function(_,no){setTimeout(function(){no('time')},25e3)});
  Promise.race([fetch(CFG.report,{method:'POST',body:JSON.stringify(m)}).then(function(r){return r.json()}),tm]).then(function(r){if(!r||!r.ok)throw r&&r.why;S.sent=(S.sent||[]).concat([{z:z.replace(/\s/g,''),t:t}]).slice(-60);save();if(b.isConnected)sentOk(r.n)}).catch(function(e){if(!b.isConnected)return;b.disabled=false;b.textContent=e==='full'?'오늘은 많이 모였어요. 내일 다시 보내 주세요':'보내지 못했어요. 다시 눌러 주세요'})}}
function sentOk(n){FX('stamp');show('<div class="whd"><button class="icon" id="bk" type="button" aria-label="간판 목록으로">'+I.back+'</button><div><h1>덩이에게 간판 알려 주기</h1></div></div><div class="phs">'+dg('bob')+'<h2>고마워요!<br>덩이가 잘 받았어요</h2><p>앱에 들어오면 간판 목록에서 알려 드릴게요.</p>'+(n>1?'<p class="cnt">지금까지 여행자들이 알려 준 간판 <b>'+n.toLocaleString()+'</b>개</p>':'')+'</div><div class="btns eq"><button class="secondary" type="button" id="sb">목록 보기</button><button class="primary" type="button" id="sn">하나 더 알려 주기</button></div>','word');
 $('#bk').onclick=$('#sb').onclick=function(){FX('tap');signs()};$('#sn').onclick=function(){FX('tap');photo()}}
// 맞혀 보기: 틀린 간판은 조금 뒤에 다시 만남
function squiz(k){var G=SIGNS[k],L=G[2],Q=shuf(L).slice(0,10),T=Q.slice(),n=Q.length,ok=0;
 function ask(){var s=Q[0],one=s[3].length<2,pool=L.filter(function(o){return o!==s&&!(s[0].indexOf(o[0])>=0||o[0].indexOf(s[0])>=0)}),op=shuf(pool).slice(0,2),miss=false;if(one)op=[L.find(function(o){return o!==s&&o[3].length<2})].concat(shuf(pool.filter(function(o){return o[3].length>1})).slice(0,1));
  show(shead(G,G[0]+' 맞혀 보기',ok,n)+sscene(G,s)+'<div class="sgq">'+tiles(s)+'<div id="sa" class="ask"><p>'+(one?'문에 붙은 이 글자, 무슨 뜻일까요?':'한자 소리는 <em>'+shz(s)+'</em>. 무슨 간판일까요?')+'</p><div class="opt3">'+shuf([s].concat(op)).map(function(o){return'<button type="button" data-o="'+(o===s?1:0)+'">'+o[2]+'</button>'}).join('')+'</div></div></div>','word sgn');
  $('#bk').onclick=function(){FX('tap');signs()};
  $$('[data-o]').forEach(function(b){b.onclick=function(){if(!+b.dataset.o){FX('no');miss=true;b.classList.add('nope');b.disabled=true;$('#sa p').innerHTML='괜찮아요, 글자의 뜻을 보고 다시 골라 봐요';return}
   FX('ok');sread(s);Q.shift();if(miss)Q.splice(Math.min(3,Q.length),0,s);else ok++;
   var a=$('#sa');a.className='tell';a.innerHTML='<div class="pcr"><div><b class="ans">'+s[2]+'</b><span class="py" lang="zh-Latn">'+s[1]+'</span></div><button class="say" type="button" id="es" aria-label="듣고 따라 말하기">'+I.spk+'</button></div><div class="btns one"><button class="primary" type="button" id="sn">'+(Q.length?'다음 간판':'마치기')+'</button></div>';
   $('#es').onclick=function(){SAY(s[0],{btn:$('#es')})};$('#sn').onclick=function(){if(Q.length){FX('tap');ask()}else end()};SAY(s[0],{btn:$('#es')})}})}
 function end(){FX('stamp');show(shead(G,G[0],n-1,n)+'<div class="sgd">'+dg('bob')+'<h2>'+G[0]+' 간판 '+n+'개를<br>다 맞혔어요!</h2><div class="sgr">'+T.map(function(s){return'<span lang="zh-CN">'+s[0]+'</span>'}).join('')+'</div></div><div class="btns eq"><button class="secondary" type="button" id="sb">한 번 더</button><button class="primary" type="button" id="sn">목록 보기</button></div>','word sgn');
  $('#bk').onclick=$('#sn').onclick=function(){FX('tap');signs()};$('#sb').onclick=function(){FX('tap');squiz(k)}}
 ask()}
/* ---------- 여행팁 ---------- */
function tips(){BGM.set(MAPSONGS);show(top()+'<h2 class="hph">여행팁</h2><div class="pgh" id="pg1"></div>'+tabs('tips'));
 pager($('#pg1'),TIPS.map(function(t,i){var n=t[0];return'<button type="button" class="tcell" data-t="'+i+'"><img src="art/x-'+n+'.webp" alt=""><b>'+t[1]+'</b><small>'+t[2]+'</small></button>'}),3,165,0);
 $('#pg1').addEventListener('click',function(e){var b=e.target.closest('[data-t]');if(b)tip(+b.dataset.t)})}
function tip(k){var t=TIPS[k],n=t[0],w;FX('tap');w=sheet('<div class="thd"><img src="art/x-'+n+'.webp" alt=""><div><h2>'+t[1]+'</h2><small>'+t[2]+'</small></div><button class="icon" type="button" id="ix" aria-label="닫기">'+I.x+'</button></div><div class="fitb"><div class="fi"><ul class="tul">'+t[3].map(function(x){return'<li>'+I.ok+'<span>'+x+'</span></li>'}).join('')+'</ul><small class="tlb">이 말이면 통해요</small>'+t[4].map(function(x,i){return'<div class="pch" data-e="'+i+'"><div class="pcr"><div>'+hzpy(x[0],x[1],'lgz')+'<span class="ko">'+x[2]+'</span></div><button class="say" type="button" aria-label="듣고 따라 말하기">'+I.spk+'</button></div>'+REP+'</div>'}).join('')+'</div></div>');w.classList.add('pit','tp');
 function x(){SAY.stop();endTurn();w.remove()}$('#ix',w).onclick=x;w.onclick=function(e){if(e.target===w)x()};
 $$('[data-e]',w).forEach(function(b){var z=t[4][+b.dataset.e][0];$('.say',b).onclick=function(){endTurn();$$('.turn',w).forEach(function(q){q.className='turn one'});echo(z,{btn:$('.say',b)},b)}})}
function travel(id){
 var c=BY[id],s=tale(id),from=S.loc,ride=s.ride,km=kmOf(from,id);
 // 차례대로가 아니면 거리로 탈것을 고름
 var i=C.indexOf(c),prev=i?C[i-1].id:'home';if(from!==prev)ride=km>1100?'plane':'train';
 var go=from===prev?s.go:'이번에는 <b>'+ro(c.ko)+'</b> 가요. 덩이가 창밖을 내다봐요!',end=false;
 function arrive(){if(end)return;end=true;clearTimeout(au);S.loc=id;save();if(S.seen[id])city(id);else story(id,'a',function(){S.seen[id]=1;save();city(id)})}
 var au=0;if(!km)return arrive();
 show('<div class="full"><div class="map" id="map"></div><div class="gdtop"><span class="mchip big"><b>'+(from==='home'?'할머니 댁':BY[from].ko)+'</b> → <b>'+c.ko+'</b></span><button class="gchip" id="sk" type="button">건너뛰기 ›</button></div><div class="trip" aria-hidden="true"><b id="km">0km</b><div class="tline"><i id="tb"></i><span id="td">'+DEONGI()+'</span></div></div><div class="gbub" data-who="n"><span class="gname">이야기</span><span>'+go+'</span><span class="gnext" id="nx" hidden>도착! 터치 ›</span></div></div>','bleed');
 var mv=MapView($('#map'),{still:true,pad:function(){return 130}});mv.mark({stamps:S.stamps,loc:from,sel:id});mv.jump(from,Math.max(mv.minZ*1.3,.7));view=function(){mv.finish();clearTimeout(au)};
 $('#sk').onclick=arrive;
 mv.travel(from,id,ride,function(t){var k=$('#km');if(k){k.textContent=Math.round(km*t).toLocaleString()+'km';$('#tb').style.width=$('#td').style.left=t*100+'%'}},function(){if(end||!$('#nx'))return;FX('ok');$('#nx').hidden=false;$('.full').onclick=arrive;au=setTimeout(arrive,2400)});
}
/* ---------- 이야기 ---------- */
function story(id,part,cb){
 var o=ST[id]||tale(id),place=o.at||ART(id),npc=o.npc||ART(id),L=o[part],i=-1,fin=false;
 show('<div class="full story"><div class="stage" id="sg"></div><div class="gdtop"><div class="gdots">'+L.map(function(){return'<i></i>'}).join('')+'</div><button class="gchip" id="sk" type="button">건너뛰기 ›</button></div><button class="gbub" id="bub" type="button"><span class="gname"></span><span class="gtx"></span><span class="gnext" aria-hidden="true"></span></button></div>','bleed');
 tune(id);var sg=STAGE($('#sg'),place,npc);view=function(){sg.end();clearTimeout(tt)};
 function out(){if(fin)return;fin=true;cb()}
 // 글자가 한 자씩 나옴. 나오는 중에 누르면 한꺼번에 보여 줌
 var ty=0,tt=0;function all(){clearTimeout(tt);ty=0;$$('.ty s').forEach(function(x){x.className='v'});$('#bub').classList.add('rdy')}
 function type(b){clearTimeout(tt);b.classList.remove('rdy');$$('.ty',b).forEach(function(t){(function w(n){[].slice.call(n.childNodes).forEach(function(c){if(c.nodeType===3){var f=document.createDocumentFragment();c.nodeValue.split(/( )/).forEach(function(q){if(q===' ')return f.appendChild(document.createTextNode(' '));if(!q)return;var u=document.createElement('u');q.split('').forEach(function(h){var e=document.createElement('s');e.textContent=h;u.appendChild(e)});f.appendChild(u)});n.replaceChild(f,c)}else w(c)})})(t)});var Q=$$('.ty s',b),k=0;ty=1;(function tick(){if(!Q[k]||matchMedia('(prefers-reduced-motion:reduce)').matches)return all();Q[k++].className='v';tt=setTimeout(tick,26)})()}
 function go(){i++;if(i>=L.length)return out();sg.flush();var l=L[i],b=$('#bub'),w=l[0];b.dataset.who=w;$('.gname').innerHTML=I.book+({n:'이야기',d:'덩이',u:'왕 할머니',p:o.who})[w];$('.gtx').innerHTML=(l[2]?'<span class="gzh"><span lang="zh-CN">'+l[2][0]+'</span><small class="py">'+l[2][1]+'</small></span><small class="gko">'+l[1]+'</small>':'<span class="ty">'+l[1]+'</span>');type(b);
  $$('.gdots i').forEach(function(d,k){d.className=k===i?'on':k<i?'was':''});b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');sg.beat(i,l[3]);if(l[2])SAY(l[2][0],{npc:w==='d'?0:w==='p'?NV(id):'xiaoyi'});else SAY.stop()}
 $('.full').onclick=function(e){if(e.target.closest('#sk'))return out();if(ty){all();return}FX('tap');go()};go();
}
/* ---------- 도시 ---------- */
function city(id){
 S.loc=id;S.seen[id]=1;save();sel=id;dgAt=PC[id]||'';
 var c=BY[id],nx=STEPS.find(function(s){return!done(id,s[0])});
 tune(id);
 show('<div class="cscene">'+pic(id)+'<img class="cnp" src="art/p-'+ART(id)+'.webp" alt=""><div class="cbdg">'+dg('bob')+'</div></div><div class="hud"><button class="icon" id="bk" type="button" aria-label="깊이 배우기로">'+I.back+'</button><h1 class="ctt">'+c.ko+' <span lang="zh-CN">'+c.hz+'</span></h1>'+(S.stamps[id]?seal(c):'')+'</div><div class="cplay"><button class="gchip" data-st="a" type="button">'+I.play+'도착 이야기</button>'+(S.stamps[id]?'<button class="gchip" data-st="z" type="button">'+I.play+'해결 이야기</button>':'')+'</div><div class="dock cd"><div class="hero">'+say(c.hero[0],0,1)+'<div>'+hzpy(esc(c.hero[0]),c.hero[1])+'</div></div><div class="tilesg">'+STEPS.map(function(s,i){var f=done(id,s[0]);return'<button class="stp6'+(nx===s?' cur':'')+(f?' f':'')+'" type="button" data-s="'+s[0]+'" aria-label="'+s[1]+(f?', 했어요':'')+'">'+svg(s[3])+'<b>'+s[2]+'</b>'+(f?'<i>'+I.ok+'</i>':'')+'</button>'}).join('')+'</div><button class="primary" id="nx" type="button">'+(nx?nx[1]:'다음 도시로')+'</button></div>','city bleed');
 $('#bk').onclick=learn;$$('[data-st]').forEach(function(b){b.onclick=function(){story(id,b.dataset.st,function(){city(id)})}});
 function run1(k){FX('tap');tune(id,.6);RUN[k](id)}
 $$('[data-s]').forEach(function(b){b.onclick=function(){run1(b.dataset.s)}});$('#nx').onclick=function(){if(nx)run1(nx[0]);else{sel=nextCity()||null;learn()}};
}
function head(){return'<div class="gtop"><button class="icon" id="q" type="button" aria-label="그만하기">'+I.x+'</button><div class="line"><i id="pg"></i></div><span class="count" id="ct"></span></div>'}
function prog(n,t){var p=$('#pg');if(p)p.style.width=(t?n/t*100:0)+'%';var k=$('#ct');if(k)k.textContent=n+' / '+t}
function finish(id,k){var i=STEPS.findIndex(function(s){return s[0]===k});mark(id,k);FX('ok');SAY.stop();var n=STEPS[i+1],w=sheet('<div class="shdg">'+dg('jmp')+'</div><h2>'+STEPS[i][1].replace('!','')+', 해냈어요!</h2><p class="note">'+['눈과 귀에 익숙해지면 충분해요. 다음 단계에서 또 만나요.','짧은 덩어리가 긴 문장이 되었어요.','실제로 이렇게 말하면 통해요.','내 이야기로 말한 문장이 가장 오래 남아요.','','섞어서 반복할수록 입에서 빨리 나와요.'][i]+'</p>'+(n?'<button class="primary" type="button" id="fn">'+n[1]+' 하러 가기</button>':'')+'<button class="'+(n?'secondary':'primary')+'" type="button" id="fb">'+BY[id].ko+' 화면으로</button>');
 if(n)$('#fn',w).onclick=function(){RUN[n[0]](id)};$('#fb',w).onclick=function(){city(id)}}

/* 따라 말할 차례: 소리가 끝나면 '딩동' → 말할 시간만큼 마이크 칸이 차오름 */
var MIC='<svg class="mic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.500a3.200 3.200 0 0 1 3.200 3.200v4.600a3.200 3.200 0 0 1-6.400 0V6.700A3.200 3.200 0 0 1 12 3.500zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M8.500 21h7"/></svg>',tseq=0,ttm=0;
function talkMs(t){return Math.round((1300+t.replace(/[^\u3400-\u9fff]/g,'').length*400)/(S.rate||1))}
function endTurn(){tseq++;clearTimeout(ttm);BGM.hold(false)}
function yourTurn(el,t,done){var me=++tseq;clearTimeout(ttm);BGM.hold(true);
 ttm=setTimeout(function(){if(me!==tseq||!el.isConnected)return endTurn();FX('turn');el.style.setProperty('--ms',talkMs(t)+'ms');el.classList.remove('f');el.classList.add('now');
  ttm=setTimeout(function(){if(me!==tseq)return;BGM.hold(false);if(el.isConnected){el.classList.remove('now');el.classList.add('f');done&&done()}},talkMs(t)+350)},220)}
var REP='<div class="turn one">'+MIC+'<span>따라 말해요</span></div>';
function echo(t,o,box){SAY(t,o).then(function(ok){var r=ok&&$('.turn',box);if(r)yourTurn(r,t)})}
/* 만나기: 듣기 → 딩동 → 따라 말하기를 저절로 두 번. 두 번을 마쳐야 다음으로 넘어감 */
function meet(id){
 var c=BY[id],W=c.words,i=0,heard={},run=0;
 show(head()+'<div class="qcard" id="cd"></div><div class="btns"><button class="secondary" id="pv" type="button">이전</button><button class="primary" id="nx" type="button"></button></div>');
 $('#q').onclick=function(){city(id)};
 function lbl(){var k=heard[i]||0,n=$('#nx');n.disabled=k<2;n.textContent=k<2?'두 번 따라 말해요':i<W.length-1?'다음 덩어리':'다 만났어요';$('#say2').textContent=k>=2?'두 번 다 말했어요!':'소리를 듣고, 딩동 하면 따라 말해요'}
 function round(){var my=++run,w=W[i],k=heard[i]||0,T=$$('.turn');endTurn();T.forEach(function(t,n){t.className='turn'+(n<k?' f':'')});lbl();
  SAY(w[1],{btn:$('#cd .say')}).then(function(ok){if(!ok||my!==run||k>=2)return;yourTurn(T[k],w[1],function(){if(my!==run)return;heard[i]=k+1;lbl();if(k+1<2)ttm=setTimeout(function(){if(my===run)round()},450);else FX('ok')})})}
 function draw(){var w=W[i],h=esc(w[1]).replace(w[0],'<em>'+w[0]+'</em>');prog(i+1,W.length);
  $('#cd').innerHTML='<span class="qkind">짝꿍 덩어리</span>'+band(id)+'<div class="fitb"><div class="fi"><div class="big in">'+hzpy(h,w[2])+'</div><p class="kor">'+esc(w[3])+'</p><button class="say" type="button" aria-label="다시 듣기">'+I.spk+'</button><div class="turns" role="status"><div class="turn">'+MIC+'<span>한 번</span></div><div class="turn">'+MIC+'<span>두 번</span></div></div><p class="lead" id="say2"></p></div></div>';
  $('#cd .say').onclick=round;$('#pv').disabled=!i;round()}
 $('#pv').onclick=function(){if(i){i--;draw()}};$('#nx').onclick=function(){if((heard[i]||0)<2)return;if(i<W.length-1){i++;draw()}else finish(id,'meet')};draw();
}
/* 늘리기: 덩어리를 한 칸씩. 새로 붙은 곳은 빨갛게, 덩이도 조금씩 커짐 */
function diff(a,b){var n=a.length,m=b.length,L=[],i,j;for(i=0;i<=n;i++)L.push(new Array(m+1).fill(0));for(i=n-1;i>=0;i--)for(j=m-1;j>=0;j--)L[i][j]=a[i]===b[j]?1+L[i+1][j+1]:Math.max(L[i+1][j],L[i][j+1]);
 var o='',on=false;i=j=0;while(j<m){if(i<n&&a[i]!==b[j]&&L[i+1][j]>=L[i][j+1]){i++;continue}var same=i<n&&a[i]===b[j],add=!same&&!/[，。！？、…]/.test(b[j]);if(add!==on&&!(on&&/[，。！？]/.test(b[j]))){o+=add?'<em>':'</em>';on=add}o+=esc(b[j]);if(same)i++;j++}return o+(on?'</em>':'')}
function grow(id){
 var c=BY[id],g=c.gram,i=-2,open=false;
 show(head()+'<div class="qcard grow" id="bd"></div><button class="primary" id="nx" type="button"></button>');$('#q').onclick=function(){city(id)};
 function box(k,h){$('#bd').innerHTML='<span class="qkind">'+k+'</span><div class="fitb"><div class="fi">'+h+'</div></div>'}
 function rule(){prog(0,6);box('오늘의 어법 덩어리','<div class="gcard"><div class="gf" lang="zh-CN">'+esc(g.f)+'</div><p>'+esc(g.m)+'</p></div>'+g.ex.map(function(e){var h=e[0].replace(/\|/g,'');return'<div class="exr">'+say(h,0,1)+'<div>'+hzpy(esc(h),e[1])+'<span class="ko">'+esc(e[2])+'</span></div></div>'}).join(''));$('#nx').textContent='리듬처럼 말해 봤어요'}
 function tip(){box('자주 막히는 곳','<div class="gdg" style="width:84px">'+dg('bob')+'</div><p class="kor lg">'+esc(g.tip)+'</p><p class="xo" lang="zh-CN"><span class="bx">'+esc(g.no)+'</span><span class="bo">'+esc(g.yes)+'</span></p>');$('#nx').textContent='덩어리 늘리러 가기'}
 function draw(){var r=c.grow[i],pv=i?c.grow[i-1]:null;prog(i+1,6);
  box((i+1)+'번째 칸',(pv?'<button type="button" class="prv" data-say="'+esc(pv[1])+'"><span lang="zh-CN">'+esc(pv[1])+'</span></button>':'')+'<div class="gdg" style="width:'+(56+i*9)+'px">'+dg(open?'jmp':'bob')+'</div><p class="kor lg">'+esc(r[0])+'</p>'+(open?'<div class="big in">'+hzpy(diff(pv?pv[1]:'',r[1]),r[2])+'</div>'+say(r[1])+REP:'<p class="ask">중국어로 먼저 말해 봐요</p>'));
  $('#nx').textContent=open?(i<5?'한 칸 더 늘리기':'여섯 칸 완성!'):'열어 보기'}
 $('#nx').onclick=function(){SAY.stop();endTurn();if(i===-2){i=-1;tip();return}if(i<0){i=0;draw();return}if(!open){open=true;draw();echo(c.grow[i][1],{btn:$('.grow .fi>.say')},$('.grow'));return}if(i<5){i++;open=false;draw()}else finish(id,'grow')};rule();
}
/* 대화: 먼저 듣기 → 내가 덩이 되기 */
function talk(id){
 var c=BY[id],T=c.talk,mode=0,n=0,hid=false,who=tale(id).who;
 function hot(k){var h=esc(T[k][1]);c.blank.forEach(function(b){if(b[0]===k)h=h.replace(b[1],'<u>'+b[1]+'</u>')});return h}
 show(head()+'<div class="seg"><button type="button" data-m="0">먼저 듣기</button><button type="button" data-m="1">내가 덩이 되기</button></div><div class="tscene"><div class="tbg">'+pic(id)+'</div><b class="tpl">'+c.place+'</b><img class="tnp" src="art/p-'+ART(id)+'.webp" alt=""><div class="tdg">'+dg()+'</div></div><div class="tbub" id="bd" aria-live="polite"></div><div class="btns"><button class="secondary" id="pv" type="button">이전</button><button class="primary" id="nx" type="button"></button></div>');
 $('#q').onclick=function(){city(id)};
 function draw(){var l=T[n],me=l[0]==='我',b=$('#bd');prog(n+1,T.length);b.dataset.who=me?'d':'p';$('.tscene').dataset.who=me?'d':'p';
  b.innerHTML='<span class="gname">'+(me?'덩이':who)+'</span><div class="fitb"><div class="fi">'+(hid?'<p class="kor lg">'+esc(l[3])+'</p><p class="ask">덩이 차례! 먼저 말해 봐요</p>':'<div class="br">'+hzpy(hot(n),l[2])+'</div><span class="ko">'+esc(l[3])+'</span><div class="sayr">'+say(l[1],!me&&NV(id),1)+(mode===0||me?REP:'')+'</div>')+'</div></div>';
  $('#pv').disabled=!n;$('#nx').textContent=hid?'말했어요, 확인하기':n<T.length-1?'다음 말':mode===0?'이번엔 내가 덩이 되기':'대화 끝!';endTurn();if(hid){SAY.stop();FX('turn')}else echo(l[1],{npc:!me&&NV(id),btn:$('.say',b)},b)}
 function at(k){n=k;hid=mode===1&&T[n][0]==='我';draw()}
 function setMode(m){mode=m;$$('.seg button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m==m)});at(0)}
 $('#nx').onclick=function(){if(hid){hid=false;draw()}else if(n<T.length-1)at(n+1);else if(mode===0)setMode(1);else finish(id,'talk')};$('#pv').onclick=function(){if(n)at(n-1)};
 $$('.seg button').forEach(function(b){b.onclick=function(){setMode(+b.dataset.m)}});setMode(0);
}
/* 나만의 문장 */
function mine(id){
 var c=BY[id],i=0,pick;
 show(head()+'<div class="qcard mine" id="bd"></div><button class="primary" id="nx" type="button"></button>');$('#q').onclick=function(){city(id)};
 function full(){return c.mine[i].h.replace('{}',pick?pick[0]:'')}
 function draw(){var m=c.mine[i];pick=null;prog(i+1,c.mine.length);$('#bd').innerHTML='<span class="qkind">나만의 문장</span><div class="qmini">'+dg('bob')+'</div><div class="fitb"><div class="fi"><div class="big" id="ms"></div><p class="kor" id="mk"></p><span id="mb"></span><div class="chips">'+m.o.map(function(o,k){return'<button type="button" class="chip" data-k="'+k+'"><span lang="zh-CN">'+o[0]+'</span><small class="py">'+o[1]+'</small></button>'}).join('')+'</div><input id="own" maxlength="20" lang="zh-CN" autocomplete="off" aria-label="다른 말을 중국어로 적기" placeholder="다른 말을 중국어로 적어도 좋아요"></div></div>';
  set();$$('.chip').forEach(function(b){b.onclick=function(){pick=m.o[+b.dataset.k];$('#own').value='';set();SAY(full(),{btn:$('#mb .say')})}});$('#own').oninput=function(e){var v=e.target.value.trim();pick=v?[v]:null;set()}}
 function set(){var m=c.mine[i];$('#ms').innerHTML='<span class="hz" lang="zh-CN">'+(pick?m.h.replace('{}','<em>'+esc(pick[0])+'</em>'):m.h.replace('{}','<i class="gap"></i>'))+'</span>'+(pick&&!pick[1]?'':'<span class="py">'+m.p.replace('{}',pick?pick[1]:'____')+'</span>');$('#mk').textContent=pick&&!pick[2]?'내가 만든 문장이에요!':m.k.replace('{}',pick?pick[2]:'~');$('#mb').innerHTML=pick?say(full()):'';$$('.chip').forEach(function(b){b.classList.toggle('on',!!pick&&m.o[+b.dataset.k]===pick)});$('#nx').disabled=!pick;$('#nx').textContent=pick?'소리 내어 말했어요':'빈칸을 채워요'}
 $('#nx').onclick=function(){var L=S.mine[id]=S.mine[id]||[],t=full();if(!L.some(function(x){return x[0]===t}))L.push([t,pick[2]?c.mine[i].k.replace('{}',pick[2]):'']);if(L.length>12)L.shift();save();if(i<c.mine.length-1){i++;draw()}else finish(id,'mine')};draw();
}
/* ---------- 퀴즈: 틀린 문제는 뒤에서 다시 만남 ----------
 * 문제 열쇠는 도시:종류:번호 (m 뜻 · l 듣기 · b 대화 빈칸 · a 덩어리 잇기) */
function build(key){var p=key.split(':'),c=BY[p[0]],k=p[1],i=+p[2],q={key:key,c:c,k:k};if(!c)return null;
 if((k==='m'||k==='l')&&c.words[i]){var w=c.words[i],oth=shuf(c.words.filter(function(x){return x!==w})).slice(0,3);q.hz=w[1];q.py=w[2];q.ko=w[3];q.ins=k==='m'?'무슨 뜻일까요?':'잘 듣고 알맞은 덩어리를 골라요';q.kind=k==='m'?'뜻 고르기':'듣고 고르기';q.opts=shuf([w].concat(oth)).map(function(x){return{t:k==='m'?x[3]:x[1],zh:k==='l',ok:x===w}})}
 else if(k==='b'&&c.blank[i]){var b=c.blank[i],l=c.talk[b[0]];q.hz=l[1];q.py=l[2];q.ko=l[3];q.npc=l[0]!=='我'&&NV(c.id);q.gap=b[1];q.ins='빈칸에 들어갈 덩어리는?';q.kind='대화 빈칸';q.opts=shuf([b].concat(shuf(c.blank.filter(function(x){return x!==b&&x[1].indexOf(b[1])<0&&b[1].indexOf(x[1])<0})).slice(0,3))).map(function(x){return{t:x[1],zh:1,ok:x===b}})}
 else if(k==='a'&&c.gram.ex[i]){var e=c.gram.ex[i];q.tiles=e[0].split('|');q.hz=q.tiles.join('');q.py=e[1];q.ko=e[2];q.ins='덩어리를 차례대로 이어요';q.kind='덩어리 잇기'}
 else return null;return q}
function run(keys,o){
 var Q=keys.slice(),total=keys.length,ok=0,wrong=0,lock=false,retry={};
 show(head()+'<div class="qbox" id="qb"></div>');$('#q').onclick=o.quit;
 function next(){SAY.stop();if(!Q.length)return o.end(total,wrong);lock=false;prog(ok,total);draw(build(Q[0]))}
 function result(q,good){if(lock)return;lock=true;FX(good?'ok':'no');Q.shift();
  if(good){ok++;if(S.miss[q.key]&&!retry[q.key])delete S.miss[q.key]}else{wrong++;retry[q.key]=1;S.miss[q.key]=1;Q.splice(Math.min(3,Q.length),0,q.key)}save();prog(ok,total);
  var w=sheet('<div class="ficon'+(good?'':' no')+'">'+(good?I.ok:I.again)+'</div><h2>'+(good?['맞았어요!','툭 나왔네요!','좋아요!'][ok%3]:'괜찮아요, 조금 뒤에 또 만나요')+'</h2><div class="acard"><div class="w">'+say(q.hz,q.npc)+'<div>'+hzpy(q.gap?esc(q.hz).replace(q.gap,'<em>'+q.gap+'</em>'):esc(q.hz),q.py)+'</div></div><div class="m">'+esc(q.ko)+'</div></div>'+(good?'':REP)+'<button class="primary" type="button">'+(good?'다음':'한 번 따라 말하고 다음')+'</button>');
  $('.primary',w).onclick=function(){endTurn();w.remove();next()};$('.primary',w).focus({preventScroll:true});echo(q.hz,{npc:q.npc,btn:$('.say',w)},w)}
 function draw(q){var b=$('#qb'),h='<div class="qcard"><span class="qkind'+(retry[q.key]?' rev':'')+'">'+(retry[q.key]?'또 만났어요 · ':'')+q.kind+'</span>'+band(q.c.id)+'<div class="fitb"><div class="fi"><p class="qins">'+q.ins+'</p>';
  if(q.k==='m')h+='<div class="big">'+hzpy(esc(q.hz),q.py)+'</div>'+say(q.hz);
  if(q.k==='l')h+='<button class="say xl" type="button" data-say="'+esc(q.hz)+'" aria-label="다시 듣기">'+I.spk+'</button><p class="kor" id="ht"><button type="button" class="lnk">뜻 힌트 보기</button></p>';
  if(q.k==='b')h+='<div class="big"><span class="hz" lang="zh-CN">'+esc(q.hz).replace(q.gap,'<i class="gap"></i>')+'</span></div><p class="kor">'+esc(q.ko)+'</p>';
  if(q.k==='a')h+='<p class="kor lg">'+esc(q.ko)+'</p><div class="slot" id="sl"></div>';
  h+='</div></div></div>';
  if(q.tiles)h+='<div class="tiles" id="tl"></div><button class="primary" id="ck" type="button" disabled>확인</button>';
  else h+='<div class="answers'+(q.opts[0].zh?' zh':'')+'">'+q.opts.map(function(x,i){return'<button class="answer" type="button" data-i="'+i+'"><span class="n">'+(i+1)+'</span><span'+(x.zh?' lang="zh-CN"':'')+'>'+esc(x.t)+'</span></button>'}).join('')+'</div>';
  b.innerHTML=h;b.onclick=null;
  if(q.opts)$$('.answer').forEach(function(a){a.onclick=function(){if(lock)return;var x=q.opts[+a.dataset.i];a.classList.add(x.ok?'ok':'no');if(!x.ok)$$('.answer')[q.opts.findIndex(function(y){return y.ok})].classList.add('ok');result(q,x.ok)}});
  if(q.k==='l'){SAY(q.hz,{btn:$('.say.xl')});$('.lnk').onclick=function(){$('#ht').textContent=q.ko}}
  if(q.tiles){var put=[],T,cl=function(t){return t.replace(/[，。！？]/g,'')};do{T=shuf(q.tiles.map(function(t,i){return[t,i]}))}while(T.map(function(x){return x[0]}).join('')===q.hz);
   var pt=function(){$('#sl').innerHTML=put.map(function(x){return'<button type="button" class="tile at" data-r="'+T.indexOf(x)+'" lang="zh-CN">'+cl(x[0])+'</button>'}).join('')||'<span>아래 덩어리를 눌러요</span>';$('#tl').innerHTML=T.map(function(x,i){return'<button type="button" class="tile" data-a="'+i+'" lang="zh-CN"'+(put.indexOf(x)<0?'':' disabled')+'>'+cl(x[0])+'</button>'}).join('');$('#ck').disabled=put.length<T.length};
   b.onclick=function(e){if(lock)return;var a=e.target.closest('[data-a]'),r=e.target.closest('[data-r]');if(a&&!a.disabled){FX('tap');put.push(T[+a.dataset.a]);pt()}if(r){put.splice(put.indexOf(T[+r.dataset.r]),1);pt()}};pt();$('#ck').onclick=function(e){e.stopPropagation();var g=put.map(function(x){return x[0]}).join('')===q.hz;$('#sl').classList.add(g?'ok':'no');result(q,g)}}}
 function kd(e){if(e.target.tagName==='INPUT'||lock)return;var a=$$('.answer')[+e.key-1];if(a)a.click()}addEventListener('keydown',kd);view=function(){removeEventListener('keydown',kd)};next();
}
function quiz(id){var c=BY[id],w=shuf(c.words.map(function(_,i){return i})),b=shuf(c.blank.map(function(_,i){return i})),K=[];
 w.slice(0,3).forEach(function(i){K.push(id+':m:'+i)});w.slice(3,5).forEach(function(i){K.push(id+':l:'+i)});b.slice(0,3).forEach(function(i){K.push(id+':b:'+i)});shuf([0,1,2]).slice(0,2).forEach(function(i){K.push(id+':a:'+i)});
 run(K,{quit:function(){city(id)},end:function(t,x){var first=!S.stamps[id];mark(id,'quiz');S.stamps[id]=S.stamps[id]||Date.now();save();if(first)story(id,'z',function(){stampShow(id,x)});else stampShow(id,x)}})}
/* 도장 쾅 + 할머니께 보내는 엽서 */
function seal(c){return'<div class="seal'+(nstep(c.id)===6?' gold':'')+'" lang="zh-CN" role="img" aria-label="'+c.ko+' 도장"><span class="n'+c.hz.length+'">'+c.hz+'</span></div>'}
function stampShow(id,x){var c=BY[id],s=tale(id),all=!nextCity()&&!S.outro;
 show('<h2 class="hph ce">왕 할머니께 보내는 엽서</h2><div class="fitb post"><div class="fi"><div class="card"><div class="cpic2">'+pic(id)+'<div class="cbdg">'+dg('bob')+'</div></div><div class="ctext">'+hzpy(esc(c.hero[0]),c.hero[1])+'<p>'+s.bye+'</p>'+say(c.hero[0])+'</div>'+seal(c)+'</div><p class="lead ce">'+(x?'막혔던 덩어리도 다시 만나 끝까지 익혔어요.':'한 번에 모두 툭! 나왔어요.')+'</p><div class="nextb"><span class="gname">이야기</span>'+(all?'도장이 모두 모였어요! 할머니가 기다리고 계세요.':s.next)+'</div></div></div><button class="primary" id="a" type="button">'+(all?'할머니 댁으로 돌아가기':'1초 툭! 하고 가기')+'</button>'+(all?'':'<button class="secondary" id="b" type="button">지도로</button>'),'stp');
 var t=setTimeout(function(){$('.card .seal').classList.add('hit');FX('stamp')},450),t2=setTimeout(function(){SAY(c.hero[0],{btn:$('.card .say')})},1300);view=function(){clearTimeout(t);clearTimeout(t2)};
 $('#a').onclick=function(){if(all)ending();else flash(id)};if($('#b'))$('#b').onclick=function(){sel=nextCity();learn()}}
function ending(){show('<div class="full"><div class="map" id="map"></div><div class="gbub" data-who="n"><span class="gname">이야기</span><span>도장으로 가득한 지도를 안고, 덩이는 <b>할머니 댁</b>으로 날아갔어요.</span></div></div>','bleed');var mv=MapView($('#map'),{still:true}),from=S.loc,t=0;mv.mark({stamps:S.stamps});view=function(){mv.finish();clearTimeout(t)};
 function fin(){story('outro','a',function(){S.outro=true;S.loc='home';save();stampBook()})}if(!kmOf(from,'home')){mv.put('home');mv.jump('home',1.6);t=setTimeout(fin,1800)}else{mv.jump(from,1);mv.travel(from,'home','plane',null,function(){t=setTimeout(fin,900)})}}
/* 1초 툭 */
function flash(id){var c=BY[id],Q=shuf(c.flash.map(function(_,i){return i})),t=Q.length,ok=0,open=false,again={};
 show(head()+'<div class="qcard fl" id="cd"></div><div class="btns" id="bt"></div>');$('#q').onclick=function(){city(id)};
 function draw(){prog(ok,t);var k=Q[0],f=c.flash[k];$('#cd').innerHTML='<span class="qkind'+(again[k]?' rev':'')+'">'+(again[k]?'또 만났어요':'1초 툭!')+'</span>'+band(id,open?'jmp':'bob')+'<div class="fitb"><div class="fi"><p class="kor lg">'+esc(f[0])+'</p>'+(open?'<div class="big in">'+hzpy(esc(f[1]),f[2])+'</div>'+say(f[1])+REP:'<div class="onesec" aria-hidden="true"><i></i></div><p class="lead">느려도 괜찮아요. 먼저 말해 봐요.</p>')+'</div></div>';
  $('#bt').className='btns'+(open?' eq':' one');$('#bt').innerHTML=open?'<button class="secondary" type="button" id="no">한 번 더 만날래요</button><button class="primary" type="button" id="ys">툭 나왔어요</button>':'<button class="primary" type="button" id="op">말했어요, 확인하기</button>';
  if(open){$('#ys').onclick=function(){Q.shift();ok++;nx()};$('#no').onclick=function(){var k=Q.shift();again[k]=1;Q.splice(Math.min(3,Q.length),0,k);nx()}}else $('#op').onclick=function(){open=true;draw();echo(f[1],{btn:$('#cd .say')},$('#cd'))}}
 function nx(){FX('tap');SAY.stop();endTurn();open=false;if(Q.length)draw();else{prog(t,t);finish(id,'flash')}}draw()}
RUN={meet:meet,grow:grow,talk:talk,mine:mine,quiz:quiz,flash:flash};

/* ---------- 도장첩 · 덩어리장 · 다시 만나기 ---------- */
function stampBook(){BGM.set(MAPSONGS);var n=Object.keys(S.stamps).length;trip='stamp';show(top()+seg2('stamp')+'<div class="hrow"><h2 class="hph">모은 도장</h2><span class="cnt"><b>'+n+'</b> / '+N+'</span>'+(S.outro?'<button class="gchip" type="button" id="ou">'+I.play+'마지막 이야기</button>':'')+'</div><div class="pgh" id="pg1"></div>'+tabs('trip'));
 var L=C.map(function(c){var t=S.stamps[c.id];return'<button type="button" class="scell" data-c="'+c.id+'">'+(t?seal(c):'<div class="seal off" lang="zh-CN"><span class="n'+c.hz.length+'">'+c.hz+'</span></div>')+'<b>'+c.ko+'</b></button>'});L.push('<div class="scell soon"><div class="seal off">＋</div><b>새 도시 준비 중</b></div>');
 pager($('#pg1'),L,app.clientWidth>600?4:3,122,Math.max(0,C.indexOf(BY[S.loc])));
 $('#pg1').addEventListener('click',function(e){var b=e.target.closest('[data-c]');if(!b)return;go1(b.dataset.c)});if($('#ou'))$('#ou').onclick=function(){story('outro','a',stampBook)}}
var bookC=null,hide=false;
function row(z,p,k,npc){return'<div class="wrow">'+say(z,npc,1)+'<div class="wz">'+(p?hzpy(esc(z),p):'<span class="hz" lang="zh-CN">'+esc(z)+'</span>')+'</div><span class="ko">'+esc(k)+'</span></div>'}
function chunkBook(){bookC=bookC||(BY[S.loc]?S.loc:C[0].id);var c=BY[bookC],i=C.indexOf(c),L=c.words.map(function(w){return row(w[1],w[2],w[3])}).concat((S.mine[bookC]||[]).map(function(m){return row(m[0],'',m[1]||'내가 만든 문장')}));
 trip='book';show(top()+seg2('book')+'<div class="hrow"><button class="icon" type="button" data-b="-1" aria-label="앞 도시"'+(i?'':' disabled')+'>'+I.back+'</button><h2 class="hph ce">'+c.ko+' 덩어리장</h2><button class="icon fwd" type="button" data-b="1" aria-label="다음 도시"'+(i<N-1?'':' disabled')+'>'+I.back+'</button></div><div class="pgh'+(hide?' hid':'')+'" id="pg1"></div><button class="secondary sm" id="hd" type="button" aria-pressed="'+hide+'">'+(hide?'중국어 보이기':'중국어 가리고 말해 보기')+'</button>'+tabs('trip'));
 pager($('#pg1'),L,1,86);
 $$('[data-b]').forEach(function(b){b.onclick=function(){bookC=C[i+ +b.dataset.b].id;chunkBook()}});$('#hd').onclick=function(){hide=!hide;chunkBook()};$('#pg1').addEventListener('click',function(e){var r=e.target.closest('.hid .wrow');if(r)r.classList.toggle('see')})}
function again(){var K=Object.keys(S.miss).filter(function(k){return build(k)});
 show(top()+'<div class="hrow"><button class="icon" type="button" data-tab="learn" aria-label="깊이 배우기로">'+I.back+'</button><h2 class="hph">다시 만나기</h2><span class="cnt"><b>'+K.length+'</b>개</span></div>'+(K.length?'<p class="lead">틀려도 괜찮습니다. 다만, 익히지 못한 채 넘어가지는 않습니다.</p><div class="pgh" id="pg1"></div><button class="primary" id="go" type="button">'+Math.min(10,K.length)+'문제 다시 만나기</button>':'<div class="empty">'+dg('bob')+'<b>지금은 다시 만날 문제가 없어요</b><p>퀴즈에서 막힌 덩어리가 여기 모여요. 다시 만나서 맞히면 저절로 사라져요.</p></div>')+tabs('learn'));
 if(K.length){pager($('#pg1'),K.map(function(k){var q=build(k);return row(q.hz,q.py,q.c.ko+' · '+q.ko,q.npc)}),1,96);$('#go').onclick=function(){run(shuf(K).slice(0,10),{quit:again_,end:again_})}}}
function again_(){again()}
/* ---------- 메뉴 ---------- */
function songName(){var g=SONGS[BGM.now()];return g?'<b lang="zh-CN">'+g[0]+'</b> '+g[1]+' · '+g[2]+' 민요':'곧 나와요'}
function songs(){var w=sheet('<h2>중국 민요 고르기</h2><div class="pgh sgs" id="sgp"></div><button class="primary" type="button" id="sx">닫기</button>'),K=Object.keys(SONGS),p=BGM.picked();w.classList.add('tall');
 pager($('#sgp',w),['<button type="button" class="srow'+(p?'':' on')+'" data-g=""><b>도시에 맞게</b><small>가는 곳마다 그 고장 노래가 나와요</small></button>'].concat(K.map(function(k){var g=SONGS[k];return'<button type="button" class="srow'+(p===k?' on':'')+'" data-g="'+k+'"><b><span lang="zh-CN">'+g[0]+'</span> '+g[1]+'</b><small>'+g[2]+' 민요</small></button>'})),1,58,p?K.indexOf(p)+1:0);
 $('#sgp',w).addEventListener('click',function(e){var b=e.target.closest('[data-g]');if(!b)return;S.song=b.dataset.g;S.bgm=true;save();BGM.on(true);BGM.pick(S.song);$$('.srow',w).forEach(function(x){x.classList.toggle('on',x===b)})});$('#sx',w).onclick=function(){w.remove();menu()}}
function menu(){var w=sheet('<h2>설정</h2><div class="set"><span>병음 보기</span><button class="sw'+(S.py?' on':'')+'" type="button" id="m1" role="switch" aria-checked="'+S.py+'" aria-label="병음 보기"></button></div><div class="set"><span>효과음</span><button class="sw'+(S.mute?'':' on')+'" type="button" id="m2" role="switch" aria-checked="'+!S.mute+'" aria-label="효과음"></button></div><div class="set"><span>배경음악</span><button class="sw'+(S.bgm!==false?' on':'')+'" type="button" id="m5" role="switch" aria-checked="'+(S.bgm!==false)+'" aria-label="배경음악"></button></div><button class="songb" type="button" id="m6">♪ <span>'+songName()+'</span>'+I.back+'</button><div class="set"><span>말 빠르기</span><div class="seg sm">'+[[.7,'천천히'],[1,'보통'],[1.2,'빠르게']].map(function(r){return'<button type="button" data-r="'+r[0]+'" aria-pressed="'+(S.rate===r[0])+'">'+r[1]+'</button>'}).join('')+'</div></div><div class="btns eq"><button class="secondary" type="button" id="m3">첫 이야기</button><a class="secondary" href="'+CULTURE_CONFIG.appUrl+'">덩이 중국어 앱</a></div><button class="lnk" type="button" id="m4">여행 기록 지우고 처음부터</button><button class="primary" type="button" id="mx">닫기</button>');
 function re(){save();apply();w.remove();menu()}
 $('#m5',w).onclick=function(){S.bgm=S.bgm===false;re()};$('#m6',w).onclick=function(){w.remove();songs()};
 $('#m1',w).onclick=function(){S.py=!S.py;re()};$('#m2',w).onclick=function(){S.mute=!S.mute;re()};$$('[data-r]',w).forEach(function(b){b.onclick=function(){S.rate=+b.dataset.r;re();SAY('慢慢来')}});$('#m3',w).onclick=function(){story('intro','a',home)};$('#mx',w).onclick=function(){w.remove()};
 $('#m4',w).onclick=function(e){if(e.target.dataset.y){S={loc:'home',seen:{},steps:{},stamps:{},miss:{},mine:{},py:S.py,rate:S.rate,mute:S.mute,bgm:S.bgm,song:S.song,intro:false,outro:false};save();sel=null;home()}else{e.target.dataset.y=1;e.target.textContent='도장까지 모두 지워져요. 한 번 더 누르면 지워요'}};
 w.onclick=function(e){if(e.target===w)w.remove()}}
if(S.song&&SONGS[S.song])BGM.pick(S.song);
start();
})();
