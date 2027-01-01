# 덩이의 중국 한 바퀴

씨앗 덩이가 왕 할머니의 여행 지도를 들고 중국 여러 도시를 도는 이야기. 도시마다 여행 회화를 덩어리로 익히고 퀴즈로 도장을 모아요. 덩이 중국어 앱에 들어가기 전 따로 여는 링크예요.

주소: https://jindam1799.github.io/deongi_chinese_ko_culture/

## 아래 메뉴
- **홈**: 중국 지도. 성을 누르면 덩이가 뛰어가고 소개, 가 볼 곳, 이름 풀이가 나와요.
- **여행 한마디**: 여행 가는 사람이 가볍게 쓰는 곳. 상황별 한마디, 크게 보여 주기, 간판 읽기(목록, 맞혀 보기, 사진으로 찾기).
- **깊이 배우기**: 수업에서 쓰는 도시별 여행 회화(아래 여섯 단계).
- **여행팁**, **중국 한 바퀴**(도장첩, 덩어리장)

## 도시 하나의 흐름
덩이가 기차·비행기·낙타로 이동 → 도착 이야기 → 여섯 단계 → 해결 이야기 → 도장과 할머니께 엽서

여섯 단계: 짝꿍 덩어리 만나기(①) · 덩어리 늘리기(②) · 여행 대화(②) · 나만의 문장(③) · 도장 퀴즈 · 1초 툭(④). 틀린 문제는 퀴즈 안에서 세 문제 뒤에 다시 나오고 '다시 만나기'에도 모여요.

## 고칠 때
| 하고 싶은 일 | 파일 |
| --- | --- |
| 회화·짝꿍어휘·어법·내 문장 | `data/cities.js` |
| 도시별 이야기와 움직임 | `data/story.js` (움직임 도구는 `stage.js`) |
| 풍경·건물·사람 / 소품·탈것 그림 | `tools/scene_art.js` / `tools/props_art.js` (작은 것들과 움직이는 이웃은 `tools/small_art.js`) → `python3 tools/scene_art.py <덩이 중국어 앱 폴더> [이름…]` → `art/` |
| 여행 한마디 문장과 간판 | `data/phrases.js` (`SIGNS` 간판 목록, `SIGNX` 사진에서 찾을 때 같은 뜻으로 볼 다른 이름) |
| 사진으로 간판 찾기 | `photo.js`(목록과 견주기), `ocr/`(휴대폰 안에서 글자 읽기, 출처는 `ocr/README.txt`) |
| 성 정보와 이름 풀이, 가 볼 곳 | `data/provinces.js`, `data/provinfo.js` (그림은 `tools/prov_art.js`) |
| 여행팁 | `data/tips.js` |
| 배경에서 지나가는 자전거, 비둘기, 판다 | `data/ambient.js` |
| 홈 지도 | `provview.js`, `data/provmap.js`(성 모양), `data/provgeo.js`(강·호수·장성), 바탕 그림은 `tools/map_bake.py` |
| 여행 장면 지도 | `mapview.js`, `geo.js`(위도·경도 → 자리와 거리), `data/map.js` (Natural Earth 1:50m, 퍼블릭 도메인) |
| 음성·앱 주소 | `config.js` |

고친 뒤에는 `index.html`의 `?v=`를 올려요.

## 사진으로 간판 찾기
사진은 휴대폰 안에서만 읽고 어디로도 보내지 않아요. 처음 쓸 때 `ocr/` 파일 12MB를 받아 휴대폰에 남겨 둬요(`cnOcr1`). `ocr/` 안의 모델을 바꾸면 `ocr/worker.js`의 `BOX` 이름도 올려요. 목록에 간판을 더하면 사진에서도 저절로 찾아요. 한 글자가 흐릿하게 읽히면 '이 간판 같아요', 또렷하게 다른 글자면 목록에 없는 간판으로 봐요.

## 간판 더하기와 덩이에게 알려 주기
간판은 `data/phrases.js`의 `SIGNS`에 한 줄 더하면 돼요. 여덟째 칸에 `{d:'2027-01-11',u:1}`을 적으면 두 주 동안 '새'로 보이고, `u:1`이면 '여행자가 알려 준 간판'이라고 나와요. 한 분류가 열 개를 넘으면 아홉 개씩 쪽으로 나뉘어요. 새 한자가 있으면 `tools/fonts.py`도 돌려요.

'덩이에게 알려 주기'는 `config.js`의 `report`에 받는 곳 주소가 있을 때만 보여요. 받는 쪽은 `tools/jebo/Code.gs`(구글 앱스 스크립트)이고 쓰는 법은 그 파일 맨 위에 있어요. 네모 안에 보이는 사진, 간판 글자, 분류, 본 곳만 보내고 60일 뒤 휴지통으로 가요(휴지통에서 30일 뒤 완전히 지워짐).

크게 보여 주기의 줄 나누기는 `SHOWL`에 문장마다 적어 둬요(`请不要放|香菜。`).

## 도시를 더할 때
도시 수는 코드 어디에도 적혀 있지 않아요. 지도 자리, 거리, 도장첩, 마지막 이야기가 저절로 맞춰져요.
1. `data/cities.js` 끝에 도시를 하나 더해요. 앞 도시와 같은 모양이고 `lon`, `lat`이 꼭 필요해요. `voice:"f"`면 그 도시 사람이 여자 목소리, 없으면 남자 목소리예요.
2. 그림이 아직 없으면 `art:"guilin"`처럼 다른 도시 이름을 적어 빌려 써요. 그림이 생기면 `tools/scene_art.js`의 풍경 `S`, 지도 그림 `I`, 사람 `NP`에 같은 이름으로 더하고 구운 뒤 `art` 줄을 지워요.
3. `data/story.js`에 이야기를 더해요. 없으면 짧은 기본 이야기가 나와요.
4. 지도 그림 자리는 저절로 정해져요. 옮기고 싶으면 `map:{i:[x,y,크기],l:"l"}`(이름표 l 왼쪽, r 오른쪽, b 아래)을 적어요.
5. `node tools/ses_list.js`로 녹음 목록을 새로 뽑고 아래 음성 명령을 실행해요.

## 화면 규칙
만나기는 소리 → 딩동 → 따라 말하기를 저절로 두 번 하고, 두 번을 마쳐야 다음 단추가 열려요(`app.js`의 `meet`, `yourTurn`). 말할 시간은 글자 수로 정해요(`talkMs`).

어느 화면도 스크롤하지 않아요. 넘치는 내용은 `.fitb`가 글자를 조금 줄이고, 목록은 `pager`가 쪽으로 나눠요.

이야기에서는 눈앞 소품(z 900 이상이거나 `m:1`)과 인물이 말상자나 화면 끝에 잘리지 않게 `stage.js`가 카메라를 저절로 맞춰요. 이야기를 고친 뒤 `python3 -m http.server 8124`를 켜고 `python3 tools/check_cut.py 390x844,760x660`으로 모든 장면을 검사해요.

## 중국어 음성
Azure 세 목소리를 써요. 덩이와 낱말은 샤오샤오, 여자와 왕 할머니는 샤오이, 남자는 윈시. `audio/own` → 덩이 중국어 앱·공용 음성 → 휴대폰 목소리 차례로 찾아요. 앱이 쓰는 문장은 모두 `tools/ses_ek.json`에 있고, 맥에서 채워요. 키는 터미널에만 넣어요.

`curl -fsSL https://raw.githubusercontent.com/Jindam1799/deongi_chinese_ko_culture/main/tools/ses_mac.py -o /tmp/deongi_culture.py && python3 /tmp/deongi_culture.py`

## 배경음악
옛 중국 민요 열여섯 곡. 지도에서는 네 곡이 차례로, 도시에서는 그 고장의 노래가 나오고 말소리가 나오면 작아져요. 노래 이름과 도시 짝은 `data/songs.js`, 소리는 `tools/music.py`가 만들어요(`molihua·wuxijing·zizhudiao·mengjiangnu·fengyang`은 덩이 중국어 앱의 음악). 새 도시는 `data/cities.js`에 `song:"molihua"`처럼 적을 수 있어요. 작곡가가 있는 노래는 넣지 않아요.

## 앱에 넣을 때
- 기록은 `localStorage`의 `deongiCNculture1` 하나만 써요.
- `config.js`의 `voiceApp`을 `'audio'`로 바꾸고, 출시할 때 `index.html`의 `noindex` 줄을 지워요.

## 글씨체
한글은 나눔스퀘어라운드(`fonts/round-*.woff2`), 한자는 문카이 GB(`fonts/kai-*.woff2`), 병음과 숫자는 Nunito. 모두 OFL(`fonts/OFL-*.txt`).
새 한자가 생기면 `python3 tools/fonts.py <나눔스퀘어라운드 폴더> <LXGWWenKaiGB-Medium.ttf>` 를 다시 돌리기.

© 2026 JINDAM LANGUAGE LAB (WONJU). 자세한 내용은 [LICENSE](LICENSE).
