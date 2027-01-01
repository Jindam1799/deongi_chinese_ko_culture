# 전국 지도 바탕을 한 장으로 굽기: 지형 + 성 색 + 옆면 (강·국경·장성은 화면에서 선으로 그림)
# python3 -m http.server 8124 를 켜 두고: python3 tools/map_bake.py
import os
from io import BytesIO
from PIL import Image
from playwright.sync_api import sync_playwright
Q=2.2;R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport={'width':1240,'height':900},device_scale_factor=Q)
    g.route('**/*',lambda r:r.continue_() if 'localhost' in r.request.url else r.abort());g.goto('http://localhost:8124/')
    g.evaluate("""()=>{document.body.innerHTML='<svg class="mapsvg pm" style="position:fixed;inset:0;width:1240px;height:900px;z-index:99" viewBox="-60 110 1240 900" xmlns="http://www.w3.org/2000/svg">'+PBASE(99)+'</svg>';document.querySelectorAll('.rv,.pin0,.pout,.wl').forEach(e=>e.remove());return Promise.all([...document.querySelectorAll('image')].map(i=>{const m=new Image;m.src=i.getAttribute('href');return m.decode()}))}""")
    g.wait_for_timeout(900);i=Image.open(BytesIO(g.screenshot(type='png'))).convert('RGB');b.close()
i.save(R+'/art/m-main.webp',quality=80,method=6);print(i.size,os.path.getsize(R+'/art/m-main.webp')//1024,'KB')
