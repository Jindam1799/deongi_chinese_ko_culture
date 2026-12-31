/* © 2026 JINDAM LANGUAGE LAB (WONJU) · 덩이의 여행 이야기 대본
 * a 도착 이야기 · z 배운 말이 통한 뒤의 장면 · bye 엽서 · next 다음 도시로
 * 한 줄 = [말하는 이(n 이야기·d 덩이·u 왕 할머니·p 그 도시 사람), 글, [중국어,병음] 또는 0, 움직임]
 * 움직임의 s 는 stage.js 무대. d 덩이, p 사람, 나머지는 소품 이름 */
(function(){
function come(s,x,y){s.walk('d',x||450,y||705,1500)}
function meet(s,x,y){s.to('p',{o:1},10);s.walk('p',x||585,y||712,1300)}
function jump(s){s.anim('d','a-jump',700)}
window.STORY={
intro:{at:'home',npc:'u',a:[
 ['n','북경에 온 지 어느덧 한참. 오늘 덩이는 빨간 리본을 준 <b>왕 할머니</b> 댁에 놀러 왔어요.',0,function(s){s.fx('petal').cam(500,560,1.25,0).wide(2600);come(s,440)}],
 ['u','덩이 왔구나! 마침 보여 줄 게 있었단다.',0,function(s){meet(s);s.after(1300,function(){s.anim('p','a-nod',900);s.emo('d','♪')})}],
 ['n','할머니가 꺼낸 것은 젊을 때 그린 <b>여행 지도</b>. 가 보고 싶던 도시마다 점이 찍혀 있는데, 도장은 하나도 없었어요.',0,function(s){s.add('map','map',560,640,.2,{o:0,z:900});s.to('map',{x:500,y:470,s:1.5,o:1},900);s.anim('map','a-float');s.cam(500,520,1.3,1300)}],
 ['u','가 보고 싶은 데는 많았는데, 이제 먼 길은 힘들구나. 덩이가 대신 다녀와서 <b>이야기</b>를 들려주겠니?',0,function(s){s.wide();s.emo('p','…');s.anim('d','a-tilt',1200)}],
 ['d','좋아요! 도시마다 <b>도장 하나, 덩어리 하나</b>씩 담아 올게요!',0,function(s){jump(s);s.after(500,function(){jump(s);s.to('map',{x:452,y:672,s:.3},800)});s.emo('d','!')}],
 ['u','말은 덩어리로 꺼내면 된단다. 틀려도 괜찮아. 길에서 또 만나면 되지.',['慢慢来！','Mànmàn lái!'],function(s){s.del('map');s.anim('p','a-wave');s.fx('spark')}]]},
outro:{at:'home',npc:'u',a:[
 ['n','지도 속 도시를 모두 돌고, 덩이가 다시 왕 할머니 댁 문을 두드렸어요.',0,function(s){s.tint('#ff8a4a',.16);s.cam(500,560,1.3,0).wide(2400);come(s,450)}],
 ['d','할머니, 저 왔어요! 지도에 <b>도장</b>을 다 채웠어요!',0,function(s){meet(s);jump(s);s.emo('p','!');s.fx('petal')}],
 ['u','어머나, 지도가 빨간 도장으로 가득하구나. 구이린엔 정말 비가 왔니?',0,function(s){s.add('map','map2',450,672,.3,{o:0,z:900});s.to('map',{x:500,y:480,s:1.5,o:1},900);s.anim('map','a-float');s.cam(500,520,1.25)}],
 ['d','네! 비가 왔지만, 풍경은 더 아름다웠어요.',['虽然下雨了，但是风景更美！','Suīrán xià yǔ le, dànshì fēngjǐng gèng měi!'],function(s){s.wide();jump(s)}],
 ['n','덩이는 밤이 깊도록 이야기했어요. 할머니는 눈을 감고, 덩이의 말을 따라 지도를 한 바퀴 돌았답니다.',0,function(s){s.tint('#1a1f5a',.5,2200);s.fx('light');s.to('map',{y:430,s:1.7},1600)}],
 ['u','고맙다, 덩이야. 네 덕분에 나도 다녀온 것 같구나.',['谢谢你，我好像也去了一趟！','Xièxie nǐ, wǒ hǎoxiàng yě qùle yí tàng!'],function(s){s.emo('p','♥');s.after(700,function(){s.emo('d','♥')});s.walk('d',520,708,900)}],
 ['n','덩어리로 익히면, 중국어가 툭! 지도는 언제든 다시 펼칠 수 있어요.',0,function(s){s.fx('burst');jump(s);s.sfx('stamp')}]]},

guilin:{ride:'train',who:'매표원',go:'첫 도시는 남쪽! 산과 강이 그림 같은 <b>구이린</b>으로 가요.',
 a:[
 ['n','붓으로 세운 듯한 봉우리가 안개 속에 겹겹이 서 있었어요. 여기는 <b>리강</b>이에요.',0,function(s){s.to('d',{x:760,y:742},0);s.cam(500,330,1.55,0).wide(4200);s.add('raft','raft',330,650,.62,{m:1});s.to('raft',{x:470},9000,'linear');s.anim('raft','a-sway');s.add('bird','egret',290,420,.8);s.to('bird',{x:760,y:300},7000,'linear');s.anim('bird','a-flap')}],
 ['d','어디서 본 풍경인데… 아! 이 그림이랑 똑같아요!',0,function(s){s.to('d',{x:700,y:742},10);s.walk('d',622,738,1300);s.add('bill','bill',560,620,.2,{o:0,z:900});s.after(900,function(){s.to('bill',{x:500,y:420,s:1.5,o:1},700);s.anim('bill','a-float');s.emo('d','!')})}],
 ['n','싱핑 근처 풍경은 중국 <b>20위안 지폐</b> 뒷면에도 그려져 있어요.',0,function(s){s.cam(500,470,1.35);s.to('bill',{y:380,s:1.7},900)}],
 ['n','그때, 후두둑! <b>비</b>가 내리기 시작했어요.',0,function(s){s.del('bill');s.wide(900);s.fx('rain').tint('#4a6a80',.22).pop('후두둑!',500,470);s.anim('d','a-shiver',1600);s.emo('d','땀')}],
 ['d','힝, 비가 오네요. 뗏목은 다음에 탈까요…',0,function(s){s.anim('d','a-droop')}],
 ['p','잠깐만요! 비 오는 날 산수가 얼마나 예쁜데요. 표 사러 오셨지요?',0,function(s){s.anim('d','');s.to('p',{o:1,x:735},10);s.walk('p',680,734,900);s.emo('d','?')}],
 ['n','뗏목을 타려면 표부터 사야 해요. 덩어리를 몇 개 챙겨서 말해 봐요!',0,function(s){s.anim('p','a-wave');jump(s)}]],
 z:[
 ['p','표 여기 있어요! 열 시에 출발합니다.',['十点开船！','Shí diǎn kāi chuán!'],function(s){s.fx('rain').tint('#4a6a80',.18);s.to('d',{x:622,y:738},10);s.to('p',{x:680,y:734,o:1},10);s.add('raft','raft',330,690,1.05,{m:1});s.to('raft',{x:480},2200);s.anim('raft','a-sway')}],
 ['n','덩이는 뗏목에 폴짝 올라탔어요. 빗방울이 강물에 동그라미를 그렸지요.',0,function(s){s.to('p',{o:0},400);s.anim('d','a-jump',700);s.to('d',{x:440,y:684,z:950},700);s.after(800,function(){s.to('raft',{x:640,y:660,s:.85},7000,'linear');s.to('d',{x:606,y:650,s:.85},7000,'linear');s.anim('d','a-sway')})}],
 ['n','안개가 걷히자, 비에 씻긴 봉우리가 초록으로 빛났어요.',0,function(s){s.fx('rain',false).fx('spark').tint('#ffe9a0',.16);s.cam(500,400,1.35,2600);s.add('bird','egret',300,380,.9);s.to('bird',{x:740,y:240},6000,'linear');s.anim('bird','a-flap')}],
 ['d','비가 왔지만, 풍경은 더 아름다워요!',['虽然下雨了，但是风景更美了！','Suīrán xià yǔ le, dànshì fēngjǐng gèng měi le!'],function(s){s.wide();s.emo('d','♥');s.anim('d','a-jump',700)}]],
 bye:'할머니, 비가 왔지만 풍경은 더 아름다웠어요!',next:'뱃사공 아저씨가 그랬어요. "북쪽 장자제엔 하늘에 뜬 산이 있지!"'},

zhangjiajie:{ride:'train',who:'관광객',go:'구이린에서 북쪽으로! 돌기둥 산이 솟은 <b>장자제</b>로 가요.',
 a:[
 ['n','사암 봉우리 수천 개가 기둥처럼 솟아 있어요. 영화 속 <b>떠다니는 산</b>의 모티브로도 알려졌어요.',0,function(s){s.cam(520,300,1.6,0).wide(4600);s.add('g1','gondola',300,268,.9,{z:3});s.to('g1',{x:690,y:226},9000,'linear');s.anim('g1','a-sway')}],
 ['d','우아, 저 상자가 절벽을 타고 올라가요!',0,function(s){come(s,440);s.add('cab','cabin',355,590,1,{z:3,m:1});s.after(500,function(){s.to('cab',{y:340},4200,'ease-in-out');s.cam(400,430,1.6,1600)})}],
 ['n','절벽에 붙어 300m 넘게 올라가는 <b>바이룽 엘리베이터</b>예요. 늘 줄이 길지요.',0,function(s){s.to('cab',{y:590},3600,'ease-in-out')}],
 ['n','어라? 원숭이 한 마리가 난간 위에서 덩이를 빤히 봐요.',0,function(s){s.wide(1000);s.add('mk','monkey',700,612,1,{z:610});s.to('mk',{x:520},1500,'linear');s.anim('mk','a-walk',1500);s.after(1500,function(){s.emo('mk','?');s.emo('d','!')})}],
 ['d','저기 유리 다리도 건너는 거예요? 발밑이 다 보이는데요!',0,function(s){s.to('mk',{x:300},1400);s.cam(500,470,1.7,1500);s.anim('d','a-shiver',2200);s.emo('d','땀')}],
 ['p','하하, 저도 올라서자마자 다리가 풀렸어요. 그래도 아주 안전해요.',0,function(s){s.wide();meet(s);s.after(1300,function(){s.anim('p','a-nod',900)})}],
 ['n','우선 줄부터 서야겠지요? 얼마나 기다리는지 물어봐요.',0,function(s){jump(s)}]],
 z:[
 ['n','한 시간을 기다려, 드디어 덩이 차례! 엘리베이터가 쑥 올라가요.',0,function(s){s.to('d',{x:420},10);s.add('cab','cabin',355,590,1.05,{z:3,m:1});s.to('d',{x:360,s:.4,o:0},900);s.after(900,function(){s.to('cab',{y:332},2600,'ease-in');s.cam(420,380,1.7,1800)})}],
 ['d','나왔다! 산이 구름 위에 떠 있어요!',['一出电梯，就看到了很多山峰。','Yì chū diàntī, jiù kàndàole hěn duō shānfēng.'],function(s){s.to('d',{x:372,y:500,s:.62,o:1,z:4},10);s.cam(500,400,1.5,1500);s.emo('d','!');s.fx('light')}],
 ['n','한 걸음, 또 한 걸음. 덩이가 유리 다리를 건너기 시작했어요.',0,function(s){s.cam(500,470,1.8,1400);s.to('d',{x:500,y:514},3000,'linear');s.anim('d','a-shiver')}],
 ['n','바람이 휭! 다리가 흔들흔들. 그래도 덩이는 멈추지 않았어요.',0,function(s){s.anim('d','a-tilt');s.to('d',{x:640,y:498},3000,'linear');s.cam(610,470,1.6,2600);s.fx('leaf').pop('휭!',430,420)}],
 ['d','다리에 오르자마자 힘이 풀렸는데… 건넜다!',['一上玻璃桥，腿就软了！','Yí shàng bōlíqiáo, tuǐ jiù ruǎn le!'],function(s){s.wide();s.fx('leaf',false).fx('spark');s.anim('d','a-jump',700);s.emo('d','♪')}]],
 bye:'할머니, 유리 다리에 올라서자마자 다리가 풀렸어요!',next:'높은 곳이 조금 덜 무서워졌어요. 이번엔 진짜 설산이에요!'},

lijiang:{ride:'plane',who:'민박 사장님',go:'서쪽으로 훌쩍! 물길이 흐르는 옛 마을 <b>리장</b>으로 가요.',
 a:[
 ['n','딸랑딸랑, 물레방아가 돌아가요. <b>리장 고성</b>은 800년 넘게 이어진 마을이에요.',0,function(s){s.add('wh','wheel',508,566,.8,{z:2});s.anim('wh','a-spin');s.cam(500,560,1.9,0).wide(4000);come(s,430)}],
 ['n','골목마다 맑은 물길이 흐르고, <b>나시족</b> 전통 집을 고친 민박에는 등불이 걸려 있어요.',0,function(s){s.cam(600,520,1.45,2200);s.fx('petal')}],
 ['d','저기 하얀 건 구름이에요?',0,function(s){s.cam(500,270,1.7,1800);s.emo('d','?')}],
 ['p','옥룡설산이랍니다. 해발 <b>5,596m</b>! 구름보다 높지요.',0,function(s){s.after(900,function(){s.wide(1500);meet(s,560)})}],
 ['d','가 보고 싶어요! 아, 그런데 너무 졸려요…',0,function(s){jump(s);s.after(900,function(){s.anim('d','a-droop');s.emo('d','…')})}],
 ['p','먼 길 왔군요. 오늘은 우리 민박에서 푹 쉬고 내일 가요.',0,function(s){s.anim('p','a-nod',900);s.tint('#ff9a5a',.2,1500)}],
 ['n','먼저 체크인! 숙소에서 쓰는 덩어리를 챙겨 봐요.',0,function(s){s.anim('d','');jump(s)}]],
 z:[
 ['p','객실 카드 여기 있어요. 3층이에요!',['这是您的房卡，三楼。','Zhè shì nín de fángkǎ, sān lóu.'],function(s){s.tint('#1a2458',.42);s.fx('light');s.add('wh','wheel',508,566,.8,{z:2});s.anim('wh','a-spin');s.to('d',{x:440},10);s.to('p',{x:560,o:1},10)}],
 ['n','덩이는 물소리를 들으며 쿨쿨. 그리고 다음 날 아침 7시!',0,function(s){s.to('p',{o:0},500);s.anim('d','a-droop');s.emo('d','…');s.after(1600,function(){s.tint('#ffd98a',.12,1200).fx('light',false);s.anim('d','a-jump',700)})}],
 ['n','케이블카가 4,500m를 넘어 올라갔어요. 숨이 조금 가빠요.',0,function(s){s.to('d',{o:0},300);s.add('gd','gondola',300,560,1.2,{z:3,m:1});s.to('gd',{x:505,y:240,s:.7},4600,'linear');s.anim('gd','a-sway');s.cam(480,360,1.6,2400)}],
 ['d','해냈다! 고성도, 설산도 다 봤어요!',['除了古城，还要去玉龙雪山！','Chúle gǔchéng, hái yào qù Yùlóng Xuěshān!'],function(s){s.fx('snow');s.to('d',{x:506,y:234,s:.7,o:1,z:9},10);s.cam(506,240,2,1500);s.anim('d','a-jump',700);s.emo('d','!')}]],
 bye:'할머니, 고성 말고 옥룡설산에도 다녀왔어요!',next:'설산에서 덜덜 떨었더니, 사장님이 웃어요. "진짜 추위는 하얼빈이지!"'},

harbin:{ride:'plane',who:'아이스크림 사장님',go:'남서쪽에서 북동쪽 끝까지! 얼음의 도시 <b>하얼빈</b>으로 가요.',
 a:[
 ['n','한겨울 하얼빈은 <b>영하 20~30도</b>. 별명은 얼음의 도시, 빙청(冰城)이에요.',0,function(s){s.fx('snow');s.cam(560,380,1.6,0).wide(4200);come(s,430,712);s.after(1500,function(){s.anim('d','a-shiver')})}],
 ['d','으, 으, 으추워요! 리본까지 얼겠어요!',0,function(s){s.emo('d','땀');s.cam(430,640,1.6,1200)}],
 ['n','그런데 이상해요. 다들 눈을 맞으며 뭔가를 맛있게 먹고 있어요.',0,function(s){s.wide(1300);s.add('ic','ice',470,560,.3,{o:0,z:900});s.after(900,function(){s.to('ic',{x:500,y:470,s:1.9,o:1},700);s.anim('ic','a-float')})}],
 ['d','아이스크림을요? 이 추위에요? 안 녹아요?',0,function(s){s.anim('d','a-tilt',1500);s.emo('d','?')}],
 ['p','바깥이 냉장고보다 더 추운걸! 우린 추울수록 더 먹고 싶어요.',0,function(s){s.to('ic',{o:0},300);meet(s,590,716);s.after(1300,function(){s.anim('p','a-wave')})}],
 ['n','<b>중앙대가</b>에서는 아이스크림을 냉장고 없이 길에 내놓고 팔아요. 하나 사 볼까요?',0,function(s){s.anim('d','a-jump',700);s.emo('d','♪')}]],
 z:[
 ['p','우유 맛 하나 나왔습니다!',0,function(s){s.fx('snow');s.to('d',{x:440,y:712},10);s.to('p',{x:590,y:716,o:1},10);s.add('ic','ice',560,660,.8,{z:900});s.to('ic',{x:478,y:690},900)}],
 ['d','앙! …어? 차가운데 맛있어요. 하나 더 먹고 싶어요!',['越冷越想吃冰棍！','Yuè lěng yuè xiǎng chī bīnggùn!'],function(s){s.anim('d','a-jump',700);s.after(700,function(){s.to('ic',{s:.2,o:0},400);s.emo('d','♥')})}],
 ['n','오후 4시 반, 해가 지자… 하나, 둘, 셋!',0,function(s){s.to('p',{o:0},400);s.tint('#050a30',.62,1200);s.cam(540,430,1.4,2000)}],
 ['n','얼음 성에 <b>오색 불빛</b>이 켜졌어요! 날이 어두울수록 더 예뻐요.',0,function(s){s.sfx('stamp').pop('반짝!',500,520);s.tint('#7a5aff',.12,600);s.fx('light').fx('burst');s.anim('d','a-jump',700)}]],
 bye:'할머니, 여기 사람들은 추울수록 아이스크림이 더 먹고 싶대요!',next:'고속열차를 타면 북경이에요. 할머니께 잠깐 들를 수 있겠어요!'},

beijing:{ride:'train',who:'고궁 직원',go:'할머니 댁 가까이로! 황제가 살던 궁궐, <b>베이징 고궁</b>으로 가요.',
 a:[
 ['n','<b>고궁</b>은 약 500년 동안 명나라와 청나라 황제들이 살던 궁궐이에요. 자금성이라고도 불러요.',0,function(s){s.cam(500,330,1.7,0).wide(4400);s.add('kt','kite',330,260,.9,{m:1});s.to('kt',{x:640,y:150},9000,'ease-in-out');s.anim('kt','a-sway')}],
 ['d','방이 도대체 몇 개예요? 하나, 둘, 셋…',0,function(s){come(s,440);s.after(1500,function(){s.cam(500,460,1.6,1600);s.emo('d','?')})}],
 ['n','<b>9,999칸 반</b>이라는 전설이 있어요. 하늘나라 궁전이 1만 칸이라, 황제는 반 칸 적게 지었대요.',0,function(s){s.cam(500,380,1.9,2400);s.fx('light')}],
 ['p','잠깐! 예약하셨어요? 여권도 보여 주세요.',0,function(s){s.wide(1000).fx('light',false);meet(s);s.emo('d','!')}],
 ['d','네! 여권은 여기… 어? 여기도 없고, 저기도 없고!',0,function(s){s.anim('d','a-tilt');s.after(1500,function(){s.add('ps','passport',440,600,.3,{o:0,z:900});s.to('ps',{y:560,s:1.7,o:.45},500);s.emo('d','땀')})}],
 ['n','여권을 할머니 댁에 두고 왔나 봐요. 이럴 때 꺼낼 덩어리를 챙겨요!',0,function(s){s.to('ps',{o:0},400);s.anim('d','a-shiver',900)}]],
 z:[
 ['n','덩이는 바람처럼 달려 할머니 댁으로! 슈웅!',0,function(s){s.to('p',{x:600,o:1},10);s.to('d',{x:440},10);s.after(300,function(){s.walk('d',230,705,900).pop('슈웅!',400,560)});s.emo('p','?')}],
 ['d','헉헉… 여, 여권 가져왔어요!',0,function(s){s.walk('d',460,705,900);s.add('ps','passport',480,670,1,{o:0,z:900});s.after(900,function(){s.to('ps',{y:560,s:1.8,o:1},600);s.anim('ps','a-float')})}],
 ['p','확인했습니다. 천천히 관람하세요. 대략 세 시간 걸려요.',['大概要三个小时。','Dàgài yào sān ge xiǎoshí.'],function(s){s.anim('p','a-nod',900);s.after(700,function(){s.to('ps',{o:0},300);s.sfx('ok')})}],
 ['n','덩이는 돌계단을 폴짝폴짝 올라갔어요. 금빛 지붕이 눈앞에 펼쳐졌지요.',0,function(s){s.to('p',{o:0},400);s.to('d',{x:500,y:620,s:.7},2200,'linear');s.anim('d','a-walk',2200);s.cam(500,440,1.6,2400);s.after(2200,function(){s.fx('spark');s.emo('d','♪')})}]],
 bye:'할머니, 고궁엔 도대체 방이 몇 개예요?',next:'할머니가 만두를 싸 주셨어요. "이번엔 더 옛날로 가 보렴. 시안이란다."'},

xian:{ride:'train',who:'박물관 직원',go:'2천 년 전으로! 병마용이 잠들어 있던 <b>시안</b>으로 가요.',
 a:[
 ['n','1974년, 우물을 파던 농민들이 흙으로 빚은 병사 머리를 발견했어요.',0,function(s){s.tint('#1a0f08',.7,0);s.cam(500,520,2.3,0);s.after(700,function(){s.tint('#1a0f08',.25,2600);s.cam(500,470,1.5,3800)})}],
 ['n','진시황의 무덤을 지키는 <b>병마용</b>이에요. 병사와 말이 약 8천 점, 얼굴이 모두 다르다고 알려져 있어요.',0,function(s){s.tint('#1a0f08',0,1500);s.cam(400,560,2.1,1800);s.after(2000,function(){s.cam(600,560,2.1,2600)})}],
 ['d','장군님, 궁수님, 말 탄 기병님! 여기 보세요, 찰칵!',0,function(s){s.wide(1200);come(s,440,722);s.add('bg','bag',404,724,.9,{z:721});s.add('cm','camera',474,690,1,{z:900});s.after(1500,function(){s.flash().pop('찰칵!',560,560)});s.after(2100,function(){s.flash()})}],
 ['n','덩이가 사진에 푹 빠진 사이, 옆에 둔 가방이 슬금슬금…',0,function(s){s.after(400,function(){s.to('bg',{x:240},2600,'linear')});s.after(1500,function(){s.flash()})}],
 ['d','어? 어어? 내 가방! 여권도 그 안에 있는데!',0,function(s){s.del('bg');s.del('cm');s.anim('d','a-shiver');s.emo('d','!');s.cam(440,660,1.7,900)}],
 ['p','무슨 일이세요? 천천히 말해 보세요.',0,function(s){s.wide(900);meet(s,580,728);s.anim('d','a-droop')}],
 ['n','괜찮아요. 어떤 가방인지, 어디서 잃어버렸는지 덩어리로 말하면 찾을 수 있어요.',0,function(s){s.anim('d','');jump(s)}]],
 z:[
 ['p','검은색 가방… 잠시만요. 혹시 이거예요?',['你看，是这个吗？','Nǐ kàn, shì zhège ma?'],function(s){s.to('d',{x:430,y:722},10);s.to('p',{x:580,y:728,o:1},10);s.add('bg','bag',560,700,.5,{o:0,z:900});s.after(900,function(){s.to('bg',{x:505,y:640,s:1.7,o:1},700);s.anim('bg','a-float')})}],
 ['d','맞아요, 바로 이거예요! 어디 있었어요?',0,function(s){s.anim('d','a-jump',700);s.emo('d','!');s.fx('spark')}],
 ['p','한 관광객이 주워서 맡겨 주셨어요. 앞으로는 조심하세요!',['刚才被一个游客捡到了。','Gāngcái bèi yí ge yóukè jiǎndào le.'],function(s){s.to('bg',{x:364,y:726,s:.8,z:721},900);s.anim('p','a-nod',900)}],
 ['n','덩이는 병사들에게 꾸벅 인사했어요. 그런데… 방금 장군님이 웃은 것 같지 않아요?',0,function(s){s.to('p',{o:0},400);s.anim('d','a-nod',900);s.after(900,function(){s.cam(420,590,2.3,1800)});s.after(2700,function(){s.fx('light')})}]],
 bye:'할머니, 병마용은 농민들이 발견한 거래요!',next:'가방을 찾고 나니 배가 꼬르륵. 맛있는 도시, 광저우로 가요!'},

guangzhou:{ride:'train',who:'찻집 종업원',go:'남쪽 끝 따뜻한 도시로! 딤섬의 고장 <b>광저우</b>로 가요.',
 a:[
 ['n','이른 아침, 찻집 문을 열자 김이 모락모락. 할아버지들이 새장을 걸어 두고 이야기꽃을 피워요.',0,function(s){s.cam(366,170,2,0).wide(4200);s.steam('a',392,620,1.2).steam('b',592,640,1.2);come(s,430,730)}],
 ['n','광저우 사람들은 아침에 차를 마시며 딤섬을 먹어요. <b>아침 차 문화</b>예요.',0,function(s){s.cam(500,640,1.6,1800);s.add('tp','teapot',640,600,.4,{o:0,z:900});s.after(900,function(){s.to('tp',{x:540,y:560,s:1.2,o:1,r:-14},800)})}],
 ['d','킁킁, 새우 딤섬 냄새! 전부 다 먹을래요!',0,function(s){s.to('tp',{o:0},300);s.wide(900);jump(s);['a1','a2','a3','a4'].forEach(function(k,i){s.after(300+i*260,function(){s.add(k,'steamer',420,560-i*24,1.1,{z:900+i})})})}],
 ['p','호호, 천천히요. 먼저 차, 그다음에 딤섬이랍니다.',0,function(s){['a1','a2','a3','a4'].forEach(function(k){s.to(k,{o:0},300)});meet(s,590,738);s.after(1300,function(){s.anim('p','a-wave')})}],
 ['n','<b>이충량젠</b>(一盅两件), 차 한 주전자에 딤섬 두 가지라는 말이 있어요. 남으면 포장도 돼요.',0,function(s){s.add('t1','steamer',455,600,1.3,{z:900});s.add('t2','steamer',545,600,1.3,{z:900});s.anim('t1','a-float');s.anim('t2','a-float')}],
 ['n','주문부터 계산까지, 덩어리로 해 봐요!',0,function(s){s.to('t1',{o:0},300);s.to('t2',{o:0},300);jump(s)}]],
 z:[
 ['p','보이차 먼저 나왔습니다!',['先喝茶，再吃点心！','Xiān hē chá, zài chī diǎnxin!'],function(s){s.steam('a',392,620,1.2).steam('b',592,640,1.2);s.to('d',{x:430,y:730},10);s.to('p',{x:590,y:738,o:1},10);s.add('tp','teapot',560,640,1,{z:900});s.to('tp',{x:480,y:600,r:-18,s:1.3},1000)}],
 ['n','호로록 한 모금, 새우 딤섬 하나. 호로록 한 모금, 차슈바오 하나.',0,function(s){s.to('tp',{o:0},300);[0,1,2].forEach(function(i){s.add('q'+i,'steamer',460+i*52,610-i%2*20,1.1,{z:900});s.after(700+i*700,function(){s.to('q'+i,{s:.1,x:430,y:700,o:0},450);s.anim('d','a-jump',500)})})}],
 ['d','배가 동글동글해졌어요. 원래도 동글동글하지만요!',0,function(s){s.pop('빵빵!',520,560);s.to('d',{s:1.35},600);s.emo('d','♪')}],
 ['p','남은 건 포장해 드릴게요. 또 오세요!',['马上帮您打包！','Mǎshàng bāng nín dǎbāo!'],function(s){s.anim('p','a-nod',900);s.add('bx','box',560,650,.5,{z:900});s.to('bx',{x:480,y:690,s:.9},900);s.after(900,function(){s.to('d',{s:1},700);s.emo('d','♥')})}]],
 bye:'할머니, 먼저 차를 마시고 그다음에 딤섬을 먹었어요!',next:'바로 옆 도시는 하루가 다르게 자란대요. 선전이에요!'},

shenzhen:{ride:'train',who:'편의점 점원',go:'기차로 금방! 어촌에서 대도시가 된 <b>선전</b>으로 가요.',
 a:[
 ['n','40여 년 전, 이곳은 작은 마을과 <b>어촌</b>이 모여 있던 바닷가였어요.',0,function(s){s.tint('#d9b27a',.5,0);s.cam(388,620,2.4,0);s.add('bd','egret',300,520,.6);s.to('bd',{x:560,y:430},6000,'linear');s.anim('bd','a-flap')}],
 ['n','1980년 경제특구가 된 뒤, 쑥쑥 자라서 인구 <b>1,700만 명</b>이 넘는 대도시가 되었지요.',0,function(s){s.tint('#d9b27a',0,2400);s.cam(450,380,1.5,3200)}],
 ['d','건물이 자꾸자꾸 높아져요! 고개가 뒤로 넘어가겠어요.',0,function(s){s.wide(1500);come(s,440,712);s.add('tx','taxi',230,752,1);s.after(500,function(){s.to('tx',{x:820},3600,'linear')});s.after(1600,function(){s.anim('d','a-tilt',1500)})}],
 ['n','목이 마른 덩이는 편의점에서 물 한 병과 간식을 골랐어요.',0,function(s){s.walk('d',500,705,1000);s.cam(600,580,1.6,1600)}],
 ['p','결제는 QR로 하시겠어요, 현금으로 하시겠어요?',0,function(s){s.wide(1000);meet(s,600,714);s.add('ph','phone',560,600,.4,{o:0,z:900});s.after(1000,function(){s.to('ph',{x:540,y:520,s:1.3,o:1},600)})}],
 ['d','어… 저는 아직 결제 앱이 없는데요!',0,function(s){s.emo('d','땀');s.anim('d','a-shiver',1200);s.to('ph',{o:0},700)}],
 ['n','이럴 땐 어떻게 말할까요? 결제할 때 쓰는 덩어리를 챙겨요!',0,function(s){jump(s)}]],
 z:[
 ['d','현금 써도 돼요?',['可以用现金吗？','Kěyǐ yòng xiànjīn ma?'],function(s){s.to('d',{x:460,y:712},10);s.to('p',{x:600,y:714,o:1},10);s.add('cs','cash',480,640,.4,{z:900});s.to('cs',{x:530,y:590,s:1.6},900)}],
 ['p','그럼요! 요즘은 현금 쓰는 사람이 점점 줄지만요.',0,function(s){s.anim('p','a-nod',900);s.after(500,function(){s.to('cs',{o:0},300);s.sfx('ok')})}],
 ['n','초록 택시를 타고 전망대로! 창밖으로 반짝이는 건물이 휙휙 지나가요.',0,function(s){s.to('p',{o:0},300);s.add('tx','taxi',250,752,1.1);s.to('tx',{x:450},1100);s.after(1100,function(){s.to('d',{x:450,y:728,s:.6,o:0},400)});s.after(1600,function(){s.to('tx',{x:860},2200,'ease-in')})}],
 ['d','제일 높은 데서 보니까, 도시가 별처럼 빛나요!',['深圳越来越大了！','Shēnzhèn yuè lái yuè dà le!'],function(s){s.tint('#101a50',.5,1500);s.fx('light');s.to('d',{x:426,y:262,s:.8,o:1,z:9},10);s.cam(426,300,1.7,1800);s.after(900,function(){s.anim('d','a-jump',700);s.emo('d','!')})}]],
 bye:'할머니, 선전은 점점 커지고 있어요!',next:'할머니 선물을 사고 싶어요. 세계의 시장, 이우로 가요!'},

yiwu:{ride:'train',who:'가게 사장님',go:'선물 사러! 세계의 시장 <b>이우</b>로 가요.',
 a:[
 ['n','끝이 안 보이는 시장! 이우 <b>국제상무성</b>에는 가게가 7만여 개나 있어요.',0,function(s){s.cam(330,430,2.1,0);s.after(200,function(){s.cam(670,430,2.1,3400)});s.after(3600,function(){s.wide(1600)})}],
 ['n','세계 곳곳의 <b>크리스마스 장식</b>도 상당수가 이곳을 거쳐 간다고 알려져 있어요.',0,function(s){s.wide(900);s.fx('light');come(s,430)}],
 ['d','할머니 댁 마당에 반짝이는 트리를 놓아 드리고 싶어요!',0,function(s){s.add('tr','tree',500,640,.4,{o:0,z:900});s.to('tr',{y:600,s:1.7,o:1},800);s.anim('tr','a-float');s.emo('d','♥')}],
 ['p','어서 와요! 이 트리는 30위안. 많이 사면 싸게 줄게요.',0,function(s){s.to('tr',{x:520,y:690,s:1},700);s.anim('tr','');meet(s,610,716)}],
 ['d','30위안이요? 음… 옆 가게는 28위안이던데…',0,function(s){s.anim('d','a-tilt',1600);s.emo('d','…')}],
 ['n','도매시장에서는 <b>흥정</b>이 기본이에요. 진짜 깎고 싶은 표정으로, 툭!',0,function(s){s.cam(500,640,1.5,1200);s.after(1200,function(){jump(s)})}]],
 z:[
 ['d','사장님, 좀 싸게 해 주세요!',['老板，能便宜一点儿吗？','Lǎobǎn, néng piányi yìdiǎnr ma?'],function(s){s.to('d',{x:430},10);s.to('p',{x:610,y:716,o:1},10);s.add('tr','tree',520,690,1);s.anim('d','a-jump',700);s.after(900,function(){s.emo('p','…')})}],
 ['p','허허, 졌다 졌어! 28위안에 가져가요.',0,function(s){s.pop('28!',520,540);s.emo('p','!');s.anim('p','a-nod',900);s.sfx('ok');s.anim('tr','a-jump',700);s.fx('spark')}],
 ['n','트리는 상자에 쏙! 손수레를 타고 할머니 댁으로 출발해요.',0,function(s){s.to('tr',{s:.2,o:0},500);s.add('bx','box',520,690,.2,{z:700});s.after(400,function(){s.to('bx',{s:1.1},400)});s.after(1000,function(){s.add('ct','cart',800,740,1);s.to('ct',{x:560},900)});s.after(2000,function(){s.to('bx',{o:0},200);s.to('ct',{x:180},2400,'ease-in')})}],
 ['d','할머니, 며칠만 기다리세요!',0,function(s){s.anim('d','a-wave');s.emo('d','♥');s.fx('light')}]],
 bye:'할머니, "좀 싸게 해 주세요!"가 통했어요!',next:'선물은 부치고 가볍게 출발! 밤이 예쁜 상하이로 가요.'},

shanghai:{ride:'train',who:'호텔 프런트',go:'밤이 빛나는 도시, <b>상하이</b>로 가요.',
 a:[
 ['n','황푸강 건너로 동방명주와 상하이타워가 반짝여요. 여기는 <b>와이탄</b>!',0,function(s){s.cam(560,330,1.7,0).wide(4600);s.fx('light');s.add('fy','ferry',240,650,.75,{z:600});s.to('fy',{x:780},15000,'linear');s.anim('fy','a-sway')}],
 ['n','공원 한쪽에는 우산이 줄지어 있어요. 부모님들이 자녀 소개를 붙이고 짝을 찾는 <b>맞선 코너</b>래요.',0,function(s){come(s,500,732);s.cam(400,730,1.7,1800)}],
 ['d','남, 30세… 여, 28세… 덩이, 씨앗! 저도 붙여 볼까요?',0,function(s){s.emo('d','?');s.after(900,function(){s.anim('d','a-jump',700)})}],
 ['p','손님, 여기 계셨군요. 야경은 밤 10시쯤 꺼지니 서두르세요!',0,function(s){s.wide(1100);meet(s,600,740);s.emo('d','!')}],
 ['n','그때 하늘이 우르릉. 일기예보에서 <b>오늘 밤 비</b>가 온대요.',0,function(s){s.tint('#0a0f30',.4,900);s.after(700,function(){s.flash().pop('우르릉!',520,430)});s.anim('d','a-shiver',1500)}],
 ['n','비가 오면? 안 오면? <b>만약</b>을 말하는 덩어리를 챙겨요!',0,function(s){s.tint('#0a0f30',.15,900);jump(s)}]],
 z:[
 ['p','비가 오면 우산을 챙기세요. 빌려 드릴게요!',['如果下雨，您就带把伞。','Rúguǒ xià yǔ, nín jiù dài bǎ sǎn.'],function(s){s.fx('light');s.to('d',{x:450,y:732},10);s.to('p',{x:600,y:740,o:1},10);s.add('um','umbrella',590,690,.7,{z:900});s.after(500,function(){s.to('um',{x:452,y:688,s:1},800)})}],
 ['n','톡, 토독. 빗방울이 떨어졌지만 덩이는 끄떡없어요.',0,function(s){s.to('p',{o:0},400);s.fx('rain');s.to('d',{x:520},2600,'linear');s.to('um',{x:522},2600,'linear');s.anim('d','a-walk',2600)}],
 ['n','비가 그치자 강물이 거울이 되었어요. 도시가 <b>두 배로</b> 반짝였지요.',0,function(s){s.fx('rain',false).fx('burst');s.to('um',{o:0},400);s.cam(560,420,1.35,2600)}],
 ['d','비가 안 오면, 우리 와이탄에 가요!',['如果不下雨，我们就去外滩！','Rúguǒ bú xià yǔ, wǒmen jiù qù Wàitān!'],function(s){s.wide();s.anim('d','a-jump',700);s.emo('d','♥')}]],
 bye:'할머니, 비가 그쳐서 와이탄 야경을 봤어요!',next:'이제 서쪽으로 멀리 가요. 황하가 흐르는 란저우예요!'},

lanzhou:{ride:'plane',who:'국숫집 사부님',go:'동쪽 바다에서 황하까지! 국수의 도시 <b>란저우</b>로 가요.',
 a:[
 ['n','란저우는 <b>황하</b>가 도시 한가운데를 흐르는 곳이에요. 강에는 양가죽 뗏목이 떠 있어요.',0,function(s){s.cam(410,480,2.1,0).wide(4600);s.steam('a',338,560,1.4)}],
 ['d','꼬르륵… 이 맛있는 냄새는 뭐지요?',0,function(s){come(s,450,738);s.emo('d','?');s.cam(400,600,1.5,1500)}],
 ['n','<b>란저우 소고기 국수</b>예요. 면 굵기를 고를 수 있어요. 아주 가는 마오시, 보통 얼시, 넓적한 콴!',0,function(s){s.cam(500,370,1.9,1500)}],
 ['p','허허, 말만 해요. 몇 초면 뽑아 드리지!',0,function(s){s.wide(1000);meet(s,590,746);s.add('nd','noodle',520,540,.3,{o:0,z:900});s.after(1200,function(){s.to('nd',{s:1.1,o:1,y:500},300);s.anim('nd','a-stretch')})}],
 ['d','우아, 하나가 둘, 둘이 넷, 넷이 여덟!',0,function(s){s.to('nd',{s:1.45},900).pop('쭈욱!',500,390);s.anim('d','a-jump',700);s.emo('d','!')}],
 ['n','무엇을 넣고 무엇을 뺄지도 말할 수 있어요. 얼른 주문해 봐요!',0,function(s){s.to('nd',{o:0},300);jump(s)}]],
 z:[
 ['p','자, 다 뽑았다! 보통 굵기 소고기 국수요!',['你看，我把面拉好了！','Nǐ kàn, wǒ bǎ miàn lā hǎo le!'],function(s){s.steam('a',338,560,1.4);s.to('d',{x:430,y:738},10);s.to('p',{x:590,y:746,o:1},10);s.add('bw','bowl',590,660,.5,{z:900});s.to('bw',{x:500,y:650,s:1.5},900)}],
 ['n','맑은 국물, 하얀 무, 빨간 고추기름, 초록 고수, 노란 면. 다섯 색이 한 그릇에!',0,function(s){s.cam(500,640,1.7,1300);s.fx('spark')}],
 ['n','후루룩, 후루루룩! 덩이보다 큰 그릇이 점점 비어 가요.',0,function(s){s.wide(900);s.anim('d','a-shiver').pop('후루룩!',560,560);s.to('bw',{s:1.1,x:478,y:700},1200)}],
 ['d','국물까지 다 마셨어요!',['我把汤都喝完了！','Wǒ bǎ tāng dōu hēwán le!'],function(s){s.anim('d','a-jump',700);s.to('bw',{r:160,y:600,o:0},900);s.to('d',{s:1.25},400);s.emo('d','♥');s.emo('p','♪')}]],
 bye:'할머니, 국물까지 다 마셨어요!',next:'든든하게 먹었으니 비단길을 따라 서쪽 끝까지!'},

kashi:{ride:'camel',who:'가이드',go:'옛 비단길을 따라, 중국 서쪽 끝 <b>카슈가르</b>로 가요. 낙타야, 부탁해!',
 a:[
 ['n','터벅터벅, 낙타를 타고 드디어 도착! 노을빛 <b>카슈가르 고성</b>이에요.',0,function(s){s.cam(500,360,1.5,0).wide(3600);s.add('cl','camel',250,738,1.05);s.to('cl',{x:360},2600,'linear');s.anim('cl','a-walk',2600);s.to('d',{x:252,y:664,z:739},10);s.to('d',{x:362},2600,'linear')}],
 ['d','고마워, 낙타야! 영차, 폴짝!',0,function(s){s.pop('폴짝!',470,560);s.anim('d','a-jump',700);s.to('d',{x:460,y:705,z:705},700);s.after(900,function(){s.to('cl',{x:335},1200);s.emo('cl','♪')})}],
 ['d','어? 벌써 저녁 8시인데 왜 이렇게 환해요? 시계가 고장 났나 봐요!',0,function(s){s.add('ck','clock',500,560,.3,{o:0,z:900});s.to('ck',{y:520,s:1.5,o:1},700);s.anim('ck','a-tilt');s.emo('d','?')}],
 ['p','하하, 고장이 아니에요. 중국은 넓지만 모두 <b>베이징 시간</b> 하나를 쓰거든요.',0,function(s){meet(s);s.to('ck',{x:440,y:470,s:1.1},700);s.anim('ck','')}],
 ['n','그래서 서쪽 끝인 이곳은 여름에 <b>밤 10시쯤</b> 해가 져요. 2시간 늦은 <b>신장 시간</b>으로 사는 사람도 많아요.',0,function(s){s.add('c2','clock6',560,470,1.1,{z:900,o:0});s.to('c2',{o:1},500);s.cam(500,480,1.4,1500)}],
 ['n','약속할 땐 어느 시간인지 꼭 확인! 이제 이 도시의 덩어리를 챙겨요.',0,function(s){s.to('ck',{o:0},300);s.to('c2',{o:0},300);s.wide(1000);jump(s)}]],
 z:[
 ['p','베이징 시간 여섯 시 맞지요? 자, 일몰 보러 가요!',0,function(s){s.to('d',{x:440},10);s.to('p',{x:585,o:1},10);s.anim('p','a-wave');s.emo('d','!')}],
 ['n','해가 천천히, 아주 천천히 내려갔어요. 시계는 벌써 밤 10시!',0,function(s){s.to('p',{o:0},500);s.cam(600,430,1.7,2200);s.tint('#c8301a',.28,3000);s.add('c3','clock10',560,480,.3,{o:0,z:900});s.after(1200,function(){s.to('c3',{s:1,o:1},600)})}],
 ['d','10시가 돼서야 해가 져요!',['十点太阳才下山。','Shí diǎn tàiyáng cái xiàshān.'],function(s){s.del('c3');s.tint('#2a1a5a',.5,2400);s.wide(1800);s.emo('d','♥')}],
 ['n','<b>야시장</b>에 등불이 켜지고, 갓 구운 카오바오즈 냄새가 솔솔. 밤은 이제부터예요!',0,function(s){s.fx('light');s.add('kb','dumpling',650,600,.4,{z:900});s.to('kb',{x:490,y:620,s:1.8},900);s.after(1300,function(){s.to('kb',{x:445,y:690,s:.2,o:0},500);s.anim('d','a-jump',700)})}]],
 bye:'할머니, 밤 10시가 돼서야 해가 졌어요!',next:'할머니가 또 가 보고 싶다던 곳이 어디였더라?'}
};
})();
