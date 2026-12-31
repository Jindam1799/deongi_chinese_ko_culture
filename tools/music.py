#!/usr/bin/env python3
"""중국 민요 배경음악: 옛 민요 가락에 반주를 새로 붙여 컴퓨터로 연주함 → music/*.mp3
쓰는 법: python3 tools/music.py [이름 …]   (필요한 것: numpy, soundfile, ffmpeg)
다른 녹음이나 음원은 쓰지 않음. 가락은 작곡가가 없는 전통 민요만 씀(에센 민요 자료집 채보 참고).
악기 소리는 덩이 중국어 앱의 tools/muzik_cn.py 에서 가져와 늘림: 고쟁 g · 대금 d · 얼후 e · 양금 y · 비파 p · 호로사 h · 생황 s"""
import os, re, subprocess, sys
import numpy as np, soundfile as sf
R = 44100; rg = np.random.default_rng(7); OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'music'); TAU = 2 * np.pi
def pluck(f, d, par=.52, s=.9962, br=5):
    f = float(f); p = int(R / f); n = int(d * R); b = rg.uniform(-1, 1, p); b = np.convolve(np.r_[b, b, b], np.ones(br) / br, 'same')[p:2 * p]; o = np.zeros(n); k = 0; c = b.copy()
    while k < n:
        m = min(p, n - k); o[k:k + m] = c[:m]; k += m; c = (par * c + (1 - par) * np.roll(c, 1)) * s
    x = np.arange(n) * (f * (p + 1 - par) / R); i = np.minimum(x.astype(int), n - 2); o = o[i] * (1 - (x - i)) + o[i + 1] * (x - i); o[x > n - 2] = 0
    return o * np.minimum(1, np.linspace(6, 0, n)) * 1.1
def env(d, a, r): n = int(d * R); t = np.arange(n) / R; return t, np.minimum(1, t * a) * np.minimum(1, np.maximum(0, (d - t) * r))
def slide(f, g0, t, k): return f * ((g0 / f) ** np.exp(-t * k) if g0 else 1)
def dizi(f, d, g0=None):
    t, e = env(d, 28, 16); v = 1 + .007 * np.sin(TAU * 5.4 * t) * np.clip((t - .18) * 4, 0, 1); p = TAU * np.cumsum(slide(f, g0, t, 38) * v) / R; no = np.convolve(rg.normal(0, 1, len(t)), np.ones(6) / 6, 'same')
    return (np.sin(p) + .34 * np.sin(2 * p) + .2 * np.sin(3 * p) + .07 * np.sin(4 * p) + .06 * no) * e * .62
def erhu(f, d, g0=None):
    t, e = env(d, 13, 12); v = 1 + .009 * np.sin(TAU * 5.8 * t) * np.clip((t - .12) * 4, 0, 1); p = TAU * np.cumsum(slide(f, g0, t, 20) * v) / R
    return sum(np.sin(k * p) * a for k, a in ((1, 1), (2, .62), (3, .5), (4, .24), (5, .2), (6, .1), (7, .07))) * e * .34
def hulusi(f, d, g0=None):
    t, e = env(d, 16, 14); v = 1 + .005 * np.sin(TAU * 4.8 * t) * np.clip((t - .2) * 3, 0, 1); p = TAU * np.cumsum(slide(f, g0, t, 26) * v) / R
    return (np.sin(p) + .08 * np.sin(2 * p) + .36 * np.sin(3 * p) + .16 * np.sin(5 * p) + .06 * np.sin(7 * p)) * e * .52
def sheng(f, d, g0=None):
    t, e = env(d, 9, 9); return sum(np.sin(TAU * f * k * t + k) * a for k, a in ((1, .7), (2, .5), (3, .42), (4, .3), (6, .16), (8, .08))) * e * (1 + .05 * np.sin(TAU * 4 * t)) * .3
def yangqin(f, d, g0=None):
    n = int(min(2.2, d + .9) * R); t = np.arange(n) / R; return sum(np.sin(TAU * f * k * np.sqrt(1 + 4e-4 * k * k) * t) * a * np.exp(-t * (2.4 + k * 1.3)) for k, a in ((1, 1), (2, .55), (3, .34), (4, .2), (5, .12), (7, .05))) * np.minimum(1, t * 900) * .72
def ban(f=980): t = np.arange(int(.12 * R)) / R; return (np.sin(TAU * f * t) + .5 * np.sin(TAU * f * 2.4 * t)) * np.exp(-t * 60)
def gu(f=70): t = np.arange(int(.4 * R)) / R; return np.sin(TAU * (f * t + 7 * (1 - np.exp(-t * 28)))) * np.exp(-t * 10) + .08 * rg.normal(0, 1, len(t)) * np.exp(-t * 70)
def bell(f=2093): t = np.arange(int(1.6 * R)) / R; return sum(np.sin(TAU * f * k * t) * a * np.exp(-t * q) for k, a, q in ((1, 1, 2.6), (2.76, .5, 4), (5.4, .25, 7))) * .4
def add(o, x, t, g):
    a = int(t * R); x = x[:max(0, len(o) - a)]; o[a:a + len(x)] += x * g
def lead(o, w, f, d, t, prev, g=1):
    """가락 한 음을 고른 악기로"""
    pr = prev if prev and abs(np.log2(prev / f)) > .05 else None
    if w == 'g': add(o, pluck(f, min(3, d + 1.1)), t, .62 * g); add(o, pluck(f * 2, min(1.6, d + .5)), t + .012, .13 * g)
    elif w == 'p':
        add(o, pluck(f, min(1.8, d + .5), .5, .994, 3), t, .62 * g)
        if d > .7:
            for z in range(int((d - .25) / .085)): add(o, pluck(f, .35, .5, .99, 3), t + .22 + z * .085, .2 * g * (1 - z * .006))
    elif w == 'y':
        add(o, yangqin(f, d), t, .5 * g)
        if d > .55: add(o, yangqin(f * 2, .3), t + d / 2, .16 * g)
    elif w == 'd': add(o, dizi(f, d * .97, pr if d < 1.1 else None), t, .40 * g); add(o, pluck(f, min(2, d + .5)), t, .2 * g)
    elif w == 'h': add(o, hulusi(f, d * .97, pr), t, .5 * g)
    elif w == 's': add(o, sheng(f, d * .95), t, .5 * g); add(o, sheng(f * 1.5, d * .95), t, .13 * g)
    else: add(o, erhu(f, d * .98, pr), t, .5 * g); add(o, pluck(f, min(1.6, d + .4)), t, .14 * g)
SH = {'C': '', 'G': 'F', 'D': 'FC', 'A': 'FCG', 'E': 'FCGD'}; FL = {'F': 'B', 'Bb': 'BE', 'Eb': 'BEA', 'Ab': 'BEAD'}
PC = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}; TON = {'C': 0, 'G': 7, 'D': 2, 'A': 9, 'E': 4, 'F': 5, 'Bb': 10, 'Eb': 3, 'Ab': 8}
def abc(t, L, K):
    """ABC 표기 → [(반음 번호 또는 None, 박)]. 붙임줄(-)은 이어 줌"""
    r = []; tie = False
    for a, n, o, d, k in re.findall(r"([_=^]?)([A-Ga-gz])([,']*)(\d*)(-?)", t):
        u = (int(d) if d else 1) * L
        if n == 'z': r.append([None, u]); tie = False; continue
        N = n.upper(); p = PC[N] + (12 if n.islower() else 0) + 12 * o.count("'") - 12 * o.count(',')
        p += {'^': 1, '_': -1, '=': 0}[a] if a else (N in SH.get(K, '')) - (N in FL.get(K, ''))
        if tie and r and r[-1][0] == p: r[-1][1] += u
        else: r.append([p, u])
        tie = bool(k)
    return r
def chords(N, ton, step):
    """step 박마다 가락과 가장 잘 어울리는 으뜸음을 고름 (도·파·솔·라·레)"""
    L = sum(d for _, d in N); out = []; prev = 0
    for q in range(int(np.ceil(L / step))):
        w = np.zeros(12); t = 0
        for p, d in N:
            ov = min(t + d, (q + 1) * step) - max(t, q * step)
            if ov > 0 and p is not None: w[(p - ton) % 12] += ov * (1.5 if t <= q * step + .01 else 1)
            t += d
        best = max(((1.0 * w[c] + .8 * w[(c + 7) % 12] + .45 * w[(c + 4) % 12] * (c in (0, 5, 7)) + .45 * w[(c + 3) % 12] * (c in (9, 2)) + b + (.15 if c == prev else 0)), c) for c, b in ((0, .35), (7, .2), (5, .1), (9, .18), (2, 0)))[1]
        out.append(best); prev = best
    return out
def song(name, tune, L, K, up, bpm, leads, feel='soft', drone=False):
    N = abc(tune, L, K); ton = TON[K]; v = 60 / bpm; f0 = lambda p: 261.63 * 2 ** ((p + up) / 12); tot = sum(d for _, d in N); st = 2 if feel != 'wide' else 4; ch = chords(N, ton, st); pre = 4
    root = f0(ton)
    while root > 120: root /= 2
    m = np.zeros(int(((tot + pre) * len(leads) * v + 6) * R)); T = 0
    for q, w in enumerate(leads):
        # 앞가락: 고쟁이 오음계를 훑음
        P = [0, 2, 4, 7, 9, 12, 14, 16]
        for i in range(8): add(m, pluck(root * 4 * 2 ** (P[(7 - i) if q % 2 == 0 else i] / 12), 1.7), T + i * v * pre / 9, .24)
        add(m, pluck(root, 2.8, .5), T, .5); T += pre * v; t = T; prev = None
        for p, d in N:
            if p is not None: lead(m, w[0], f0(p), d * v, t, prev); prev = f0(p); [lead(m, w[1], f0(p) * (2 if w[1] in 'yg' else 1), d * v, t + .01, None, .34) for _ in w[1:2]]
            else: prev = None
            t += d * v
        n = int(np.ceil(tot))
        for b in range(n):
            c = ch[min(len(ch) - 1, b // st)]; k = root * 2 ** (c / 12); k = k / 2 if k > 125 else k; bb = T + b * v; third = 4 if c in (0, 5, 7) else 3
            if b % st == 0: add(m, pluck(k, 2.6, .5), bb, .58)
            elif feel == 'gay': add(m, pluck(k * 1.5, 1.2, .5), bb, .3)
            pat = [0, 7, 12, 7] if b % 2 == 0 else [12 + third, 7, 12, 19]
            if feel == 'gay':
                add(m, pluck(k * 2 * 2 ** (pat[0] / 12), .9), bb + v / 2, .2); add(m, pluck(k * 2 * 2 ** (pat[1] / 12), .9), bb + v / 2, .17)
                add(m, gu(74 if b % 2 == 0 else 92), bb, .3 if b % 2 == 0 else .13)
                if q: add(m, ban(), bb + v / 2, .09)
            else:
                for h in range(2): add(m, pluck(k * 2 * 2 ** (pat[h * 2 if b % 2 else h] / 12), 1.5), bb + h * v / 2, .17)
                if q and b % 4 == 0: add(m, gu(66), bb, .2)
                if q and b % 4 == 2: add(m, ban(840), bb, .045)
            if b % 16 == 0: add(m, bell(root * 16), bb, .035)
        if drone or 's' in w:
            for b in range(0, n, 4):
                c = ch[min(len(ch) - 1, b // st)]; k = root * 2 * 2 ** ((0 if drone else c) / 12); [add(m, sheng(k * z, 4 * v * 1.02), T + b * v, .055) for z in (1, 1.5)]
        T += tot * v
    for i, (z, g) in enumerate(((1, .6), (2, .4), (3, .22), (4, .26))): add(m, pluck(root * z, 4), T + i * .09, g)
    m = m[:int((T + 4.2) * R)]; o = m.copy()
    for d, g in ((.041, .15), (.067, .12), (.113, .1), (.191, .1), (.29, .07), (.43, .05)): k = int(d * R); o[k:] += m[:-k] * g   # 방 울림
    k = int(1.8 * R); o[-k:] *= np.linspace(1, 0, k); o = o / np.sqrt(np.mean(o ** 2)) * 10 ** (-19 / 20); o = np.tanh(o * 1.1) / 1.1
    r = o.copy(); k = int(.011 * R); r[k:] = .86 * o[k:] + .14 * o[:-k]; os.makedirs(OUT, exist_ok=True); sf.write('/tmp/_m.wav', np.c_[o, r], R)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/_m.wav', '-b:a', '80k', '-metadata', 'artist=JINDAM LANGUAGE LAB (WONJU)', '-metadata', f'title={name}', f'{OUT}/{name}.mp3'], check=True)
    print(name, f'{len(o) / R:.0f}초', os.path.getsize(f'{OUT}/{name}.mp3') // 1024, 'KB', '화음', ch[:12])
S, E8 = 1 / 4, 1 / 2
SONGS = {
 # 저마다 (가락, 음표 하나의 박, 조, 옮긴 반음, 빠르기, 차례로 나오는 [주선율, 겹치는 악기], 느낌)
 'shiliuqing': ("c2B2A2B2|c4B4|E8|c4B2A2|F2E2F2A2|B2A2F2E2|E8|c2c2c2c2|c2B2A2B2|c4B4|E8|c4B2A2|F2E2F2A2|B2A2F2E2|E4F2A2|B2A2F2E2|E8", S, 'Ab', 0, 80, ['d', 'ge', 'dy'], 'soft'),
 'lengshui': ("B2A4B2d2d2e4|fedBd4A6B2|e2e2d2B2A8|A2ABe2d4B2A2B2|d2BdB2A2A8", S, 'D', 0, 62, ['d', 'g', 'eg', 'd'], 'wide'),
 'xiuhebao_yn': ("f2fec3ef6a2|e2f2fec2B2cBA2F2|e2fac2ceB2cBA2E2|FAB2BAE2F8|B2B4Bec3eB2A2|FAB2BAE2F8|ec2ce2cef6a2|e2f2fec2B2cBA2F2|e2fac2ceB2cBA2E2|FAB2BAE2F8|B2B4efc3eB2A2|FAB2BAE2F8", S, 'A', -5, 72, ['h', 'hg'], 'soft', True),
 'fanduihua': ("d2B2A4|F2B2A4|F2A2B2A2|B2d2A4|A2B2d4|deB2A4|A2F2A2A2|B2BdA4|d2FBA4|F2B2A4|F2A2FFAA|B2d2A4|F2A2FFAF|d3BA4|F2A2FAFA|B2d2A4|F2A2FAFA|B2d2A4|F2B2A4|F2B2A4|F2B2A4|F2B2A4|D2B,2D4|z2D4B,2|D6B,D|A,8", S, 'D', 3, 108, ['p', 'ey', 'dp'], 'gay'),
 'xiaofangniu': ("c2A2c4|z2d4c2|A3cd2f2|c2A2G4|c2A2c3A|G2c2A2G2|F2G2F2D2|C6D2|F2D2F4|z2d4c2|A3cd2f2|c2A2G4|c2A2c3A|G2c2A2G2|F3GA2c2|G2F2D2F2|C8|c2A2c3A|G2c2A2G2|F3GA2c2|G2F2D2F2|C8", S, 'F', 0, 100, ['d', 'yg', 'ed'], 'gay'),
 'duihua': ("c2f2c2B2|c4f4|G3BG2B2|c8|G2c2G2F2|G2c2G2F2|E3FB2D2|C8|c3cc2B2|c4f4|G3BG2B2|c8|G2c2G2F2|G2c2G2F2|E3FB2D2|C8|G3FE2F2|c8|E3FB2D2|C8|G3FE2F2|c8|E3FB2D2|C8|c6B2|c4f4|G3BG2B2|c8|G2c2G2F2|G2c2G2F2|E3FB2D2|C8", S, 'Eb', 0, 96, ['e', 'pg', 'dy'], 'gay'),
 'luoyuda': ("G4B4|G8|B4B4|e6c2|B8|A4c4|B4E4|A4B2A2|F4A4|A4B4|c4B4|A4B4|E8|e4F4|c2G2z4|e4cecB|B8|c4B2A2|E4B4|A8|c2B4A2|E8|G4F4|c2B2z4|G4G4|e4z4|c4B3A|E4F4|A8|B8|E8", S, 'A', 0, 104, ['yg', 'd', 'gy'], 'soft'),
 'yueguangge': ("e4d4|A4d4|e2d6|d2B2d2c2|B2A2G4|B4G2E2|d8|d4A4|A2e6|c3BA2B2|d4B2G2|B2A2G4|d2d2A2B2|d8", S, 'G', 0, 76, ['g', 'eg', 'yd'], 'soft'),
 'daocaicha': ("cccBA2c2B3c|A2c2B3c|A2GFE2F2A4|A2c2B2A2|F2B2A2E2F4|A2BcF3EF4|c2A2c2A2|e2A2e3cB4|A2GFE2F2A4|A3cB2A2|F2B2A2E2F4|A2GAF2E2F4", S, 'A', 0, 92, ['dy', 'g', 'ed'], 'gay'),
 'shieryue': ("d2d2f2c2|d8|c2cdf2gf|d2dfdcAz|c2cdAGF2|G4G2z2|c2cdAGF2|G4G2z2|G2GAc2c2|d2d2c2d2|F2F2GAF2|D4D2z2|c2cdAGF2|G4G2z2|G2GAc2c2|d2d2c2d2|F2F2GAF2|D4D2z2", S, 'F', 0, 88, ['d', 'pe', 'sg'], 'soft'),
 'zouxikou': ("d4d2d2|c3de2e2|d6e2|c4A4|e4e2e2|d2d2B2A2|G6A2|G6z2|A2E2D4-|D4e2e2|d3eB2A2|G2E2G2A2|c3cc2d2|A2E2G2E2|D6E2|D4z4", S, 'C', 0, 70, ['e', 'dg', 'eg'], 'wide'),
}
if __name__ == '__main__':
    for n, a in SONGS.items():
        if len(sys.argv) < 2 or n in sys.argv[1:]: song(n, *a)
