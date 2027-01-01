/* 사진 속 간판 찾기: 사진을 줄여 ocr/worker.js 에 맡기고, 읽은 글자를 간판 목록과 견줌. 사진은 이 휴대폰 밖으로 나가지 않음 */
(function(){
'use strict';
var W=null,wait={},n=0,prog=null,rdy=null,idle=0,ALL=[];
SIGNS.forEach(function(G,k){G[2].forEach(function(s,i){ALL.push([s[0],k,i])})});
Object.keys(window.SIGNX||{}).forEach(function(z){var t=ALL.find(function(a){return a[0]===SIGNX[z]});if(t)ALL.push([z,t[1],t[2]])});
ALL.sort(function(a,b){return b[0].length-a[0].length});
function stop(){if(W)W.terminate();W=null;rdy=null;Object.keys(wait).forEach(function(k){wait[k][1]('stop')});wait={}}
function load(cb){prog=cb||null;clearTimeout(idle);if(rdy)return rdy;
 return rdy=new Promise(function(ok,no){try{W=new Worker('ocr/worker.js')}catch(e){rdy=null;no(e);return}
  W.onerror=function(e){no(e);stop()};
  W.onmessage=function(e){var m=e.data;if(m.t==='load'&&prog)prog(m.p);if(m.t==='ready')ok();if(m.t==='fail'){if(m.id){wait[m.id]&&wait[m.id][1](m.e);delete wait[m.id]}else{no(m.e);stop()}}if(m.t==='read'&&wait[m.id]){wait[m.id][0](m.r);delete wait[m.id]}};
  W.postMessage({t:'load'})})}
function open(file){return new Promise(function(ok,no){var u=URL.createObjectURL(file),i=new Image();i.onload=function(){var r=Math.min(1,1600/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(i.naturalWidth*r));c.height=Math.max(1,Math.round(i.naturalHeight*r));var x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c)};i.onerror=function(){URL.revokeObjectURL(u);no('img')};i.src=u})}
function ask(c,side){var d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;return new Promise(function(ok,no){var id=++n;wait[id]=[ok,no];W.postMessage({t:'read',id:id,w:c.width,h:c.height,d:d,side:side},[d.buffer])})}
// 한자만 남기고 글자마다 얼마나 확실한지 함께 둠
function only(r){var z='',c=[];Array.from(r.t).forEach(function(k,i){if(/[\u4e00-\u9fff]/.test(k)){z+=k;c.push(r.c[i]==null?r.p:r.c[i])}});return{z:z,c:c,b:r.b,raw:r.t}}
function avg(a){return a.reduce(function(x,y){return x+y},0)/(a.length||1)}
function exact(l){var out=[],z=l.z;ALL.forEach(function(a){var w=a[0],i;if(w.length<2){if(z===w&&l.c[0]>.8)out.push({a:a,sure:1,b:l.b});return}
  while((i=z.indexOf(w))>=0){if(avg(l.c.slice(i,i+w.length))>.55&&!(w==='出口'&&z[i-1]==='进'))out.push({a:a,sure:1,b:l.b});z=z.slice(0,i)+Array(w.length+1).join('·')+z.slice(i+w.length)}});
 if(!out.length&&/[0-9一二三四五六七八九]折/.test(l.raw))out.push({a:ALL.find(function(a){return a[0]==='打折'}),sure:1,b:l.b});return out}
// 한 글자만 흐릿하게 읽혔으면 '같아요'로 알려 줌. 또렷하게 다른 글자면 다른 간판
function near(l){var B=null;ALL.forEach(function(a){var w=a[0];if(w.length<3)return;for(var i=0;i+w.length<=l.z.length;i++){var d=0,low=0;for(var j=0;j<w.length;j++)if(l.z[i+j]!==w[j]){d++;low=l.c[i+j]}if(d===1&&low<.8&&(!B||low<B.low))B={a:a,sure:0,b:l.b,low:low}}});return B?[B]:[]}
function match(R){var L=R.map(only).filter(function(l){return l.z}),F=[],used=[];
 L.forEach(function(l,i){var m=exact(l);if(m.length){used[i]=1;F=F.concat(m)}});
 // 두 줄로 쓴 간판(禁止 / 吸烟)은 이어서 봄
 L.forEach(function(a,i){L.forEach(function(b,j){if(i===j||used[i]||used[j])return;var h=Math.max(a.b.h,b.b.h),dy=b.b.y-a.b.y;if(dy<h*.4||dy>h*2.4||Math.abs(a.b.x-b.b.x)>Math.max(a.b.w,b.b.w)*.6)return;
  var m=exact({z:a.z+b.z,c:a.c.concat(b.c),raw:'',b:{x:(a.b.x+b.b.x)/2,y:(a.b.y+b.b.y)/2,w:Math.max(a.b.w,b.b.w),h:dy+h,a:a.b.a}});if(m.length){used[i]=used[j]=1;F=F.concat(m)}})});
 if(!F.length)L.forEach(function(l){F=F.concat(near(l))});
 var seen={};return F.filter(function(f){var k=f.a[1]+'-'+f.a[2];if(seen[k])return false;return seen[k]=1}).sort(function(a,b){return b.sure-a.sure||b.b.w*b.b.h-a.b.w*a.b.h}).slice(0,6).map(function(f){return{k:f.a[1],i:f.a[2],z:f.a[0],sure:f.sure,b:f.b}})}
function find(file,cb){return open(file).then(function(c){return load(cb).then(function(){if(prog)prog(1);return ask(c,960)}).then(function(R){var F=match(R);if(F.length||Math.max(c.width,c.height)<1100)return{c:c,R:R,F:F};return ask(c,1536).then(function(R2){var F2=match(R2);return{c:c,R:R2.length>=R.length?R2:R,F:F2}})}).then(function(o){idle=setTimeout(stop,12e4);o.L=o.R.map(only).filter(function(l){return l.z&&avg(l.c)>.7}).map(function(l){return l.z}).filter(function(z,i,a){return a.indexOf(z)===i}).slice(0,4);return o})})}
function has(){return Promise.resolve().then(function(){return caches.open('cnOcr1')}).then(function(c){return c.keys()}).then(function(k){return k.length>=4}).catch(function(){return false})}
window.PHOTO={load:load,find:find,match:match,has:has,stop:stop};
})();
