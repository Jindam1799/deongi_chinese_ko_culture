/* © 2026 JINDAM LANGUAGE LAB (WONJU) · 덩이의 중국 한 바퀴
 * 화면: 지도(home) · 여행(travel) · 이야기(story) · 도시(city) · 만나기 · 늘리기 · 대화 · 내 문장 · 퀴즈 · 1초 툭 · 도장첩 · 덩어리장 · 다시 만나기 */
(function(){
'use strict';
var C=window.CITIES,ST=window.STORY,app=document.getElementById('app'),BY={};C.forEach(function(c){BY[c.id]=c});
var KEY='deongiCNculture1',S={loc:'home',seen:{},steps:{},stamps:{},miss:{},mine:{},py:true,rate:1,mute:false,intro:false,outro:false};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function apply(){window.RATE=S.rate;window.MUTE=S.mute;document.documentElement.classList.toggle('nopy',!S.py)}apply();
function $(s,r){return(r||app).querySelector(s)}function $$(s,r){return[].slice.call((r||app).querySelectorAll(s))}
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
function ro(w){var j=(w.charCodeAt(w.length-1)-44032)%28;return w+(j&&j!==8?'으로':'로')}
function svg(d){return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'}
var I={spk:'<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.4 9.3c0-.8.6-1.4 1.4-1.4h2.6l4.5-3.5c.9-.7 2.1-.1 2.1 1v13.2c0 1.1-1.2 1.7-2.1 1l-4.5-3.5H4.8c-.8 0-1.4-.6-1.4-1.4z" fill="currentColor"/><path class="w1" d="M16.7 9.3c1.5 1.5 1.5 3.900 0 5.4"/><path class="w2" d="M19.3 6.7c2.9 2.9 2.9 7.700 0 10.6"/></svg>',
 x:svg('M6 6l12 12M18 6L6 18'),back:svg('M15 5l-7 7 7 7'),menu:svg('M4 7h16M4 12h16M4 17h16'),map:svg('M3.500 6.500L9 4l6 2.500 5.500-2.500v13.500L15 20l-6-2.500L3.500 20zM9 4v13.500M15 6.500V20'),
 stamp:svg('M5 20.500h14M6 17v-2.500a1.500 1.500 0 0 1 1.500-1.500H10c.6-2-1.500-3.500-1.500-6a3.500 3.500 0 0 1 7 0c0 2.500-2.100 4-1.500 6h2.500a1.500 1.500 0 0 1 1.500 1.500V17z'),book:svg('M12 6.500C10 4.800 7 4.300 3.500 4.800V18.500C7 18 10 18.500 12 20.200C14 18.500 17 18 20.500 18.500V4.800C17 4.300 14 4.800 12 6.500zM12 6.500V20'),
 again:svg('M19.500 12a7.500 7.500 0 1 1-2.300-5.400M19.800 3.500v4.300h-4.300'),all:svg('M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'),ok:svg('M5 12.500l4.500 4.500L19 7.500'),play:svg('M8 5.500v13l10.500-6.500z'),plus:svg('M12 5v14M5 12h14'),minus:svg('M5 12h14')};
function pic(id){return'<img class="scn" src="art/s-'+id+'.webp" alt="" loading="lazy">'}
function dg(c){return'<span class="dgw '+(c||'')+'">'+DEONGI()+'</span>'}
function say(hz,npc,sm){return'<button class="say'+(sm?' sm':'')+'" type="button" data-say="'+esc(hz)+'"'+(npc?' data-npc="1"':'')+' aria-label="듣기">'+I.spk+'</button>'}
app.addEventListener('click',function(e){var b=e.target.closest('[data-say]');if(b){e.stopPropagation();SAY(b.dataset.say,{npc:!!b.dataset.npc,btn:b})}});
function hzpy(h,p,cls){return'<span class="hz '+(cls||'')+'" lang="zh-CN">'+h+'</span><span class="py" lang="zh-Latn">'+esc(p)+'</span>'}
var STEPS=[
 ['meet','짝꿍 덩어리 만나기','외우지 않아도 괜찮아요. 듣고 따라 해요','인지'],
 ['grow','덩어리 늘리기','한 칸씩 붙여서 긴 문장까지','연결'],
 ['talk','여행 대화','먼저 듣고, 다음엔 내가 덩이가 돼요','연결'],
 ['mine','나만의 문장','내 이야기를 넣어 말해요','내 문장'],
 ['quiz','도장 퀴즈','끝내면 이야기가 이어지고 도장이 쾅!','도장'],
 ['flash','1초 툭!','한국어를 보고 입에서 바로 꺼내요','즉시반응']];
var RUN;
function done(id,k){return!!(S.steps[id]&&S.steps[id][k])}
function mark(id,k){(S.steps[id]=S.steps[id]||{})[k]=1;save()}
function nstep(id){return STEPS.filter(function(s){return done(id,s[0])}).length}
function nextCity(){var c=C.find(function(c){return!S.stamps[c.id]});return c&&c.id}
var view=null;
function show(html,cls){SAY.stop();if(view){var v=view;view=null;v()}app.innerHTML='<section class="screen '+(cls||'')+'">'+html+'</section>'}
function tabs(on){var n=Object.keys(S.miss).length;return'<nav class="tabbar">'+[['map','지도'],['stamp','도장첩'],['book','덩어리장'],['again','다시 만나기']].map(function(t){return'<button type="button" data-tab="'+t[0]+'" class="'+(t[0]===on?'on':'')+(t[0]==='again'&&n?' dot':'')+'"'+(t[0]===on?' aria-current="page"':'')+'>'+I[t[0]]+'<span>'+t[1]+'</span></button>'}).join('')+'</nav><p class="foot">© 2026 JINDAM LANGUAGE LAB (WONJU)</p>'}
function top(){return'<header class="top"><div class="brandL" role="img" aria-label="덩이">'+DLOGO+'</div><b class="slog">중국 한 바퀴</b><button class="hmenu" type="button" data-menu aria-label="메뉴">'+I.menu+'</button></header>'}
app.addEventListener('click',function(e){var t=e.target.closest('[data-tab]');if(t){FX('tap');({map:home,stamp:stampBook,book:chunkBook,again:again})[t.dataset.tab]()}if(e.target.closest('[data-menu]'))menu()});
function sheet(html){var w=document.createElement('div');w.className='sheet-wrap';w.innerHTML='<div class="sheet" role="dialog" aria-modal="true">'+html+'</div>';app.appendChild(w);return w}

/* ---------- 첫 화면 ---------- */
function start(){
 show('<div class="splash" id="sp"><div class="stbg">'+pic('home')+'</div><div class="sptx"><div class="splogo" role="img" aria-label="덩이">'+DLOGO+'</div><div class="spt"><b>중국 한 바퀴</b><span>12개 도시</span></div><p>덩어리로 익히면, 중국어가 툭!</p><button class="spgo" type="button">'+(S.intro?'이어서 여행하기':'화면을 눌러 시작하기')+'</button></div><div class="spdg">'+dg('bob')+'</div></div>','bleed');
 $('#sp').onclick=function(){FX('go');home()};
}
/* ---------- 지도 ---------- */
var sel=null;
function home(){
 if(!S.intro)return story('intro','a',function(){S.intro=true;save();home()});
 var nx=nextCity();sel=sel&&BY[sel]?sel:(nx||(BY[S.loc]?S.loc:C[0].id));
 show(top()+'<div class="mapbox"><div class="map" id="map"></div><span class="mchip">도장 <b>'+Object.keys(S.stamps).length+'</b> / 12</span><div class="mbtn"><button type="button" class="icon" id="zi" aria-label="크게">'+I.plus+'</button><button type="button" class="icon" id="zo" aria-label="작게">'+I.minus+'</button><button type="button" class="icon" id="za" aria-label="전체 보기">'+I.all+'</button></div></div><div class="ccards" id="cc" tabindex="0" aria-label="도시 고르기">'+C.map(function(c){var n=nstep(c.id),km=kmOf(S.loc,c.id),here=S.loc===c.id&&S.seen[c.id];return'<article class="ccard" data-c="'+c.id+'"><div class="cpic">'+pic(c.id)+(S.stamps[c.id]?seal(c):'')+'</div><div class="cinfo"><div class="cname"><b>'+c.ko+'</b><span lang="zh-CN">'+c.hz+'</span><small class="py">'+c.py+'</small></div><p>'+esc(c.sub)+'</p><div class="crow"><span class="dots" role="img" aria-label="6단계 중 '+n+'단계 했어요">'+STEPS.map(function(s){return'<i class="'+(done(c.id,s[0])?'f':'')+'"></i>'}).join('')+'</span><small class="km">'+(here?'지금 여기 있어요':km?'직선 '+km.toLocaleString()+'km':'할머니 댁 근처')+'</small></div><button class="primary go" type="button" data-go="'+c.id+'">'+(here?'들어가기':'덩이와 출발!')+'</button></div></article>'}).join('')+'</div>'+tabs('map'),'home');
 var cc=$('#cc'),mv=MapView($('#map'),{pick:function(id){FX('tap');pick(id,true)}});
 function st(){mv.mark({stamps:S.stamps,next:nx,sel:sel,loc:S.loc})}
 mv.put(S.loc);mv.jump(null);st();
 function card(id){return $('.ccard[data-c="'+id+'"]')}
 function mid(k){return k.offsetLeft-(cc.clientWidth-k.offsetWidth)/2}
 var lock=0;
 function pick(id,scroll){sel=id;st();mv.focus(id,650);if(scroll){lock=performance.now()+800;cc.scrollTo({left:mid(card(id)),behavior:'smooth'})}}
 cc.scrollLeft=mid(card(sel));lock=performance.now()+400;
 var tm;cc.addEventListener('scroll',function(){clearTimeout(tm);tm=setTimeout(function(){if(performance.now()<lock||!$('#cc'))return;var b=null,bd=1e9;$$('.ccard').forEach(function(k){var d=Math.abs(mid(k)-cc.scrollLeft);if(d<bd){bd=d;b=k}});if(b&&b.dataset.c!==sel)pick(b.dataset.c)},120)},{passive:true});
 cc.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();var i=C.indexOf(BY[sel])+d;if(C[i])pick(C[i].id,true)}});
 var ft=setTimeout(function(){mv.focus(sel,1500)},1400);function hold(){clearTimeout(ft)}
 view=function(){hold();clearTimeout(tm);mv.finish()};
 $('#map').addEventListener('pointerdown',hold);
 $('#zi').onclick=function(){hold();mv.zoom(1.5)};$('#zo').onclick=function(){hold();mv.zoom(.66)};$('#za').onclick=function(){hold();mv.whole()};
 $$('[data-go]').forEach(function(b){b.onclick=function(){var id=b.dataset.go;sel=id;FX('go');if(S.loc===id&&S.seen[id])city(id);else travel(id)}});
}
function travel(id){
 var c=BY[id],s=ST[id],from=S.loc,ride=s.ride,km=kmOf(from,id);
 // 차례대로가 아니면 거리로 탈것을 고름
 var i=C.indexOf(c),prev=i?C[i-1].id:'home';if(from!==prev)ride=km>1100?'plane':'train';
 var go=from===prev?s.go:'이번에는 <b>'+ro(c.ko)+'</b> 가요. 덩이가 창밖을 내다봐요!',end=false;
 function arrive(){if(end)return;end=true;clearTimeout(au);S.loc=id;save();if(S.seen[id])city(id);else story(id,'a',function(){S.seen[id]=1;save();city(id)})}
 var au=0;if(!km)return arrive();
 show('<div class="full"><div class="map" id="map"></div><div class="gdtop"><span class="mchip big"><b>'+(from==='home'?'할머니 댁':BY[from].ko)+'</b> → <b>'+c.ko+'</b></span><button class="gchip" id="sk" type="button">건너뛰기 ›</button></div><div class="kmbox" aria-hidden="true"><b id="km">0</b><small>km · '+({train:'기차',plane:'비행기',camel:'낙타'})[ride]+'</small></div><div class="gbub" data-who="n"><span class="gname">이야기</span><span>'+go+'</span><span class="gnext" id="nx" hidden>도착! 터치 ›</span></div></div>','bleed');
 var mv=MapView($('#map'),{still:true});mv.mark({stamps:S.stamps,loc:from,sel:id});mv.jump(from,Math.max(mv.minZ*1.3,.7));view=function(){mv.finish();clearTimeout(au)};
 $('#sk').onclick=arrive;
 mv.travel(from,id,ride,function(t){var k=$('#km');if(k)k.textContent=Math.round(km*t).toLocaleString()},function(){if(end||!$('#nx'))return;FX('ok');$('#nx').hidden=false;$('.full').onclick=arrive;au=setTimeout(arrive,2400)});
}
/* ---------- 이야기 ---------- */
function story(id,part,cb){
 var o=ST[id],place=o.at||id,npc=o.npc||id,L=o[part],i=-1,fin=false;
 show('<div class="full story"><div class="stage" id="sg"></div><div class="gdtop"><div class="gdots">'+L.map(function(){return'<i></i>'}).join('')+'</div><button class="gchip" id="sk" type="button">건너뛰기 ›</button></div><button class="gbub" id="bub" type="button"><span class="gname"></span><span class="gtx"></span><span class="gnext">터치 ›</span></button></div>','bleed');
 var sg=STAGE($('#sg'),place,npc);view=function(){sg.end()};
 function out(){if(fin)return;fin=true;cb()}
 function go(){i++;if(i>=L.length)return out();sg.flush();var l=L[i],b=$('#bub'),w=l[0];b.dataset.who=w;$('.gname').textContent=({n:'이야기',d:'덩이',u:'왕 할머니',p:o.who})[w];$('.gtx').innerHTML=l[1]+(l[2]?'<span class="gzh"><span lang="zh-CN">'+l[2][0]+'</span><small class="py">'+l[2][1]+'</small></span>':'');
  $$('.gdots i').forEach(function(d,k){d.className=k===i?'on':k<i?'was':''});b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');if(l[3])l[3](sg);if(l[2])SAY(l[2][0],{npc:w!=='d'});else SAY.stop()}
 $('.full').onclick=function(e){if(e.target.closest('#sk'))return out();FX('tap');go()};go();
}
/* ---------- 도시 ---------- */
function city(id){
 S.loc=id;S.seen[id]=1;save();sel=id;
 var c=BY[id],nx=STEPS.find(function(s){return!done(id,s[0])});
 show('<div class="cban">'+pic(id)+'<div class="cbdg">'+dg('bob')+'</div><button class="icon" id="bk" type="button" aria-label="지도로">'+I.back+'</button>'+(S.stamps[id]?seal(c):'')+'<div class="cbt"><h1>'+c.ko+' <span lang="zh-CN">'+c.hz+'</span></h1></div></div><div class="body"><div class="hero">'+say(c.hero[0])+'<div>'+hzpy(esc(c.hero[0]),c.hero[1])+'</div></div><div class="sts"><button class="gchip" data-st="a" type="button">'+I.play+'도착 이야기</button>'+(S.stamps[id]?'<button class="gchip" data-st="z" type="button">'+I.play+'해결 이야기</button>':'')+'</div><div class="mlist">'+STEPS.map(function(s,i){return'<button class="mitem'+(nx===s?' cur':'')+'" type="button" data-s="'+s[0]+'"><span class="mi'+(done(id,s[0])?' f':'')+'">'+(done(id,s[0])?I.ok:i+1)+'</span><span class="mt"><b>'+s[1]+'</b><small>'+s[2]+'</small></span><span class="tag">'+s[3]+'</span></button>'}).join('')+'</div></div><button class="primary" id="nx" type="button">'+(nx?nx[1]+(nstep(id)?' 이어서 하기':' 시작하기'):'다음 도시로')+'</button>','city');
 $('#bk').onclick=home;$$('[data-st]').forEach(function(b){b.onclick=function(){story(id,b.dataset.st,function(){city(id)})}});
 function run1(k){FX('tap');RUN[k](id)}
 $$('[data-s]').forEach(function(b){b.onclick=function(){run1(b.dataset.s)}});$('#nx').onclick=function(){if(nx)run1(nx[0]);else{sel=nextCity()||null;home()}};
}
function head(){return'<div class="gtop"><button class="icon" id="q" type="button" aria-label="그만하기">'+I.x+'</button><div class="line"><i id="pg"></i></div><span class="count" id="ct"></span></div>'}
function prog(n,t){var p=$('#pg');if(p)p.style.width=(t?n/t*100:0)+'%';var k=$('#ct');if(k)k.textContent=n+' / '+t}
function finish(id,k){var i=STEPS.findIndex(function(s){return s[0]===k});mark(id,k);FX('ok');SAY.stop();var n=STEPS[i+1],w=sheet('<div class="shdg">'+dg('jmp')+'</div><h2>'+STEPS[i][1].replace('!','')+', 해냈어요!</h2><p class="note">'+['눈과 귀에 익숙해지면 충분해요. 다음 단계에서 또 만나요.','짧은 덩어리가 긴 문장이 되었어요.','실제로 이렇게 말하면 통해요.','내 이야기로 말한 문장이 가장 오래 남아요.','','섞어서 반복할수록 입에서 빨리 나와요.'][i]+'</p>'+(n?'<button class="primary" type="button" id="fn">'+n[1]+' 하러 가기</button>':'')+'<button class="'+(n?'secondary':'primary')+'" type="button" id="fb">'+BY[id].ko+' 화면으로</button>');
 if(n)$('#fn',w).onclick=function(){RUN[n[0]](id)};$('#fb',w).onclick=function(){city(id)}}

/* 만나기: 듣고 따라 하기 */
function meet(id){
 var c=BY[id],W=c.words,i=0,heard={};
 show(head()+'<p class="lead">듣고 두 번 따라 해요. 다 기억하지 않아도 괜찮아요.</p><div class="qcard" id="cd"></div><div class="btns"><button class="secondary" id="pv" type="button">이전</button><button class="primary" id="nx" type="button"></button></div>');
 $('#q').onclick=function(){city(id)};
 function draw(){var w=W[i],h=esc(w[1]).replace(w[0],'<em>'+w[0]+'</em>');prog(i+1,W.length);heard[i]=heard[i]||1;
  $('#cd').innerHTML='<span class="qkind">짝꿍 덩어리</span><div class="qmini">'+dg('bob')+'</div><div class="big in">'+hzpy(h,w[2])+'</div><p class="kor">'+esc(w[3])+'</p>'+say(w[1])+'<div class="twice"><span></span><span></span></div>';
  function dot(){$$('.twice span').forEach(function(s,k){s.className=heard[i]>k?'f':'';s.textContent=['한 번','두 번'][k]})}dot();
  $('#cd .say').addEventListener('click',function(){heard[i]++;dot()});
  $('#pv').disabled=!i;$('#nx').textContent=i<W.length-1?'다음 덩어리':'다 만났어요';SAY(w[1],{btn:$('#cd .say')})}
 $('#pv').onclick=function(){if(i){i--;draw()}};$('#nx').onclick=function(){if(i<W.length-1){i++;draw()}else finish(id,'meet')};draw();
}
/* 늘리기: 덩어리를 한 칸씩. 새로 붙은 곳은 빨갛게, 덩이도 조금씩 커짐 */
function diff(a,b){var n=a.length,m=b.length,L=[],i,j;for(i=0;i<=n;i++)L.push(new Array(m+1).fill(0));for(i=n-1;i>=0;i--)for(j=m-1;j>=0;j--)L[i][j]=a[i]===b[j]?1+L[i+1][j+1]:Math.max(L[i+1][j],L[i][j+1]);
 var o='',on=false;i=j=0;while(j<m){if(i<n&&a[i]!==b[j]&&L[i+1][j]>=L[i][j+1]){i++;continue}var same=i<n&&a[i]===b[j],add=!same&&!/[，。！？、…]/.test(b[j]);if(add!==on&&!(on&&/[，。！？]/.test(b[j]))){o+=add?'<em>':'</em>';on=add}o+=esc(b[j]);if(same)i++;j++}return o+(on?'</em>':'')}
function grow(id){
 var c=BY[id],g=c.gram,i=-1,open=false;
 show(head()+'<div class="body" id="bd"></div><button class="primary" id="nx" type="button"></button>');$('#q').onclick=function(){city(id)};
 function rule(){prog(0,6);$('#bd').innerHTML='<div class="gcard"><small>오늘의 어법 덩어리</small><div class="gf" lang="zh-CN">'+esc(g.f)+'</div><p>'+esc(g.m)+'</p></div><p class="lead">규칙보다 소리 먼저! 리듬처럼 세 번 말해 봐요.</p>'+g.ex.map(function(e){var h=e[0].replace(/\|/g,'');return'<div class="exr">'+say(h)+'<div>'+hzpy(esc(h),e[1])+'<span class="ko">'+esc(e[2])+'</span></div></div>'}).join('')+'<div class="tip"><b>자주 막히는 곳</b><p>'+esc(g.tip)+'</p><p class="xo" lang="zh-CN"><span class="bx">'+esc(g.no)+'</span><span class="bo">'+esc(g.yes)+'</span></p></div>';$('#nx').textContent='덩어리 늘리러 가기'}
 function draw(){var r=c.grow[i],pv=i?c.grow[i-1][1]:'';prog(i+1,6);
  $('#bd').innerHTML='<div class="stair">'+c.grow.slice(Math.max(0,i-2),i).map(function(x){return'<button type="button" class="prv" data-say="'+esc(x[1])+'"><span lang="zh-CN">'+esc(x[1])+'</span><small>'+esc(x[0])+'</small></button>'}).join('')+'</div><div class="qcard grow"><span class="qkind">'+(i+1)+'번째 칸</span><div class="gdg" style="width:'+(48+i*8)+'px">'+dg(open?'jmp':'bob')+'</div><p class="kor lg">'+esc(r[0])+'</p>'+(open?'<div class="big in">'+hzpy(diff(pv,r[1]),r[2])+'</div>'+say(r[1]):'<p class="ask">중국어로 먼저 말해 봐요</p>')+'</div>';
  $('#nx').textContent=open?(i<5?'한 칸 더 늘리기':'여섯 칸 완성!'):'열어 보기'}
 $('#nx').onclick=function(){if(i<0){i=0;draw();SAY.stop();return}if(!open){open=true;draw();SAY(c.grow[i][1],{btn:$('.grow .say')});return}if(i<5){i++;open=false;SAY.stop();draw()}else finish(id,'grow')};rule();
}
/* 대화: 먼저 듣기 → 내가 덩이 되기 */
function talk(id){
 var c=BY[id],T=c.talk,mode=0,n=0,hid=false;
 function hot(k){var h=esc(T[k][1]);c.blank.forEach(function(b){if(b[0]===k)h=h.replace(b[1],'<u>'+b[1]+'</u>')});return h}
 show(head()+'<div class="scban">'+pic(id)+'<b>'+c.place+'</b></div><div class="seg"><button type="button" data-m="0">먼저 듣기</button><button type="button" data-m="1">내가 덩이 되기</button></div><div class="body chat" id="bd" aria-live="polite"></div><button class="primary" id="nx" type="button"></button>');
 $('#q').onclick=function(){city(id)};
 function line(k,h){var l=T[k],me=l[0]==='我';return'<div class="bub '+(me?'me':'np')+'"><div class="av">'+(me?dg():'<img src="art/p-'+id+'.webp" alt="">')+'</div><div class="bt"><small>'+(me?'덩이':ST[id].who)+'</small>'+(h?'<span class="ko lg">'+esc(l[3])+'</span><span class="ask">덩이 차례! 먼저 말해 봐요</span>':'<div class="br">'+hzpy(hot(k),l[2])+'</div><span class="ko">'+esc(l[3])+'</span>'+say(l[1],!me,1))+'</div></div>'}
 function last(){var b=$$('#bd .bub');return b[b.length-1]}
 function talkSay(k){SAY(T[k][1],{npc:T[k][0]!=='我',btn:$('.say',last())})}
 function step(){if(hid){hid=false;last().outerHTML=line(n-1);talkSay(n-1);return lbl()}
  if(n>=T.length){if(mode===0)setMode(1);else finish(id,'talk');return}
  hid=mode===1&&T[n][0]==='我';$('#bd').insertAdjacentHTML('beforeend',line(n,hid));n++;var b=$('#bd');b.scrollTo({top:b.scrollHeight,behavior:'smooth'});prog(n,T.length);if(!hid)talkSay(n-1);else SAY.stop();lbl()}
 function lbl(){$('#nx').textContent=hid?'말했어요, 확인하기':n<T.length?'다음 말':mode===0?'이번엔 내가 덩이 되기':'대화 끝!'}
 function setMode(m){mode=m;n=0;hid=false;$('#bd').innerHTML='';$$('.seg button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m==m)});step()}
 $$('.seg button').forEach(function(b){b.onclick=function(){setMode(+b.dataset.m)}});$('#nx').onclick=step;setMode(0);
}
/* 나만의 문장 */
function mine(id){
 var c=BY[id],i=0,pick;
 show(head()+'<p class="lead">빈칸에 내 이야기를 넣어 먼저 말해 봐요.</p><div class="body" id="bd"></div><button class="primary" id="nx" type="button"></button>');$('#q').onclick=function(){city(id)};
 function full(){return c.mine[i].h.replace('{}',pick?pick[0]:'')}
 function draw(){var m=c.mine[i];pick=null;prog(i+1,c.mine.length);$('#bd').innerHTML='<div class="qcard mine"><span class="qkind">나만의 문장</span><div class="big" id="ms"></div><p class="kor" id="mk"></p><span id="mb"></span></div><div class="chips">'+m.o.map(function(o,k){return'<button type="button" class="chip" data-k="'+k+'"><span lang="zh-CN">'+o[0]+'</span><small class="py">'+o[1]+'</small></button>'}).join('')+'</div><label class="own" for="own">다른 말을 넣고 싶다면 중국어로 적어요</label><input id="own" maxlength="20" lang="zh-CN" autocomplete="off" placeholder="예: '+esc(m.o[0][0])+'">';
  set();$$('.chip').forEach(function(b){b.onclick=function(){pick=m.o[+b.dataset.k];$('#own').value='';set();SAY(full(),{btn:$('.mine .say')})}});$('#own').oninput=function(e){var v=e.target.value.trim();pick=v?[v]:null;set()}}
 function set(){var m=c.mine[i];$('#ms').innerHTML='<span class="hz" lang="zh-CN">'+(pick?m.h.replace('{}','<em>'+esc(pick[0])+'</em>'):m.h.replace('{}','<i class="gap"></i>'))+'</span>'+(pick&&!pick[1]?'':'<span class="py">'+m.p.replace('{}',pick?pick[1]:'____')+'</span>');$('#mk').textContent=pick&&!pick[2]?'내가 만든 문장이에요!':m.k.replace('{}',pick?pick[2]:'~');$('#mb').innerHTML=pick?say(full()):'';$$('.chip').forEach(function(b){b.classList.toggle('on',!!pick&&m.o[+b.dataset.k]===pick)});$('#nx').disabled=!pick;$('#nx').textContent=pick?'소리 내어 말했어요':'빈칸을 채워요'}
 $('#nx').onclick=function(){var L=S.mine[id]=S.mine[id]||[],t=full();if(!L.some(function(x){return x[0]===t}))L.push([t,pick[2]?c.mine[i].k.replace('{}',pick[2]):'']);if(L.length>12)L.shift();save();if(i<c.mine.length-1){i++;draw()}else finish(id,'mine')};draw();
}
/* ---------- 퀴즈: 틀린 문제는 뒤에서 다시 만남 ----------
 * 문제 열쇠는 도시:종류:번호 (m 뜻 · l 듣기 · b 대화 빈칸 · a 덩어리 잇기) */
function build(key){var p=key.split(':'),c=BY[p[0]],k=p[1],i=+p[2],q={key:key,c:c,k:k};if(!c)return null;
 if((k==='m'||k==='l')&&c.words[i]){var w=c.words[i],oth=shuf(c.words.filter(function(x){return x!==w})).slice(0,3);q.hz=w[1];q.py=w[2];q.ko=w[3];q.ins=k==='m'?'무슨 뜻일까요?':'잘 듣고 알맞은 덩어리를 골라요';q.kind=k==='m'?'뜻 고르기':'듣고 고르기';q.opts=shuf([w].concat(oth)).map(function(x){return{t:k==='m'?x[3]:x[1],zh:k==='l',ok:x===w}})}
 else if(k==='b'&&c.blank[i]){var b=c.blank[i],l=c.talk[b[0]];q.hz=l[1];q.py=l[2];q.ko=l[3];q.npc=l[0]!=='我';q.gap=b[1];q.ins='빈칸에 들어갈 덩어리는?';q.kind='대화 빈칸';q.opts=shuf([b].concat(shuf(c.blank.filter(function(x){return x!==b&&x[1].indexOf(b[1])<0&&b[1].indexOf(x[1])<0})).slice(0,3))).map(function(x){return{t:x[1],zh:1,ok:x===b}})}
 else if(k==='a'&&c.gram.ex[i]){var e=c.gram.ex[i];q.tiles=e[0].split('|');q.hz=q.tiles.join('');q.py=e[1];q.ko=e[2];q.ins='덩어리를 차례대로 이어요';q.kind='덩어리 잇기'}
 else return null;return q}
function run(keys,o){
 var Q=keys.slice(),total=keys.length,ok=0,wrong=0,lock=false,retry={};
 show(head()+'<div class="qbox" id="qb"></div>');$('#q').onclick=o.quit;
 function next(){SAY.stop();if(!Q.length)return o.end(total,wrong);lock=false;prog(ok,total);draw(build(Q[0]))}
 function result(q,good){if(lock)return;lock=true;FX(good?'ok':'no');Q.shift();
  if(good){ok++;if(S.miss[q.key]&&!retry[q.key])delete S.miss[q.key]}else{wrong++;retry[q.key]=1;S.miss[q.key]=1;Q.splice(Math.min(3,Q.length),0,q.key)}save();prog(ok,total);
  var w=sheet('<div class="ficon'+(good?'':' no')+'">'+(good?I.ok:I.again)+'</div><h2>'+(good?['맞았어요!','툭 나왔네요!','좋아요!'][ok%3]:'괜찮아요, 조금 뒤에 또 만나요')+'</h2><div class="acard"><div class="w">'+say(q.hz,q.npc)+'<div>'+hzpy(q.gap?esc(q.hz).replace(q.gap,'<em>'+q.gap+'</em>'):esc(q.hz),q.py)+'</div></div><div class="m">'+esc(q.ko)+'</div></div><button class="primary" type="button">'+(good?'다음':'한 번 따라 말하고 다음')+'</button>');
  $('.primary',w).onclick=function(){w.remove();next()};$('.primary',w).focus({preventScroll:true});SAY(q.hz,{npc:q.npc,btn:$('.say',w)})}
 function draw(q){var b=$('#qb'),h='<div class="qcard"><span class="qkind'+(retry[q.key]?' rev':'')+'">'+(retry[q.key]?'또 만났어요 · ':'')+q.kind+'</span><div class="qmini">'+dg('bob')+'</div><p class="qins">'+q.ins+'</p>';
  if(q.k==='m')h+='<div class="big">'+hzpy(esc(q.hz),q.py)+'</div>'+say(q.hz);
  if(q.k==='l')h+='<button class="say xl" type="button" data-say="'+esc(q.hz)+'" aria-label="다시 듣기">'+I.spk+'</button><p class="kor" id="ht"><button type="button" class="lnk">뜻 힌트 보기</button></p>';
  if(q.k==='b')h+='<div class="big"><span class="hz" lang="zh-CN">'+esc(q.hz).replace(q.gap,'<i class="gap"></i>')+'</span></div><p class="kor">'+esc(q.ko)+'</p>';
  if(q.k==='a')h+='<p class="kor lg">'+esc(q.ko)+'</p><div class="slot" id="sl"></div>';
  h+='</div>';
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
function stampShow(id,x){var c=BY[id],s=ST[id],all=Object.keys(S.stamps).length===12&&!S.outro;
 show('<div class="body post"><h2 class="hph ce">왕 할머니께 보내는 엽서</h2><div class="card"><div class="cpic2">'+pic(id)+'<div class="cbdg">'+dg('bob')+'</div></div><div class="ctext">'+hzpy(esc(c.hero[0]),c.hero[1])+'<p>'+s.bye+'</p>'+say(c.hero[0])+'</div>'+seal(c)+'</div><p class="lead ce">'+(x?'막혔던 덩어리도 다시 만나 끝까지 익혔어요.':'한 번에 모두 툭! 나왔어요.')+'</p><div class="nextb"><span class="gname">이야기</span>'+(all?'도장 열두 개가 모두 모였어요! 할머니가 기다리고 계세요.':s.next)+'</div></div><button class="primary" id="a" type="button">'+(all?'할머니 댁으로 돌아가기':'1초 툭! 하고 가기')+'</button>'+(all?'':'<button class="secondary" id="b" type="button">지도로</button>'),'stp');
 var t=setTimeout(function(){$('.card .seal').classList.add('hit');FX('stamp')},450),t2=setTimeout(function(){SAY(c.hero[0],{btn:$('.card .say')})},1300);view=function(){clearTimeout(t);clearTimeout(t2)};
 $('#a').onclick=function(){if(all)ending();else flash(id)};if($('#b'))$('#b').onclick=function(){sel=nextCity();home()}}
function ending(){show('<div class="full"><div class="map" id="map"></div><div class="gbub" data-who="n"><span class="gname">이야기</span><span>도장 열두 개를 안고, 덩이는 <b>할머니 댁</b>으로 날아갔어요.</span></div></div>','bleed');var mv=MapView($('#map'),{still:true}),from=S.loc,t=0;mv.mark({stamps:S.stamps});view=function(){mv.finish();clearTimeout(t)};
 function fin(){story('outro','a',function(){S.outro=true;S.loc='home';save();stampBook()})}if(!kmOf(from,'home')){mv.put('home');mv.jump('home',1.6);t=setTimeout(fin,1800)}else{mv.jump(from,1);mv.travel(from,'home','plane',null,function(){t=setTimeout(fin,900)})}}
/* 1초 툭 */
function flash(id){var c=BY[id],Q=shuf(c.flash.map(function(_,i){return i})),t=Q.length,ok=0,open=false,again={};
 show(head()+'<p class="lead">한국어를 보고 먼저 말해요. 느려도 괜찮아요, 섞어서 반복해요.</p><div class="qcard fl" id="cd"></div><div class="btns" id="bt"></div>');$('#q').onclick=function(){city(id)};
 function draw(){prog(ok,t);var k=Q[0],f=c.flash[k];$('#cd').innerHTML='<span class="qkind'+(again[k]?' rev':'')+'">'+(again[k]?'또 만났어요':'1초 툭!')+'</span><div class="qmini">'+dg(open?'jmp':'bob')+'</div><p class="kor lg">'+esc(f[0])+'</p>'+(open?'<div class="big in">'+hzpy(esc(f[1]),f[2])+'</div>'+say(f[1]):'<div class="onesec" aria-hidden="true"><i></i></div>');
  $('#bt').className='btns'+(open?' eq':' one');$('#bt').innerHTML=open?'<button class="secondary" type="button" id="no">한 번 더 만날래요</button><button class="primary" type="button" id="ys">툭 나왔어요</button>':'<button class="primary" type="button" id="op">말했어요, 확인하기</button>';
  if(open){$('#ys').onclick=function(){Q.shift();ok++;nx()};$('#no').onclick=function(){var k=Q.shift();again[k]=1;Q.splice(Math.min(3,Q.length),0,k);nx()}}else $('#op').onclick=function(){open=true;draw();SAY(f[1],{btn:$('#cd .say')})}}
 function nx(){FX('tap');SAY.stop();open=false;if(Q.length)draw();else{prog(t,t);finish(id,'flash')}}draw()}
RUN={meet:meet,grow:grow,talk:talk,mine:mine,quiz:quiz,flash:flash};

/* ---------- 도장첩 · 덩어리장 · 다시 만나기 ---------- */
function stampBook(){show(top()+'<h2 class="hph">도장첩</h2><div class="body"><p class="lead">'+(Object.keys(S.stamps).length===12?'열두 도시를 모두 돌았어요! 왕 할머니가 아주 기뻐하세요.':'도장 퀴즈를 끝내면 도장이 찍혀요. 여섯 단계를 모두 하면 금테가 둘러져요.')+'</p><div class="sgrid">'+C.map(function(c){return'<button type="button" class="scell" data-c="'+c.id+'">'+(S.stamps[c.id]?seal(c):'<div class="seal off" lang="zh-CN"><span class="n'+c.hz.length+'">'+c.hz+'</span></div>')+'<b>'+c.ko+'</b><small>'+(S.stamps[c.id]?new Date(S.stamps[c.id]).toLocaleDateString('ko-KR',{month:'long',day:'numeric'}):'아직이에요')+'</small></button>'}).join('')+'</div>'+(S.outro?'<button class="secondary" type="button" id="ou">마지막 이야기 다시 보기</button>':'')+'</div>'+tabs('stamp'));
 $$('.scell').forEach(function(b){b.onclick=function(){sel=b.dataset.c;if(S.seen[sel]&&S.loc===sel)city(sel);else home()}});if($('#ou'))$('#ou').onclick=function(){story('outro','a',stampBook)}}
var bookC=null,hide=false;
function chunkBook(){bookC=bookC||(BY[S.loc]?S.loc:C[0].id);var c=BY[bookC],L=S.mine[bookC]||[];
 show(top()+'<h2 class="hph">덩어리장</h2><div class="tabsx" id="tx">'+C.map(function(x){return'<button type="button" data-b="'+x.id+'" class="'+(x.id===bookC?'on':'')+'">'+x.ko+'</button>'}).join('')+'</div><div class="body"><div class="bkh"><b>짝꿍 덩어리</b><button class="gchip" id="hd" type="button" aria-pressed="'+hide+'">'+(hide?'중국어 보이기':'중국어 가리기')+'</button></div><div class="blist'+(hide?' hid':'')+'">'+c.words.map(function(w){return'<div class="wrow">'+say(w[1],0,1)+'<div class="wz">'+hzpy(esc(w[1]),w[2])+'</div><span class="ko">'+esc(w[3])+'</span></div>'}).join('')+'</div>'+(L.length?'<div class="bkh"><b>내가 만든 문장</b></div><div class="blist">'+L.map(function(m){return'<div class="wrow">'+say(m[0],0,1)+'<div class="wz"><span class="hz" lang="zh-CN">'+esc(m[0])+'</span></div><span class="ko">'+esc(m[1])+'</span></div>'}).join('')+'</div>':'')+'</div>'+tabs('book'));
 var on=$('#tx .on');$('#tx').scrollLeft=on.offsetLeft-120;$$('[data-b]').forEach(function(b){b.onclick=function(){bookC=b.dataset.b;chunkBook()}});$('#hd').onclick=function(){hide=!hide;chunkBook()};$$('.blist.hid .wrow').forEach(function(r){r.onclick=function(){r.classList.toggle('see')}})}
function again(){var K=Object.keys(S.miss).filter(function(k){return build(k)});
 show(top()+'<h2 class="hph">다시 만나기</h2><div class="body">'+(K.length?'<div class="redc"><div><small>다시 만날 문제</small><b>'+K.length+'개</b><p>틀려도 괜찮습니다. 다만, 익히지 못한 채 넘어가지는 않습니다.</p></div>'+dg('bob')+'</div><div class="blist">'+K.map(function(k){var q=build(k);return'<div class="wrow">'+say(q.hz,q.npc,1)+'<div class="wz">'+hzpy(esc(q.hz),q.py)+'</div><span class="ko">'+q.c.ko+' · '+esc(q.ko)+'</span></div>'}).join('')+'</div>':'<div class="empty">'+dg('bob')+'<b>지금은 다시 만날 문제가 없어요</b><p>퀴즈에서 막힌 덩어리가 여기 모여요. 다시 만나서 맞히면 저절로 사라져요.</p></div>')+'</div>'+(K.length?'<button class="primary" id="go" type="button">'+Math.min(10,K.length)+'문제 다시 만나기</button>':'')+tabs('again'));
 if($('#go'))$('#go').onclick=function(){run(shuf(K).slice(0,10),{quit:again_,end:again_})}}
function again_(){again()}
/* ---------- 메뉴 ---------- */
function menu(){var w=sheet('<h2>설정</h2><div class="set"><span>병음 보기</span><button class="sw'+(S.py?' on':'')+'" type="button" id="m1" role="switch" aria-checked="'+S.py+'" aria-label="병음 보기"></button></div><div class="set"><span>효과음</span><button class="sw'+(S.mute?'':' on')+'" type="button" id="m2" role="switch" aria-checked="'+!S.mute+'" aria-label="효과음"></button></div><div class="set"><span>말 빠르기</span><div class="seg sm">'+[[.7,'천천히'],[1,'보통'],[1.2,'빠르게']].map(function(r){return'<button type="button" data-r="'+r[0]+'" aria-pressed="'+(S.rate===r[0])+'">'+r[1]+'</button>'}).join('')+'</div></div><button class="secondary" type="button" id="m3">첫 이야기 다시 보기</button><a class="secondary" href="'+CULTURE_CONFIG.appUrl+'">덩이 중국어 앱 열기</a><button class="lnk" type="button" id="m4">여행 기록 지우고 처음부터</button><button class="primary" type="button" id="mx">닫기</button>');
 function re(){save();apply();w.remove();menu()}
 $('#m1',w).onclick=function(){S.py=!S.py;re()};$('#m2',w).onclick=function(){S.mute=!S.mute;re()};$$('[data-r]',w).forEach(function(b){b.onclick=function(){S.rate=+b.dataset.r;re();SAY('慢慢来')}});$('#m3',w).onclick=function(){story('intro','a',home)};$('#mx',w).onclick=function(){w.remove()};
 $('#m4',w).onclick=function(e){if(e.target.dataset.y){S={loc:'home',seen:{},steps:{},stamps:{},miss:{},mine:{},py:S.py,rate:S.rate,mute:S.mute,intro:false,outro:false};save();sel=null;home()}else{e.target.dataset.y=1;e.target.textContent='도장까지 모두 지워져요. 한 번 더 누르면 지워요'}};
 w.onclick=function(e){if(e.target===w)w.remove()}}
start();
})();
