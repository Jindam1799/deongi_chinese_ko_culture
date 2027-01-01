#!/usr/bin/env python3
"""tools/scene_art.js 의 그림을 webp 로 구움 → art/
쓰는 법: 덩이 중국어 앱 폴더를 옆에 받아 두고  python3 tools/scene_art.py <앱 폴더> [이름 …]
필요한 것: pip install playwright pillow · 크롬 · Noto Sans SC 글꼴"""
import functools, http.server, io, json, os, shutil, sys, threading
from PIL import Image, ImageChops, ImageFilter
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = os.path.abspath(sys.argv[1]); only = set(sys.argv[2:]); out = os.path.join(ROOT, 'art'); os.makedirs(out, exist_ok=True)
def bitir(im):
    """마무리: 밝은 곳은 은은하게 번지고, 종이결이 살짝 보이게"""
    lum = im.convert('L').point(lambda v: max(0, v - 205) * 4)
    glow = Image.composite(im, Image.new('RGB', im.size), lum).filter(ImageFilter.GaussianBlur(16)).point(lambda v: int(v * .26))
    im = ImageChops.screen(im, glow)
    grain = Image.effect_noise((im.width // 2, im.height // 2), 9).resize(im.size, Image.BILINEAR)
    return ImageChops.overlay(im, Image.blend(Image.new('L', im.size, 128), grain, .55).convert('RGB'))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=APP)); threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=shutil.which('google-chrome') or None, args=['--no-sandbox'])
    pg = b.new_page(viewport={'width': 900, 'height': 1800}); pg.on('pageerror', lambda e: None if 'null' in str(e) else print('!', e))
    # beijing.js 안쪽 그림 재료(노점·비둘기·버드나무·새장·자전거)도 꺼내 씀
    src = open(os.path.join(APP, 'beijing.js'), encoding='utf8').read().replace('window.BEIJING={', 'window.BJALL={tezgah:tezgah,kus:kus,sogut:sogut,kafes:kafes,bi:bisikletli,sk:skuter,sl:samlun,k1:k1,YRM:YRM};window.BEIJING={')
    pg.route('**/beijing.js*', lambda r: r.fulfill(body=src, content_type='text/javascript; charset=utf-8'))
    pg.goto(f'http://127.0.0.1:{srv.server_port}/'); pg.wait_for_function('window.BEIJING&&window.MANZARA'); pg.wait_for_timeout(1500)
    for f in ('data/cities.js', 'data/map.js', 'geo.js', 'tools/props_art.js', 'tools/small_art.js', 'tools/prov_art.js', 'tools/scene_art.js'): pg.add_script_tag(path=os.path.join(ROOT, f))
    pg.evaluate("document.head.insertAdjacentHTML('beforeend','<style>*,*::before,*::after{animation:none!important;transition:none!important}html,body{background:transparent!important;overflow:visible!important}#Z{position:fixed;left:0;top:0;line-height:0}#Z svg{display:block}</style>');document.body.innerHTML='<div id=Z></div>'")
    # 앱의 다른 그림이 움직이며 끼어들지 않게 멈춤
    pg.evaluate('for(let i=0;i<99999;i++){clearInterval(i);clearTimeout(i)}')
    for kind, fn, pre, q in (('scenes', 'scene', 's-', 84), ('icons', 'icon', 'i-', 88), ('npcs', 'npc', 'p-', 90), ('sprites', 'sprite', 'x-', 90), ('fronts', 'front', 'f-', 86), ('pics', 'pic', 'd-', 84), ('provs', 'prov', 'v-', 88)):
        for k in pg.evaluate(f'ART.{kind}'):
            if only and k not in only and pre + k not in only: continue
            pg.evaluate(f'document.getElementById("Z").innerHTML=ART.{fn}({k!r})')
            im = Image.open(io.BytesIO(pg.locator('#Z > svg').screenshot(omit_background=True)))
            im = bitir(im.convert('RGB')) if kind in ('scenes', 'pics') else im.convert('RGBA'); f = os.path.join(out, pre + k + '.webp'); im.save(f, quality=q, method=6)
            print(pre + k, im.size, os.path.getsize(f) // 1024, 'KB')
    # 소품 크기표
    box = pg.evaluate('Object.fromEntries(ART.sprites.map(k=>[k,ART.box(k)]))')
    open(os.path.join(ROOT, 'data/art.js'), 'w', encoding='utf8').write('/* tools/scene_art.py 가 만듦: 소품마다 [왼쪽,위,너비,높이] (발밑이 0,0), 다섯째는 장면 수. FRONTS 는 앞 겹 그림이 따로 있는 풍경 */\nwindow.SPBOX=' + json.dumps(box, separators=(',', ':')) + ';\nwindow.FRONTS=' + json.dumps(pg.evaluate('ART.fronts')) + ';\n')
    b.close()
