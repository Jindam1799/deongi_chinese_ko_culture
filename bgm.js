/* © 2026 JINDAM LANGUAGE LAB (WONJU) · 배경음악: 화면에 맞는 민요를 틀고, 말소리가 나오면 작아짐
 * 아이폰은 audio.volume 이 듣지 않아 WebAudio 로 크기를 조절함 */
(function(){
var hd=false,sp=false,AU=new Audio(),G=null,cur='',list=[],at=0,on=true,ready=false,low=false,scr=1,tm=0,pick='',err=0;AU.preload='none';
function vol(ms){var v=on?(low?.05:.2)*scr:0;if(G){var t=G.context.currentTime;G.gain.cancelScheduledValues(t);G.gain.setValueAtTime(G.gain.value,t);G.gain.linearRampToValueAtTime(v,t+(ms||350)/1000)}else try{AU.volume=v}catch(e){}}
function load(id){if(!id)return;if(cur===id&&!AU.ended){go();return}cur=id;AU.src=window.BGMDIR+id+'.mp3';if(G)G.gain.setValueAtTime(0,G.context.currentTime);go();window.onsong&&onsong(id)}
function go(){if(!ready||!on||document.hidden)return;var p=AU.play();vol(900);if(p&&p.catch)p.catch(function(){})}
function quiet(){var b=hd||sp;if(low===b)return;low=b;vol(b?160:700)}
window.BGMDIR=window.BGMDIR||'music/';
window.BGM={
 // 화면이 바뀔 때: 같은 노래면 끊지 않고 이어 감
 set:function(l,s){scr=s||1;if(pick){vol();go();return}l=[].concat(l);if(l.join()===list.join()&&cur){vol();go();return}list=l;at=0;if(l.indexOf(cur)>=0){at=l.indexOf(cur);vol();go();return}
  if(cur&&ready&&on&&!AU.paused){var v=low;if(G){var t=G.context.currentTime;G.gain.cancelScheduledValues(t);G.gain.setValueAtTime(G.gain.value,t);G.gain.linearRampToValueAtTime(0,t+.5)}clearTimeout(tm);tm=setTimeout(function(){load(list[at])},520)}else load(list[at])},
 // 첫 터치에서 소리를 엶
 open:function(ctx){if(ready)return;ready=true;if(ctx&&location.protocol!=='file:')try{var s=ctx.createMediaElementSource(AU);G=ctx.createGain();G.gain.value=0;s.connect(G).connect(ctx.destination)}catch(e){G=null}if(cur)go()},
 on:function(b){on=b;if(b){if(cur)go()}else{vol(200);setTimeout(function(){if(!on)AU.pause()},250)}},
 duck:function(b){sp=b;quiet()},
 // 학생이 말할 차례에도 작게
 hold:function(b){hd=b;quiet()},
 // 설정에서 직접 고른 노래: 다시 '도시에 맞게'를 누를 때까지 그 노래를 되풀이
 pick:function(id){pick=id||'';clearTimeout(tm);if(id)load(id);else{at=0;cur='';load(list[0])}},
 now:function(){return cur},picked:function(){return pick},state:function(){return{cur:cur,paused:AU.paused,t:AU.currentTime,g:G?G.gain.value:AU.volume,low:low,web:!!G}}};
AU.addEventListener('ended',function(){clearTimeout(tm);tm=setTimeout(function(){if(pick){AU.currentTime=0;go()}else{at=(at+1)%list.length;if(list[at]===cur){AU.currentTime=0;go()}else load(list[at])}},2200)});
AU.addEventListener('playing',function(){err=0});AU.addEventListener('error',function(){if(++err>3||!list.length||pick)return;at=(at+1)%list.length;if(list.length>1)tm=setTimeout(function(){load(list[at])},1500)});
document.addEventListener('visibilitychange',function(){if(document.hidden)AU.pause();else if(cur)go()});
})();
