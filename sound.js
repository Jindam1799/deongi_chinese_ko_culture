/* © 2026 JINDAM LANGUAGE LAB (WONJU) · 중국어 소리
 * 차례: ① audio/own (이 앱에 새로 채운 음성) ② 덩이 중국어 앱·공용 음성(data/voice.js 에 적힌 문장) ③ 기기 목소리
 * 덩이·낱말은 xiaoxiao, 여자와 왕 할머니는 xiaoyi, 남자는 yunxi */
(function(){
var CFG=window.CULTURE_CONFIG,IX={},cache=new Map(),AU=new Audio(),token=0,url='';AU.preload='auto';
function bucket(t){var x=2166136261;for(var i=0;i<t.length;i++)x=Math.imul(x^t.charCodeAt(i),16777619)>>>0;return((x^(x>>>8)^(x>>>16)^(x>>>24))&255).toString(16).padStart(2,'0')}
function no(t){var k=t.replace(/[^0-9A-Za-z\u3400-\u9fff]/g,'')+(/[?？]\s*$/.test(t)?'?':''),a=0xdeadbeef,b=0x41c6ce57,i,c;for(i=0;i<k.length;i++){c=k.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);return(a>>>0).toString(16).padStart(8,'0')+(b&255).toString(16).padStart(2,'0')}
function json(u){if(!IX[u]){IX[u]=fetch(u).then(function(r){if(!r.ok)throw 0;return r.json()});IX[u].catch(function(){})}return IX[u]}
function cut(u,o,n){return fetch(u,{headers:{Range:'bytes='+o+'-'+(o+n-1)}}).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer().then(function(b){if(r.status!==206)b=b.slice(o,o+n);if(b.byteLength!==n)throw 0;return new Blob([b],{type:'audio/mpeg'})})})}
function pack(base,v,t){var p=base+'/'+v+'/'+bucket(t);return json(p+'.json').then(function(j){if(!Object.prototype.hasOwnProperty.call(j,t))throw 0;return cut(p+'.bin',j[t][0],j[t][1])})}
function shared(v,t){var S=CFG.voiceShared;return json(S+'/'+v+'/index.json').then(function(j){if(!j.map){j.map={};var i=0;j.packs.forEach(function(n,q){for(var k=0,at=0;k<n;k++,i++){var l=parseInt(j.lens.substr(i*4,4),36);j.map[j.ids.substr(i*10,10)]=[q,at,l];at+=l}})}var w=j.map[no(t)];if(!w)throw 0;return cut(S+'/'+v+'/'+w[0]+'.bin',w[1],w[2])})}
function own(v,t){return json('audio/own/index.json').then(function(){return pack('audio/own',v,t)})}
function find(v,t){var k=v+t;if(!cache.has(k)){var w=window.VOICED[t],q=own(v,t).catch(function(){if(!w||CFG.offline)throw 0;return w==='s'?shared(v,t):pack(CFG.voiceApp+'/'+w,v,t)});cache.set(k,q);q.catch(function(){cache.delete(k)})}return cache.get(k)}
var voices=[];function load(){try{voices=speechSynthesis.getVoices().filter(function(v){return/^(zh|cmn)/i.test(v.lang)&&!/HK|TW|yue/i.test(v.lang)})}catch(e){}}load();try{speechSynthesis.onvoiceschanged=load}catch(e){}
function male(v){return/yunxi|yunyang|yunjian|kangkang|li-?mu|云/i.test(v.name)}
function device(t,vo,end){var npc=vo==='yunxi';try{var u=new SpeechSynthesisUtterance(t);u.lang='zh-CN';var m=voices.find(male),f=voices.find(function(v){return!male(v)&&v.localService})||voices.find(function(v){return!male(v)})||voices[0],v=npc?(m||f):f;if(v)u.voice=v;u.pitch=npc&&!(m&&v===m)?.72:vo==='xiaoyi'?.94:1.08;u.rate=(window.RATE||1)*.92;u.onend=u.onerror=end;window.__u=u;speechSynthesis.speak(u)}catch(e){end()}}
var cur=null;
function stop(){token++;AU.pause();try{if(speechSynthesis.speaking||speechSynthesis.pending)speechSynthesis.cancel()}catch(e){}if(cur)cur.classList.remove('on');cur=null;clearTimeout(dk);dk=setTimeout(function(){window.BGM&&BGM.duck(false)},450)}
var dk=0;
window.SAY=function(text,o){o=o||{};var t=String(text).replace(/^…+\s*|…+$/g,'').trim();stop();clearTimeout(dk);window.BGM&&BGM.duck(true);var me=token,v=o.npc||'xiaoxiao',done=false,played=false;if(o.btn){cur=o.btn;cur.classList.add('on')}
 return new Promise(function(ok){function end(){if(done)return;done=true;clearTimeout(cap);clearTimeout(late);if(me===token&&cur){cur.classList.remove('on');cur=null}if(me===token){clearTimeout(dk);dk=setTimeout(function(){window.BGM&&BGM.duck(false)},450)}ok(me===token)}
  function dev(){if(me!==token)return end();played=true;device(t,v,end)}
  var cap=setTimeout(end,2500+t.length*520/(window.RATE||1)),late=setTimeout(function(){if(!played)dev()},1500);
  find(v,t).then(function(b){clearTimeout(late);if(me!==token||played)return;played=true;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(b);AU.src=url;AU.playbackRate=window.RATE||1;AU.onended=end;AU.onerror=dev;AU.play().catch(dev)},function(){clearTimeout(late);if(!played)dev()})})};
SAY.stop=stop;
// 아이폰: 첫 터치에서 소리를 열어 둠
addEventListener('click',function(){try{var u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}ac();window.BGM&&BGM.open(A)},{once:true,capture:true});
var A=null;function ac(){try{A=A||new(window.AudioContext||window.webkitAudioContext)();if(A.state==='suspended')A.resume()}catch(e){}return A}
var FXS={ok:[[660,0,.12],[880,.1,.2]],no:[[330,0,.14],[277,.12,.2]],turn:[[1047,0,.16],[1568,.15,.42]],tap:[[520,0,.05]],go:[[440,0,.1],[554,.1,.1],[660,.2,.22]],stamp:[[140,0,.16],[784,.18,.14],[988,.3,.14],[1318,.42,.34]]};
window.FX=function(n){if(window.MUTE||!A)return;FXS[n].forEach(function(q){var o=A.createOscillator(),g=A.createGain(),t=A.currentTime+q[1];o.type=n==='no'?'sine':'triangle';o.frequency.value=q[0];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(n==='turn'?.2:.12,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+q[2]);o.connect(g).connect(A.destination);o.start(t);o.stop(t+q[2]+.03)})};
})();
