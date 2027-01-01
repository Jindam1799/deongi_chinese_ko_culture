# 글씨체 만들기: 한글 나눔스퀘어라운드 + 한자 문카이 GB (둘 다 OFL. fonts/OFL-*.txt)
# 도시나 문장을 더해서 새 한자가 생기면 다시 돌리기:
#   python3 tools/fonts.py <NanumSquareRound{R,B,EB}.woff2 가 있는 폴더> <LXGWWenKaiGB-Medium.ttf>
# 나눔: '뱡'이 빈칸이라 방의 ㅂ 과 냥의 ㅑ·ㅇ 으로 만들어 넣음 · 문카이: a 는 앱에 나오는 글자, b 는 그 밖의 자주 쓰는 글자(직접 적을 때만 내려받음)
import sys,os,re,glob
from fontTools.ttLib import TTFont
from fontTools.subset import Subsetter,Options
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.boundsPen import BoundsPen
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';nd,wk=sys.argv[1:3]
def rename(t,n):
    # 고친 글씨체는 원래 이름을 쓰지 않음(OFL의 예약 이름)
    for r in t['name'].names:
        if r.nameID in(1,3,4,6,16,18):r.string=n
def contours(gs,g):
    p=DecomposingRecordingPen(gs);gs[g].draw(p);o=[];c=[]
    for op in p.value:
        c.append(op)
        if op[0] in('closePath','endPath'):o.append(c);c=[]
    def box(c):
        b=BoundsPen(None)
        for m,a in c:getattr(b,m)(*a)
        return b.bounds
    return[(box(c),c) for c in o]
def bbyang(t):
    gs=t.getGlyphSet();cm=t.getBestCmap();A=contours(gs,cm[ord('방')]);B=contours(gs,cm[ord('냥')])
    v=max(b[3]-b[1] for b,_ in A);va=min(b[0] for b,_ in A if b[3]-b[1]>.5*v and b[2]-b[0]<.45*1000 and b[0]>300) # ㅏ 기둥 왼쪽
    vb=[b for b,_ in B if b[3]-b[1]>.5*v and b[0]>300];vb=min(b[0] for b in vb)
    mid=min(b[1] for b,_ in A if b[0]>=va-1 and b[3]-b[1]>.5*v)
    bi=[c for b,c in A if b[2]<=va+2 and b[1]>=mid-60]
    rest=[c for b,c in B if b[0]>=vb-1 or b[3]<mid+160]
    return bi+rest,cm[ord('뱡')],t['hmtx'][cm[ord('냥')]]
def draw(t,cs,g,hm):
    if 'glyf' in t:
        from fontTools.pens.ttGlyphPen import TTGlyphPen as P;p=P(t.getGlyphSet())
    else:
        from fontTools.pens.t2CharStringPen import T2CharStringPen as P;p=P(hm[0],t.getGlyphSet())
    for c in cs:
        for m,a in c:getattr(p,m)(*a)
    if 'glyf' in t:t['glyf'][g]=p.glyph()
    else:
        cf=t['CFF '].cff;td=cf[cf.fontNames[0]];old=td.CharStrings[g];new=p.getCharString(private=getattr(old,'private',None),globalSubrs=getattr(old,'globalSubrs',None));td.CharStrings[g]=new
    t['hmtx'][g]=hm
for w,x in((400,'R'),(700,'B'),(800,'EB')):
    t=TTFont(f'{nd}/NanumSquareRound{x}.woff2');cs,g,hm=bbyang(t);draw(t,cs,g,hm);rename(t,f'Deongi Round {w}');t.flavor='woff2';f=f'{R}fonts/round-{w}.woff2';t.save(f);print(f[len(R):],len(cs),'획',os.path.getsize(f)//1024,'KB')
T=''.join(open(f,encoding='utf8').read() for f in glob.glob(R+'data/*.js')+glob.glob(R+'*.js'))
use=set(re.findall('[\u3400-\u9fff]',T))|set('，。！？、；：（）《》')
lv1={bytes([a,b]).decode('gb2312') for a in range(0xB0,0xD8) for b in range(0xA1,0xFF) if not(a==0xD7 and b>0xF9)}
def rng(s):
    o=[];p=None
    for c in sorted(map(ord,s)):
        if p and c==p[1]+1:p[1]=c
        else:p=[c,c];o.append(p)
    return','.join('U+%X'%a if a==b else'U+%X-%X'%(a,b) for a,b in o)
css=[]
for n,s in(('a',use),('b',lv1-use)):
    t=TTFont(wk);have=set(t.getBestCmap());miss=[c for c in s if ord(c) not in have];s={c for c in s if ord(c) in have}
    o=Options();o.layout_features=[];o.hinting=False;o.desubroutinize=True;o.name_IDs=['*'];q=Subsetter(o);q.populate(unicodes=[ord(c) for c in s]);q.subset(t);rename(t,'Deongi Kai');t.flavor='woff2';f=f'{R}fonts/kai-{n}.woff2';t.save(f);print(f[len(R):],len(s),'자',os.path.getsize(f)//1024,'KB','없는 글자',miss)
    css.append('@font-face{font-family:Kai;src:url(fonts/kai-%s.woff2) format("woff2");font-weight:100 900;font-display:swap;size-adjust:106%%;unicode-range:%s}'%(n,rng(s)))
c=open(R+'style.css',encoding='utf8').read();i=c.index('/* 문카이 시작 */');j=c.index('/* 문카이 끝 */');open(R+'style.css','w',encoding='utf8').write(c[:i]+'/* 문카이 시작 */\n'+'\n'.join(css)+'\n'+c[j:])
