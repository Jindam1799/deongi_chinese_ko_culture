# 모든 이야기 장면을 여러 화면 크기로 돌며 인물·소품이 잘리거나 말상자에 가리는지 검사
import json,sys
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
SZ=[tuple(map(int,a.split('x'))) for a in sys.argv[1].split(',')]
JS="""()=>{const A=document.querySelector('#app').getBoundingClientRect(),B=document.querySelector('.gbub').getBoundingClientRect(),o=[];document.querySelectorAll('.act').forEach(e=>{const k=e.dataset.k,z=+e.style.zIndex;if(k[0]==='_'||+getComputedStyle(e).opacity<.3)return;const f=k==='d'||k==='p';if(!f&&z<900&&!/^(kt|raft|cab|gd)$/.test(k))return;const m=e.querySelector('svg,img').getBoundingClientRect();if(m.width<14)return;
const ar=m.width*m.height,h=(l,t,r,b)=>Math.max(0,Math.min(m.right,r)-Math.max(m.left,l))*Math.max(0,Math.min(m.bottom,b)-Math.max(m.top,t));const vis=h(A.left,A.top,A.right,Math.min(A.bottom,B.top-6))/ar;if(vis<.93&&(!f||vis>.1))o.push(k+' '+Math.round(vis*100)+'%')});return o}"""
def go(z):
    out=[]
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page(viewport={'width':z[0],'height':z[1]});pg.on('pageerror',lambda e:out.append(f'{z} ERR {e}'))
        pg.goto('http://localhost:8124/');n=0
        ids=pg.evaluate("Object.keys(STORY)")
        for id in ids:
            for part in 'az':
                L=pg.evaluate("([i,p])=>(STORY[i][p]||[]).length",[id,part])
                if not L:continue
                pg.evaluate("""([id,part])=>{const o=STORY[id];document.querySelector('#app').innerHTML='<section class="screen bleed"><div class="full story"><div class="stage" id="sg"></div><button class="gbub" id="bub"><span class="gname">이름</span><span class="gtx"></span></button></div></section>';if(window.SG)SG.end();window.SG=STAGE(document.querySelector('#sg'),o.at||id,o.npc||id)}""",[id,part])
                for i in range(L):
                    pg.evaluate("""([id,p,i])=>{SG.flush();const l=STORY[id][p][i];document.querySelector('.gtx').innerHTML=l[2]?'<span class="gzh"><span>'+l[2][0]+'</span><small class="py">'+l[2][1]+'</small></span><small class="gko">'+l[1]+'</small>':l[1];SG.beat(i,l[3])}""",[id,part,i])
                    for w in (1300,1700):
                        pg.wait_for_timeout(w);n+=1;r=pg.evaluate(JS)
                        if r and w==1700:
                            out.append(f'{z[0]}x{z[1]} {id}-{part}{i} {r}');pg.screenshot(path=f'/tmp/cut_{z[0]}_{id}{part}{i}.png')
        b.close()
    return out
with ThreadPoolExecutor(6) as ex:
    for o in ex.map(go,SZ):print('\n'.join(o) or '문제 없음')
