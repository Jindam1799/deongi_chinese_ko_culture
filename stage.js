/* © 2026 JINDAM LANGUAGE LAB (WONJU) · 이야기 무대: 배경 그림 위에서 덩이·사람·소품이 움직이고 카메라가 당겨짐
 * 좌표는 그림 그대로 x 275~725, y 0~900. 발밑이 기준점. data/story.js 의 장면 함수가 이 도구를 씀 */
(function(){
var CALM=matchMedia('(prefers-reduced-motion:reduce)').matches,OX=275,AW=450,AH=900;
window.STAGE=function(root,place,npc){
 root.innerHTML='<div class="cam"><img class="sbg" src="art/s-'+place+'.webp" alt=""><div class="slay"></div><div class="fx"></div></div><div class="tint"></div>';
 if((window.FRONTS||[]).indexOf(place)>=0)root.querySelector('.slay').innerHTML='<img class="sfg" src="art/f-'+place+'.webp" alt="">';
 var cam=root.querySelector('.cam'),lay=root.querySelector('.slay'),fx=root.querySelector('.fx'),tint=root.querySelector('.tint'),O={},U=1,W=1,H=1,C={x:500,y:450,z:1},pend=[],self={dead:false},beat=0,moved=false;
 function px(o){return'translate('+((o.x+(o.nx||0)-OX)*U).toFixed(1)+'px,'+((o.y+(o.ny||0))*U).toFixed(1)+'px) rotate('+(o.r||0)+'deg) scale('+(o.f?-1:1)*(o.s||1)*(o.g||1)*(o.ns||1)+','+(o.s||1)*(o.g||1)*(o.ns||1)+')'}
 function put(o,ms,ez){var e=o.e;e.style.transition=ms&&!CALM?'transform '+ms+'ms '+(ez||'cubic-bezier(.4,0,.4,1)')+',opacity '+Math.min(ms,500)+'ms':'none';e.style.transform=px(o);e.style.opacity=o.o==null?1:o.o;if(o.z!=null)e.style.zIndex=o.z}
 /* 카메라: 대본이 바라는 자리(C)에서 시작해, 꼭 보여야 하는 것(눈앞 소품·덩이·사람)이 위 단추와 말상자를 피해 다 들어오도록 자리와 크기를 고침.
  * 그래도 모자라면 소품을 조금 옮기거나 줄임. 화면 크기나 말상자 높이가 달라도 잘리지 않음 */
 var V={x:275,y:0,w:450,h:900,t:0,b:0},want=0;
 function box(o){var k=(o.s||1)*(o.g||1),l=o.b[0]*k,w=o.b[2]*k,a=o.f?-l-w:l;return[o.x+a,o.y+o.b[1]*k,o.x+a+w,o.y+(o.b[1]+o.b[3])*k]}
 function solve(m,x,y,z){var A=W/U,B=H/U,bub=root.parentNode.querySelector('.gbub'),st=58/U,sb=(bub?H-bub.offsetTop+20:20)/U,p=12,l=1e9,t=1e9,r=-1e9,b=-1e9;m.forEach(function(q){l=Math.min(l,q[0]);t=Math.min(t,q[1]);r=Math.max(r,q[2]);b=Math.max(b,q[3])});
  z=Math.max(1,z*Math.min(1,B/840));if(m.length)z=Math.max(1,Math.min(z,A/(r-l+2*p),(B-st-sb)/(b-t+p)));
  var w=A/z,h=B/z,vx=x-w/2,vy=z<=1.001?690-.74*h:y-.4*h;st/=z;sb/=z;
  if(m.length){vx=Math.max(Math.min(vx,l-p),r+p-w);vy=Math.max(Math.min(vy,t-st-p/2),b+sb-h)}
  vx=Math.max(OX,Math.min(OX+AW-w,vx));vy=Math.max(0,Math.min(AH-h,vy));return{x:vx,y:vy,w:w,h:h,z:z,t:st,b:sb}}
 function camput(ms){var must=[],pr=[],who=[],k,o;for(k in O){o=O[k];if(o.o===0||o.o<.2||k[0]==='_')continue;if(k==='d'||k==='p'){if(o.x>285&&o.x<715)who.push(o)}else if(o.z>=900||o.m)pr.push(o)}
  must=pr.map(box);var x=C.x,y=C.y,z=C.z;
  if(C.auto){must=must.concat(who.map(box));z=1.3;y=560;if(must.length)x=(Math.min.apply(0,must.map(function(q){return q[0]}))+Math.max.apply(0,must.map(function(q){return q[2]})))/2;V=solve(must,x,y,z)}
  else{V=solve(must,x,y,z);
   // 풍경을 보는 장면: 인물이 끝에 걸려 잘리면 마저 들어오게
   who.forEach(function(o){var q=box(o),a=(q[2]-q[0])*(q[3]-q[1]),f=Math.max(0,Math.min(q[2],V.x+V.w)-Math.max(q[0],V.x)),i=f*Math.max(0,Math.min(q[3],V.y+V.h-V.b)-Math.max(q[1],V.y)),j=f*Math.max(0,Math.min(q[3],V.y+V.h)-Math.max(q[1],V.y));if(j>a*.1&&i<a*.985){must.push(q);V=solve(must,x,y,z)}})}
  pr.forEach(function(o){var q=box(o),w=q[2]-q[0],h=q[3]-q[1],sw=V.w-16,sh=V.h-V.t-V.b,n=Math.min(1,sw/w,sh/h),cx=(q[0]+q[2])/2,cy=(q[1]+q[3])/2,nw=w*n/2,nh=h*n/2,tx=Math.max(V.x+8+nw,Math.min(V.x+V.w-8-nw,cx)),ty=Math.max(V.y+V.t+nh,Math.min(V.y+V.h-V.b-nh,cy)),nx=tx-(o.x+(cx-o.x)*n),ny=ty-(o.y+(cy-o.y)*n);
   if(Math.abs(nx-(o.nx||0))>.5||Math.abs(ny-(o.ny||0))>.5||Math.abs(n-(o.ns||1))>.01){o.nx=nx;o.ny=ny;o.ns=n;put(o,Math.max(ms||0,o.ms||0))}});
  // 발밑이 말상자에 가리면 바닥에서 조금 뒤로 물러섬
  who.forEach(function(o){var q=box(o),d=q[3]-(V.y+V.h-V.b),n=d>0&&d<(q[3]-q[1])*.92&&d<90&&q[2]>V.x&&q[0]<V.x+V.w?-d-3:0;if(Math.abs(n-(o.ny||0))>.5){o.ny=n;put(o,Math.max(ms||0,o.ms||0),o.wk?'linear':0)}});
  cam.style.transition=ms&&!CALM?'transform '+ms+'ms cubic-bezier(.45,0,.25,1)':'none';cam.style.transform='translate('+(-(V.x-OX)*U*V.z).toFixed(1)+'px,'+(-V.y*U*V.z).toFixed(1)+'px) scale('+V.z.toFixed(4)+')'}
 function aim(ms){want=ms;if(aim.on)return;aim.on=1;Promise.resolve().then(function(){aim.on=0;if(!self.dead)camput(want)})}
 function size(){var r=root.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;var w=Math.max(W,H/2);U=w/AW;cam.style.width=w+'px';cam.style.height=w*2+'px';for(var k in O){fit(O[k]);if(O[k].go)O[k].go();else put(O[k])}camput()}
 function fit(o){var b=o.b;o.i.style.width=b[2]*U+'px';o.i.style.height=b[3]*U+'px';o.i.style.left=b[0]*U+'px';o.i.style.top=b[1]*U+'px'}
 function mk(k,html,b,x,y,s,o){if(O[k])self.del(k);var e=document.createElement('div');e.className='act';e.dataset.k=k;e.innerHTML='<div class="actin">'+html+'</div>';lay.appendChild(e);O[k]=Object.assign({e:e,i:e.firstChild,b:b,x:x,y:y,s:s||1,z:Math.round(y)},o||{});fit(O[k]);put(O[k]);return O[k]}
 function img(n){var m=window.SPBOX[n][4];return m?'<i class="spr" style="--n:'+m+';--t:'+({dove:3.6,panda:.9,scoot:.24}[n]||.62)+'s;--w:-'+(Math.random()*3).toFixed(1)+'s"><img src="art/x-'+n+'.webp" alt=""></i>':'<img src="art/x-'+n+'.webp" alt="">'}
 // 소품 놓기 · 옮기기 · 없애기 · 흔들기
 self.add=function(k,n,x,y,s,o){return mk(k,img(n),window.SPBOX[n],x,y,s,o)};
 self.to=function(k,t,ms,ez){var o=O[k];if(!o)return self;Object.assign(o,t);o.ms=ms==null?700:ms;o.wk=ez==='linear';put(o,o.ms,ez);aim(Math.max(500,Math.min(1200,o.ms)));return self};
 self.del=function(k){if(O[k]){O[k].e.remove();delete O[k];aim(700)}};
 self.anim=function(k,c,ms){var o=O[k];if(!o)return self;o.i.className='actin';void o.i.offsetWidth;if(c)o.i.classList.add(c);if(ms)self.after(ms,function(){if(O[k]===o)o.i.className='actin'});return self};
 self.walk=function(k,x,y,ms){self.anim(k,'a-walk',ms);return self.to(k,{x:x,y:y==null?O[k].y:y,z:Math.round(y==null?O[k].y:y)},ms,'linear')};
 self.after=function(ms,f){var q={f:f};q.t=setTimeout(function(){pend.splice(pend.indexOf(q),1);if(!self.dead)f(self)},CALM?Math.min(ms,30):ms);pend.push(q);return self};
 // 다음 말로 넘어가면 남은 움직임을 바로 끝냄
 self.flush=function(){while(pend.length){var q=pend.shift();clearTimeout(q.t);q.f(self)}};
 self.cam=function(x,y,z,ms){moved=true;C={x:x,y:y,z:z||1};if(ms===0){camput(0);void cam.offsetWidth}else aim(ms==null?1400:ms);return self};
 // 첫 장면은 전체를, 그다음부터는 인물이 크게 보이게 당겨 잡음
 self.wide=function(ms){if(beat>0){moved=true;C={x:500,y:560,z:1.3,auto:true};aim(ms||1300);return self}return self.cam(500,450,1,ms)};
 self.beat=function(i,f){beat=i;moved=false;if(f)f(self);if(i>0&&!moved&&(C.z<=1.001||C.auto))C={x:500,y:560,z:1.3,auto:true};aim(moved?want:1000);return self};
 // 만화 효과 글자
 self.pop=function(t,x,y){var s=document.createElement('div');s.className='boom';s.style.fontSize=(30*U/Math.max(1,C.z*.8)).toFixed(1)+'px';setTimeout(function(){var g=100/Math.max(1,C.z*.8);x=Math.max(V.x+g,Math.min(V.x+V.w-g,x));y=Math.max(V.y+V.t+g*.6,Math.min(V.y+V.h-V.b-g*.6,y));s.style.left=((x-OX)/AW*100)+'%';s.style.top=(y/AH*100)+'%'},0);s.innerHTML='<svg viewBox="-60 -40 120 80" aria-hidden="true"><path d="M0-38L10-24L27-34L29-18L52-20L41-5L58 6L38 11L42 29L22 21L12 37L0 24L-13 37L-20 21L-42 28L-37 11L-58 5L-41-6L-52-21L-29-18L-26-34L-10-24Z"/></svg><b>'+t+'</b>';cam.appendChild(s);setTimeout(function(){s.remove()},1500);return self};
 // 머리 위 표시: ! ? … ♪ ♥ 땀
 self.emo=function(k,t){var o=O[k];if(!o)return self;var s=document.createElement('span');s.className='emo e'+({'!':1,'?':2,'…':3,'♪':4,'♥':5,'땀':6}[t]||1);s.textContent=t==='땀'?'':t;o.i.appendChild(s);setTimeout(function(){s.remove()},1700);return self};
 self.fx=function(n,on){var c=fx.querySelector('.f-'+n);if(on===false){if(c)c.remove();return self}if(c)return self;c=document.createElement('div');c.className='f-'+n;var h='',i,N={rain:46,snow:44,spark:18,petal:16,leaf:12,light:14,burst:28}[n]||0;for(i=0;i<N;i++)h+='<i style="--i:'+i+';left:'+((i*61.803+n.length*7)%100).toFixed(1)+'%;top:'+(((i*i*13.7)+i*29.3)%100).toFixed(1)+'%;animation-delay:-'+((i*.73)%6).toFixed(2)+'s;--v:'+((i*29)%100/100).toFixed(2)+'"></i>';c.innerHTML=h;fx.appendChild(c);return self};
 self.steam=function(k,x,y,s){var c=document.createElement('div');c.className='f-steam';c.style.cssText='left:'+((x-OX)/AW*100)+'%;top:'+(y/AH*100)+'%;font-size:'+(s||1)*U*10+'px';c.innerHTML='<i></i><i></i><i></i>';fx.appendChild(c);return self};
 self.tint=function(c,o,ms){tint.style.transition='opacity '+(ms||900)+'ms,background-color '+(ms||900)+'ms';tint.style.background=c;tint.style.opacity=o;return self};
 self.flash=function(){var f=document.createElement('div');f.className='flash';root.appendChild(f);setTimeout(function(){f.remove()},600);window.FX&&FX('tap');return self};
 self.sfx=function(n){window.FX&&FX(n);return self};
 self.has=function(k){return!!O[k]};
 self.end=function(){self.dead=true;amb.forEach(clearTimeout);pend.forEach(function(q){clearTimeout(q.t)});pend=[];ro.disconnect()};
 mk('d',DEONGI(),[-28,-58,56,61.500],210,705,1,{g:1.22});mk('p','<img src="art/p-'+npc+'.webp" alt="">',[-48,-128,96,134],760,712,.92,{g:1.18,o:0,f:1});
 // 배경 이웃: 제자리에서 움직이거나 끝에서 끝까지 되풀이해 지나감
 var amb=[];((window.AMBIENT||{})[place]||[]).forEach(function(a,i){var q=a[4]||{},k='_'+i,o=mk(k,img(a[0]),window.SPBOX[a[0]],a[1],a[2],a[3],{f:q.f}),n=amb.push(0)-1;if(!q.to)return;if(CALM){o.x=(a[1]+q.to)/2;put(o);return}
  o.go=function(){clearTimeout(amb[n]);if(self.dead)return;o.x=a[1];put(o);void o.e.offsetWidth;o.x=q.to;put(o,q.ms,'linear');amb[n]=setTimeout(o.go,q.ms+q.w)};o.go()});
 var ro=new ResizeObserver(size);ro.observe(root);size();return self};
})();
