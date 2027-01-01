/* © 2026 JINDAM LANGUAGE LAB (WONJU) · 성(省) 지도: PMapView 전국, POne 성 하나 크게 */
(function(){
var M=window.CMAP,Q=window.PMAP,L=window.PROV,R=window.REGION,CALM=matchMedia('(prefers-reduced-motion:reduce)').matches,BY={};
// 중심 도시 자리 (경도, 위도)
var LL={bj:[116.4,39.9],tj:[117.2,39.13],he:[114.5,38.04],sx:[112.55,37.87],nm:[111.75,40.84],ln:[123.43,41.8],jl:[125.32,43.88],hl:[126.63,45.75],sh:[121.47,31.23],js:[118.78,32.06],zj:[120.16,30.27],ah:[117.28,31.86],fj:[119.3,26.08],jx:[115.89,28.68],sd:[117,36.67],ha:[113.65,34.76],hb:[114.3,30.6],hn:[112.94,28.23],gd:[113.26,23.13],gx:[108.32,22.82],hi:[110.35,20.02],hk:[114.17,22.3],mo:[113.55,22.2],cq:[106.55,29.56],sc:[104.07,30.67],gz:[106.71,26.57],yn:[102.71,25.04],xz:[91.11,29.66],sn:[108.95,34.27],gs:[103.82,36.06],qh:[101.78,36.62],nx:[106.23,38.49],xj:[87.6,43.8]};
// 그림 자리 [x, 발밑 y, 너비]. 적지 않은 성은 가운데에 넓이만큼
var AT={bj:[722,452,40],tj:[768,478,32],he:[700,498,34],sh:[864,624,40],js:[806,592,36],zj:[832,674,36],hk:[738,806,32],mo:[690,812,26],nm:[640,436,56],gs:[500,498,44],nx:[596,522,30],hl:[862,316,62],jl:[880,382,46],ln:[818,424,42],sd:[772,540,42],hi:[640,868,34],gd:[706,772,44],cq:[612,664,38],sn:[640,572,40],gx:[640,776,50],gz:[606,722,40],xj:[318,436,84],xz:[300,660,78],qh:[424,566,60],sc:[540,660,64],yn:[528,760,58],jx:[726,704,34],fj:[784,740,42]};
// 짧은 이름
function nm(p){return({nm:'내몽골',gx:'광시',xz:'티베트',nx:'닝샤',xj:'신장',sx:'산시 山西',sn:'산시 陕西'})[p.id]||p.ko.replace(/(성|시)$/,'')}
L.forEach(function(p){BY[p.id]=p;p.nm=nm(p);p.ll=LL[p.id];var q=Q[p.id],b=q.b,w=Math.max(30,Math.min(60,.52*Math.min(b[2]-b[0],b[3]-b[1])));p.at=AT[p.id]||[q.c[0],q.c[1]+w*.36,w]});
function mix(c,t,k){var a=parseInt(c.slice(1),16),b=parseInt(t.slice(1),16);return'#'+[16,8,0].map(function(s){var u=a>>s&255,v=b>>s&255;return('0'+Math.round(u+(v-u)*k).toString(16)).slice(-2)}).join('')}
function col(p){var i=L.filter(function(o){return o.r===p.r}).indexOf(p);return mix(R[p.r][1],i%2?'#ffffff':'#b8642c',[0,.35,.12,.1,.2,.55,.05,.24][i%8])}
function ico(n,x,y,w){return'<image href="art/'+n+'.webp" x="'+(x-w/2).toFixed(1)+'" y="'+(y-w*.89).toFixed(1)+'" width="'+w+'" height="'+(w*.95).toFixed(1)+'"/>'}
var DECO=[['i-mount',262,590,44],['i-mount',392,606,38],['i-mount',448,640,34],['i-mount',330,590,40],['i-mount',356,362,36],['i-dune',262,474,46],['i-dune',390,478,38],['i-dune',560,452,36],['i-camel',452,452,36],['i-wall',596,488,34],['i-pine',818,300,22],['i-pine',900,330,22],['i-pine',770,352,20],['i-yurt',740,366,28],['i-mount',500,604,34],['i-tea',500,716,24],['i-ship',900,700,44],['i-ship',790,852,40],['i-ship',884,520,36]];
var n0=0;
function defs(k){return'<defs><pattern id="sw'+k+'" width="64" height="44" patternUnits="userSpaceOnUse"><rect width="64" height="44" fill="#9ed3e2"/><path d="M8 15q5.500-6 11 0t11 0M38 35q5.500-6 11 0t11 0" fill="none" stroke="#c4e8f0" stroke-width="2.200" stroke-linecap="round"/><path d="M8 18q5.500-6 11 0t11 0" fill="none" stroke="#86c2d4" stroke-width="1" stroke-linecap="round"/></pattern><radialGradient id="ic'+k+'"><stop offset="0" stop-color="#fff" stop-opacity=".65"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="gn'+k+'"><stop offset="0" stop-color="#6fae4a" stop-opacity=".34"/><stop offset="1" stop-color="#6fae4a" stop-opacity="0"/></radialGradient><radialGradient id="sd'+k+'"><stop offset="0" stop-color="#d8902c" stop-opacity=".4"/><stop offset="1" stop-color="#d8902c" stop-opacity="0"/></radialGradient><clipPath id="cp'+k+'"><path d="'+window.PMAPALL+'"/></clipPath></defs>'}
function base(k){return defs(k)+'<rect x="-900" y="-900" width="3000" height="3000" fill="url(#sw'+k+')"/><path d="'+M.land+'" transform="translate(0 3)" fill="#cbbba0"/><path d="'+M.land+'" fill="#f0e8d8" stroke="#d3c4aa" stroke-width="1" stroke-linejoin="round"/><path d="'+window.PMAPALL+'" fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round" opacity=".5"/><path d="'+window.PMAPALL+'" transform="translate(0 7)" fill="#9a5c34"/><path d="'+window.PMAPALL+'" transform="translate(0 3.500)" fill="#c88850"/><g class="pv">'+L.map(function(p){return'<path data-p="'+p.id+'" d="'+Q[p.id].d+'" fill="'+col(p)+'"/>'}).join('')+'</g>'+
 '<g clip-path="url(#cp'+k+')" pointer-events="none"><ellipse cx="300" cy="600" rx="180" ry="80" fill="url(#ic'+k+')"/><ellipse cx="850" cy="280" rx="120" ry="60" fill="url(#ic'+k+')"/><ellipse cx="290" cy="470" rx="140" ry="52" fill="url(#sd'+k+')"/><ellipse cx="560" cy="440" rx="120" ry="44" fill="url(#sd'+k+')"/><ellipse cx="700" cy="730" rx="190" ry="110" fill="url(#gn'+k+')"/><ellipse cx="560" cy="740" rx="110" ry="80" fill="url(#gn'+k+')"/><path d="'+window.PMAPALL+'" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="5"/></g>'+
 '<path class="pin0" d="'+window.PMAPIN+'"/><path class="pout" d="'+window.PMAPALL+'"/><g fill="none" stroke-linecap="round" pointer-events="none"><path d="'+M.yellow+'" stroke="#a8741c" stroke-width="3.600"/><path d="'+M.yellow+'" stroke="#f4c862" stroke-width="2.200"/><path d="'+M.yangtze+'" stroke="#2f7fa0" stroke-width="3.600"/><path d="'+M.yangtze+'" stroke="#74cdec" stroke-width="2.200"/><path d="'+M.wall+'" stroke="#7a6552" stroke-width="3.400"/><path d="'+M.wall+'" stroke="#eadcc4" stroke-width="2" stroke-dasharray="2 1.600"/></g>'}
function lift(id){var d=Q[id].d;return'<path d="'+d+'" transform="translate(0 2)" fill="#7a3a1c" opacity=".45"/><path d="'+d+'" transform="translate(0 -3)" fill="#a8582f"/><path class="up" d="'+d+'" transform="translate(0 -5)" fill="'+mix(col(BY[id]),'#ffffff',.42)+'"/>'}
/* 전국 지도 */
window.PMapView=function(el,opt){
 var k=++n0,cam={x:560,y:545,z:.5},W=1,H=1,T=0,B=0,raf=0,self={},sel=null,reg='';
 el.innerHTML='<svg class="mapsvg pm all" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+base(k)+'<g class="hl" pointer-events="none"></g><g pointer-events="none" opacity=".62">'+DECO.map(function(d){return ico(d[0],d[1],d[2],d[3])}).join('')+'</g><g class="rl" pointer-events="none"><text x="470" y="545">황하 黄河</text><text x="476" y="716">장강 长江</text><text x="640" y="470">만리장성</text></g><g class="pi">'+L.map(function(p){return'<g data-p="'+p.id+'"'+'>'+ico(p.ic,p.at[0],p.at[1],p.at[2])+'</g>'}).join('')+'</g></svg><div class="plb"></div>';
 var svg=el.querySelector('svg'),hl=el.querySelector('.hl'),lb=el.querySelector('.plb'),LB={};
 L.forEach(function(p){var b=document.createElement('button');b.type='button';b.textContent=p.nm;b.dataset.p=p.id;b.setAttribute('aria-label',p.ko);b.style.setProperty('--k',mix(R[p.r][1],'#5a1c10',.72));lb.appendChild(b);LB[p.id]={b:b,w:0}});
 var PR=L.slice().sort(function(a,b){return(b.it?1:0)-(a.it?1:0)||b.a-a.a});
 function mid(){return(T+H-B)/2}
 // 움직이는 동안은 그려 둔 그림(화면보다 1.8배 넓게)을 밀고 키우기만 하고, 멈추면 또렷하게 다시 그림
 var C0=null,ct=0,fl=0;
 function commit(v){clearTimeout(ct);v=v&&v.z?v:cam;var z=v.z,w=W*1.8/z,h=H*1.8/z,x=v.x,y=v.y+(H/2-mid())/z;C0={x:x,y:y,z:z};svg.setAttribute('viewBox',(x-w/2).toFixed(2)+' '+(y-h/2).toFixed(2)+' '+w.toFixed(2)+' '+h.toFixed(2));svg.style.transform='none'}
 function draw(){var z=cam.z,my=mid();if(C0){var q=z/C0.z,tx=(C0.x-cam.x)*z,ty=(C0.y-cam.y)*z+my-H/2;if(q>(fl?20:2.4)||.9*q*W-Math.abs(tx)<W/2||.9*q*H-Math.abs(ty)<H/2)commit();else{svg.style.transform='translate('+tx.toFixed(1)+'px,'+ty.toFixed(1)+'px) scale('+q.toFixed(4)+')';clearTimeout(ct);ct=setTimeout(commit,110)}}else commit();
  var bx=[],O=sel?[BY[sel]].concat(PR):PR;O.forEach(function(p,i){if(i&&p.id===sel)return;var o=LB[p.id],x=(p.at[0]-cam.x)*z+W/2,y=(p.at[1]-cam.y)*z+my+1,w=o.w,ok=x>-60&&x<W+60&&y>T-50&&y<H+40&&!(reg&&p.r!==reg&&p.id!==sel);
   if(ok)for(var j=0;j<bx.length;j++){if(Math.abs(bx[j][0]-x)<(bx[j][2]+w)/2-1&&Math.abs(bx[j][1]-y)<17){ok=false;break}}
   if(ok)bx.push([x,y,w]);o.b.classList.toggle('no',!ok);o.b.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) translate(-50%,0)'})}
 function lim(){cam.z=Math.max(self.minZ*.94,Math.min(4.500,cam.z));cam.x=Math.max(130,Math.min(960,cam.x));cam.y=Math.max(230,Math.min(880,cam.y))}
 self.size=function(){var r=el.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;T=opt.top?opt.top():0;B=opt.pad?opt.pad():0;self.minZ=Math.min(W/830,(H-B-T)/700);C0=null;L.forEach(function(p){LB[p.id].w=LB[p.id].b.offsetWidth});draw()};
 self.fly=function(x,y,z,ms,cb){cancelAnimationFrame(raf);var a={x:cam.x,y:cam.y,z:cam.z},t0=performance.now();ms=CALM?40:ms||700;fl=1;if(z<cam.z*.98)commit({x:x,y:y,z:z});(function go(now){var n=Math.min(1,Math.max(0,(now-t0)/ms)),t=n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;cam.x=a.x+(x-a.x)*t;cam.y=a.y+(y-a.y)*t;cam.z=a.z*Math.pow(z/a.z,t);draw();if(n<1)raf=requestAnimationFrame(go);else{fl=0;cb&&cb()}})(t0)};
 self.whole=function(ms){self.fly(560,548,self.minZ,ms)};
 self.jump=function(x,y,z){cam.x=x;cam.y=y;cam.z=z;draw()};
 self.near=function(ms){var z=Math.max(self.minZ,Math.min(.92,self.minZ*1.660));if(z/self.minZ<1.060)return;self.fly(664,572,z,ms)};
 function box(b,ms,mz){var z=Math.min((W-50)/(b[2]-b[0]+10),(H-T-B-50)/(b[3]-b[1]+30),mz);self.fly((b[0]+b[2])/2,(b[1]+b[3])/2-4,Math.max(z,self.minZ),ms)}
 self.region=function(r,ms){reg=r;svg.classList.toggle('rg',!!r);svg.querySelectorAll('[data-p]').forEach(function(g){g.classList.toggle('dim',!!r&&BY[g.dataset.p].r!==r)});if(!r)return self.whole(ms);var b=[1e4,1e4,0,0];L.forEach(function(p){if(p.r!==r)return;var q=Q[p.id].b;b=[Math.min(b[0],q[0]),Math.min(b[1],q[1]),Math.max(b[2],q[2]),Math.max(b[3],q[3])]});box(b,ms||800,2.400)};
 self.sel=function(id,ms){sel=id;hl.innerHTML=id?lift(id):'';svg.querySelectorAll('.pi [data-p]').forEach(function(g){g.classList.toggle('sel',g.dataset.p===id)});L.forEach(function(p){LB[p.id].b.classList.toggle('sel',p.id===id)});if(id){var b=Q[id].b.slice(),a=BY[id].at;b=[Math.min(b[0],a[0]-a[2]/2),Math.min(b[1],a[1]-a[2]),Math.max(b[2],a[0]+a[2]/2),Math.max(b[3],a[1]+14)];box(b,ms||800,2.600)}else draw()};
 self.stop=function(){cancelAnimationFrame(raf);clearTimeout(ct)};
 var ps=new Map(),d0=0,st=null,moved=false;
 el.addEventListener('pointerdown',function(e){if(!ps.size)moved=false;ps.set(e.pointerId,[e.clientX,e.clientY]);st=[e.clientX,e.clientY];d0=0;fl=0;cancelAnimationFrame(raf)});
 el.addEventListener('pointermove',function(e){if(!ps.has(e.pointerId))return;var o=ps.get(e.pointerId),n=[e.clientX,e.clientY];ps.set(e.pointerId,n);if(!moved&&Math.hypot(n[0]-st[0],n[1]-st[1])>7){moved=true;try{el.setPointerCapture(e.pointerId)}catch(x){}}
  if(ps.size===1&&moved){cam.x-=(n[0]-o[0])/cam.z;cam.y-=(n[1]-o[1])/cam.z}else if(ps.size===2){var v=[...ps.values()],d=Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1]);if(d0)cam.z*=d/d0;d0=d;moved=true}else return;lim();draw()});
 ['pointerup','pointercancel','pointerleave'].forEach(function(n){el.addEventListener(n,function(e){ps.delete(e.pointerId);d0=0})});
 el.addEventListener('wheel',function(e){e.preventDefault();cam.z*=Math.exp(-e.deltaY*.0016);lim();draw()},{passive:false});
 el.addEventListener('click',function(e){if(moved)return;var t=e.target.closest('[data-p]'),r=el.getBoundingClientRect(),best=null,bd=1;
  // 그림을 누르면 그림의 성, 아니면 누른 땅의 성
  if(!t||!e.target.closest('.plb'))L.forEach(function(p){var w=p.at[2]*cam.z*.5,d=Math.hypot((p.at[0]-cam.x)*cam.z+W/2-(e.clientX-r.left),(p.at[1]-p.at[2]*.42-cam.y)*cam.z+mid()-(e.clientY-r.top))/w;if(d<bd){bd=d;best=p.id}});opt.pick(best||(t?t.dataset.p:null))});
 new ResizeObserver(function(){self.size()}).observe(el);self.size();return self};
/* 성 하나: 둘레 성은 흐리게, 그림 자리는 동그란 사진으로 */
window.POne=function(el,p,pick){
 var k=++n0,q=Q[p.id],b=q.b,S=(p.it||[]).filter(function(t){return t[5]}).map(function(t,i){return{g:GEO(t[5][0],t[5][1]),i:i,t:t}}),c=GEO(p.ll[0],p.ll[1]);
 el.innerHTML='<svg class="mapsvg pm one" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+base(k)+'<rect x="-900" y="-900" width="3000" height="3000" fill="#fff6e4" opacity=".5"/><g>'+lift(p.id)+'</g><g class="ic1"></g><g class="ld"></g></svg><div class="spots"></div>';
 var svg=el.querySelector('svg'),sp=el.querySelector('.spots');
 function lay(){var r=el.getBoundingClientRect(),W=r.width,H=r.height;if(!W)return;var m=Math.min(W,H)*.14,z=Math.min((W-2*m)/Math.max(6,b[2]-b[0]),(H-2*m)/Math.max(6,b[3]-b[1])),cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2-5*.5;
  svg.style.setProperty('--z',z);svg.setAttribute('viewBox',(cx-W/2/z)+' '+(cy-H/2/z)+' '+W/z+' '+H/z);
  function X(g){return[(g[0]-cx)*z+W/2,(g[1]-5-cy)*z+H/2]}
  var D=Math.max(58,Math.min(104,Math.min(W,H)*.22)),h='',cp=X(c),P=S.map(function(s,i){var a=X(s.g);return{a:a,x:a[0]+Math.cos(i*1.600+.6)*D*.5,y:a[1]+Math.sin(i*1.600+.6)*D*.5,i:s.i,t:s.t}});
  // 서로 겹치지 않게 살짝 밀어냄
  for(var n=0;n<260;n++)P.forEach(function(u,i){P.forEach(function(v,j){if(j<=i)return;var dx=u.x-v.x||.1,dy=(u.y-v.y)*.8||.1,d=Math.hypot(dx,dy),o=D*1.160-d;if(o>0){dx=dx/d*o*.3;dy=dy/d*o*.3;u.x+=dx;u.y+=dy;v.x-=dx;v.y-=dy}});[u.a,cp].forEach(function(g,e){var dx=u.x-g[0],dy=u.y-g[1],d=Math.hypot(dx,dy)||1,o=D*(e?.98:.7)-d;if(o>0){u.x+=dx/d*o*.3;u.y+=dy/d*o*.3}else if(!e){u.x-=dx*.01;u.y-=dy*.01}});u.x=Math.max(D*.56,Math.min(W-D*.56,u.x));u.y=Math.max(D*.56,Math.min(H-D*.5-26,u.y))});
  L.forEach(function(o){if(o===p||o.id==='hk'||o.id==='mo')return;var g=X(Q[o.id].c);if(g[0]>26&&g[0]<W-26&&g[1]>12&&g[1]<H-12)h+='<span class="nbr" style="left:'+g[0]+'px;top:'+g[1]+'px">'+o.nm+'</span>'});
  h+='<svg class="lds" viewBox="0 0 '+W+' '+H+'" aria-hidden="true">'+P.map(function(u){return'<path d="M'+u.a[0]+' '+u.a[1]+'L'+u.x+' '+u.y+'"/><circle cx="'+u.a[0]+'" cy="'+u.a[1]+'" r="5"/>'}).join('')+'</svg><span class="cap0" style="left:'+cp[0]+'px;top:'+cp[1]+'px"><i>★</i><b>'+p.cap[0]+'</b></span>'+P.map(function(u){var n=p.id+(u.i+1);return'<button type="button" class="spot" data-it="'+u.i+'" style="left:'+u.x+'px;top:'+u.y+'px;--d:'+D+'px"><img src="art/d-'+n+'.webp" alt=""><span>'+u.t[0]+'</span></button>'}).join('');
  if(!P.length){var g=X(q.c),w=Math.min(W,H)*.34;h+='<img class="big1" src="art/'+p.ic+'.webp" alt="" style="width:'+w+'px;left:'+g[0]+'px;top:'+g[1]+'px">'}
  sp.innerHTML=h}
 sp.addEventListener('click',function(e){var s=e.target.closest('[data-it]');if(s)pick(+s.dataset.it)});
 new ResizeObserver(lay).observe(el);lay()};
// 작은 성 모양(정보 칸)
window.PSHAPE=function(p){var b=Q[p.id].b,w=b[2]-b[0],h=b[3]-b[1],s=Math.max(w,h)*1.160,c=GEO(p.ll[0],p.ll[1]);return'<svg viewBox="'+((b[0]+b[2]-s)/2)+' '+((b[1]+b[3]-s)/2)+' '+s+' '+s+'" aria-hidden="true"><path d="'+Q[p.id].d+'" transform="translate(0 '+s*.035+')" fill="#a8582f"/><path d="'+Q[p.id].d+'" fill="'+col(p)+'" stroke="#fff" stroke-width="'+s*.012+'"/><circle cx="'+c[0]+'" cy="'+c[1]+'" r="'+s*.045+'" fill="#d8202f" stroke="#fff" stroke-width="'+s*.018+'"/></svg>'};
})();
