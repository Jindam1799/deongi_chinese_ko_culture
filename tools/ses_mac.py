#!/usr/bin/env python3
"""덩이의 중국 한 바퀴 음성 채우기 — 맥 터미널에서 실행.
아직 녹음이 없는 소리(tools/ses_ek.json)를 샤오샤오(x)·샤오이(i)·윈시(y) 목소리로 만들어 audio/own 에 넣고 GitHub에 올림.
Azure 키는 이 창에서만 쓰고 어디에도 저장하지 않음. 멈춰도 같은 명령을 다시 실행하면 이어서 만듦."""
import getpass, json, os, shutil, subprocess, sys, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
REPO = os.environ.get('DV_REPO') or 'https://github.com/Jindam1799/deongi_chinese_ko_culture.git'
DIR = os.path.expanduser(os.environ.get('DV_DIR') or '~/deongi_culture_voice')
VOICES = {'xiaoxiao': 'zh-CN-XiaoxiaoNeural', 'xiaoyi': 'zh-CN-XiaoyiNeural', 'yunxi': 'zh-CN-YunxiNeural'}
WHO = {'x': 'xiaoxiao', 'i': 'xiaoyi', 'y': 'yunxi'}

def git(*a, **k): return subprocess.run(['git', '-C', DIR, '-c', 'user.name=Jindam1799', '-c', 'user.email=Jindam1799@users.noreply.github.com', *a], **k)

def tts(key, region, voice, body):
    url = os.environ.get('DV_TTS_URL') or f'https://{region}.tts.speech.microsoft.com/cognitiveservices/v1'
    ssml = f"<speak version='1.0' xml:lang='zh-CN'><voice name='{VOICES[voice]}'>{body}</voice></speak>"
    for n in range(6):
        try:
            mp3 = urllib.request.urlopen(urllib.request.Request(url, data=ssml.encode(), method='POST', headers={
                'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'application/ssml+xml',
                'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3', 'User-Agent': 'deongi-voice'}), timeout=40).read()
            if len(mp3) > 800 and mp3[0] == 0xFF: return mp3
        except urllib.error.HTTPError as e:
            if e.code in (400, 401, 403, 404): raise
        except Exception:
            if n == 5: raise
        time.sleep(2 + n * 4)
    raise RuntimeError('Azure가 바빠요')

def bucket(t):
    x = 2166136261
    for c in t: x = ((x ^ ord(c)) * 16777619) & 0xFFFFFFFF
    return '%02x' % ((x ^ (x >> 8) ^ (x >> 16) ^ (x >> 24)) & 255)

def yolu(v, b, ext): return os.path.join(DIR, 'audio/own', v, b + ext)
def oku(v, b):
    try: return json.load(open(yolu(v, b, '.json'), encoding='utf8'))
    except FileNotFoundError: return {}
def ekle(v, t, mp3):
    """묶음 뒤에 소리를 붙이고 목록에 적음"""
    b = bucket(t); ix = oku(v, b); os.makedirs(os.path.dirname(yolu(v, b, '.bin')), exist_ok=True)
    end = max((o + n for o, n in ix.values()), default=0)
    old = open(yolu(v, b, '.bin'), 'rb').read()[:end] if end else b''
    with open(yolu(v, b, '.bin'), 'wb') as f: f.write(old + mp3)
    ix[t] = [end, len(mp3)]
    with open(yolu(v, b, '.json') + '.tmp', 'w', encoding='utf8') as f: json.dump(ix, f, ensure_ascii=False, separators=(',', ':'))
    os.replace(yolu(v, b, '.json') + '.tmp', yolu(v, b, '.json'))

def main():
    if not shutil.which('git'): sys.exit('git이 필요해요. 터미널에 xcode-select --install 을 입력해 설치한 뒤 다시 실행해 주세요.')
    print('\n=== 덩이의 중국 한 바퀴 음성 채우기 ===\n준비 중이에요…')
    if not os.path.isdir(os.path.join(DIR, '.git')):
        # 이미 있는 소리(200MB)는 받지 않고 필요한 폴더만 받음
        subprocess.run(['git', 'clone', '-q', '--depth', '1', '--filter=blob:none', '--sparse', REPO, DIR], check=True)
        git('sparse-checkout', 'set', 'tools', 'audio/own', check=True)
    else: git('pull', '-q', '--rebase', '--autostash')
    L = json.load(open(os.path.join(DIR, 'tools/ses_ek.json'), encoding='utf8'))
    todo = [(WHO[w], t, t) for t, w in L if t not in oku(WHO[w], bucket(t))]
    print(f'표현 {len(L)}개 · 남은 소리 {len(todo)}개')
    hata = 0
    if todo:
        while True:
            key = getpass.getpass('\nAzure 키를 붙여넣고 Enter (화면에는 안 보여요): ').strip()
            region = (input('Azure 지역 (그냥 Enter = koreacentral): ').strip() or 'koreacentral').lower().replace(' ', '')
            if not key: print('키가 비어 있어요.'); continue
            try: tts(key, region, 'xiaoxiao', '你好'); break
            except urllib.error.HTTPError as e: print(f'Azure가 받아 주지 않아요({e.code}). 키와 지역을 다시 확인해 주세요.')
            except Exception as e: print(f'Azure에 연결하지 못했어요. 지역 이름이나 인터넷을 확인해 주세요. ({e})')
        def yap(x):
            try: return x, tts(key, region, x[0], x[2])
            except Exception as e: return x, e
        with ThreadPoolExecutor(4) as ex:
            for n, (x, r) in enumerate(ex.map(yap, todo), 1):
                if isinstance(r, bytes): ekle(x[0], x[1], r)
                else: hata += 1; print(f'\n  못 만들었어요: {x[0]} {x[1]} ({r})')
                print(f'\r  {n}/{len(todo)}', end='', flush=True)
        print()
    os.makedirs(os.path.join(DIR, 'audio/own'), exist_ok=True)
    json.dump({'ok': 1}, open(os.path.join(DIR, 'audio/own/index.json'), 'w'))  # 앱은 이 파일이 있으면 새 음성을 찾음
    git('add', '--sparse', 'audio/own')
    if git('diff', '--cached', '--quiet').returncode: git('commit', '-qm', '중국어 음성 채우기 (audio/own)')
    git('pull', '-q', '--rebase', '--autostash')
    if git('push', '-q').returncode: print('\n소리는 다 만들었는데 GitHub에 올리지 못했어요. 이 화면을 Claude에게 보여 주세요. (키는 보내지 마세요)')
    elif hata: print(f'\n{hata}개를 못 만들었어요. 잠시 뒤 같은 명령을 다시 실행하면 그것만 만들어요.')
    else: print('\n끝! 몇 분 뒤 앱에서 새 소리가 나와요.')

if __name__ == '__main__':
    try: main()
    except KeyboardInterrupt: print('\n멈췄어요. 같은 명령을 다시 실행하면 이어서 만들어요.')
