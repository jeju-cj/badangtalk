// 바당톡 · 여행 영어 코스 데이터
// 문장: t 영어, k 뜻, tiles 단어 배열 정답 순서, x 배열 함정 단어, b 빈칸 문제, alt 듣기 함정 문장
window.COURSE = {
 id: 'badangtalk', name: '바당톡', version: '웹 0.3.0', langName: '영어', tts: 'en-US', join: ' ', cls: '', furigana: false, typing: true,
 itemWord: '문장', sample: 'Could I get a window seat?',
 theme: { stamp: '#12355b' },
 logo: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="2" y="4" width="26" height="20" rx="8" fill="#12355b"/><path d="M8 28l3-5h-3z" fill="#12355b"/><path d="M6 16c2.5-3 5-3 7.5 0s5 3 7.5 0 4-2 5 0" fill="none" stroke="#7fc6ee" stroke-width="2.4" stroke-linecap="round"/><circle cx="25" cy="8" r="4" fill="#f28c28"/></svg>',
 footNote: '레슨은 대화 듣기 → 따라 말하기 → 떠올려 말하기 순서로 이어져요. 코스를 다 걸으면 확인 퀴즈로 스탬프를 받아요.',
 units: [
  { no: 1, title: '공항에서', sub: '체크인부터 기내까지', stamp: '공항', lessons: [
   { title: '체크인', words: [['passport','여권'],['window','창가'],['seat','자리'],['bag','가방'],['boarding','탑승']], items: [
    { id:'e1-1', t:'Where is the check-in counter?', k:'체크인 카운터가 어디예요?', tiles:['Where','is','the','check-in','counter?'], x:'gate', b:{pre:'Where is the', a:'check-in', post:'counter?', o:['boarding','exit']} },
    { id:'e1-2', t:'Can I see your passport?', k:'여권 좀 보여 주시겠어요?', alt:'Can I see your ticket?', tiles:['Can','I','see','your','passport?'], x:'look', b:{pre:'Can I', a:'see', post:'your passport?', o:['look','watch']} },
    { id:'e1-3', t:'Could I get a window seat?', k:'창가 자리로 주실 수 있나요?', alt:'Could I get an aisle seat?', tiles:['Could','I','get','a','window','seat?'], x:'aisle', b:{pre:'Could I get a', a:'window', post:'seat?', o:['door','table']} },
    { id:'e1-4', t:'I have one bag to check.', k:'부칠 가방이 하나 있어요.', alt:'I have two bags to check.', tiles:['I','have','one','bag','to','check.'], x:'two', b:{pre:'I have one bag to', a:'check', post:'.', o:['board','open']} },
    { id:'e1-5', t:'What time does boarding start?', k:'탑승은 몇 시에 시작하나요?', tiles:['What','time','does','boarding','start?'], x:'end', b:{pre:'What time does', a:'boarding', post:'start?', o:['passport','window']} },
    { id:'e1-6', t:'Here is my passport.', k:'여기 제 여권이요.', alt:'Here is my ticket.', tiles:['Here','is','my','passport.'], x:'your', b:{pre:'Here is my', a:'passport', post:'.', o:['seat','water']} } ] },
   { title: '보안 검색', words: [['shoes','신발'],['tray','바구니'],['water bottle','물병'],['laptop','노트북'],['line','줄']], items: [
    { id:'e2-1', t:'Do I need to take off my shoes?', k:'신발을 벗어야 하나요?', tiles:['Do','I','need','to','take','off','my','shoes?'], x:'on', b:{pre:'Do I need to take off my', a:'shoes', post:'?', o:['passport','seat']} },
    { id:'e2-2', t:'Please put your bag on the tray.', k:'가방을 바구니에 올려 주세요.', tiles:['Please','put','your','bag','on','the','tray.'], x:'in', b:{pre:'Please put your bag on the', a:'tray', post:'.', o:['line','gate']} },
    { id:'e2-3', t:'Can I bring this water bottle?', k:'이 물병 가지고 가도 되나요?', alt:'Can I buy this water bottle?', tiles:['Can','I','bring','this','water','bottle?'], x:'buy', b:{pre:'Can I', a:'bring', post:'this water bottle?', o:['drink','open']} },
    { id:'e2-4', t:'I have a laptop in my bag.', k:'가방에 노트북이 있어요.', tiles:['I','have','a','laptop','in','my','bag.'], x:'on', b:{pre:'I have a', a:'laptop', post:'in my bag.', o:['tray','ticket']} },
    { id:'e2-5', t:'Do I need to take out my laptop?', k:'노트북을 꺼내야 하나요?', alt:'Do I need to take off my shoes?', tiles:['Do','I','need','to','take','out','my','laptop?'], x:'off', b:{pre:'Do I need to take', a:'out', post:'my laptop?', o:['on','up']} },
    { id:'e2-6', t:'Is this the line for security?', k:'이 줄이 보안 검색 줄인가요?', tiles:['Is','this','the','line','for','security?'], x:'gate', b:{pre:'Is this the', a:'line', post:'for security?', o:['bag','seat']} } ] },
   { title: '탑승구', words: [['gate','탑승구'],['flight','항공편'],['delayed','지연된'],['group','그룹'],['on time','제시간에']], items: [
    { id:'e3-1', t:'Where is gate 12?', k:'12번 탑승구가 어디예요?', alt:'Where is gate 20?', tiles:['Where','is','gate','12?'], x:'seat', b:{pre:'Where is', a:'gate', post:'12?', o:['seat','line']} },
    { id:'e3-2', t:'Has boarding started?', k:'탑승이 시작됐나요?', tiles:['Has','boarding','started?'], x:'stopped', b:{pre:'Has', a:'boarding', post:'started?', o:['security','dinner']} },
    { id:'e3-3', t:'Is the flight on time?', k:'비행기가 제시간에 뜨나요?', alt:'Is the flight delayed?', tiles:['Is','the','flight','on','time?'], x:'late', b:{pre:'Is the flight on', a:'time', post:'?', o:['seat','gate']} },
    { id:'e3-4', t:'The flight is delayed.', k:'비행기가 지연됐어요.', alt:'The flight is on time.', tiles:['The','flight','is','delayed.'], x:'early', b:{pre:'The flight is', a:'delayed', post:'.', o:['boarding','open']} },
    { id:'e3-5', t:'Which group am I in?', k:'저는 몇 번 그룹이에요?', tiles:['Which','group','am','I','in?'], x:'seat', b:{pre:'Which', a:'group', post:'am I in?', o:['gate','line']} },
    { id:'e3-6', t:'Can I take this bag on board?', k:'이 가방 기내에 가지고 타도 되나요?', tiles:['Can','I','take','this','bag','on','board?'], x:'off', b:{pre:'Can I take this bag on', a:'board', post:'?', o:['time','line']} } ] },
   { title: '기내에서', words: [['blanket','담요'],['water','물'],['chicken','닭고기'],['back','뒤로'],['how long','얼마나 오래']], items: [
    { id:'e4-1', t:"Excuse me, that's my seat.", k:'실례지만 거기 제 자리예요.', tiles:['Excuse','me,',"that's",'my','seat.'], x:'your', b:{pre:"Excuse me, that's my", a:'seat', post:'.', o:['bag','gate']} },
    { id:'e4-2', t:'Could I have some water, please?', k:'물 좀 주시겠어요?', alt:'Could I have some juice, please?', tiles:['Could','I','have','some','water,','please?'], x:'coffee,', b:{pre:'Could I have some', a:'water', post:', please?', o:['seat','time']} },
    { id:'e4-3', t:'Chicken, please.', k:'닭고기로 주세요.', alt:'Fish, please.', tiles:['Chicken,','please.'], x:'Fish,', b:{pre:'', a:'Chicken', post:', please.', o:['Blanket','Gate']} },
    { id:'e4-4', t:'Can I get a blanket?', k:'담요 하나 주실 수 있나요?', tiles:['Can','I','get','a','blanket?'], x:'seat?', b:{pre:'Can I get a', a:'blanket', post:'?', o:['window','gate']} },
    { id:'e4-5', t:'How long is the flight?', k:'비행시간이 얼마나 되나요?', tiles:['How','long','is','the','flight?'], x:'much', b:{pre:'How', a:'long', post:'is the flight?', o:['much','many']} },
    { id:'e4-6', t:'Can I put my seat back?', k:'의자 좀 뒤로 젖혀도 될까요?', tiles:['Can','I','put','my','seat','back?'], x:'up?', b:{pre:'Can I put my seat', a:'back', post:'?', o:['on','in']} } ] } ],
   play: { title: '상황극: 체크인 카운터', who: '항공사 직원', lines: [
    { t:'Hello. Where are you flying today?', k:'안녕하세요. 오늘 어디로 가세요?', o:[["I'm flying to Manila.",1],["I'm fine, thank you.",0,'안부가 아니라 목적지를 물었어요.']] },
    { t:'Can I see your passport?', k:'여권 좀 보여 주시겠어요?', o:[['Where is the passport?',0,'여권을 건네는 말이 필요해요.'],['Here is my passport.',1]] },
    { t:'Do you have any bags to check?', k:'부칠 짐이 있으세요?', o:[['I have one window seat.',0,'자리가 아니라 짐 얘기예요.'],['I have one bag to check.',1]] },
    { t:'Window or aisle?', k:'창가요, 통로요?', o:[['Could I get a window seat?',1],['What time is it?',0,'자리를 골라 달라는 질문이에요.']] },
    { t:'Boarding starts at 2:30. Have a nice flight!', k:'탑승은 2시 30분에 시작해요. 즐거운 여행 되세요!', o:[['Thank you!',1],['Is this the line for security?',0,'인사로 마무리해 볼까요?']] } ] } },
  { no: 3, title: '식당에서', sub: '주문하고 계산하기', stamp: '식당' },
  { no: 4, title: '길 찾기', sub: '묻고 따라가기', stamp: '길' },
  { no: 5, title: '쇼핑', sub: '고르고 사기', stamp: '쇼핑' } ]
};

// ---------- 레슨별 상황 대화와 핵심 패턴 ----------
(() => {
 const U = no => window.COURSE.units.find(u => u.no === no);
 const add = (no, i, o) => Object.assign(U(no).lessons[i], o);
 const 직원 = '직원', 나 = '나';
 add(1, 0, { scene: '공항 체크인 카운터에서 짐을 부치고 자리를 고르는 대화예요.',
  dialog: [ { w:나, me:1, t:'Excuse me, where is the check-in counter?', k:'실례지만 체크인 카운터가 어디예요?' }, { w:'안내 직원', t:"It's right over there.", k:'바로 저쪽이에요.' },
   { w:직원, t:'Hello. Can I see your passport?', k:'안녕하세요. 여권 좀 보여 주시겠어요?' }, { w:나, me:1, t:'Here is my passport.', k:'여기 제 여권이요.' },
   { w:직원, t:'Do you have any bags to check?', k:'부칠 짐이 있으세요?' }, { w:나, me:1, t:'I have one bag to check. Could I get a window seat?', k:'부칠 가방이 하나 있어요. 창가 자리로 주실 수 있나요?' },
   { w:직원, t:"Sure. Here's your boarding pass.", k:'네. 탑승권 여기 있어요.' }, { w:나, me:1, t:'What time does boarding start?', k:'탑승은 몇 시에 시작하나요?' }, { w:직원, t:'At 2:30.', k:'2시 30분이요.' } ],
  pattern: { p:'Could I get ___?', k:'~ 주실 수 있나요? (정중한 부탁)', from:'e1-3', tip:'무언가를 정중하게 달라고 할 때 써요. Can I get보다 한결 부드러워요. 빈칸에 원하는 것만 바꿔 넣으면 공항·식당·호텔 어디서나 통해요.',
   subs: [ { t:'Could I get an aisle seat?', k:'통로 자리로 주실 수 있나요?' }, { t:'Could I get a receipt?', k:'영수증 주실 수 있나요?' }, { t:'Could I get some water?', k:'물 좀 주실 수 있나요?' } ] } });
 add(1, 1, { scene: '보안 검색대에서 짐을 올리고 물건을 확인하는 대화예요.',
  dialog: [ { w:나, me:1, t:'Is this the line for security?', k:'이 줄이 보안 검색 줄인가요?' }, { w:'보안 요원', t:'Yes. Please put your bag on the tray.', k:'네. 가방을 바구니에 올려 주세요.' },
   { w:나, me:1, t:'I have a laptop in my bag. Do I need to take out my laptop?', k:'가방에 노트북이 있어요. 노트북을 꺼내야 하나요?' }, { w:'보안 요원', t:'Yes, please.', k:'네, 꺼내 주세요.' },
   { w:나, me:1, t:'Can I bring this water bottle?', k:'이 물병 가지고 가도 되나요?' }, { w:'보안 요원', t:'Sorry, only if it is empty.', k:'죄송하지만 비어 있을 때만 돼요.' },
   { w:나, me:1, t:'Do I need to take off my shoes?', k:'신발을 벗어야 하나요?' }, { w:'보안 요원', t:'No, you can keep them on.', k:'아니요, 신고 계셔도 돼요.' } ],
  pattern: { p:'Do I need to ___?', k:'~해야 하나요?', from:'e2-1', tip:'해야 하는지 물을 때 써요. need to 뒤에 하고 싶은 동작을 그대로 붙이면 돼요.',
   subs: [ { t:'Do I need to take off my jacket?', k:'겉옷을 벗어야 하나요?' }, { t:'Do I need to show my ticket?', k:'표를 보여 줘야 하나요?' }, { t:'Do I need to fill out this form?', k:'이 서류를 작성해야 하나요?' } ] } });
 add(1, 2, { scene: '탑승구를 찾고 지연 소식을 듣는 대화예요.',
  dialog: [ { w:나, me:1, t:'Excuse me, where is gate 12?', k:'실례지만 12번 탑승구가 어디예요?' }, { w:직원, t:"Go straight. It's on your left.", k:'쭉 가시면 왼쪽에 있어요.' },
   { w:나, me:1, t:'Is the flight on time?', k:'비행기가 제시간에 뜨나요?' }, { w:직원, t:'Sorry, the flight is delayed. Boarding starts at 3:00.', k:'죄송해요, 비행기가 지연됐어요. 탑승은 3시에 시작해요.' },
   { w:나, me:1, t:'Which group am I in?', k:'저는 몇 번 그룹이에요?' }, { w:직원, t:"You're in group 2.", k:'2번 그룹이세요.' },
   { w:나, me:1, t:'Can I take this bag on board?', k:'이 가방 기내에 가지고 타도 되나요?' }, { w:직원, t:'Yes, that size is fine.', k:'네, 그 크기는 괜찮아요.' } ],
  pattern: { p:'Can I take ___ on board?', k:'~ 기내에 가지고 타도 되나요?', from:'e3-6', tip:'on board는 비행기·배 안이라는 뜻이에요. 가지고 타고 싶은 물건만 바꿔 넣으면 돼요.',
   subs: [ { t:'Can I take this umbrella on board?', k:'이 우산 기내에 가지고 타도 되나요?' }, { t:'Can I take my coffee on board?', k:'커피 가지고 타도 되나요?' }, { t:'Can I take this box on board?', k:'이 상자 가지고 타도 되나요?' } ] } });
 add(1, 3, { scene: '비행기 안에서 자리를 찾고 기내식을 고르는 대화예요.',
  dialog: [ { w:나, me:1, t:"Excuse me, that's my seat.", k:'실례지만 거기 제 자리예요.' }, { w:'승객', t:'Oh, sorry!', k:'아, 죄송해요!' },
   { w:'승무원', t:'Chicken or fish?', k:'닭고기요, 생선이요?' }, { w:나, me:1, t:'Chicken, please. Could I have some water, please?', k:'닭고기로 주세요. 물 좀 주시겠어요?' }, { w:'승무원', t:'Of course.', k:'물론이죠.' },
   { w:나, me:1, t:'Can I get a blanket?', k:'담요 하나 주실 수 있나요?' }, { w:'승무원', t:"Sure, I'll bring one.", k:'네, 가져다 드릴게요.' },
   { w:나, me:1, t:'How long is the flight?', k:'비행시간이 얼마나 되나요?' }, { w:'승무원', t:'About four hours.', k:'네 시간쯤이요.' } ],
  pattern: { p:'Could I have some ___, please?', k:'~ 좀 주시겠어요?', from:'e4-2', tip:'물·커피·휴지처럼 셀 수 없는 것을 부탁할 때 some을 붙여요. please를 끝에 붙이면 더 공손해요.',
   subs: [ { t:'Could I have some coffee, please?', k:'커피 좀 주시겠어요?' }, { t:'Could I have some tissues, please?', k:'휴지 좀 주시겠어요?' }, { t:'Could I have some more bread, please?', k:'빵 좀 더 주시겠어요?' } ] } });

 // ---------- 2코스 숙소에서 ----------
 const h = (id, t, k, tiles, x, pre, a, post, o, alt) => ({ id, t, k, tiles, x, b: { pre, a, post, o }, ...(alt ? { alt } : {}) });
 const unit2 = { no: 2, title: '숙소에서', sub: '체크인부터 체크아웃까지', stamp: '숙소', lessons: [
  { title: '호텔 체크인', words: [['reservation','예약'],['night','밤, 박'],['breakfast','아침 식사'],['check-out','체크아웃'],['luggage','짐']], items: [
   h('h1-1', 'I have a reservation.', '예약했어요.', ['I','have','a','reservation.'], 'room', 'I have a', 'reservation', '.', ['ticket','question']),
   h('h1-2', "It's under Kim.", '김으로 예약했어요.', ["It's",'under','Kim.'], 'on', "It's", 'under', 'Kim.', ['on','in']),
   h('h1-3', "I'm staying for three nights.", '3박 묵을 거예요.', ["I'm",'staying','for','three','nights.'], 'days.', "I'm staying for three", 'nights', '.', ['hours','weeks'], "I'm staying for two nights."),
   h('h1-4', 'Is breakfast included?', '아침 식사 포함인가요?', ['Is','breakfast','included?'], 'lunch', 'Is', 'breakfast', 'included?', ['key','taxi'], 'Is dinner included?'),
   h('h1-5', 'What time is check-out?', '체크아웃은 몇 시예요?', ['What','time','is','check-out?'], 'where', 'What time is', 'check-out', '?', ['window','luggage'], 'What time is check-in?'),
   h('h1-6', 'Can I leave my luggage here?', '짐을 여기 맡겨도 될까요?', ['Can','I','leave','my','luggage','here?'], 'take', 'Can I', 'leave', 'my luggage here?', ['eat','sleep']) ],
   scene: '호텔 프런트에서 예약을 확인하고 안내를 듣는 대화예요.',
   dialog: [ { w:나, me:1, t:"Hi, I have a reservation. It's under Kim.", k:'안녕하세요, 예약했어요. 김으로 예약했어요.' }, { w:직원, t:'Welcome. How many nights?', k:'어서 오세요. 몇 박이세요?' },
    { w:나, me:1, t:"I'm staying for three nights. Is breakfast included?", k:'3박 묵을 거예요. 아침 식사 포함인가요?' }, { w:직원, t:'Yes, from 7 to 10.', k:'네, 7시부터 10시까지예요.' },
    { w:나, me:1, t:'What time is check-out?', k:'체크아웃은 몇 시예요?' }, { w:직원, t:'At 11 a.m. Here is your key.', k:'오전 11시예요. 열쇠 여기 있어요.' },
    { w:나, me:1, t:'Can I leave my luggage here after check-out?', k:'체크아웃 후에 짐을 여기 맡겨도 될까요?' }, { w:직원, t:'Of course.', k:'물론이죠.' } ],
   pattern: { p:'Is ___ included?', k:'~ 포함인가요?', from:'h1-4', tip:'가격에 들어 있는지 물을 때 써요. 호텔·투어·식당 어디서나 쓰는 표현이에요.',
    subs: [ { t:'Is Wi-Fi included?', k:'와이파이 포함인가요?' }, { t:'Is parking included?', k:'주차 포함인가요?' }, { t:'Is tax included?', k:'세금 포함인가요?' } ] } },
  { title: '방 문제', words: [['air conditioner','에어컨'],['hot water','뜨거운 물'],['noisy','시끄러운'],['towel','수건'],['password','비밀번호']], items: [
   h('h2-1', "The air conditioner doesn't work.", '에어컨이 안 돼요.', ['The','air','conditioner',"doesn't",'work.'], 'TV', 'The air conditioner', "doesn't", 'work.', ['does','is']),
   h('h2-2', "There's no hot water.", '뜨거운 물이 안 나와요.', ["There's",'no','hot','water.'], 'cold', "There's no", 'hot', 'water.', ['cold','fresh']),
   h('h2-3', 'My room is too noisy.', '방이 너무 시끄러워요.', ['My','room','is','too','noisy.'], 'quiet.', 'My room is too', 'noisy', '.', ['quiet','cheap'], 'My room is too cold.'),
   h('h2-4', 'Could I change rooms?', '방을 바꿀 수 있을까요?', ['Could','I','change','rooms?'], 'keys?', 'Could I', 'change', 'rooms?', ['clean','open']),
   h('h2-5', 'Could I get more towels?', '수건 좀 더 받을 수 있을까요?', ['Could','I','get','more','towels?'], 'less', 'Could I get more', 'towels', '?', ['nights','rooms']),
   h('h2-6', "What's the Wi-Fi password?", '와이파이 비밀번호가 뭐예요?', ["What's",'the','Wi-Fi','password?'], 'name?', "What's the Wi-Fi", 'password', '?', ['number','door']) ],
   scene: '방에 문제가 생겨 프런트에 전화하는 대화예요.',
   dialog: [ { w:나, me:1, t:'Hi, this is room 305.', k:'안녕하세요, 305호예요.' }, { w:직원, t:'How can I help you?', k:'무엇을 도와드릴까요?' },
    { w:나, me:1, t:"The air conditioner doesn't work. And there's no hot water.", k:'에어컨이 안 돼요. 그리고 뜨거운 물이 안 나와요.' }, { w:직원, t:"I'm so sorry. I'll send someone up.", k:'정말 죄송해요. 바로 사람을 보낼게요.' },
    { w:나, me:1, t:'Also, my room is too noisy. Could I change rooms?', k:'그리고 방이 너무 시끄러워요. 방을 바꿀 수 있을까요?' }, { w:직원, t:'Sure. We have a quiet room on the 8th floor.', k:'네. 8층에 조용한 방이 있어요.' },
    { w:나, me:1, t:'Thank you. Could I get more towels, too?', k:'고마워요. 수건도 좀 더 받을 수 있을까요?' }, { w:직원, t:'Of course.', k:'물론이죠.' } ],
   pattern: { p:"There's no ___.", k:'~이 없어요 / 안 나와요', from:'h2-2', tip:'있어야 할 게 없을 때 짧게 알리는 말이에요. 빈칸에 없는 물건만 넣으면 돼요.',
    subs: [ { t:"There's no toilet paper.", k:'휴지가 없어요.' }, { t:"There's no soap.", k:'비누가 없어요.' }, { t:"There's no remote control.", k:'리모컨이 없어요.' } ] } },
  { title: '부탁하기', words: [['taxi','택시'],['wake-up call','모닝콜'],['recommend','추천하다'],['map','지도'],['exchange','바꾸다, 환전하다']], items: [
   h('h3-1', 'Could you call a taxi for me?', '택시 좀 불러 주시겠어요?', ['Could','you','call','a','taxi','for','me?'], 'bus', 'Could you call a', 'taxi', 'for me?', ['room','map']),
   h('h3-2', 'Can I get a wake-up call at seven?', '7시에 모닝콜 받을 수 있을까요?', ['Can','I','get','a','wake-up','call','at','seven?'], 'in', 'Can I get a', 'wake-up', 'call at seven?', ['phone','taxi'], 'Can I get a wake-up call at six?'),
   h('h3-3', 'Can you recommend a good restaurant?', '괜찮은 식당 추천해 주실 수 있나요?', ['Can','you','recommend','a','good','restaurant?'], 'bad', 'Can you', 'recommend', 'a good restaurant?', ['close','call']),
   h('h3-4', 'Is it within walking distance?', '걸어서 갈 수 있는 거리인가요?', ['Is','it','within','walking','distance?'], 'driving', 'Is it within', 'walking', 'distance?', ['sleeping','eating']),
   h('h3-5', 'Do you have a map of the area?', '이 근처 지도 있나요?', ['Do','you','have','a','map','of','the','area?'], 'key', 'Do you have a', 'map', 'of the area?', ['towel','taxi']),
   h('h3-6', 'Where can I exchange money?', '어디서 환전할 수 있나요?', ['Where','can','I','exchange','money?'], 'buy', 'Where can I', 'exchange', 'money?', ['sleep','open']) ],
   scene: '프런트에 식당을 추천받고 이것저것 부탁하는 대화예요.',
   dialog: [ { w:나, me:1, t:'Can you recommend a good restaurant?', k:'괜찮은 식당 추천해 주실 수 있나요?' }, { w:직원, t:"There's a nice seafood place near here.", k:'근처에 괜찮은 해산물 식당이 있어요.' },
    { w:나, me:1, t:'Is it within walking distance?', k:'걸어서 갈 수 있는 거리인가요?' }, { w:직원, t:"Yes, about ten minutes. Here's a map of the area.", k:'네, 10분쯤이요. 이 근처 지도 여기 있어요.' },
    { w:나, me:1, t:'Thanks. Where can I exchange money?', k:'고마워요. 어디서 환전할 수 있나요?' }, { w:직원, t:"There's a bank across the street.", k:'길 건너에 은행이 있어요.' },
    { w:나, me:1, t:'Could you call a taxi for me at six?', k:'6시에 택시 좀 불러 주시겠어요?' }, { w:직원, t:'No problem.', k:'그럼요.' } ],
   pattern: { p:'Could you ___ for me?', k:'~ 해 주시겠어요?', from:'h3-1', tip:'상대에게 무언가를 해 달라고 정중하게 부탁할 때 써요. Could you 뒤에 해 줬으면 하는 동작을 넣어요.',
    subs: [ { t:'Could you take a picture for me?', k:'사진 좀 찍어 주시겠어요?' }, { t:'Could you write it down for me?', k:'그것 좀 적어 주시겠어요?' }, { t:'Could you open the door for me?', k:'문 좀 열어 주시겠어요?' } ] } },
  { title: '체크아웃', words: [['check out','체크아웃하다'],['minibar','미니바'],['bill','계산서'],['credit card','신용카드'],['receipt','영수증']], items: [
   h('h4-1', "I'd like to check out.", '체크아웃할게요.', ["I'd",'like','to','check','out.'], 'in.', "I'd like to check", 'out', '.', ['in','up']),
   h('h4-2', 'Can I check out late?', '늦게 체크아웃해도 될까요?', ['Can','I','check','out','late?'], 'early?', 'Can I check out', 'late', '?', ['loud','cold']),
   h('h4-3', "I didn't use the minibar.", '미니바는 안 썼어요.', ['I',"didn't",'use','the','minibar.'], 'did', "I didn't use the", 'minibar', '.', ['window','taxi']),
   h('h4-4', 'Can I pay by credit card?', '신용카드로 계산해도 되나요?', ['Can','I','pay','by','credit','card?'], 'cash?', 'Can I pay by', 'credit', 'card?', ['room','window']),
   h('h4-5', 'Could I get a receipt?', '영수증 받을 수 있을까요?', ['Could','I','get','a','receipt?'], 'towel?', 'Could I get a', 'receipt', '?', ['minibar','late']),
   h('h4-6', 'Thank you for everything.', '여러모로 감사했어요.', ['Thank','you','for','everything.'], 'nothing.', 'Thank you for', 'everything', '.', ['nothing','sorry']) ],
   scene: '체크아웃하며 계산하는 대화예요.',
   dialog: [ { w:나, me:1, t:"Good morning. I'd like to check out.", k:'좋은 아침이에요. 체크아웃할게요.' }, { w:직원, t:'Sure. Did you use the minibar?', k:'네. 미니바 쓰셨어요?' },
    { w:나, me:1, t:"No, I didn't use the minibar.", k:'아니요, 미니바는 안 썼어요.' }, { w:직원, t:'Here is your bill.', k:'계산서 여기 있어요.' },
    { w:나, me:1, t:'Can I pay by credit card?', k:'신용카드로 계산해도 되나요?' }, { w:직원, t:'Of course.', k:'물론이죠.' },
    { w:나, me:1, t:'Could I get a receipt?', k:'영수증 받을 수 있을까요?' }, { w:직원, t:'Here you are. Have a safe trip!', k:'여기 있어요. 안전한 여행 되세요!' },
    { w:나, me:1, t:'Thank you for everything.', k:'여러모로 감사했어요.' } ],
   pattern: { p:'Can I pay by ___?', k:'~로 계산해도 되나요?', from:'h4-4', tip:'by 뒤에 결제 수단을 넣어요. 현금은 보통 in cash라고 해요.',
    subs: [ { t:'Can I pay by card?', k:'카드로 계산해도 되나요?' }, { t:'Can I pay by bank transfer?', k:'계좌 이체로 해도 되나요?' }, { t:'Can I pay in cash?', k:'현금으로 계산해도 되나요?' } ] } } ],
  play: { title: '상황극: 호텔 프런트', who: '호텔 직원', lines: [
   { t:'Good evening. Do you have a reservation?', k:'안녕하세요. 예약하셨어요?', o:[["Yes, it's under Kim.",1],['Yes, three towels.',0,'예약자 이름을 말해 볼까요?']] },
   { t:'How many nights are you staying?', k:'몇 박 묵으세요?', o:[['At 11 a.m.',0,'몇 박인지 물었어요.'],["I'm staying for three nights.",1]] },
   { t:"Here's your key. Anything else?", k:'열쇠 여기 있어요. 더 필요한 거 있으세요?', o:[['Is breakfast included?',1],["I'd like to check out.",0,'방금 체크인했어요.']] },
   { t:'Yes, breakfast is from 7 to 10.', k:'네, 아침은 7시부터 10시까지예요.', o:[["I didn't use the minibar.",0,'아직 방에 가지 않았어요.'],["What's the Wi-Fi password?",1]] },
   { t:"It's on the card in your room. Enjoy your stay!", k:'방에 있는 카드에 적혀 있어요. 편히 쉬세요!', o:[['Thank you!',1],['My room is too noisy.',0,'아직 방에 가지 않았어요.']] } ] } };
 const C = window.COURSE; C.units.splice(C.units.findIndex(u => u.no === 3), 0, unit2);
})();
