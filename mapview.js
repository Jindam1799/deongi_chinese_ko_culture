/* © 2026 JINDAM LANGUAGE LAB (WONJU) · 움직이는 지도: 카메라(viewBox) + 그 위에 얹은 핀과 덩이 */
(function(){
var M=window.CMAP,C=window.CITIES,ORDER=C.map(function(c){return c.id}),P=M.pts;
var CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
function im(n,x,y,w){return'<image href="art/i-'+n+'.webp" x="'+(x-w/2).toFixed(1)+'" y="'+(y-w*.89).toFixed(1)+'" width="'+w+'" height="'+(w*.95).toFixed(1)+'"/>'}
function lab(x,y,t,c,s){return'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+(s||11)+'" font-weight="800" fill="'+c+'" stroke="#fff3d6" stroke-width="3" stroke-linejoin="round" paint-order="stroke">'+t+'</text>'}
// 도시 그림 자리는 data/cities.js 의 map.i. 없으면 빈 자리를 찾아 저절로 놓음
var ART={};C.forEach(function(c){ART[c.id]=c.art||c.id});
var IC={},OFF={},LAB={};C.forEach(function(c){var m=c.map||{};if(m.i)IC[c.id]=m.i;OFF[c.id]=m.o||[0,0]});
C.forEach(function(c){if(IC[c.id])return;var p=M.city[c.id],best=null,bs=1e9;[42,34].forEach(function(w){[[0,-8],[1,0],[-1,0],[0,1],[.8,-.8],[-.8,-.8],[.8,.9],[-.8,.9]].forEach(function(d,n){var x=p[0]+d[0]*(w*.62+4),y=p[1]+(d[1]===-8?-6:d[1]*w*.55+w*.42),s=n*.4+(w<40?3:0);
 C.forEach(function(k){var q=IC[k.id],o=M.city[k.id];if(q){var a=(q[2]+w)/2-Math.abs(q[0]-x),b=(q[2]+w)/2-Math.abs(q[1]-q[2]*.45-y+w*.45);if(a>0&&b>0)s+=Math.min(a,b)}if(k!==c&&Math.abs(o[0]-x)<w/2&&o[1]<y&&o[1]>y-w)s+=9});if(s<bs){bs=s;best=[x,y,w]}})});IC[c.id]=best});
C.forEach(function(c){LAB[c.id]=(c.map||{}).l||(IC[c.id][0]>M.city[c.id][0]?'l':'r')});
var DECO=[['mount',330,596,72],['mount',386,630,84],['mount',300,540,60],['mount',452,612,56],['mount',330,412,64],['dune',308,486,78],['dune',362,494,56],['dune',566,438,64],['camel',452,470,52],['yurt',648,402,46],['yurt',738,372,38],['panda',566,650,40],['tea',528,790,50],['wall',664,474,58],['wall',516,498,52],['pine',896,388,34],['pine',812,322,30],['pine',780,400,28],['ship',900,700,54],['ship',800,872,48],['pine',606,700,24],['tea',760,700,34]];
var SVG='<svg class="mapsvg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="sea" width="64" height="44" patternUnits="userSpaceOnUse"><rect width="64" height="44" fill="#9ed3e2"/><path d="M8 15q5.500-6 11 0t11 0M38 35q5.500-6 11 0t11 0" fill="none" stroke="#c4e8f0" stroke-width="2.200" stroke-linecap="round"/><path d="M8 18q5.500-6 11 0t11 0" fill="none" stroke="#86c2d4" stroke-width="1" stroke-linecap="round"/></pattern><linearGradient id="lnd" x2="1" y2=".5"><stop offset="0" stop-color="#f6d596"/><stop offset=".45" stop-color="#ffe6b4"/><stop offset="1" stop-color="#d8e8a8"/></linearGradient><radialGradient id="grn"><stop offset="0" stop-color="#a8cf7a" stop-opacity=".75"/><stop offset="1" stop-color="#a8cf7a" stop-opacity="0"/></radialGradient><radialGradient id="snd"><stop offset="0" stop-color="#eebc6c" stop-opacity=".8"/><stop offset="1" stop-color="#eebc6c" stop-opacity="0"/></radialGradient><radialGradient id="ice"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><clipPath id="cnc"><path d="'+M.china+'"/></clipPath></defs><rect x="-500" y="-500" width="2300" height="2200" fill="url(#sea)"/>'+
 '<path d="'+M.land+'" transform="translate(0 4)" fill="#cbbba0"/><path d="'+M.land+'" fill="#f0e8d8" stroke="#d3c4aa" stroke-width="1.200" stroke-linejoin="round"/>'+
 '<path d="'+M.china+'" fill="none" stroke="#fff" stroke-width="12" stroke-linejoin="round" opacity=".45"/><path d="'+M.china+'" transform="translate(0 8)" fill="#a8683c"/><path d="'+M.china+'" transform="translate(0 4)" fill="#d08e54"/><path d="'+M.china+'" fill="url(#lnd)" stroke="#a8582f" stroke-width="2.200" stroke-linejoin="round"/>'+
 '<g clip-path="url(#cnc)"><ellipse cx="700" cy="740" rx="190" ry="110" fill="url(#grn)"/><ellipse cx="800" cy="620" rx="110" ry="120" fill="url(#grn)"/><ellipse cx="560" cy="700" rx="110" ry="80" fill="url(#grn)"/><ellipse cx="860" cy="340" rx="100" ry="90" fill="url(#grn)"/><ellipse cx="320" cy="470" rx="130" ry="50" fill="url(#snd)"/><ellipse cx="560" cy="440" rx="110" ry="46" fill="url(#snd)"/><ellipse cx="350" cy="600" rx="150" ry="80" fill="url(#ice)"/><ellipse cx="840" cy="290" rx="110" ry="50" fill="url(#ice)"/></g>'+
 '<g fill="none" stroke-linecap="round"><path d="'+M.yellow+'" stroke="#a8741c" stroke-width="5.500"/><path d="'+M.yellow+'" stroke="#f0be54" stroke-width="3.600"/><path d="'+M.yangtze+'" stroke="#2f7fa0" stroke-width="5.500"/><path d="'+M.yangtze+'" stroke="#6cc4e4" stroke-width="3.600"/></g>'+
 '<path d="'+M.wall+'" fill="none" stroke="#7a6552" stroke-width="5.500" stroke-linejoin="round"/><path d="'+M.wall+'" fill="none" stroke="#e0d0b8" stroke-width="3.600" stroke-dasharray="3 2"/>'+
 DECO.map(function(d){return im(d[0],d[1],d[2],d[3])}).join('')+
 lab(P.yellowT[0]-6,P.yellowT[1]-8,'황하 黄河','#9a6410')+lab(612,664,'장강 长江','#23708f')+lab(534,478,'만리장성','#6a5644',10)+lab(336,506,'타클라마칸 사막','#9a6410',10)+lab(350,650,'티베트 고원','#7a5a44',10)+lab(P.seoul[0]+14,P.seoul[1]+4,'한국','#8a7a68',12)+
 '<path class="rt0"/><path class="rt1"/><g class="ics">'+ORDER.map(function(k){return'<g data-i="'+k+'">'+im(ART[k],IC[k][0],IC[k][1],IC[k][2])+'</g>'}).join('')+'</g><path class="rtn"/>'+
 '<g transform="translate(200 790)"><circle r="40" fill="#fff6e0" stroke="#a8582f" stroke-width="2"/><circle r="33" fill="none" stroke="#d9a868" stroke-width="1.200" stroke-dasharray="2 3"/><path d="M0-30L7 0L0 30L-7 0Z" fill="#d8202f"/><path d="M0 0L7 0L0 30L-7 0Z" fill="#3a4a6a"/><path d="M-26 0L0-4L26 0L0 4Z" fill="#d9a868"/><circle r="4" fill="#ffd76a" stroke="#7a4a24"/><text y="-44" text-anchor="middle" font-size="13" font-weight="900" fill="#b3282d" stroke="#fff6e0" stroke-width="3" paint-order="stroke">北</text></g></svg><div class="mcl"><i></i><i></i><i></i></div>';
function arc(a,b,k){var mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],s=dx>=0?1:-1;return[a,[mx+dy*k*s,my-dx*k*s],b]}
function q(c,t){var u=1-t;return[u*u*c[0][0]+2*u*t*c[1][0]+t*t*c[2][0],u*u*c[0][1]+2*u*t*c[1][1]+t*t*c[2][1]]}
function dstr(c){return'M'+c[0]+'Q'+c[1]+' '+c[2]}
window.MapView=function(el,opt){
 el.innerHTML=SVG+'<div class="pins"></div>';var svg=el.querySelector('svg'),box=el.querySelector('.pins'),cl=el.querySelector('.mcl'),cam={x:560,y:540,z:.5},W=1,H=1,self={},raf=0,pins={};
 C.forEach(function(c){var b=document.createElement('button');b.type='button';b.className='pin '+(LAB[c.id]||'r');b.innerHTML='<i></i><span>'+c.ko+'</span>';b.setAttribute('aria-label',c.ko);b.onclick=function(){if(self.moved)return;opt.pick&&opt.pick(c.id)};box.appendChild(b);pins[c.id]=b});
 var me=document.createElement('div');me.className='mapdg';me.innerHTML='<div class="mdin"></div>';box.appendChild(me);var mePos=M.city.home.slice();
 function PAD(){return opt.pad?opt.pad()*pf:0}var pf=1;
 function draw(){var w=W/cam.z,h=H/cam.z;svg.setAttribute('viewBox',(cam.x-w/2).toFixed(2)+' '+(cam.y-h/2+PAD()/2/cam.z).toFixed(2)+' '+w.toFixed(2)+' '+h.toFixed(2));cl.style.transform='translate('+(-cam.x*cam.z*.25).toFixed(1)+'px,'+(-cam.y*cam.z*.12).toFixed(1)+'px)';
  var spread=Math.max(0,Math.min(1,1.8-cam.z*.8));
  C.forEach(function(c){var p=M.city[c.id],o=OFF[c.id]||[0,0];pins[c.id].style.transform='translate('+((p[0]-cam.x)*cam.z+W/2+o[0]*spread).toFixed(1)+'px,'+((p[1]-cam.y)*cam.z+H/2-PAD()/2+o[1]*spread).toFixed(1)+'px)'});
  me.style.transform='translate('+((mePos[0]-cam.x)*cam.z+W/2).toFixed(1)+'px,'+((mePos[1]-cam.y)*cam.z+H/2-PAD()/2).toFixed(1)+'px)'}
 function lim(){cam.z=Math.max(self.minZ*.92,Math.min(5,cam.z));cam.x=Math.max(170,Math.min(950,cam.x));cam.y=Math.max(230,Math.min(860,cam.y))}
 self.size=function(){var r=el.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;self.minZ=Math.min(W/800,(H-PAD())/680);draw()};
 function anim(ms,f,done){cancelAnimationFrame(raf);if(CALM)ms=Math.min(ms,60);var t0=performance.now();(function go(now){var n=Math.min(1,Math.max(0,(now-t0)/ms));f(n);draw();if(n<1)raf=requestAnimationFrame(go);else done&&done()})(t0)}
 var ez=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
 self.fly=function(x,y,z,ms,cb){var a={x:cam.x,y:cam.y,z:cam.z};anim(ms||700,function(t){t=ez(t);cam.x=a.x+(x-a.x)*t;cam.y=a.y+(y-a.y)*t;cam.z=a.z*Math.pow(z/a.z,t)},cb)};
 self.whole=function(ms){self.fly(559,541,self.minZ,ms||700)};
 self.focus=function(id,ms){var p=M.city[id];self.fly(p[0],p[1]-12,Math.max(self.minZ*2.9,1.35),ms)};
 self.jump=function(id,z){var p=id?M.city[id]:[559,541];cam.x=p[0];cam.y=p[1];cam.z=z||self.minZ;draw()};
 self.put=function(id,ride){mePos=M.city[id].slice();me.querySelector('.mdin').innerHTML='<div class="mds">'+DEONGI()+'</div>'+(ride?'<img class="ride r-'+ride+'" src="art/x-'+ride+'.webp" alt="">':'');me.classList.toggle('riding',!!ride);me.classList.remove('flip');draw()};
 self.mark=function(st){C.forEach(function(c){var b=pins[c.id];b.classList.toggle('done',!!st.stamps[c.id]);b.classList.toggle('next',st.next===c.id);b.classList.toggle('sel',st.sel===c.id);b.classList.toggle('here',st.loc===c.id);svg.querySelector('[data-i="'+c.id+'"]').classList.toggle('sel',st.sel===c.id)});
  var s0='',s1='',prev='home';ORDER.filter(function(id){return st.stamps[id]}).sort(function(a,b){return st.stamps[a]-st.stamps[b]}).forEach(function(id){s1+=dstr(arc(M.city[prev],M.city[id],.14));prev=id});if(st.loc&&st.sel&&st.loc!==st.sel)s0=dstr(arc(M.city[st.loc],M.city[st.sel],.14));
  svg.querySelector('.rt0').setAttribute('d',s0||'M0 0');svg.querySelector('.rt1').setAttribute('d',s1||'M0 0');svg.querySelector('.rtn').setAttribute('d','M0 0')};
 // 여행 장면: 출발지로 다가감 → 길을 그리며 따라감 → 도착지로 내려앉음
 self.travel=function(a,b,ride,tick,done){var pa=M.city[a],pb=M.city[b],L=Math.hypot(pb[0]-pa[0],pb[1]-pa[1]),c=arc(pa,pb,ride==='plane'?.24:.1),R=svg.querySelector('.rtn');
  self.put(a,ride);me.classList.toggle('flip',pb[0]<pa[0]);
  var z0=Math.max(self.minZ*3.4,1.9),zm=Math.max(self.minZ*1.15,Math.min(z0,Math.min(W/(Math.abs(pb[0]-pa[0])+150),H/(Math.abs(pb[1]-pa[1])+240)))),ms=3000+Math.min(2800,L*7);
  self.fly(pa[0],pa[1],z0,900,function(){anim(ms,function(t){var e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,p=q(c,e),k=Math.sin(Math.PI*t);mePos=p;cam.x=p[0];cam.y=p[1];cam.z=z0*Math.pow(zm/z0,Math.min(1,k*1.35));
    R.setAttribute('d',dstr([pa,[pa[0]+(c[1][0]-pa[0])*e,pa[1]+(c[1][1]-pa[1])*e],p]));tick&&tick(e)},function(){self.put(b);me.classList.add('land');done&&done()})})};
 self.finish=function(){cancelAnimationFrame(raf)};
 if(!opt.still){var ps=new Map(),d0=0,start=null;
  el.addEventListener('pointerdown',function(e){ps.set(e.pointerId,[e.clientX,e.clientY]);start=[e.clientX,e.clientY];self.moved=false;d0=0;cancelAnimationFrame(raf)});
  el.addEventListener('pointermove',function(e){if(!ps.has(e.pointerId))return;var o=ps.get(e.pointerId),n=[e.clientX,e.clientY];ps.set(e.pointerId,n);
   if(Math.hypot(n[0]-start[0],n[1]-start[1])>7&&!self.moved){self.moved=true;try{el.setPointerCapture(e.pointerId)}catch(x){}}
   if(ps.size===1&&self.moved){cam.x-=(n[0]-o[0])/cam.z;cam.y-=(n[1]-o[1])/cam.z}
   else if(ps.size===2){var v=[...ps.values()],d=Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1]);if(d0)cam.z*=d/d0;d0=d}lim();draw()});
  ['pointerup','pointercancel','pointerleave'].forEach(function(n){el.addEventListener(n,function(e){ps.delete(e.pointerId);d0=0})});
  el.addEventListener('wheel',function(e){e.preventDefault();cam.z*=Math.exp(-e.deltaY*.0016);lim();draw()},{passive:false});
  self.zoom=function(k){self.fly(cam.x,cam.y,Math.max(self.minZ,Math.min(5,cam.z*k)),260)}}
 new ResizeObserver(function(){self.size()}).observe(el);self.size();return self};
})();
