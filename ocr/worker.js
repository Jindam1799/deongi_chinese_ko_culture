/* 사진 속 중국어 읽기. 휴대폰 안에서만 돌고 사진은 어디로도 보내지 않음.
   글자 자리 찾기(det) → 한 줄씩 잘라 읽기(rec). 모델은 PaddleOCR PP-OCRv4 (Apache-2.0), 실행기는 ONNX Runtime Web (MIT). 출처와 사용 조건은 README.txt */
importScripts('ort.wasm.min.js','fflate.js');
ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=self.location.href.replace(/[^/]*$/,'');
var det,rec,keys,ready;
// 한 번 받은 파일은 휴대폰에 남겨 두고 다시 씀. 내려받는 만큼 알려 줌
var BOX='cnOcr1';
function kept(u){return Promise.resolve().then(function(){return caches.open(BOX)}).then(function(c){return c.match(u)}).then(function(r){return r?r.arrayBuffer():null}).catch(function(){return null})}
function keep(u,b){return Promise.resolve().then(function(){return caches.open(BOX)}).then(function(c){return c.put(u,new Response(b))}).catch(function(){})}
function get(u,tick){return kept(u).then(function(b){if(b&&b.byteLength){tick(b.byteLength);return new Uint8Array(b)}
 return fetch(u).then(function(r){if(!r.ok)throw Error(u+' '+r.status);if(!r.body||!r.body.getReader)return r.arrayBuffer().then(function(b){tick(b.byteLength);return new Uint8Array(b)});
  var R=r.body.getReader(),P=[],n=0;return(function go(){return R.read().then(function(x){if(x.done){var o=new Uint8Array(n),k=0;P.forEach(function(p){o.set(p,k);k+=p.length});return o}P.push(x.value);n+=x.value.length;tick(x.value.length);return go()})})()}).then(function(o){return keep(u,o).then(function(){return o})})})}
function load(){if(ready)return ready;var all=11699358,n=0,tick=function(k){n+=k;postMessage({t:'load',p:Math.min(.99,n/all)})};
 return ready=Promise.all([get('det.onnx',tick),get('rec.onnx',tick),get('keys.txt',tick),get('ort.bin',tick)]).then(function(a){keys=[''].concat(new TextDecoder().decode(a[2]).replace(/\r/g,'').split('\n').filter(function(x){return x!==''}),[' ']);
  var w=a[3];if(w[0]===0x1f&&w[1]===0x8b)w=fflate.gunzipSync(w);ort.env.wasm.wasmBinary=w.buffer.slice(w.byteOffset,w.byteOffset+w.byteLength);var o={executionProviders:['wasm'],graphOptimizationLevel:'all'};
  return ort.InferenceSession.create(a[0],o).then(function(s){det=s;return ort.InferenceSession.create(a[1],o)}).then(function(s){rec=s})}).catch(function(e){ready=null;throw e})}
// 사진에서 (x,y) 값을 부드럽게 읽음
function smp(d,w,h,x,y,o,k){x=x<0?0:x>w-1?w-1:x;y=y<0?0:y>h-1?h-1:y;var a=x|0,b=y|0,c=a<w-1?a+1:a,e=b<h-1?b+1:b,u=x-a,v=y-b,i=(b*w+a)*4,j=(b*w+c)*4,l=(e*w+a)*4,m=(e*w+c)*4;for(var q=0;q<3;q++)o[k+q]=(d[i+q]*(1-u)+d[j+q]*u)*(1-v)+(d[l+q]*(1-u)+d[m+q]*u)*v}
function hull(P){P.sort(function(a,b){return a[0]-b[0]||a[1]-b[1]});function half(Q){var H=[];Q.forEach(function(p){while(H.length>1){var a=H[H.length-2],b=H[H.length-1];if((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])<=0)H.pop();else break}H.push(p)});H.pop();return H}return half(P).concat(half(P.slice().reverse()))}
// 가장 작은 네모: 가운데, 방향, 너비, 높이
function rect(P){var H=hull(P),B=null;if(H.length<3)return null;for(var i=0;i<H.length;i++){var a=H[i],b=H[(i+1)%H.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<1e-6)continue;var ux=(b[0]-a[0])/l,uy=(b[1]-a[1])/l,x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;H.forEach(function(p){var s=p[0]*ux+p[1]*uy,t=-p[0]*uy+p[1]*ux;x0=Math.min(x0,s);x1=Math.max(x1,s);y0=Math.min(y0,t);y1=Math.max(y1,t)});var A=(x1-x0)*(y1-y0);if(!B||A<B.A)B={A:A,ux:ux,uy:uy,w:x1-x0,h:y1-y0,s:(x0+x1)/2,t:(y0+y1)/2}}
 if(!B)return null;var c={x:B.s*B.ux-B.t*B.uy,y:B.s*B.uy+B.t*B.ux,w:B.w,h:B.h,a:Math.atan2(B.uy,B.ux)};while(c.a>Math.PI/4){c.a-=Math.PI/2;var z=c.w;c.w=c.h;c.h=z}while(c.a<=-Math.PI/4){c.a+=Math.PI/2;z=c.w;c.w=c.h;c.h=z}return c}
function find(d,w,h,side){var r=Math.min(1,side/Math.max(w,h)),W=Math.max(32,Math.round(w*r/32)*32),H=Math.max(32,Math.round(h*r/32)*32),f=new Float32Array(3*W*H),c=[0,0,0],n=W*H,M=[.485,.456,.406],D=[.229,.224,.225];
 for(var y=0;y<H;y++)for(var x=0;x<W;x++){var X=(x+.5)*w/W-.5,Y=(y+.5)*h/H-.5;smp(d,w,h,X,Y,c,0);var i=y*W+x;for(var q=0;q<3;q++)f[q*n+i]=(c[2-q]/255-M[q])/D[q]}
 var inp={};inp[det.inputNames[0]]=new ort.Tensor('float32',f,[1,3,H,W]);
 return det.run(inp).then(function(o){var m=o[det.outputNames[0]].data,V=new Uint8Array(n),B=[],st=[];
  for(var i=0;i<n;i++){if(V[i]||m[i]<=.3)continue;var S=0,N=0,P=[];st.length=0;st.push(i);V[i]=1;while(st.length){var k=st.pop(),x=k%W,y=k/W|0;S+=m[k];N++;var e=0;for(var j=0;j<4;j++){var a=x+(j===0)-(j===1),b=y+(j===2)-(j===3);if(a<0||b<0||a>=W||b>=H){e=1;continue}var l=b*W+a;if(m[l]>.3){if(!V[l]){V[l]=1;st.push(l)}}else e=1}if(e)P.push([x+.5,y+.5])}
   if(N<12||S/N<.5)continue;var R=rect(P);if(!R||Math.min(R.w,R.h)<3)continue;var g=R.w*R.h*1.6/(2*(R.w+R.h));R.w+=2*g;R.h+=2*g;R.s=S/N;
   var sx=w/W,sy=h/H;B.push({x:R.x*sx,y:R.y*sy,w:R.w*sx,h:R.h*sy,a:R.a,s:R.s})}
  return B.sort(function(a,b){return b.w*b.h-a.w*a.h}).slice(0,24)})}
// 한 줄 읽기. 세로 간판은 눕혀서 읽고, 글자마다 얼마나 확실한지도 돌려줌
function read(d,w,h,b,up){var L=b.w,T=b.h,v=T>=L*1.5;if(v){L=b.h;T=b.w}var H=48,W=Math.max(48,Math.min(640,Math.ceil(H*L/T/8)*8)),f=new Float32Array(3*W*H),c=[0,0,0],n=W*H,C=Math.cos(b.a),S=Math.sin(b.a);
 for(var y=0;y<H;y++)for(var x=0;x<W;x++){var p=((x+.5)/W-.5)*L,q=((y+.5)/H-.5)*T,t;if(v){t=p;p=-q;q=t}smp(d,w,h,b.x+p*C-q*S,b.y+p*S+q*C,c,0);var i=y*W+x;for(var k=0;k<3;k++)f[k*n+i]=c[2-k]/127.5-1}
 var inp={};inp[rec.inputNames[0]]=new ort.Tensor('float32',f,[1,3,H,W]);
 return rec.run(inp).then(function(o){var t=o[rec.outputNames[0]],N=t.dims[1],K=t.dims[2],m=t.data,s='',pr=[],last=0;for(var i=0;i<N;i++){var b=0,bv=-1;for(var k=0;k<K;k++)if(m[i*K+k]>bv){bv=m[i*K+k];b=k}if(b&&b!==last){s+=keys[b]||'';pr.push(bv)}last=b}return{t:s,p:pr.length?pr.reduce(function(a,b){return a+b})/pr.length:0,c:pr}})}
onmessage=function(e){var q=e.data;if(q.t==='load'){load().then(function(){postMessage({t:'ready'})},function(x){postMessage({t:'fail',e:String(x)})});return}
 load().then(function(){return find(q.d,q.w,q.h,q.side||960)}).then(function(B){var R=[];return B.reduce(function(p,b){return p.then(function(){return read(q.d,q.w,q.h,b)}).then(function(r){if(r.t&&r.p>.5)R.push({t:r.t,p:r.p,c:r.c,b:b})})},Promise.resolve()).then(function(){postMessage({t:'read',id:q.id,r:R})})}).catch(function(x){postMessage({t:'fail',id:q.id,e:String(x)})})};
