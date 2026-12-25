// 바당톡 · 여행 영어 코스 데이터
// 문장: t 영어, k 뜻, tiles 단어 배열 정답 순서, x 배열 함정 단어, b 빈칸 문제, alt 듣기 함정 문장
window.COURSE = {
 id: 'badangtalk', name: '바당톡', version: '웹 0.4.0', langName: '영어', tts: 'en-US', join: ' ', cls: '', furigana: false, typing: true,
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

// ---------- 3~5코스: 식당에서 · 길 찾기 · 쇼핑 ----------
(() => {
 const C = window.COURSE, 나 = '나';
 const h = (id, t, k, tiles, x, pre, a, post, o, alt) => ({ id, t, k, tiles, x, b: { pre, a, post, o }, ...(alt ? { alt } : {}) });
 const D = (who, arr) => arr.map(([me, t, k]) => me ? { w: 나, me: 1, t, k } : { w: who, t, k });
 const P = (p, k, from, tip, subs) => ({ p, k, from, tip, subs: subs.map(([t, k]) => ({ t, k })) });
 const units = [
 { no: 3, title: '식당에서', sub: '자리 잡고 주문하고 계산하기', stamp: '식당', lessons: [
  { title: '자리 잡기', words: [['table','자리, 테이블'],['wait','기다림'],['outside','밖'],['menu','메뉴'],['English','영어']], items: [
   h('r1-1', 'A table for two, please.', '두 명 자리 부탁해요.', ['A','table','for','two,','please.'], 'chair', 'A table for', 'two', ', please.', ['hot','late'], 'A table for four, please.'),
   h('r1-2', "We don't have a reservation.", '예약은 안 했어요.', ['We',"don't",'have','a','reservation.'], 'do', "We don't have a", 'reservation', '.', ['menu','window']),
   h('r1-3', 'How long is the wait?', '얼마나 기다려야 해요?', ['How','long','is','the','wait?'], 'far', 'How', 'long', 'is the wait?', ['much','many']),
   h('r1-4', 'Can we sit outside?', '밖에 앉아도 돼요?', ['Can','we','sit','outside?'], 'eat', 'Can we sit', 'outside', '?', ['tomorrow','slowly'], 'Can we sit inside?'),
   h('r1-5', 'Could I see the menu, please?', '메뉴 좀 볼 수 있을까요?', ['Could','I','see','the','menu,','please?'], 'bill,', 'Could I see the', 'menu', ', please?', ['passport','room']),
   h('r1-6', 'Do you have an English menu?', '영어 메뉴 있나요?', ['Do','you','have','an','English','menu?'], 'a', 'Do you have an', 'English', 'menu?', ['cheap','red']) ],
   scene: '식당 입구에서 자리를 잡고 메뉴를 받는 대화예요.',
   dialog: D('직원', [[0,'Hi, how many?','안녕하세요, 몇 분이세요?'],[1,"A table for two, please. We don't have a reservation.",'두 명 자리 부탁해요. 예약은 안 했어요.'],[0,"That's okay. There's a short wait.",'괜찮아요. 조금 기다리셔야 해요.'],[1,'How long is the wait?','얼마나 기다려야 해요?'],[0,'About ten minutes.','10분쯤이요.'],[1,'Can we sit outside?','밖에 앉아도 돼요?'],[0,'Sure. Here you go.','네. 이쪽이에요.'],[1,'Could I see the menu, please? Do you have an English menu?','메뉴 좀 볼 수 있을까요? 영어 메뉴 있나요?']]),
   pattern: P('Can we ___?', '우리 ~해도 돼요?', 'r1-4', '일행이 함께 무언가를 해도 되는지 물을 때 써요. 혼자라면 Can I로 바꾸면 돼요.', [['Can we sit by the window?','창가에 앉아도 돼요?'],['Can we order now?','지금 주문해도 돼요?'],['Can we share this table?','이 테이블 같이 써도 돼요?']]) },
  { title: '주문하기', words: [['spicy','매운'],['allergic','알레르기가 있는'],['onion','양파'],['steak','스테이크'],['without','~ 빼고']], items: [
   h('r2-1', "I'd like the steak, please.", '스테이크로 주세요.', ["I'd",'like','the','steak,','please.'], 'want', "I'd like the", 'steak', ', please.', ['window','wait']),
   h('r2-2', 'What do you recommend?', '뭘 추천하세요?', ['What','do','you','recommend?'], 'Where', 'What do you', 'recommend', '?', ['sleep','arrive']),
   h('r2-3', 'Is it spicy?', '매운가요?', ['Is','it','spicy?'], 'Are', 'Is it', 'spicy', '?', ['late','open'], 'Is it sweet?'),
   h('r2-4', "I'm allergic to peanuts.", '땅콩 알레르기가 있어요.', ["I'm",'allergic','to','peanuts.'], 'for', "I'm allergic to", 'peanuts', '.', ['tickets','windows']),
   h('r2-5', 'Medium rare, please.', '미디엄 레어로 주세요.', ['Medium','rare,','please.'], 'Well', 'Medium', 'rare', ', please.', ['late','fast']),
   h('r2-6', 'Could I get this without onions?', '이거 양파 빼고 받을 수 있을까요?', ['Could','I','get','this','without','onions?'], 'with', 'Could I get this', 'without', 'onions?', ['with','under']) ],
   scene: '메뉴를 고르고 주문하는 대화예요.',
   dialog: D('직원', [[0,'Are you ready to order?','주문하시겠어요?'],[1,'What do you recommend?','뭘 추천하세요?'],[0,'The steak and the seafood pasta are popular.','스테이크와 해산물 파스타가 인기 있어요.'],[1,"I'd like the steak, please.",'스테이크로 주세요.'],[0,'How would you like it cooked?','굽기는 어떻게 해 드릴까요?'],[1,'Medium rare, please. Is the pasta spicy?','미디엄 레어로 주세요. 파스타는 매운가요?'],[0,'A little.','조금요.'],[1,"I'm allergic to peanuts. Could I get this without onions, too?",'땅콩 알레르기가 있어요. 이건 양파도 빼고 받을 수 있을까요?']]),
   pattern: P("I'm allergic to ___.", '~ 알레르기가 있어요', 'r2-4', '음식 알레르기는 꼭 미리 말해야 해요. to 뒤에 재료 이름만 넣으면 돼요.', [["I'm allergic to shrimp.",'새우 알레르기가 있어요.'],["I'm allergic to milk.",'우유 알레르기가 있어요.'],["I'm allergic to eggs.",'달걀 알레르기가 있어요.']]) },
  { title: '식사 중에', words: [['fork','포크'],['delicious','맛있는'],['to go','포장'],['still','아직'],['order','주문하다']], items: [
   h('r3-1', "Excuse me, this isn't what I ordered.", '저기요, 이건 제가 주문한 게 아니에요.', ['Excuse','me,','this',"isn't",'what','I','ordered.'], 'is', 'Excuse me, this', "isn't", 'what I ordered.', ['is','was']),
   h('r3-2', 'Could I have some more water?', '물 좀 더 주시겠어요?', ['Could','I','have','some','more','water?'], 'less', 'Could I have some more', 'water', '?', ['tickets','rooms']),
   h('r3-3', 'Can I get a fork, please?', '포크 하나 주실 수 있나요?', ['Can','I','get','a','fork,','please?'], 'an', 'Can I get a', 'fork', ', please?', ['taxi','gate'], 'Can I get a spoon, please?'),
   h('r3-4', "It's delicious.", '맛있어요.', ["It's",'delicious.'], 'is', "It's", 'delicious', '.', ['delayed','noisy']),
   h('r3-5', 'Can I take this to go?', '이거 포장해 갈 수 있나요?', ['Can','I','take','this','to','go?'], 'come', 'Can I take this to', 'go', '?', ['sleep','fly']),
   h('r3-6', "We're still eating.", '아직 먹고 있어요.', ["We're",'still','eating.'], 'yet', "We're still", 'eating', '.', ['sleeping','flying']) ],
   scene: '음식이 나온 뒤 필요한 것을 부탁하는 대화예요.',
   dialog: D('직원', [[0,'Here is your pasta.','파스타 나왔습니다.'],[1,"Excuse me, this isn't what I ordered. I ordered the steak.",'저기요, 이건 제가 주문한 게 아니에요. 스테이크를 시켰어요.'],[0,"Oh, I'm sorry. I'll bring it right away.",'아, 죄송해요. 바로 가져다 드릴게요.'],[1,'Thanks. Can I get a fork, please? And could I have some more water?','고마워요. 포크 하나 주실 수 있나요? 물도 좀 더 주시겠어요?'],[0,'Of course. Can I take your plate?','물론이죠. 접시 치워 드릴까요?'],[1,"No, we're still eating. It's delicious.",'아니요, 아직 먹고 있어요. 맛있어요.'],[1,'Can I take this to go?','이거 포장해 갈 수 있나요?'],[0,"Sure, I'll bring a box.",'네, 포장 용기 가져다 드릴게요.']]),
   pattern: P('Can I get a ___, please?', '~ 하나 주실 수 있나요?', 'r3-3', '식당에서 필요한 물건을 하나 달라고 할 때 써요. 셀 수 있는 물건 앞에는 a를 붙여요.', [['Can I get a spoon, please?','숟가락 하나 주실 수 있나요?'],['Can I get a napkin, please?','냅킨 하나 주실 수 있나요?'],['Can I get a box, please?','포장 용기 하나 주실 수 있나요?']]) },
  { title: '계산하기', words: [['check','계산서'],['separately','따로'],['tip','팁'],['mistake','실수'],['change','잔돈']], items: [
   h('r4-1', 'Could we get the check, please?', '계산서 주시겠어요?', ['Could','we','get','the','check,','please?'], 'menu,', 'Could we get the', 'check', ', please?', ['gate','seat']),
   h('r4-2', 'Can we pay separately?', '따로 계산해도 돼요?', ['Can','we','pay','separately?'], 'together?', 'Can we pay', 'separately', '?', ['loudly','early'], 'Can we pay together?'),
   h('r4-3', 'Is service included?', '봉사료 포함인가요?', ['Is','service','included?'], 'water', 'Is', 'service', 'included?', ['luggage','boarding']),
   h('r4-4', "I think there's a mistake on the bill.", '계산서에 잘못된 게 있는 것 같아요.', ['I','think',"there's",'a','mistake','on','the','bill.'], 'in', "I think there's a", 'mistake', 'on the bill.', ['window','reservation']),
   h('r4-5', 'Keep the change.', '잔돈은 가지세요.', ['Keep','the','change.'], 'Take', 'Keep the', 'change', '.', ['menu','fork']),
   h('r4-6', 'Everything was great, thank you.', '다 정말 좋았어요, 고마워요.', ['Everything','was','great,','thank','you.'], 'is', 'Everything was', 'great', ', thank you.', ['delayed','noisy']) ],
   scene: '식사를 마치고 계산하는 대화예요.',
   dialog: D('직원', [[1,'Could we get the check, please?','계산서 주시겠어요?'],[0,'Sure. Here you are.','네. 여기 있어요.'],[1,'Can we pay separately?','따로 계산해도 돼요?'],[0,'Yes, no problem.','네, 그럼요.'],[1,'Is service included?','봉사료 포함인가요?'],[0,'No, it is not.','아니요, 포함 안 돼 있어요.'],[1,"I think there's a mistake on the bill. We had only one dessert.",'계산서에 잘못된 게 있는 것 같아요. 디저트는 하나만 먹었어요.'],[0,"You're right. Sorry about that.",'맞네요. 죄송해요.'],[1,'Everything was great, thank you.','다 정말 좋았어요, 고마워요.']]),
   pattern: P('Can we pay ___?', '~ 계산해도 돼요?', 'r4-2', 'pay 뒤에 어떻게 낼지를 붙여요. 카드는 by card, 현금은 in cash라고 해요.', [['Can we pay by card?','카드로 계산해도 돼요?'],['Can we pay at the table?','자리에서 계산해도 돼요?'],['Can we pay in cash?','현금으로 계산해도 돼요?']]) } ],
  play: { title: '상황극: 식당에서 주문', who: '식당 직원', lines: [
   { t:'Hi! How many people?', k:'안녕하세요! 몇 분이세요?', o:[['A table for two, please.',1],["It's delicious.",0,'아직 음식이 안 나왔어요.']] },
   { t:'Here is the menu. Are you ready to order?', k:'메뉴 여기 있어요. 주문하시겠어요?', o:[['Keep the change.',0,'아직 계산할 때가 아니에요.'],['What do you recommend?',1]] },
   { t:'The steak is very popular.', k:'스테이크가 아주 인기 있어요.', o:[["I'd like the steak, please.",1],["We're still eating.",0,'아직 주문 전이에요.']] },
   { t:'How would you like it cooked?', k:'굽기는 어떻게 해 드릴까요?', o:[['Can we sit outside?',0,'굽기를 물었어요.'],['Medium rare, please.',1]] },
   { t:'Anything else?', k:'더 필요한 거 있으세요?', o:[["I'm allergic to peanuts.",1],['Could we get the check, please?',0,'방금 주문했어요.']] } ] } },
 { no: 4, title: '길 찾기', sub: '묻고 따라가고 타고 가기', stamp: '길', lessons: [
  { title: '길 묻기', words: [['station','역'],['far','먼'],['map','지도'],['lost','길을 잃은'],['beach','해변']], items: [
   h('w1-1', 'How do I get to the station?', '역까지 어떻게 가요?', ['How','do','I','get','to','the','station?'], 'go', 'How do I get to the', 'station', '?', ['menu','towel']),
   h('w1-2', 'Is it far from here?', '여기서 먼가요?', ['Is','it','far','from','here?'], 'long', 'Is it', 'far', 'from here?', ['spicy','late']),
   h('w1-3', 'Can I walk there?', '거기까지 걸어갈 수 있나요?', ['Can','I','walk','there?'], 'here', 'Can I', 'walk', 'there?', ['eat','sleep']),
   h('w1-4', 'Could you show me on the map?', '지도에서 보여 주실 수 있나요?', ['Could','you','show','me','on','the','map?'], 'in', 'Could you show me on the', 'map', '?', ['bill','seat']),
   h('w1-5', "I'm lost.", '길을 잃었어요.', ["I'm",'lost.'], 'am', "I'm", 'lost', '.', ['spicy','full']),
   h('w1-6', 'Which way is the beach?', '해변은 어느 쪽이에요?', ['Which','way','is','the','beach?'], 'What', 'Which way is the', 'beach', '?', ['check','fork'], 'Which way is the station?') ],
   scene: '길을 잃어서 지나가던 사람에게 역 가는 길을 묻는 대화예요.',
   dialog: D('행인', [[1,"Excuse me, I'm lost. How do I get to the station?",'실례합니다, 길을 잃었어요. 역까지 어떻게 가요?'],[0,'The station? Go down this street.','역이요? 이 길로 쭉 내려가세요.'],[1,'Is it far from here? Can I walk there?','여기서 먼가요? 걸어갈 수 있나요?'],[0,'Yes, about fifteen minutes.','네, 15분쯤이에요.'],[1,'Could you show me on the map?','지도에서 보여 주실 수 있나요?'],[0,"Sure. We're here, and the station is here.",'네. 우리는 여기고, 역은 여기예요.'],[1,'Thank you. Which way is the beach, too?','고마워요. 해변은 어느 쪽이에요?'],[0,"It's the other way.",'반대쪽이에요.']]),
   pattern: P('How do I get to ___?', '~까지 어떻게 가요?', 'w1-1', '길을 물을 때 가장 많이 쓰는 문장이에요. to 뒤에 가고 싶은 곳만 넣으면 돼요.', [['How do I get to the airport?','공항까지 어떻게 가요?'],['How do I get to this hotel?','이 호텔까지 어떻게 가요?'],['How do I get to the bus stop?','버스 정류장까지 어떻게 가요?']]) },
  { title: '방향 알아듣기', words: [['straight','쭉, 곧장'],['left','왼쪽'],['right','오른쪽'],['next to','~ 옆에'],['block','블록']], items: [
   h('w2-1', 'Go straight and turn left?', '쭉 가서 왼쪽으로 돌라고요?', ['Go','straight','and','turn','left?'], 'right', 'Go straight and turn', 'left', '?', ['up','back'], 'Go straight and turn right?'),
   h('w2-2', 'Is it on the right?', '오른쪽에 있어요?', ['Is','it','on','the','right?'], 'in', 'Is it on the', 'right', '?', ['menu','bill'], 'Is it on the left?'),
   h('w2-3', 'Is it next to the bank?', '은행 옆에 있어요?', ['Is','it','next','to','the','bank?'], 'near', 'Is it next to the', 'bank', '?', ['change','check']),
   h('w2-4', 'How many blocks?', '몇 블록 가요?', ['How','many','blocks?'], 'much', 'How', 'many', 'blocks?', ['much','long']),
   h('w2-5', 'Sorry, could you say that again?', '죄송한데, 다시 말해 주시겠어요?', ['Sorry,','could','you','say','that','again?'], 'speak', 'Sorry, could you say that', 'again', '?', ['outside','later']),
   h('w2-6', 'Could you speak more slowly?', '좀 더 천천히 말해 주시겠어요?', ['Could','you','speak','more','slowly?'], 'fast', 'Could you speak more', 'slowly', '?', ['loudly','early']) ],
   scene: '길 안내를 듣고 다시 확인하는 대화예요.',
   dialog: D('행인', [[0,'Go straight for two blocks, then turn left at the bank.','두 블록 쭉 가서 은행에서 왼쪽으로 도세요.'],[1,'Sorry, could you say that again? Could you speak more slowly?','죄송한데, 다시 말해 주시겠어요? 좀 더 천천히요.'],[0,'Sure. Go straight. Two blocks. Then turn left.','네. 쭉 가세요. 두 블록이요. 그리고 왼쪽이요.'],[1,'Go straight and turn left? How many blocks?','쭉 가서 왼쪽으로 돌라고요? 몇 블록이요?'],[0,'Two blocks.','두 블록이요.'],[1,'Is it on the right? Is it next to the bank?','오른쪽에 있어요? 은행 옆이에요?'],[0,"Yes, it's on the right, next to the bank.",'네, 오른쪽 은행 옆에 있어요.']]),
   pattern: P('Is it next to ___?', '~ 옆에 있어요?', 'w2-3', '찾는 곳이 어디 옆인지 확인할 때 써요. 눈에 잘 띄는 건물을 넣어 물으면 찾기 쉬워요.', [['Is it next to the hotel?','호텔 옆에 있어요?'],['Is it next to the park?','공원 옆에 있어요?'],['Is it next to the convenience store?','편의점 옆에 있어요?']]) },
  { title: '버스와 지하철', words: [['bus','버스'],['subway','지하철'],['fare','요금'],['train','기차'],['transfer','갈아타다']], items: [
   h('w3-1', 'Which bus goes to the airport?', '어느 버스가 공항에 가요?', ['Which','bus','goes','to','the','airport?'], 'go', 'Which bus goes to the', 'airport', '?', ['fork','bill']),
   h('w3-2', 'Where is the nearest subway station?', '제일 가까운 지하철역이 어디예요?', ['Where','is','the','nearest','subway','station?'], 'far', 'Where is the', 'nearest', 'subway station?', ['spiciest','latest']),
   h('w3-3', 'How much is the fare?', '요금이 얼마예요?', ['How','much','is','the','fare?'], 'many', 'How much is the', 'fare', '?', ['beach','map']),
   h('w3-4', 'Does this train stop at Central Station?', '이 기차 중앙역에 서나요?', ['Does','this','train','stop','at','Central','Station?'], 'Do', 'Does this train', 'stop', 'at Central Station?', ['eat','sleep']),
   h('w3-5', 'Where do I change trains?', '어디서 갈아타요?', ['Where','do','I','change','trains?'], 'When', 'Where do I', 'change', 'trains?', ['eat','order']),
   h('w3-6', 'Please tell me when we get there.', '도착하면 알려 주세요.', ['Please','tell','me','when','we','get','there.'], 'where', 'Please tell me when we', 'get', 'there.', ['eat','sleep']) ],
   scene: '버스를 타고 기사님께 묻는 대화예요.',
   dialog: D('버스 기사', [[1,'Excuse me, which bus goes to the airport?','실례합니다, 어느 버스가 공항에 가요?'],[0,'This one. Bus 600.','이 버스요. 600번이에요.'],[1,'How much is the fare?','요금이 얼마예요?'],[0,'Five dollars.','5달러요.'],[1,'Please tell me when we get there.','도착하면 알려 주세요.'],[0,'Okay, I will.','네, 알려 드릴게요.'],[1,'Also, where is the nearest subway station?','그리고 제일 가까운 지하철역이 어디예요?'],[0,"It's the next stop.",'다음 정류장이에요.']]),
   pattern: P('Which bus goes to ___?', '어느 버스가 ~에 가요?', 'w3-1', '탈 버스를 고를 때 써요. bus 자리에 train을 넣으면 기차에도 쓸 수 있어요.', [['Which bus goes to the beach?','어느 버스가 해변에 가요?'],['Which bus goes downtown?','어느 버스가 시내에 가요?'],['Which train goes to the museum?','어느 기차가 박물관에 가요?']]) },
  { title: '택시 타기', words: [['address','주소'],['take','(시간이) 걸리다'],['cost','(돈이) 들다'],['meter','미터기'],['trunk','트렁크']], items: [
   h('w4-1', 'To this address, please.', '이 주소로 가 주세요.', ['To','this','address,','please.'], 'From', 'To this', 'address', ', please.', ['fork','menu']),
   h('w4-2', 'How long will it take?', '얼마나 걸릴까요?', ['How','long','will','it','take?'], 'much', 'How', 'long', 'will it take?', ['much','many']),
   h('w4-3', 'About how much will it cost?', '대략 얼마나 나올까요?', ['About','how','much','will','it','cost?'], 'long', 'About how', 'much', 'will it cost?', ['long','far']),
   h('w4-4', 'Could you turn on the meter?', '미터기 켜 주시겠어요?', ['Could','you','turn','on','the','meter?'], 'off', 'Could you turn on the', 'meter', '?', ['beach','fork']),
   h('w4-5', 'Please stop here.', '여기서 세워 주세요.', ['Please','stop','here.'], 'there', 'Please', 'stop', 'here.', ['eat','order']),
   h('w4-6', 'Could you open the trunk?', '트렁크 좀 열어 주시겠어요?', ['Could','you','open','the','trunk?'], 'close', 'Could you open the', 'trunk', '?', ['menu','bill']) ],
   scene: '택시를 타고 목적지까지 가는 대화예요.',
   dialog: D('택시 기사', [[0,'Where to?','어디로 가세요?'],[1,'To this address, please.','이 주소로 가 주세요.'],[0,'Okay.','네.'],[1,'How long will it take? About how much will it cost?','얼마나 걸릴까요? 대략 얼마나 나올까요?'],[0,'About twenty minutes, around thirty dollars.','20분쯤, 30달러 정도요.'],[1,'Could you turn on the meter?','미터기 켜 주시겠어요?'],[0,'Sure.','네.'],[1,'Please stop here. Could you open the trunk?','여기서 세워 주세요. 트렁크 좀 열어 주시겠어요?']]),
   pattern: P('To ___, please.', '~로 가 주세요', 'w4-1', '택시에서 가장 짧게 목적지를 말하는 방법이에요. 주소를 보여 주며 To this address라고 해도 돼요.', [['To the airport, please.','공항으로 가 주세요.'],['To Jeju Hotel, please.','제주 호텔로 가 주세요.'],['To the main gate, please.','정문으로 가 주세요.']]) } ],
  play: { title: '상황극: 길 묻기', who: '지나가던 사람', lines: [
   { t:'Hi, are you okay?', k:'안녕하세요, 괜찮으세요?', o:[["I'm lost. How do I get to the station?",1],['Keep the change.',0,'길을 잃은 상황이에요.']] },
   { t:'The station? Go straight and turn right.', k:'역이요? 쭉 가서 오른쪽으로 도세요.', o:[['Could you speak more slowly?',1],["I'd like the steak, please.",0,'길 안내를 듣는 중이에요.']] },
   { t:'Go straight. Then turn right.', k:'쭉 가세요. 그리고 오른쪽이요.', o:[['Is it far from here?',1],['Medium rare, please.',0,'길을 묻는 중이에요.']] },
   { t:'No, about ten minutes on foot.', k:'아니요, 걸어서 10분쯤이에요.', o:[['To this address, please.',0,'택시 기사가 아니에요.'],['Is it next to the bank?',1]] },
   { t:"Yes, it's right next to the bank.", k:'네, 은행 바로 옆이에요.', o:[['Thank you so much!',1],['Can we pay separately?',0,'길 안내를 받았어요.']] } ] } },
 { no: 5, title: '쇼핑', sub: '고르고 사고 바꾸기', stamp: '쇼핑', lessons: [
  { title: '둘러보기', words: [['look','보다'],['try on','입어 보다'],['fitting room','탈의실'],['size','사이즈'],['blue','파란색']], items: [
   h('s1-1', "I'm just looking.", '그냥 둘러보는 중이에요.', ["I'm",'just','looking.'], 'only', "I'm just", 'looking', '.', ['eating','flying']),
   h('s1-2', 'Do you have this in blue?', '이거 파란색 있나요?', ['Do','you','have','this','in','blue?'], 'on', 'Do you have this in', 'blue', '?', ['fork','meter'], 'Do you have this in black?'),
   h('s1-3', 'Can I try this on?', '이거 입어 봐도 돼요?', ['Can','I','try','this','on?'], 'off', 'Can I', 'try', 'this on?', ['eat','order']),
   h('s1-4', 'Where is the fitting room?', '탈의실이 어디예요?', ['Where','is','the','fitting','room?'], 'living', 'Where is the', 'fitting', 'room?', ['waiting','dining']),
   h('s1-5', 'Do you have a smaller size?', '더 작은 사이즈 있나요?', ['Do','you','have','a','smaller','size?'], 'small', 'Do you have a', 'smaller', 'size?', ['spicier','later'], 'Do you have a bigger size?'),
   h('s1-6', "It's a little too big.", '조금 커요.', ["It's",'a','little','too','big.'], 'small.', "It's a little too", 'big', '.', ['spicy','far'], "It's a little too small.") ],
   scene: '옷 가게에서 옷을 둘러보고 입어 보는 대화예요.',
   dialog: D('점원', [[0,'Hi! Can I help you?','안녕하세요! 도와드릴까요?'],[1,"I'm just looking, thanks.",'그냥 둘러보는 중이에요, 고마워요.'],[1,'Excuse me, do you have this in blue?','저기요, 이거 파란색 있나요?'],[0,'Yes, here you go.','네, 여기 있어요.'],[1,'Can I try this on? Where is the fitting room?','입어 봐도 돼요? 탈의실이 어디예요?'],[0,"It's over there.",'저쪽이에요.'],[1,"It's a little too big. Do you have a smaller size?",'조금 커요. 더 작은 사이즈 있나요?'],[0,'Let me check.','확인해 볼게요.']]),
   pattern: P('Do you have this in ___?', '이거 ~으로 있나요?', 's1-2', '같은 물건을 다른 색이나 사이즈로 찾을 때 써요. in 뒤에 색이나 사이즈를 넣어요.', [['Do you have this in red?','이거 빨간색 있나요?'],['Do you have this in a medium?','이거 M 사이즈 있나요?'],['Do you have this in another color?','이거 다른 색 있나요?']]) },
  { title: '가격 묻기', words: [['sale','세일'],['discount','할인'],['expensive','비싼'],['cheap','싼'],["I'll take it",'이걸로 할게요']], items: [
   h('s2-1', 'How much is this?', '이거 얼마예요?', ['How','much','is','this?'], 'many', 'How', 'much', 'is this?', ['many','long']),
   h('s2-2', 'Is this on sale?', '이거 세일 중이에요?', ['Is','this','on','sale?'], 'in', 'Is this on', 'sale', '?', ['board','time']),
   h('s2-3', 'Can you give me a discount?', '좀 깎아 주실 수 있나요?', ['Can','you','give','me','a','discount?'], 'take', 'Can you give me a', 'discount', '?', ['trunk','fork']),
   h('s2-4', "That's too expensive.", '너무 비싸요.', ["That's",'too','expensive.'], 'cheap.', "That's too", 'expensive', '.', ['delicious','straight']),
   h('s2-5', "I'll take it.", '이걸로 할게요.', ["I'll",'take','it.'], 'make', "I'll", 'take', 'it.', ['eat','stop']),
   h('s2-6', 'Do you have anything cheaper?', '더 싼 거 있어요?', ['Do','you','have','anything','cheaper?'], 'cheap', 'Do you have anything', 'cheaper', '?', ['spicier','later']) ],
   scene: '시장에서 가격을 묻고 흥정하는 대화예요.',
   dialog: D('상인', [[1,'How much is this?','이거 얼마예요?'],[0,"It's fifty dollars.",'50달러예요.'],[1,"That's too expensive. Is this on sale?",'너무 비싸요. 이거 세일 중이에요?'],[0,"Sorry, it's not.",'죄송하지만 아니에요.'],[1,'Can you give me a discount?','좀 깎아 주실 수 있나요?'],[0,'Okay, forty dollars.','좋아요, 40달러요.'],[1,"I'll take it.",'이걸로 할게요.']]),
   pattern: P('Do you have anything ___?', '더 ~한 거 있어요?', 's2-6', '보여 준 것보다 조건이 다른 물건을 찾을 때 써요. anything 뒤에 비교하는 말을 넣어요.', [['Do you have anything smaller?','더 작은 거 있어요?'],['Do you have anything lighter?','더 가벼운 거 있어요?'],['Do you have anything for kids?','아이용 있어요?']]) },
  { title: '계산하기', words: [['bag','봉투'],['gift wrap','선물 포장'],['tax refund','세금 환급'],['card','카드'],['receipt','영수증']], items: [
   h('s3-1', 'Can I pay with this card?', '이 카드로 계산해도 돼요?', ['Can','I','pay','with','this','card?'], 'by', 'Can I pay with this', 'card', '?', ['fork','trunk']),
   h('s3-2', 'Could I get a bag?', '봉투 하나 주실 수 있나요?', ['Could','I','get','a','bag?'], 'an', 'Could I get a', 'bag', '?', ['meter','beach']),
   h('s3-3', 'Could you gift wrap it?', '선물 포장해 주실 수 있나요?', ['Could','you','gift','wrap','it?'], 'open', 'Could you gift', 'wrap', 'it?', ['eat','stop']),
   h('s3-4', 'Can I get a tax refund?', '세금 환급 받을 수 있나요?', ['Can','I','get','a','tax','refund?'], 'an', 'Can I get a tax', 'refund', '?', ['fork','map']),
   h('s3-5', 'Do I need my passport?', '여권이 필요한가요?', ['Do','I','need','my','passport?'], 'Does', 'Do I need my', 'passport', '?', ['fork','beach']),
   h('s3-6', 'Could I have the receipt, please?', '영수증 주시겠어요?', ['Could','I','have','the','receipt,','please?'], 'a', 'Could I have the', 'receipt', ', please?', ['trunk','meter']) ],
   scene: '계산대에서 계산하고 포장을 부탁하는 대화예요.',
   dialog: D('점원', [[0,'Is that everything?','이게 다인가요?'],[1,'Yes. Can I pay with this card?','네. 이 카드로 계산해도 돼요?'],[0,'Sure.','네.'],[1,"It's a gift. Could you gift wrap it?",'선물이에요. 선물 포장해 주실 수 있나요?'],[0,'Of course.','물론이죠.'],[1,'Can I get a tax refund? Do I need my passport?','세금 환급 받을 수 있나요? 여권이 필요한가요?'],[0,'Yes, please show me your passport.','네, 여권을 보여 주세요.'],[1,'Here it is. Could I have the receipt, please?','여기요. 영수증 주시겠어요?']]),
   pattern: P('Could you ___ it?', '그거 ~해 주실 수 있나요?', 's3-3', '물건을 어떻게 해 달라고 부탁할 때 써요. it은 지금 산 물건을 가리켜요.', [['Could you wrap it separately?','따로 포장해 주실 수 있나요?'],['Could you hold it for me?','잠깐 맡아 주실 수 있나요?'],['Could you check it again?','다시 확인해 주실 수 있나요?']]) },
  { title: '교환과 환불', words: [['return','반품하다'],['exchange','교환하다'],['fit','맞다'],['broken','고장 난'],['refund','환불']], items: [
   h('s4-1', "I'd like to return this.", '이거 반품하고 싶어요.', ["I'd",'like','to','return','this.'], 'turn', "I'd like to", 'return', 'this.', ['eat','open']),
   h('s4-2', 'Can I exchange it for a different size?', '다른 사이즈로 교환할 수 있나요?', ['Can','I','exchange','it','for','a','different','size?'], 'same', 'Can I exchange it for a different', 'size', '?', ['fork','beach']),
   h('s4-3', "It doesn't fit.", '사이즈가 안 맞아요.', ['It',"doesn't",'fit.'], 'does', "It doesn't", 'fit', '.', ['eat','fly']),
   h('s4-4', "It's broken.", '고장 났어요.', ["It's",'broken.'], 'is', "It's", 'broken', '.', ['delicious','straight']),
   h('s4-5', 'Here is the receipt.', '영수증 여기 있어요.', ['Here','is','the','receipt.'], 'are', 'Here is the', 'receipt', '.', ['trunk','meter']),
   h('s4-6', 'Can I get a refund?', '환불받을 수 있나요?', ['Can','I','get','a','refund?'], 'an', 'Can I get a', 'refund', '?', ['fork','map']) ],
   scene: '산 물건을 교환하거나 환불하는 대화예요.',
   dialog: D('점원', [[1,"Hi, I'd like to return this.",'안녕하세요, 이거 반품하고 싶어요.'],[0,"What's the problem?",'무슨 문제가 있으세요?'],[1,"It doesn't fit.",'사이즈가 안 맞아요.'],[0,'Would you like a different size?','다른 사이즈로 드릴까요?'],[1,"Hmm, can I get a refund? Here is the receipt.",'음, 환불받을 수 있나요? 영수증 여기 있어요.'],[0,'Sure. The money will go back to your card.','네. 카드로 돌려 드릴게요.']]),
   pattern: P("I'd like to ___ this.", '이거 ~하고 싶어요', 's4-1', "하고 싶은 일을 정중하게 말할 때 써요. I want to보다 부드럽게 들려요.", [["I'd like to exchange this.",'이거 교환하고 싶어요.'],["I'd like to try this.",'이거 해 보고 싶어요.'],["I'd like to buy this.",'이거 사고 싶어요.']]) } ],
  play: { title: '상황극: 옷 가게에서', who: '점원', lines: [
   { t:'Hello! Can I help you find something?', k:'안녕하세요! 찾으시는 거 있으세요?', o:[["I'm just looking, thanks.",1],['Please stop here.',0,'택시가 아니에요.']] },
   { t:'Let me know if you need anything.', k:'필요한 거 있으면 말씀하세요.', o:[['Do you have this in blue?',1],["We're still eating.",0,'옷 가게예요.']] },
   { t:'Yes, here it is.', k:'네, 여기 있어요.', o:[['Can I try this on?',1],['Which bus goes to the airport?',0,'옷을 받았어요.']] },
   { t:'How is it?', k:'어떠세요?', o:[['Is it far from here?',0,'옷이 어떤지 물었어요.'],["It's a little too big. Do you have a smaller size?",1]] },
   { t:'Here is a small. It looks great on you.', k:'S 사이즈 여기 있어요. 잘 어울리세요.', o:[["I'll take it.",1],['Could we get the check, please?',0,'식당이 아니에요.']] } ] } } ];
 C.units = C.units.filter(u => u.lessons).concat(units).sort((a, b) => a.no - b.no);
})();
