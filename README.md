# 덩이의 중국 한 바퀴

씨앗 덩이가 왕 할머니의 여행 지도를 들고 중국 12개 도시를 도는 이야기. 도시마다 여행 회화를 덩어리로 익히고 퀴즈로 도장을 모아요. 덩이 중국어 앱에 들어가기 전 따로 여는 링크예요.

주소: https://jindam1799.github.io/deongi_chinese_ko_culture/

## 흐름
지도 → 덩이가 기차·비행기·낙타로 이동 → 도착 이야기 → 여섯 단계 → 해결 이야기 → 도장과 할머니께 엽서

여섯 단계: 짝꿍 덩어리 만나기(①) · 덩어리 늘리기(②) · 여행 대화(②) · 나만의 문장(③) · 도장 퀴즈 · 1초 툭(④). 틀린 문제는 퀴즈 안에서 세 문제 뒤에 다시 나오고 '다시 만나기'에도 모여요.

## 고칠 때
| 하고 싶은 일 | 파일 |
| --- | --- |
| 회화·짝꿍어휘·어법·내 문장 | `data/cities.js` |
| 도시별 이야기와 움직임 | `data/story.js` (움직임 도구는 `stage.js`) |
| 풍경·건물·사람·소품 그림 | `tools/scene_art.js` → `python3 tools/scene_art.py <덩이 중국어 앱 폴더> [이름…]` → `art/` |
| 지도 | `mapview.js`, `data/map.js` (Natural Earth 1:50m, 퍼블릭 도메인) |
| 음성·앱 주소 | `config.js` |

고친 뒤에는 `index.html`의 `?v=`를 올려요.

## 중국어 음성
`audio/own` → 덩이 중국어 앱·공용 음성 → 휴대폰 목소리 차례로 찾아요. 아직 녹음이 없는 문장은 `tools/ses_ek.json`에 있고, 맥에서 채워요.

`curl -fsSL https://raw.githubusercontent.com/Jindam1799/deongi_chinese_ko_culture/main/tools/ses_mac.py -o /tmp/deongi_culture.py && python3 /tmp/deongi_culture.py`

## 앱에 넣을 때
- 기록은 `localStorage`의 `deongiCNculture1` 하나만 써요.
- `config.js`의 `voiceApp`을 `'audio'`로 바꾸고, 출시할 때 `index.html`의 `noindex` 줄을 지워요.

© 2026 JINDAM LANGUAGE LAB (WONJU). 자세한 내용은 [LICENSE](LICENSE).
