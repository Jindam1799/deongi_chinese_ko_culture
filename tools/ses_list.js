/* 녹음할 문장 목록(tools/ses_ek.json)을 data 에서 저절로 뽑음. 도시, 이야기, 한마디, 간판, 지도, 여행팁을 더하거나 고친 뒤: node tools/ses_list.js
 * 목소리: x 샤오샤오(덩이·낱말) · i 샤오이(여자·왕 할머니) · y 윈시(남자) */
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');global.window=global;
for(const f of ['cities','story','phrases','provinces','provinfo','tips'].map(n=>`data/${n}.js`))(0,eval)(fs.readFileSync(path.join(R,f),'utf8'));
const L=new Map(),V=c=>c.voice==='f'?'i':'y',add=(t,v)=>{t=String(t).replace(/^…+\s*|…+$/g,'').trim();if(t)L.set(v+t,[t,v])};
for(const c of CITIES){add(c.hero[0],'x');add(c.hz,'x');c.words.forEach(w=>add(w[1],'x'));c.gram.ex.forEach(e=>add(e[0].replace(/\|/g,''),'x'));c.grow.forEach(g=>add(g[1],'x'));
 c.talk.forEach(d=>add(d[1],d[0]==='我'?'x':V(c)));c.flash.forEach(f=>add(f[1],'x'));c.mine.forEach(m=>m.o.forEach(o=>add(m.h.replace('{}',o[0]),'x')))}
for(const k in STORY){const c=CITIES.find(c=>c.id===k);for(const l of [...(STORY[k].a||[]),...(STORY[k].z||[])])if(l[2])add(l[2][0],l[0]==='d'?'x':l[0]==='p'&&c?V(c):'i')}
add('慢慢来','x');
// 여행 한마디(상대가 하는 말은 윈시) · 간판 · 지도(성 이름, 중심 도시, 볼거리, '去 + 장소') · 여행팁
for(const s of PHRASE)for(const l of s[3]){add(l.p[0],'x');if(l.s)add(l.s,'x');add(l.h[0],'y')}
for(const g of SIGNS)for(const s of g[2])add(s[0],'x');
for(const p of PROV){add(p.hz,'x');add(/^(hk|mo)$/.test(p.id)?'广东话':p.cap[1],'x');for(const t of p.it||[]){add(t[1],'x');add(t[4][0],'x')}for(const t of PINFO[p.id].pl)add('去'+t[1],'x')}
for(const t of TIPS)for(const x of t[4])add(x[0],'x');
const o=[...L.values()];fs.writeFileSync(path.join(R,'tools/ses_ek.json'),'[\n'+o.map(x=>JSON.stringify(x)).join(',\n')+'\n]\n');
const n=v=>o.filter(x=>x[1]===v).length;console.log(`문장 ${o.length}개 (샤오샤오 ${n('x')} · 샤오이 ${n('i')} · 윈시 ${n('y')}), 글자 ${o.reduce((a,x)=>a+x[0].length,0)}자`);
