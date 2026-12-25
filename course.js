// 바당톡 · 여행 영어 코스 데이터
// 문장: t 영어, k 뜻, tiles 단어 배열 정답 순서, x 배열 함정 단어, b 빈칸 문제, alt 듣기 함정 문장
window.COURSE = {
 id: 'badangtalk', name: '바당톡', version: '웹 0.11.0', langName: '영어', tts: 'en-US', join: ' ', cls: '', furigana: false, typing: true,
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

// ---------- 일상 코스 6~9 ----------
(() => {
 const C = window.COURSE, 나 = '나';
 const h = (id, t, k, tiles, x, pre, a, post, o, alt) => ({ id, t, k, tiles, x, b: { pre, a, post, o }, ...(alt ? { alt } : {}) });
 const D = (who, arr) => arr.map(([me, t, k]) => me ? { w: 나, me: 1, t, k } : { w: who, t, k });
 const P = (p, k, from, tip, subs) => ({ p, k, from, tip, subs: subs.map(([t, k]) => ({ t, k })) });
 const W = s => s.split('|').map(x => x.split('='));
 const units = [
 { no: 6, title: '인사와 자기소개', sub: '처음 만나고 안부 묻기', stamp: '인사', lessons: [
  { title: '처음 만났을 때', words: W('meet=만나다|name=이름|from=~ 출신|work=일하다|sales=영업'), items: [
   h('g1-1', 'Nice to meet you.', '만나서 반가워요.', ['Nice','to','meet','you.'], 'see', 'Nice to', 'meet', 'you.', ['eat','pay']),
   h('g1-2', 'My name is Minji.', '제 이름은 민지예요.', ['My','name','is','Minji.'], 'Your', 'My', 'name', 'is Minji.', ['fork','size'], 'My name is Jisu.'),
   h('g1-3', 'Where are you from?', '어디서 왔어요?', ['Where','are','you','from?'], 'to', 'Where are you', 'from', '?', ['with','on']),
   h('g1-4', "I'm from Jeju, Korea.", '한국 제주에서 왔어요.', ["I'm",'from','Jeju,','Korea.'], 'to', "I'm from", 'Jeju', ', Korea.', ['blue','late'], "I'm from Seoul, Korea."),
   h('g1-5', 'What do you do?', '무슨 일 하세요?', ['What','do','you','do?'], 'does', 'What do you', 'do', '?', ['eat','go']),
   h('g1-6', 'I work in sales.', '영업 일을 해요.', ['I','work','in','sales.'], 'on', 'I work in', 'sales', '.', ['spicy','fork']) ],
   scene: '모임에서 처음 만난 사람과 인사하는 대화예요.',
   dialog: D('새 친구', [[0,"Hi, I'm Alex. Nice to meet you.",'안녕하세요, 저는 알렉스예요. 만나서 반가워요.'],[1,'Nice to meet you, too. My name is Minji.','저도 만나서 반가워요. 제 이름은 민지예요.'],[0,'Where are you from?','어디서 왔어요?'],[1,"I'm from Jeju, Korea. What do you do?",'한국 제주에서 왔어요. 무슨 일 하세요?'],[0,"I'm a teacher. How about you?",'저는 선생님이에요. 당신은요?'],[1,'I work in sales.','영업 일을 해요.']]),
   pattern: P("I'm from ___.", '~에서 왔어요', 'g1-4', '어디 출신인지 말할 때 써요. 나라, 도시, 동네 무엇이든 넣을 수 있어요.', [["I'm from Busan.",'부산에서 왔어요.'],["I'm from Korea.",'한국에서 왔어요.'],["I'm from a small town.",'작은 마을에서 왔어요.']]) },
  { title: '안부 묻기', words: W('well=잘|weekend=주말|busy=바쁜|family=가족|long time=오랜만'), items: [
   h('g2-1', 'How are you doing?', '어떻게 지내요?', ['How','are','you','doing?'], 'is', 'How are you', 'doing', '?', ['eating','paying']),
   h('g2-2', "I'm doing well, thanks.", '잘 지내요, 고마워요.', ["I'm",'doing','well,','thanks.'], 'good', "I'm doing", 'well', ', thanks.', ['late','spicy']),
   h('g2-3', 'Long time no see.', '오랜만이에요.', ['Long','time','no','see.'], 'not', 'Long time no', 'see', '.', ['eat','pay']),
   h('g2-4', 'How was your weekend?', '주말 어땠어요?', ['How','was','your','weekend?'], 'were', 'How was your', 'weekend', '?', ['fork','refund'], 'How was your trip?'),
   h('g2-5', "I've been really busy.", '요즘 정말 바빴어요.', ["I've",'been','really','busy.'], 'very', "I've been really", 'busy', '.', ['spicy','broken']),
   h('g2-6', 'Say hi to your family.', '가족분들께 안부 전해 주세요.', ['Say','hi','to','your','family.'], 'for', 'Say hi to your', 'family', '.', ['fork','trunk']) ],
   scene: '오랜만에 만난 친구와 안부를 나누는 대화예요.',
   dialog: D('친구', [[1,'Hey, long time no see! How are you doing?','야, 오랜만이야! 어떻게 지내?'],[0,"I'm doing well, thanks. And you?",'잘 지내, 고마워. 너는?'],[1,"I've been really busy. How was your weekend?",'요즘 정말 바빴어. 주말 어땠어?'],[0,'Great! I went camping with my family.','좋았어! 가족이랑 캠핑 갔어.'],[1,'Sounds fun. Say hi to your family.','재밌었겠다. 가족분들께 안부 전해 줘.']]),
   pattern: P('How was your ___?', '~ 어땠어요?', 'g2-4', '지난 일이 어땠는지 물을 때 써요. 대화를 시작하기 좋은 질문이에요.', [['How was your day?','오늘 하루 어땠어요?'],['How was your trip?','여행 어땠어요?'],['How was your vacation?','휴가 어땠어요?']]) },
  { title: '나에 대해 말하기', words: W('live=살다|younger sister=여동생|hiking=등산|hobby=취미|twice=두 번'), items: [
   h('g3-1', 'I live in Jeju.', '제주에 살아요.', ['I','live','in','Jeju.'], 'on', 'I live in', 'Jeju', '.', ['fork','sale']),
   h('g3-2', 'I have a younger sister.', '여동생이 한 명 있어요.', ['I','have','a','younger','sister.'], 'older', 'I have a younger', 'sister', '.', ['fork','bag'], 'I have an older brother.'),
   h('g3-3', 'I like hiking on weekends.', '주말에 등산하는 걸 좋아해요.', ['I','like','hiking','on','weekends.'], 'in', 'I like', 'hiking', 'on weekends.', ['refund','meter']),
   h('g3-4', "I'm learning English.", '영어를 배우고 있어요.', ["I'm",'learning','English.'], 'teaching', "I'm", 'learning', 'English.', ['eating','paying']),
   h('g3-5', 'My hobby is taking photos.', '제 취미는 사진 찍기예요.', ['My','hobby','is','taking','photos.'], 'making', 'My hobby is taking', 'photos', '.', ['refunds','trunks']),
   h('g3-6', "I've been to Japan twice.", '일본에 두 번 가 봤어요.', ["I've",'been','to','Japan','twice.'], 'went', "I've been to Japan", 'twice', '.', ['spicy','broken'], "I've been to Japan once.") ],
   scene: '새로 사귄 친구에게 나를 소개하는 대화예요.',
   dialog: D('새 친구', [[0,'So, tell me about yourself.','그럼 당신 얘기 좀 해 줘요.'],[1,'I live in Jeju. I have a younger sister.','제주에 살아요. 여동생이 한 명 있어요.'],[0,'What do you like to do?','뭐 하는 걸 좋아해요?'],[1,'I like hiking on weekends. My hobby is taking photos.','주말에 등산하는 걸 좋아해요. 제 취미는 사진 찍기예요.'],[0,'Do you travel a lot?','여행 많이 해요?'],[1,"I've been to Japan twice. I'm learning English for my next trip.",'일본에 두 번 가 봤어요. 다음 여행을 위해 영어를 배우고 있어요.']]),
   pattern: P('I like ___ on weekends.', '주말에 ~하는 걸 좋아해요', 'g3-3', 'like 뒤에 -ing를 붙여 좋아하는 활동을 말해요.', [['I like reading on weekends.','주말에 책 읽는 걸 좋아해요.'],['I like cooking on weekends.','주말에 요리하는 걸 좋아해요.'],['I like going to the beach on weekends.','주말에 바다 가는 걸 좋아해요.']]) },
  { title: '연락처와 작별', words: W('number=번호|keep in touch=연락하다|take care=잘 지내요|text=문자하다|next time=다음에'), items: [
   h('g4-1', 'Can I have your number?', '전화번호 알려 줄 수 있어요?', ['Can','I','have','your','number?'], 'my', 'Can I have your', 'number', '?', ['fork','trunk']),
   h('g4-2', "Let's keep in touch.", '계속 연락해요.', ["Let's",'keep','in','touch.'], 'on', "Let's keep in", 'touch', '.', ['sale','time']),
   h('g4-3', 'It was nice talking to you.', '이야기 나눠서 즐거웠어요.', ['It','was','nice','talking','to','you.'], 'is', 'It was nice', 'talking', 'to you.', ['paying','eating']),
   h('g4-4', 'See you next time.', '다음에 봐요.', ['See','you','next','time.'], 'last', 'See you next', 'time', '.', ['fork','bill'], 'See you tomorrow.'),
   h('g4-5', 'Take care.', '잘 지내요.', ['Take','care.'], 'Make', 'Take', 'care', '.', ['change','sale']),
   h('g4-6', 'Text me when you get home.', '집에 도착하면 문자 줘요.', ['Text','me','when','you','get','home.'], 'where', 'Text me when you get', 'home', '.', ['fork','sale']) ],
   scene: '헤어지기 전에 연락처를 주고받는 대화예요.',
   dialog: D('새 친구', [[1,'It was nice talking to you.','이야기 나눠서 즐거웠어요.'],[0,'Me too! Can I have your number?','저도요! 전화번호 알려 줄 수 있어요?'],[1,"Sure. Let's keep in touch.",'그럼요. 계속 연락해요.'],[0,'See you next time.','다음에 봐요.'],[1,'Take care. Text me when you get home.','잘 가요. 집에 도착하면 문자 줘요.']]),
   pattern: P("Let's ___.", '~해요 (같이 하자고 할 때)', 'g4-2', "함께 무언가를 하자고 할 때 Let's를 앞에 붙여요.", [["Let's grab coffee sometime.",'언제 커피 한잔해요.'],["Let's meet again.",'또 만나요.'],["Let's take a picture together.",'같이 사진 찍어요.']]) } ],
  play: { title: '상황극: 파티에서 첫 만남', who: '새 친구', lines: [
   { t:"Hi! I'm Sam. Nice to meet you.", k:'안녕하세요! 저는 샘이에요. 만나서 반가워요.', o:[['Nice to meet you, too. My name is Minji.',1],['Take care.',0,'지금 막 만났어요.']] },
   { t:'Where are you from?', k:'어디서 왔어요?', o:[["I'm from Jeju, Korea.",1],['I work in sales.',0,'어디서 왔는지 물었어요.']] },
   { t:'Oh, nice! What do you do?', k:'오, 좋네요! 무슨 일 하세요?', o:[['I have a younger sister.',0,'하는 일을 물었어요.'],['I work in sales.',1]] },
   { t:'What do you do on weekends?', k:'주말에는 뭐 해요?', o:[['I like hiking on weekends.',1],['Can I have your number?',0,'주말 이야기를 물었어요.']] },
   { t:'It was great to meet you!', k:'만나서 정말 좋았어요!', o:[["Let's keep in touch.",1],['Long time no see.',0,'오늘 처음 만났어요.']] } ] } },
 { no: 7, title: '약속 잡기', sub: '시간 정하고 바꾸고 모이기', stamp: '약속', lessons: [
  { title: '시간 정하기', words: W('free=시간 있는|grab lunch=점심 먹다|work=괜찮다, 맞다|in front of=~ 앞에|then=그때'), items: [
   h('p1-1', 'Are you free this Saturday?', '이번 토요일에 시간 있어요?', ['Are','you','free','this','Saturday?'], 'last', 'Are you free this', 'Saturday', '?', ['fork','refund'], 'Are you free this Friday?'),
   h('p1-2', 'Do you want to grab lunch?', '점심 같이 먹을래요?', ['Do','you','want','to','grab','lunch?'], 'take', 'Do you want to grab', 'lunch', '?', ['trunk','meter']),
   h('p1-3', 'What time works for you?', '몇 시가 괜찮아요?', ['What','time','works','for','you?'], 'to', 'What time', 'works', 'for you?', ['eats','sleeps']),
   h('p1-4', 'How about twelve thirty?', '12시 반 어때요?', ['How','about','twelve','thirty?'], 'What', 'How', 'about', 'twelve thirty?', ['much','many'], "How about one o'clock?"),
   h('p1-5', "Let's meet in front of the station.", '역 앞에서 만나요.', ["Let's",'meet','in','front','of','the','station.'], 'back', "Let's meet in front of the", 'station', '.', ['fork','refund']),
   h('p1-6', 'Sounds good. See you then.', '좋아요. 그때 봐요.', ['Sounds','good.','See','you','then.'], 'when', 'Sounds good. See you', 'then', '.', ['spicy','broken']) ],
   scene: '친구와 메시지로 점심 약속을 잡는 대화예요.',
   dialog: D('친구', [[1,'Are you free this Saturday? Do you want to grab lunch?','이번 토요일에 시간 있어? 점심 같이 먹을래?'],[0,'Sure! What time works for you?','좋아! 몇 시가 괜찮아?'],[1,'How about twelve thirty?','12시 반 어때?'],[0,'Perfect. Where should we meet?','좋아. 어디서 만날까?'],[1,"Let's meet in front of the station.",'역 앞에서 만나자.'],[0,'Sounds good. See you then.','좋아. 그때 봐.']]),
   pattern: P('How about ___?', '~ 어때요?', 'p1-4', '시간, 장소, 메뉴를 제안할 때 써요. 뒤에 제안하고 싶은 것만 넣으면 돼요.', [['How about Sunday?','일요일 어때요?'],['How about this place?','여기 어때요?'],['How about seven?','7시 어때요?']]) },
  { title: '약속 바꾸기', words: W('reschedule=일정을 바꾸다|late=늦은|minute=분|instead=대신|wait=기다리다'), items: [
   h('p2-1', 'Something came up.', '일이 좀 생겼어요.', ['Something','came','up.'], 'down.', 'Something came', 'up', '.', ['down','in']),
   h('p2-2', 'Can we reschedule?', '일정 다시 잡을 수 있을까요?', ['Can','we','reschedule?'], 'pay', 'Can we', 'reschedule', '?', ['refund','board']),
   h('p2-3', "I'm running a little late.", '조금 늦을 것 같아요.', ["I'm",'running','a','little','late.'], 'early.', "I'm running a little", 'late', '.', ['spicy','broken']),
   h('p2-4', "I'll be there in ten minutes.", '10분 안에 도착해요.', ["I'll",'be','there','in','ten','minutes.'], 'on', "I'll be there in ten", 'minutes', '.', ['forks','refunds'], "I'll be there in five minutes."),
   h('p2-5', 'Sorry to keep you waiting.', '기다리게 해서 미안해요.', ['Sorry','to','keep','you','waiting.'], 'make', 'Sorry to keep you', 'waiting', '.', ['paying','eating']),
   h('p2-6', 'Is next week okay instead?', '대신 다음 주는 괜찮아요?', ['Is','next','week','okay','instead?'], 'last', 'Is next', 'week', 'okay instead?', ['fork','bill']) ],
   scene: '약속 시간에 늦거나 날짜를 바꾸는 대화예요.',
   dialog: D('친구', [[1,"Hey, I'm running a little late. I'll be there in ten minutes.",'야, 조금 늦을 것 같아. 10분 안에 도착해.'],[0,'No problem.','괜찮아.'],[1,'Sorry to keep you waiting.','기다리게 해서 미안해.'],[0,"It's okay. By the way, are we still on for Friday?",'괜찮아. 그런데 금요일 약속 그대로지?'],[1,'Actually, something came up. Can we reschedule? Is next week okay instead?','사실 일이 좀 생겼어. 다시 잡을 수 있을까? 대신 다음 주 괜찮아?'],[0,'Sure, next week works.','그럼, 다음 주 괜찮아.']]),
   pattern: P("I'll be there in ___.", '~ 안에 도착해요', 'p2-4', 'in 뒤에 걸리는 시간을 넣어요. 늦을 때 꼭 필요한 말이에요.', [["I'll be there in five minutes.",'5분 안에 도착해요.'],["I'll be there in half an hour.",'30분 안에 도착해요.'],["I'll be there in a few minutes.",'몇 분 안에 도착해요.']]) },
  { title: '수락과 거절', words: W('plans=약속, 계획|already=이미|bring=데려가다, 가져가다|schedule=일정|maybe=아마'), items: [
   h('p3-1', "I'd love to.", '좋아요, 꼭 갈게요.', ["I'd",'love','to.'], 'like', "I'd", 'love', 'to.', ['pay','eat']),
   h('p3-2', 'Sorry, I already have plans.', '미안해요, 이미 약속이 있어요.', ['Sorry,','I','already','have','plans.'], 'yet', 'Sorry, I already have', 'plans', '.', ['forks','refunds']),
   h('p3-3', 'Maybe next time.', '다음에 해요.', ['Maybe','next','time.'], 'last', 'Maybe next', 'time', '.', ['fork','bill']),
   h('p3-4', 'Can I bring a friend?', '친구 데려가도 돼요?', ['Can','I','bring','a','friend?'], 'take', 'Can I bring a', 'friend', '?', ['refund','meter']),
   h('p3-5', 'Count me in.', '저도 낄게요.', ['Count','me','in.'], 'out.', 'Count me', 'in', '.', ['on','at']),
   h('p3-6', 'Let me check my schedule.', '일정 좀 확인해 볼게요.', ['Let','me','check','my','schedule.'], 'your', 'Let me check my', 'schedule', '.', ['fork','trunk']) ],
   scene: '초대를 받고 수락하거나 거절하는 대화예요.',
   dialog: D('친구', [[0,"We're having a barbecue on Sunday. Do you want to come?",'일요일에 바비큐 할 건데 올래?'],[1,"I'd love to! Can I bring a friend?",'꼭 갈게! 친구 데려가도 돼?'],[0,'Of course. How about dinner on Friday, too?','물론이지. 금요일 저녁도 어때?'],[1,'Let me check my schedule. Sorry, I already have plans. Maybe next time.','일정 좀 볼게. 미안, 이미 약속이 있어. 다음에 하자.'],[0,'No worries.','괜찮아.'],[1,'But count me in for Sunday!','그래도 일요일은 꼭 낄게!']]),
   pattern: P('Can I bring ___?', '~ 데려가도(가져가도) 돼요?', 'p3-4', 'bring은 사람을 데려갈 때도, 물건을 가져갈 때도 써요.', [['Can I bring my kids?','아이들 데려가도 돼요?'],['Can I bring some snacks?','간식 좀 가져가도 돼요?'],['Can I bring my dog?','강아지 데려가도 돼요?']]) },
  { title: '모임에서', words: W('invite=초대하다|for you=당신 거|help yourself=마음껏 드세요|toast=건배|get going=가 보다'), items: [
   h('p4-1', 'Thanks for inviting me.', '초대해 줘서 고마워요.', ['Thanks','for','inviting','me.'], 'to', 'Thanks for', 'inviting', 'me.', ['paying','refunding']),
   h('p4-2', 'This is for you.', '이거 선물이에요.', ['This','is','for','you.'], 'to', 'This is', 'for', 'you.', ['on','at']),
   h('p4-3', 'Help yourself.', '마음껏 드세요.', ['Help','yourself.'], 'myself.', 'Help', 'yourself', '.', ['myself','himself']),
   h('p4-4', "Let's make a toast.", '건배해요.', ["Let's",'make','a','toast.'], 'take', "Let's make a", 'toast', '.', ['refund','meter']),
   h('p4-5', 'I had a great time.', '정말 즐거웠어요.', ['I','had','a','great','time.'], 'have', 'I had a great', 'time', '.', ['fork','refund']),
   h('p4-6', 'I should get going.', '이제 가 봐야겠어요.', ['I','should','get','going.'], 'coming.', 'I should get', 'going', '.', ['eating','paying']) ],
   scene: '친구 집 모임에 가서 나누는 대화예요.',
   dialog: D('친구', [[1,'Thanks for inviting me. This is for you.','초대해 줘서 고마워. 이거 선물이야.'],[0,"Oh, thank you! Come in. Help yourself.",'와, 고마워! 들어와. 마음껏 먹어.'],[1,"Everything looks delicious. Let's make a toast!",'다 맛있어 보인다. 건배하자!'],[0,'Cheers!','건배!'],[1,'I had a great time. I should get going.','정말 즐거웠어. 이제 가 봐야겠다.'],[0,'Thanks for coming!','와 줘서 고마워!']]),
   pattern: P('Thanks for ___.', '~해 줘서 고마워요', 'p4-1', 'for 뒤에 고마운 일을 넣어요. 동작이면 -ing를 붙여요.', [['Thanks for coming.','와 줘서 고마워요.'],['Thanks for the food.','음식 고마워요.'],['Thanks for your help.','도와줘서 고마워요.']]) } ],
  play: { title: '상황극: 친구와 약속 잡기', who: '친구', lines: [
   { t:'Hey! Long time no see.', k:'야! 오랜만이야.', o:[['Hey! Are you free this Saturday?',1],['Help yourself.',0,'약속을 잡아 볼까요?']] },
   { t:'Yes, I am. What do you want to do?', k:'응, 시간 있어. 뭐 하고 싶어?', o:[['Do you want to grab lunch?',1],['I should get going.',0,'아직 만나기 전이에요.']] },
   { t:'Sure! What time?', k:'좋아! 몇 시?', o:[['Count me in.',0,'시간을 정해 볼까요?'],['How about twelve thirty?',1]] },
   { t:'Okay. Where should we meet?', k:'좋아. 어디서 만날까?', o:[["Let's meet in front of the station.",1],['Something came up.',0,'만날 곳을 물었어요.']] },
   { t:'Great. See you then!', k:'좋아. 그때 봐!', o:[['See you then!',1],['Sorry to keep you waiting.',0,'아직 만나기 전이에요.']] } ] } },
 { no: 8, title: '회사에서', sub: '회의, 부탁, 전화와 메일', stamp: '회사', lessons: [
  { title: '회의', words: W('get started=시작하다|share=공유하다|screen=화면|agree=동의하다|wrap up=마무리하다'), items: [
   h('o1-1', 'Shall we get started?', '시작할까요?', ['Shall','we','get','started?'], 'start', 'Shall we get', 'started', '?', ['paid','lost']),
   h('o1-2', 'Let me share my screen.', '화면 공유할게요.', ['Let','me','share','my','screen.'], 'your', 'Let me share my', 'screen', '.', ['fork','trunk']),
   h('o1-3', 'Could you go over that again?', '다시 한번 설명해 주시겠어요?', ['Could','you','go','over','that','again?'], 'under', 'Could you go over that', 'again', '?', ['outside','early']),
   h('o1-4', 'I agree with you.', '동의해요.', ['I','agree','with','you.'], 'to', 'I', 'agree', 'with you.', ['eat','pay']),
   h('o1-5', 'I have a question.', '질문이 있어요.', ['I','have','a','question.'], 'an', 'I have a', 'question', '.', ['fork','trunk']),
   h('o1-6', "Let's wrap up for today.", '오늘은 여기까지 해요.', ["Let's",'wrap','up','for','today.'], 'down', "Let's wrap", 'up', 'for today.', ['down','in']) ],
   scene: '화상 회의에서 쓰는 말이에요.',
   dialog: D('동료', [[1,'Good morning, everyone. Shall we get started?','다들 좋은 아침이에요. 시작할까요?'],[0,'Yes, please.','네, 시작하죠.'],[1,"Let me share my screen. These are this month's sales numbers.",'화면 공유할게요. 이번 달 매출 숫자예요.'],[0,'Sorry, could you go over that again?','죄송한데, 다시 한번 설명해 주시겠어요?'],[0,'I have a question. What about next month?','질문이 있어요. 다음 달은요?'],[1,"Good point. Let's talk about it next time. Let's wrap up for today.",'좋은 지적이에요. 다음에 얘기해요. 오늘은 여기까지 해요.']]),
   pattern: P('Let me ___.', '제가 ~할게요', 'o1-2', '내가 하겠다고 부드럽게 말할 때 써요. 회의에서 아주 자주 들려요.', [['Let me check.','확인해 볼게요.'],['Let me explain.','설명할게요.'],['Let me think about it.','생각해 볼게요.']]) },
  { title: '일 부탁하기', words: W('file=파일|deadline=마감|by=~까지|take a look=한번 보다|get back to=다시 연락하다'), items: [
   h('o2-1', 'Could you send me the file?', '파일 보내 주시겠어요?', ['Could','you','send','me','the','file?'], 'take', 'Could you send me the', 'file', '?', ['fork','trunk']),
   h('o2-2', 'When is the deadline?', '마감이 언제예요?', ['When','is','the','deadline?'], 'Where', 'When is the', 'deadline', '?', ['fork','beach']),
   h('o2-3', "I'll get it done by Friday.", '금요일까지 끝낼게요.', ["I'll",'get','it','done','by','Friday.'], 'until', "I'll get it done by", 'Friday', '.', ['fork','refund'], "I'll get it done by Monday."),
   h('o2-4', 'Can you take a look at this?', '이것 좀 봐 주실래요?', ['Can','you','take','a','look','at','this?'], 'see', 'Can you take a', 'look', 'at this?', ['fork','refund']),
   h('o2-5', "I'll check and get back to you.", '확인하고 다시 연락드릴게요.', ["I'll",'check','and','get','back','to','you.'], 'front', "I'll check and get", 'back', 'to you.', ['front','down']),
   h('o2-6', 'Thanks for your help.', '도와줘서 고마워요.', ['Thanks','for','your','help.'], 'to', 'Thanks for your', 'help', '.', ['fork','refund']) ],
   scene: '동료에게 일을 부탁하고 일정을 맞추는 대화예요.',
   dialog: D('동료', [[0,'Can you take a look at this report?','이 보고서 좀 봐 주실래요?'],[1,'Sure. When is the deadline?','그럼요. 마감이 언제예요?'],[0,'Next Monday.','다음 주 월요일이요.'],[1,"I'll get it done by Friday. Could you send me the file?",'금요일까지 끝낼게요. 파일 보내 주시겠어요?'],[0,'I just sent it. Thanks for your help.','방금 보냈어요. 도와줘서 고마워요.'],[1,"No problem. I'll check and get back to you.",'별말씀을요. 확인하고 다시 연락드릴게요.']]),
   pattern: P("I'll get it done by ___.", '~까지 끝낼게요', 'o2-3', 'by는 그때까지라는 뜻이에요. 마감을 약속할 때 써요.', [["I'll get it done by tomorrow.",'내일까지 끝낼게요.'],["I'll get it done by the end of the day.",'오늘 안에 끝낼게요.'],["I'll get it done by next week.",'다음 주까지 끝낼게요.']]) },
  { title: '전화와 메일', words: W('speak to=통화하다|meeting=회의|message=메시지|attached=첨부된|look forward to=기다리다, 기대하다'), items: [
   h('o3-1', 'May I speak to Mr. Lee?', '이 선생님과 통화할 수 있을까요?', ['May','I','speak','to','Mr.','Lee?'], 'with', 'May I', 'speak', 'to Mr. Lee?', ['eat','pay']),
   h('o3-2', "He's in a meeting right now.", '지금 회의 중이세요.', ["He's",'in','a','meeting','right','now.'], 'on', "He's in a", 'meeting', 'right now.', ['fork','refund']),
   h('o3-3', 'Can I leave a message?', '메시지 남겨도 될까요?', ['Can','I','leave','a','message?'], 'take', 'Can I leave a', 'message', '?', ['fork','trunk']),
   h('o3-4', "I'll call you back later.", '나중에 다시 전화할게요.', ["I'll",'call','you','back','later.'], 'front', "I'll call you back", 'later', '.', ['spicy','broken']),
   h('o3-5', 'Please find the attached file.', '첨부 파일 확인해 주세요.', ['Please','find','the','attached','file.'], 'attach', 'Please find the', 'attached', 'file.', ['spicy','broken']),
   h('o3-6', 'I look forward to hearing from you.', '답장 기다리겠습니다.', ['I','look','forward','to','hearing','from','you.'], 'back', 'I look forward to', 'hearing', 'from you.', ['paying','eating']) ],
   scene: '거래처에 전화하고 메일을 보내는 대화예요.',
   dialog: D('안내 직원', [[1,'Hello, this is Minji from Jeju. May I speak to Mr. Lee?','안녕하세요, 제주의 민지예요. 이 선생님과 통화할 수 있을까요?'],[0,"I'm sorry, he's in a meeting right now.",'죄송해요, 지금 회의 중이세요.'],[1,'Can I leave a message?','메시지 남겨도 될까요?'],[0,'Of course.','물론이죠.'],[1,"Please tell him I sent an email. Please find the attached file. I'll call him back later.",'메일 보냈다고 전해 주세요. 첨부 파일 확인 부탁드려요. 나중에 다시 전화할게요.'],[0,'Sure, I will.','네, 전해 드릴게요.']]),
   pattern: P("I'll call you back ___.", '~에 다시 전화할게요', 'o3-4', 'back은 다시라는 뜻이에요. 뒤에 언제 할지를 붙여요.', [["I'll call you back in an hour.",'한 시간 뒤에 다시 전화할게요.'],["I'll call you back after lunch.",'점심 먹고 다시 전화할게요.'],["I'll call you back tomorrow morning.",'내일 아침에 다시 전화할게요.']]) },
  { title: '회사 생활', words: W('work from home=재택근무하다|day off=쉬는 날|presentation=발표|swamped=일이 많은|weekend=주말'), items: [
   h('o4-1', 'Do you want to grab a coffee?', '커피 한잔할래요?', ['Do','you','want','to','grab','a','coffee?'], 'take', 'Do you want to grab a', 'coffee', '?', ['fork','refund']),
   h('o4-2', "I'm working from home today.", '오늘 재택근무해요.', ["I'm",'working','from','home','today.'], 'at', "I'm working from", 'home', 'today.', ['fork','beach']),
   h('o4-3', "I'm taking a day off tomorrow.", '내일 하루 쉬어요.', ["I'm",'taking','a','day','off','tomorrow.'], 'on', "I'm taking a day", 'off', 'tomorrow.', ['on','in']),
   h('o4-4', 'Great job on the presentation.', '발표 정말 잘했어요.', ['Great','job','on','the','presentation.'], 'in', 'Great job on the', 'presentation', '.', ['fork','trunk']),
   h('o4-5', "I'm swamped with work.", '일이 너무 많아요.', ["I'm",'swamped','with','work.'], 'by', "I'm swamped with", 'work', '.', ['forks','beach']),
   h('o4-6', 'Have a good weekend!', '주말 잘 보내요!', ['Have','a','good','weekend!'], 'bad', 'Have a good', 'weekend', '!', ['fork','refund']) ],
   scene: '동료와 쉬는 시간에 나누는 대화예요.',
   dialog: D('동료', [[0,'Great job on the presentation.','발표 정말 잘했어요.'],[1,'Thanks! Do you want to grab a coffee?','고마워요! 커피 한잔할래요?'],[0,"I'd love to, but I'm swamped with work.",'그러고 싶은데 일이 너무 많아요.'],[1,"I see. I'm taking a day off tomorrow.",'그렇군요. 저는 내일 하루 쉬어요.'],[0,'Lucky you! Have a good weekend!','좋겠다! 주말 잘 보내요!'],[1,'You too!','당신도요!']]),
   pattern: P('Great job on ___.', '~ 정말 잘했어요', 'o4-4', '동료를 칭찬할 때 써요. on 뒤에 잘한 일을 넣어요.', [['Great job on the report.','보고서 정말 잘했어요.'],['Great job on the project.','프로젝트 정말 잘했어요.'],['Great job today.','오늘 정말 잘했어요.']]) } ],
  play: { title: '상황극: 회의 시작 전', who: '동료', lines: [
   { t:'Good morning! How was your weekend?', k:'좋은 아침이에요! 주말 어땠어요?', o:[['It was great, thanks.',1],['Please find the attached file.',0,'주말 안부를 물었어요.']] },
   { t:'Are you ready for the meeting?', k:'회의 준비됐어요?', o:[['Yes. Shall we get started?',1],['I should get going.',0,'회의를 시작할 때예요.']] },
   { t:'Sure. Can you show us the numbers?', k:'네. 숫자 좀 보여 줄래요?', o:[['Let me share my screen.',1],["I'm taking a day off tomorrow.",0,'숫자를 보여 달래요.']] },
   { t:'When do you need my report?', k:'제 보고서는 언제 필요해요?', o:[['Count me in.',0,'보고서 마감을 물었어요.'],['By Friday, please.',1]] },
   { t:"Okay. I'll get it done by Friday.", k:'알겠어요. 금요일까지 끝낼게요.', o:[['Thanks for your help.',1],['Long time no see.',0,'고마움을 전해 볼까요?']] } ] } },
 { no: 9, title: '일상 이야기', sub: '날씨, 취미, 기분, 집안일', stamp: '일상', lessons: [
  { title: '날씨', words: W('hot=더운|rain=비|umbrella=우산|wind=바람|sunny=맑은'), items: [
   h('t1-1', "It's really hot today.", '오늘 정말 덥네요.', ["It's",'really','hot','today.'], 'cold', "It's really", 'hot', 'today.', ['spicy','broken'], "It's really cold today."),
   h('t1-2', "It looks like it's going to rain.", '비가 올 것 같아요.', ['It','looks','like',"it's",'going','to','rain.'], 'snow.', "It looks like it's going to", 'rain', '.', ['eat','pay']),
   h('t1-3', "Don't forget your umbrella.", '우산 잊지 마세요.', ["Don't",'forget','your','umbrella.'], 'remember', "Don't forget your", 'umbrella', '.', ['refund','meter']),
   h('t1-4', 'The wind is so strong.', '바람이 정말 세요.', ['The','wind','is','so','strong.'], 'weak.', 'The wind is so', 'strong', '.', ['spicy','delicious']),
   h('t1-5', "What's the weather like tomorrow?", '내일 날씨 어때요?', ["What's",'the','weather','like','tomorrow?'], 'how', "What's the", 'weather', 'like tomorrow?', ['fork','refund']),
   h('t1-6', "I hope it's sunny this weekend.", '이번 주말엔 맑으면 좋겠어요.', ['I','hope',"it's",'sunny','this','weekend.'], 'rainy', "I hope it's", 'sunny', 'this weekend.', ['spicy','broken']) ],
   scene: '아침에 동료와 날씨 이야기를 하는 대화예요.',
   dialog: D('동료', [[0,"Morning! It's really hot today.",'좋은 아침! 오늘 정말 덥네요.'],[1,"Yes, but it looks like it's going to rain.",'네, 그런데 비가 올 것 같아요.'],[0,"Really? What's the weather like tomorrow?",'정말요? 내일 날씨는 어때요?'],[1,'More rain, and the wind is so strong in Jeju.','비가 더 오고, 제주는 바람이 정말 세요.'],[0,"I hope it's sunny this weekend.",'이번 주말엔 맑으면 좋겠어요.'],[1,"Me too. Don't forget your umbrella!",'저도요. 우산 잊지 마세요!']]),
   pattern: P("It's really ___ today.", '오늘 정말 ~네요', 't1-1', '날씨 이야기는 가장 쉬운 대화 시작이에요. 날씨를 나타내는 말만 바꿔 넣어요.', [["It's really cold today.",'오늘 정말 춥네요.'],["It's really windy today.",'오늘 바람이 정말 많이 부네요.'],["It's really humid today.",'오늘 정말 습하네요.']]) },
  { title: '취미와 주말', words: W('free time=여가 시간|usually=보통|movie=영화|fun=재미|together=함께'), items: [
   h('t2-1', 'What do you do in your free time?', '쉬는 시간에 뭐 해요?', ['What','do','you','do','in','your','free','time?'], 'busy', 'What do you do in your', 'free', 'time?', ['spicy','broken']),
   h('t2-2', 'I usually watch movies.', '보통 영화를 봐요.', ['I','usually','watch','movies.'], 'see', 'I usually watch', 'movies', '.', ['forks','refunds']),
   h('t2-3', 'I went to the beach last weekend.', '지난 주말에 바다에 갔어요.', ['I','went','to','the','beach','last','weekend.'], 'next', 'I went to the beach', 'last', 'weekend.', ['next','every'], 'I went to the mountains last weekend.'),
   h('t2-4', 'Have you seen that drama?', '그 드라마 봤어요?', ['Have','you','seen','that','drama?'], 'saw', 'Have you', 'seen', 'that drama?', ['eaten','paid']),
   h('t2-5', 'It was so much fun.', '정말 재미있었어요.', ['It','was','so','much','fun.'], 'many', 'It was so much', 'fun', '.', ['fork','refund']),
   h('t2-6', 'We should go together sometime.', '언제 같이 가요.', ['We','should','go','together','sometime.'], 'alone', 'We should go', 'together', 'sometime.', ['spicy','broken']) ],
   scene: '친구와 취미와 주말 이야기를 하는 대화예요.',
   dialog: D('친구', [[0,'What do you do in your free time?','쉬는 시간에 뭐 해?'],[1,'I usually watch movies. Have you seen that new drama?','보통 영화 봐. 그 새 드라마 봤어?'],[0,'Not yet. What did you do last weekend?','아직. 지난 주말엔 뭐 했어?'],[1,'I went to the beach last weekend. It was so much fun.','지난 주말에 바다에 갔어. 정말 재밌었어.'],[0,'I love the beach!','나 바다 정말 좋아해!'],[1,'We should go together sometime.','언제 같이 가자.']]),
   pattern: P('Have you seen ___?', '~ 봤어요?', 't2-4', '본 적 있는지 물을 때 써요. 영화, 드라마, 사진 무엇이든 넣어요.', [['Have you seen this movie?','이 영화 봤어요?'],['Have you seen the new show?','새 프로그램 봤어요?'],['Have you seen my photos?','제 사진 봤어요?']]) },
  { title: '몸과 기분', words: W('feel well=몸이 괜찮다|headache=두통|sleep=자다|tired=피곤한|mood=기분'), items: [
   h('t3-1', "I don't feel well.", '몸이 좀 안 좋아요.', ['I',"don't",'feel','well.'], 'good', "I don't", 'feel', 'well.', ['eat','pay']),
   h('t3-2', 'I have a headache.', '머리가 아파요.', ['I','have','a','headache.'], 'an', 'I have a', 'headache', '.', ['fork','refund'], 'I have a cold.'),
   h('t3-3', "I didn't sleep well last night.", '어젯밤에 잘 못 잤어요.', ['I',"didn't",'sleep','well','last','night.'], 'next', "I didn't sleep well last", 'night', '.', ['fork','beach']),
   h('t3-4', "I'm so tired today.", '오늘 너무 피곤해요.', ["I'm",'so','tired','today.'], 'tire', "I'm so", 'tired', 'today.', ['spicy','delicious']),
   h('t3-5', "I'm in a good mood.", '기분이 좋아요.', ["I'm",'in','a','good','mood.'], 'bad', "I'm in a good", 'mood', '.', ['fork','refund']),
   h('t3-6', 'You should get some rest.', '좀 쉬는 게 좋겠어요.', ['You','should','get','some','rest.'], 'any', 'You should get some', 'rest', '.', ['fork','refund']) ],
   scene: '몸 상태와 기분을 이야기하는 대화예요.',
   dialog: D('동료', [[0,'Are you okay? You look tired.','괜찮아요? 피곤해 보여요.'],[1,"I'm so tired today. I didn't sleep well last night.",'오늘 너무 피곤해요. 어젯밤에 잘 못 잤어요.'],[0,'Oh no.','저런.'],[1,"And I don't feel well. I have a headache.",'그리고 몸이 좀 안 좋아요. 머리가 아파요.'],[0,'You should get some rest.','좀 쉬는 게 좋겠어요.'],[1,"Thanks. But I'm in a good mood. It's Friday!",'고마워요. 그래도 기분은 좋아요. 금요일이잖아요!']]),
   pattern: P('I have a ___.', '~가 있어요 (아픈 곳을 말할 때)', 't3-2', '몸이 아플 때 have a 뒤에 증상을 넣어요. 약국이나 병원에서도 그대로 써요.', [['I have a cold.','감기에 걸렸어요.'],['I have a fever.','열이 있어요.'],['I have a stomachache.','배가 아파요.']]) },
  { title: '장보기와 집안일', words: W('out of=~이 다 떨어진|pick up=사 오다|dishes=설거지|trash=쓰레기|dinner=저녁'), items: [
   h('t4-1', "We're out of milk.", '우유가 다 떨어졌어요.', ["We're",'out','of','milk.'], 'in', "We're out of", 'milk', '.', ['fork','beach'], "We're out of eggs."),
   h('t4-2', 'Can you pick up some bread?', '빵 좀 사 올래요?', ['Can','you','pick','up','some','bread?'], 'down', 'Can you pick up some', 'bread', '?', ['trunk','meter']),
   h('t4-3', "I'll do the dishes.", '설거지는 제가 할게요.', ["I'll",'do','the','dishes.'], 'make', "I'll do the", 'dishes', '.', ['beaches','meters']),
   h('t4-4', 'Could you take out the trash?', '쓰레기 좀 버려 줄래요?', ['Could','you','take','out','the','trash?'], 'in', 'Could you take out the', 'trash', '?', ['beach','refund']),
   h('t4-5', 'What should we have for dinner?', '저녁 뭐 먹을까요?', ['What','should','we','have','for','dinner?'], 'to', 'What should we have for', 'dinner', '?', ['fork','refund'], 'What should we have for lunch?'),
   h('t4-6', "I'll cook tonight.", '오늘 저녁은 제가 요리할게요.', ["I'll",'cook','tonight.'], 'eat', "I'll", 'cook', 'tonight.', ['pay','board']) ],
   scene: '집에서 가족과 장보기와 집안일을 나누는 대화예요.',
   dialog: D('가족', [[0,'What should we have for dinner?','저녁 뭐 먹을까?'],[1,"I'll cook tonight. But we're out of milk.",'오늘은 내가 요리할게. 그런데 우유가 다 떨어졌어.'],[0,"I'll go to the store.",'내가 가게 다녀올게.'],[1,'Thanks. Can you pick up some bread, too?','고마워. 빵도 좀 사 올래?'],[0,'Sure. Could you take out the trash?','그래. 쓰레기 좀 버려 줄래?'],[1,"Okay. And I'll do the dishes after dinner.",'알았어. 저녁 먹고 설거지도 내가 할게.']]),
   pattern: P("We're out of ___.", '~이 다 떨어졌어요', 't4-1', 'out of는 다 써서 없다는 뜻이에요. 집에서도 가게에서도 자주 써요.', [["We're out of coffee.",'커피가 다 떨어졌어요.'],["We're out of toilet paper.",'휴지가 다 떨어졌어요.'],["We're out of rice.",'쌀이 다 떨어졌어요.']]) } ],
  play: { title: '상황극: 주말 이야기', who: '친구', lines: [
   { t:'Hey! How was your weekend?', k:'안녕! 주말 어땠어?', o:[['It was so much fun. I went to the beach.',1],["We're out of milk.",0,'주말 이야기를 물었어요.']] },
   { t:'Nice! Was the weather good?', k:'좋다! 날씨 좋았어?', o:[['Yes, but the wind was so strong.',1],["I'll do the dishes.",0,'날씨를 물었어요.']] },
   { t:'What do you usually do in your free time?', k:'쉬는 시간엔 보통 뭐 해?', o:[['I have a headache.',0,'취미를 물었어요.'],['I usually watch movies.',1]] },
   { t:'Me too! Have you seen the new drama?', k:'나도! 새 드라마 봤어?', o:[['Not yet. We should watch it together sometime.',1],["I'll call you back later.",0,'드라마 이야기를 하고 있어요.']] },
   { t:'Sounds good!', k:'좋아!', o:[['See you then!',1],['Please find the attached file.',0,'친구와 대화 중이에요.']] } ] } } ];
 C.units.forEach(u => { u.group = u.no === 0 ? '글자' : '여행'; });
 units.forEach(u => { u.group = '일상'; C.units.push(u); });
 C.footNote = '여행 코스 다섯 개와 일상 코스 네 개가 있어요. 레슨은 대화 듣기 → 따라 말하기 → 떠올려 말하기 순서로 이어지고, 코스를 다 걸으면 확인 퀴즈로 스탬프를 받아요. 지금 걷는 코스 말고는 접혀 있어서 누르면 펼쳐져요.';
})();

// ---------- 문법 노트 · 문법 연습 · 코스 이야기 ----------
(() => {
 const C = window.COURSE;
 const g = (t, d, ex, q) => ({ t, d, ex, q: q.map(([s, a, o, why, k]) => ({ s, a, o, why, k })) });
 const G = {
 1: [
  g('Can I ~? / Could I ~?', '무언가를 해도 되는지, 받을 수 있는지 물을 때 써요. Could I가 Can I보다 공손해요.\n뒤에는 언제나 동사원형이 와요. Could I gets(X), Could I get(O).', [['Could I get a window seat?','창가 자리로 주실 수 있나요?'],['Can I check this bag?','이 가방 부쳐도 될까요?']],
   [['Could I ___ a window seat?','get',['gets','getting'],'Could I 뒤에는 동사원형 get이 와요.'],['___ I check this bag?','Can',['Am','Does'],'해도 되는지 물을 때는 Can I로 시작해요.'],['I have one bag ___ check.','to',['for','at'],'"부칠 가방"처럼 명사 뒤에서 꾸밀 때 to + 동사원형을 써요.']]),
  g('need to ~ (~해야 한다)', 'need to 뒤에 동사원형을 붙이면 "~해야 한다"가 돼요.\n물을 때는 Do I need to ~?, 아니라고 할 때는 You don\'t need to ~.', [['Do I need to take off my shoes?','신발을 벗어야 하나요?'],["You don't need to take them off.",'벗지 않아도 돼요.']],
   [['Do I need ___ take off my jacket?','to',['for','at'],'need 다음 동작은 to + 동사원형이에요.'],['Do I ___ to show my ticket?','need',['needs','needing'],'Do I 뒤에는 동사원형 need가 와요.'],["You don't ___ to take them off.",'need',['needs','needed'],"don't 뒤에는 동사원형을 써요."]]),
  g('be동사로 상태 말하기', '상태를 말할 때는 be동사(am, is, are) 뒤에 상태를 나타내는 말을 붙여요.\n물을 때는 be동사를 맨 앞으로 보내요. The flight is delayed → Is the flight delayed?', [['The flight is delayed.','비행기가 지연됐어요.'],['Is the flight on time?','비행기가 제시간인가요?']],
   [['___ the flight on time?','Is',['Does','Do'],'상태를 물을 때는 be동사 Is를 앞으로 보내요.'],['The flight ___ delayed.','is',['does','are'],'The flight는 하나라서 is를 써요.'],['Which group ___ I in?','am',['is','are'],'I와 짝이 되는 be동사는 am이에요.']]),
  g('a / an / some', '하나, 둘 셀 수 있는 물건 하나는 a, 모음 소리로 시작하면 an을 붙여요.\n물, 커피처럼 셀 수 없는 것이나 조금 달라고 할 때는 some을 써요.', [['Can I get a blanket?','담요 하나 주실 수 있나요?'],['Could I have some water, please?','물 좀 주시겠어요?']],
   [['Could I have ___ water, please?','some',['a','an'],'물은 셀 수 없어서 some을 써요.'],['Can I get ___ blanket?','a',['some','an'],'담요는 하나 셀 수 있으니 a를 붙여요.'],['Could I have ___ extra pillow?','an',['a','some'],'extra처럼 모음 소리로 시작하면 an을 써요.']]) ],
 2: [
  g('현재진행형으로 계획 말하기', 'I\'m staying처럼 be동사 + -ing는 지금 하는 일뿐 아니라 이미 정해 둔 계획도 말해요.\nincluded는 "포함된"이라는 상태라서 be동사 뒤에 써요.', [["I'm staying for three nights.",'3박 묵을 거예요.'],['Is breakfast included?','아침 식사 포함인가요?']],
   [['I ___ staying for three nights.','am',['is','are'],'I와 짝이 되는 be동사는 am이에요.'],['Is breakfast ___?','included',['include','including'],'"포함된" 상태라서 included를 써요.'],['I ___ a reservation.','have',['has','having'],'I 뒤에는 have를 써요. has는 he, she, it과 써요.']]),
  g("doesn't / don't (~가 안 돼요)", '물건 하나(it)가 주어면 doesn\'t, 여러 개면 don\'t를 써요.\n둘 다 뒤에는 동사원형이 와요. The TV doesn\'t work.', [["The air conditioner doesn't work.",'에어컨이 안 돼요.'],["The lights don't work.",'불이 안 켜져요.']],
   [['The air conditioner ___ work.',"doesn't",["don't","isn't"],'에어컨 하나가 주어라서 doesn\'t를 써요.'],['The lights ___ work.',"don't",["doesn't","isn't"],'lights는 여러 개라서 don\'t를 써요.'],["There's no hot ___.",'water',['waters','a water'],'물은 셀 수 없어서 s도 a도 붙이지 않아요.']]),
  g('Could you ~? (해 주시겠어요?)', 'Could I는 "내가 해도 될까요", Could you는 "당신이 해 주시겠어요"예요.\n부탁할 때 Could you 뒤에 동사원형을 붙여요.', [['Could you call a taxi for me?','택시 좀 불러 주시겠어요?'],['Could you give me a map?','지도 좀 주시겠어요?']],
   [['___ you call a taxi for me?','Could',['Do','Are'],'상대에게 부탁할 때는 Could you로 시작해요.'],['Could you ___ me a map?','give',['gives','giving'],'Could you 뒤에는 동사원형이 와요.'],['Is it within walking ___?','distance',['distant','far'],'walking distance가 "걸어갈 수 있는 거리"라는 한 덩어리 표현이에요.']]),
  g("과거형 didn't + 동사원형", '지난 일을 아니라고 할 때는 didn\'t 뒤에 동사원형을 써요.\nI didn\'t used(X), I didn\'t use(O).', [["I didn't use the minibar.",'미니바는 안 썼어요.'],["I didn't order this.",'이건 안 시켰어요.']],
   [["I didn't ___ the minibar.",'use',['used','using'],"didn't 뒤에는 동사원형을 써요."],['I ___ use the minibar.',"didn't",["don't","wasn't"],'지난 일이라서 didn\'t를 써요.'],['Can I pay ___ credit card?','by',['in','at'],'결제 수단은 by card처럼 by로 말해요.']]) ],
 3: [
  g('How long / How many / How much', '시간이 얼마나 걸리는지는 How long, 셀 수 있는 수는 How many, 값이나 셀 수 없는 양은 How much로 물어요.', [['How long is the wait?','얼마나 기다려야 해요?'],['How many people?','몇 분이세요?']],
   [['How ___ is the wait?','long',['many','much'],'기다리는 시간의 길이는 How long이에요.'],['How ___ people?','many',['long','much'],'사람 수처럼 셀 수 있는 것은 How many예요.'],["We don't have ___ reservation.",'a',['an','the'],'reservation은 자음 소리로 시작해서 a를 붙여요.']]),
  g("I'd like = I would like", "I'd like는 I want보다 공손한 말이에요. 주문할 때 가장 많이 써요.\n물건은 I'd like + 명사, 동작은 I'd like to + 동사원형이에요.", [["I'd like the steak, please.",'스테이크로 주세요.'],["I'd like to order now.",'지금 주문할게요.']],
   [["I'd ___ the steak, please.",'like',['likes','liking'],"I'd 다음에는 like를 써요."],["I'd like ___ order now.",'to',['for','at'],"동작이 오면 I'd like to + 동사원형이에요."],["I'm allergic ___ peanuts.",'to',['with','for'],'allergic 뒤에는 to가 짝이에요.']]),
  g('지금 하는 중: be동사 + -ing', '지금 하고 있는 일은 be동사 + -ing로 말해요. We\'re eating.\nisn\'t는 is not을 줄인 말이에요.', [["We're still eating.",'아직 먹고 있어요.'],["This isn't what I ordered.",'이건 제가 시킨 게 아니에요.']],
   [['This ___ what I ordered.',"isn't",["doesn't","aren't"],'This는 하나라서 is not, 줄이면 isn\'t예요.'],["We're still ___.",'eating',['eat','ate'],'지금 하는 중이라 be동사 + -ing를 써요.'],['Can I take this ___ go?','to',['for','at'],'to go가 "포장"이라는 굳어진 표현이에요.']]),
  g('-ly 부사와 There is', '동사를 꾸밀 때는 형용사에 -ly를 붙여요. separate → separately.\n"~이 있다"는 There is(There\'s)로 말해요.', [['Can we pay separately?','따로 계산해도 돼요?'],["I think there's a mistake.",'잘못된 게 있는 것 같아요.']],
   [['Can we pay ___?','separately',['separate','separation'],'pay를 꾸미니까 부사 separately를 써요.'],["I think ___ a mistake on the bill.","there's",["it's","they're"],'"~이 있다"는 There is예요.'],['Everything ___ great.','was',['were','are'],'Everything은 하나로 취급하고, 지난 일이라 was예요.']]) ],
 4: [
  g('get to + 장소 (~에 도착하다)', 'get to는 "~에 가다, 도착하다"예요. How do I get to ~?는 길을 물을 때 가장 많이 써요.\n"여기서 먼가요"는 far from here예요.', [['How do I get to the station?','역까지 어떻게 가요?'],['Is it far from here?','여기서 먼가요?']],
   [['How do I get ___ the station?','to',['at','in'],'get to + 장소로 말해요.'],['Is it far ___ here?','from',['to','at'],'"여기서부터 먼"은 far from이에요.'],["I'm ___.",'lost',['lose','losing'],'be동사 + lost가 "길을 잃은 상태"예요.']]),
  g('위치를 나타내는 말', '왼쪽·오른쪽에 있다는 on the left, on the right예요.\n"~ 옆에"는 next to, "~ 앞에"는 in front of예요.', [["It's on the right.",'오른쪽에 있어요.'],["It's next to the bank.",'은행 옆에 있어요.']],
   [['Turn ___ at the bank.','left',['lefts','to left'],'Turn left처럼 방향은 그대로 붙여요.'],["It's ___ the right.",'on',['in','at'],'왼쪽·오른쪽은 on the left, on the right예요.'],["It's next ___ the bank.",'to',['of','at'],'"~ 옆에"는 next to예요.']]),
  g('3인칭 단수 -s', '주어가 버스 한 대, 기차 한 대처럼 하나일 때는 동사에 -s를 붙여요. The bus goes.\n물을 때는 Does를 앞에 쓰고 동사는 원형으로 돌아가요.', [['Which bus goes to the airport?','어느 버스가 공항에 가요?'],['Does this train stop at Central Station?','이 기차 중앙역에 서나요?']],
   [['Which bus ___ to the airport?','goes',['go','going'],'버스 한 대가 주어라서 goes예요.'],['___ this train stop at Central Station?','Does',['Do','Is'],'this train은 하나라서 Does로 물어요.'],['Where do I change ___?','trains',['train','a train'],'갈아탈 때는 기차가 두 대라서 change trains예요.']]),
  g('will (미래)', '앞으로 일어날 일은 will + 동사원형으로 말해요.\nHow long will it take?는 "얼마나 걸릴까요?"예요.', [['How long will it take?','얼마나 걸릴까요?'],['It will take about twenty minutes.','20분쯤 걸릴 거예요.']],
   [['How long will it ___?','take',['takes','took'],'will 뒤에는 동사원형이 와요.'],['It ___ take about twenty minutes.','will',['is','does'],'앞으로 걸릴 시간이라 will을 써요.'],['Please ___ here.','stop',['stops','stopping'],'부탁하는 명령문은 동사원형으로 시작해요.']]) ],
 5: [
  g('비교급과 too', '"더 작은"은 small에 -er을 붙여 smaller예요.\n"너무 ~해서 곤란하다"는 too + 형용사예요. It\'s too big.', [['Do you have a smaller size?','더 작은 사이즈 있나요?'],["It's a little too big.",'조금 커요.']],
   [['Do you have a ___ size?','smaller',['small','smallest'],'"더 작은"이라서 비교급 smaller예요.'],["It's a little ___ big.",'too',['to','very much'],'"너무 커서 안 맞는다"는 too big이에요.'],['Can I try this ___?','on',['in','at'],'try on이 "입어 보다"예요.']]),
  g('How much와 비교급 -er', '값은 How much로 물어요.\ncheap처럼 짧은 말은 -er을 붙여 비교급을 만들어요. cheap → cheaper.', [['How much is this?','이거 얼마예요?'],['Do you have anything cheaper?','더 싼 거 있어요?']],
   [['How ___ is this?','much',['many','long'],'값은 How much예요.'],['Do you have anything ___?','cheaper',['cheap','more cheap'],'짧은 형용사는 -er을 붙여요.'],["I'll ___ it.",'take',['takes','taking'],"I'll 뒤에는 동사원형이 와요. take가 '사다'라는 뜻이에요."]]),
  g('with와 by', 'this card처럼 특정한 물건으로 낼 때는 with, card 일반을 말할 때는 by card예요.\nCould you ~ it?처럼 it은 방금 산 물건을 가리켜요.', [['Can I pay with this card?','이 카드로 계산해도 돼요?'],['Could you gift wrap it?','선물 포장해 주실 수 있나요?']],
   [['Can I pay ___ this card?','with',['by','on'],'this card처럼 특정 물건 앞에는 with를 써요.'],['Do I need ___ passport?','my',['me','I'],'"내 여권"은 my passport예요.'],['Could you gift ___ it?','wrap',['wraps','wrapping'],'Could you 뒤에는 동사원형이 와요.']]),
  g("I'd like to ~와 exchange for", "I'd like to + 동사원형은 하고 싶은 일을 공손하게 말해요.\n다른 것으로 바꿀 때는 exchange A for B예요.", [["I'd like to return this.",'이거 반품하고 싶어요.'],['Can I exchange it for a different size?','다른 사이즈로 교환할 수 있나요?']],
   [["It doesn't ___.",'fit',['fits','fitting'],"doesn't 뒤에는 동사원형이 와요."],["I'd like ___ return this.",'to',['for','at'],"I'd like 뒤 동작은 to + 동사원형이에요."],['Can I exchange it ___ a different size?','for',['to','with'],'바꿀 대상 앞에는 for를 써요.']]) ],
 6: [
  g('be동사로 나 소개하기', 'I am(I\'m), you are, he/she is처럼 주어에 따라 be동사가 달라져요.\n출신은 I\'m from ~, 일하는 분야는 I work in ~이에요.', [["I'm from Jeju.",'제주에서 왔어요.'],['I work in sales.','영업 일을 해요.']],
   [['___ are you from?','Where',['What','Who'],'출신 장소는 Where로 물어요.'],['I ___ from Jeju.','am',['is','are'],'I와 짝이 되는 be동사는 am이에요.'],['I work ___ sales.','in',['on','at'],'일하는 분야는 in으로 말해요.']]),
  g('현재완료 have been', "I've been busy처럼 have + 과거분사는 과거부터 지금까지 이어진 상태를 말해요.\n지난 주말처럼 끝난 일은 was로 말해요.", [["I've been really busy.",'요즘 정말 바빴어요.'],['How was your weekend?','주말 어땠어요?']],
   [["I've ___ really busy.",'been',['be','was'],"have 뒤에는 과거분사 been이 와요."],['How ___ your weekend?','was',['is','were'],'지난 주말이라서 was를 써요.'],['Long time no ___.','see',['seen','saw'],'굳어진 인사라서 그대로 외워요.']]),
  g('like + -ing와 been to', '좋아하는 활동은 like 뒤에 -ing를 붙여요. I like hiking.\n가 본 경험은 I\'ve been to + 장소예요.', [['I like hiking on weekends.','주말에 등산하는 걸 좋아해요.'],["I've been to Japan twice.",'일본에 두 번 가 봤어요.']],
   [['I like ___ on weekends.','hiking',['hike','hiked'],'like 뒤 활동은 -ing로 써요.'],["I've been ___ Japan twice.",'to',['in','at'],'가 본 경험은 been to예요.'],['I have a ___ sister.','younger',['young','youngest'],'"여동생"은 younger sister예요.']]),
  g("Let's와 when", "Let's + 동사원형은 '같이 ~하자'예요.\nwhen 뒤에는 앞으로의 일이라도 현재형을 써요. when you get home(O), when you will get home(X).", [["Let's keep in touch.",'계속 연락해요.'],['Text me when you get home.','집에 도착하면 문자 줘요.']],
   [["Let's ___ in touch.",'keep',['keeps','keeping'],"Let's 뒤에는 동사원형이 와요."],['It was nice ___ to you.','talking',['talk','talked'],'nice 뒤에서 "~해서"는 -ing로 이어요.'],['Text me when you ___ home.','get',['will get','got'],'when 뒤에는 미래라도 현재형을 써요.']]) ],
 7: [
  g('How about ~?와 요일', 'How about 뒤에는 명사나 -ing가 와요. How about having lunch?\n요일 앞에는 on을 쓰고, this나 next가 붙으면 on을 빼요.', [['How about twelve thirty?','12시 반 어때요?'],['Are you free on Saturday?','토요일에 시간 있어요?']],
   [['How about ___ lunch?','having',['have','to have'],'How about 뒤 동작은 -ing예요.'],['Are you free ___ Saturday?','on',['in','at'],'요일 앞에는 on을 써요.'],["Let's meet in front ___ the station.",'of',['to','at'],'"~ 앞에"는 in front of예요.']]),
  g('late와 in + 시간', 'late는 "늦은", lately는 "최근에"라는 전혀 다른 말이에요.\n"지금부터 10분 뒤"는 in ten minutes예요.', [["I'm running a little late.",'조금 늦을 것 같아요.'],["I'll be there in ten minutes.",'10분 안에 도착해요.']],
   [["I'm running a little ___.",'late',['lately','later'],'늦는다는 말은 late예요.'],["I'll be there ___ ten minutes.",'in',['after','on'],'지금부터 얼마 뒤는 in을 써요.'],['Sorry to keep you ___.','waiting',['wait','waited'],'keep + 사람 + -ing가 "계속 ~하게 하다"예요.']]),
  g('would love to와 already', "I'd love to는 초대를 기쁘게 받아들일 때 써요.\nalready는 '이미'라는 뜻으로 보통 동사 앞에 와요.", [["I'd love to.",'좋아요, 꼭 갈게요.'],['I already have plans.','이미 약속이 있어요.']],
   [["I'd love ___.",'to',['for','at'],"I'd love to로 끝내도 '가고 싶다'는 뜻이 돼요."],['I already ___ plans.','have',['has','having'],'I 뒤에는 have를 써요.'],['Can I ___ a friend?','bring',['brings','brought'],'Can I 뒤에는 동사원형이 와요.']]),
  g('Thanks for + 명사/-ing', '고마운 이유는 for 뒤에 붙여요. 동작이면 -ing로 써요.\nThanks for inviting me. Thanks for the food.', [['Thanks for inviting me.','초대해 줘서 고마워요.'],['I had a great time.','정말 즐거웠어요.']],
   [['Thanks for ___ me.','inviting',['invite','invited'],'for 뒤 동작은 -ing예요.'],['Help ___.','yourself',['you','your'],'Help yourself가 "마음껏 드세요"예요.'],['I ___ a great time.','had',['have','has'],'끝난 모임이라 과거형 had를 써요.']]) ],
 8: [
  g('Shall we ~?와 Let me ~', 'Shall we ~?는 "같이 ~할까요?"라고 정중하게 제안해요.\nLet me ~는 "제가 ~할게요"예요. 둘 다 뒤에 동사원형이 와요.', [['Shall we get started?','시작할까요?'],['Let me share my screen.','화면 공유할게요.']],
   [['___ we get started?','Shall',['Do','Are'],'함께 하자고 제안할 때는 Shall we예요.'],['Let me ___ my screen.','share',['shares','sharing'],'Let me 뒤에는 동사원형이 와요.'],['I agree ___ you.','with',['to','for'],'사람에게 동의할 때는 agree with예요.']]),
  g('by와 until', 'by는 "그때까지 끝내는 마감", until은 "그때까지 계속"이에요.\n보고서 마감은 by Friday, 회의가 계속되는 건 until 5예요.', [["I'll get it done by Friday.",'금요일까지 끝낼게요.'],["I'll be here until five.",'5시까지 여기 있을게요.']],
   [["I'll get it done ___ Friday.",'by',['until','in'],'마감은 by예요.'],['Could you send ___ the file?','me',['I','my'],'동사 뒤에서 "나에게"는 me예요.'],["I'll check and get back ___ you.",'to',['for','at'],'get back to + 사람이 "다시 연락하다"예요.']]),
  g('전화와 메일 표현', '통화를 바꿔 달라고 할 때는 May I speak to ~?예요.\nlook forward to 뒤에는 -ing가 와요. 메일 끝인사로 자주 써요.', [['May I speak to Mr. Lee?','이 선생님과 통화할 수 있을까요?'],['I look forward to hearing from you.','답장 기다리겠습니다.']],
   [['May I speak ___ Mr. Lee?','to',['at','for'],'통화할 상대 앞에는 to를 써요.'],["He's ___ a meeting.",'in',['on','at'],'"회의 중"은 in a meeting이에요.'],['I look forward to ___ from you.','hearing',['hear','heard'],'look forward to 뒤에는 -ing가 와요.']]),
  g('현재진행형으로 일정 말하기', "I'm taking a day off tomorrow처럼 be동사 + -ing로 이미 정한 일정을 말해요.\n'~로 바쁘다'는 swamped with예요.", [["I'm taking a day off tomorrow.",'내일 하루 쉬어요.'],["I'm swamped with work.",'일이 너무 많아요.']],
   [["I'm ___ a day off tomorrow.",'taking',['take','took'],'정해진 일정은 be동사 + -ing예요.'],['Great job ___ the presentation.','on',['in','at'],'Great job on + 한 일로 칭찬해요.'],["I'm swamped ___ work.",'with',['by','of'],'swamped with가 짝이에요.']]) ],
 9: [
  g('be going to (곧 일어날 일)', '하늘이 흐린 것처럼 근거가 있는 예측은 be going to + 동사원형으로 말해요.\nWhat\'s the weather like?는 날씨를 묻는 기본 문장이에요.', [["It looks like it's going to rain.",'비가 올 것 같아요.'],["What's the weather like tomorrow?",'내일 날씨 어때요?']],
   [["It's going ___ rain.",'to',['for','at'],'be going to + 동사원형이에요.'],["Don't ___ your umbrella.",'forget',['forgets','forgot'],"Don't 뒤에는 동사원형이 와요."],["What's the weather ___ tomorrow?",'like',['as','how'],'날씨는 What\'s the weather like?로 물어요.']]),
  g('빈도부사와 현재완료 경험', 'usually(보통), often(자주), sometimes(가끔)는 동사 앞에 와요.\n본 적 있는지는 Have you seen ~?으로 물어요.', [['I usually watch movies.','보통 영화를 봐요.'],['Have you seen that drama?','그 드라마 봤어요?']],
   [['I ___ watch movies.','usually',['usual','use'],'동사 앞에서 "보통"은 usually예요.'],['Have you ___ that drama?','seen',['saw','see'],'Have 뒤에는 과거분사 seen이 와요.'],['I ___ to the beach last weekend.','went',['go','gone'],'지난 주말 일이라 과거형 went예요.']]),
  g('have a + 증상, feel + 상태', '아픈 증상은 have a headache, have a cold처럼 have a로 말해요.\n몸 상태는 feel well, feel tired처럼 feel 뒤에 붙여요.', [['I have a headache.','머리가 아파요.'],["I don't feel well.",'몸이 안 좋아요.']],
   [['I have ___ headache.','a',['an','the'],'증상 앞에는 a를 붙여요.'],["I'm so ___ today.",'tired',['tire','tiring'],'"내가 피곤한" 상태는 tired예요.'],["I didn't sleep well ___ night.",'last',['next','this'],'어젯밤은 last night이에요.']]),
  g('두 단어 동사 (구동사)', 'pick up(사 오다), take out(내다 버리다)처럼 동사 + 짧은 말이 한 덩어리로 뜻을 만들어요.\nbe out of ~는 "~이 다 떨어졌다"예요.', [["We're out of milk.",'우유가 다 떨어졌어요.'],['Could you take out the trash?','쓰레기 좀 버려 줄래요?']],
   [["We're out ___ milk.",'of',['from','off'],'be out of가 한 덩어리예요.'],['Can you pick ___ some bread?','up',['on','in'],'pick up이 "사 오다, 가져오다"예요.'],['Could you take ___ the trash?','out',['off','in'],'take out이 "밖에 내다"예요.']]) ] };
 const N = '이야기';
 const ST = {
  1: { title: '민지의 첫 출장', lines: [[N,"Minji is at the airport. It's her first business trip.",'민지는 공항에 있어요. 첫 해외 출장이에요.'],['직원','Good morning. Where are you flying today?','좋은 아침이에요. 오늘 어디로 가세요?'],['민지','To Singapore. Here is my passport.','싱가포르요. 여기 제 여권이요.'],['직원','Do you have any bags to check?','부칠 짐 있으세요?'],['민지','Just one. Could I get an aisle seat?','하나요. 통로 자리로 주실 수 있나요?'],['직원','Sure. Boarding starts at 9:40 at gate 23.','네. 탑승은 9시 40분, 23번 탑승구예요.'],[N,'Her flight is delayed for thirty minutes, so she buys a coffee.','비행기가 30분 지연돼서 민지는 커피를 사요.']],
   qs: [{ q: '민지는 어디로 가나요?', a: '싱가포르', o: ['도쿄','방콕'] }, { q: '민지는 어떤 자리를 부탁했나요?', a: '통로 자리', o: ['창가 자리','맨 앞자리'] }, { q: '비행기는 얼마나 지연됐나요?', a: '30분', o: ['10분','한 시간'] }] },
  2: { title: '늦은 밤 체크인', lines: [[N,'It is 11 p.m. Minji arrives at her hotel.','밤 11시예요. 민지가 호텔에 도착해요.'],['직원','Good evening. Can I help you?','안녕하세요. 도와드릴까요?'],['민지',"Hi, I have a reservation. It's under Kim.",'안녕하세요, 예약했어요. 김으로요.'],['직원',"Welcome. You're in room 1204. Breakfast is from 6 to 10.",'어서 오세요. 1204호예요. 아침은 6시부터 10시까지예요.'],[N,'In the room, there is no hot water. Minji calls the front desk.','방에서 뜨거운 물이 안 나와요. 민지는 프런트에 전화해요.'],['민지',"Hi, this is room 1204. There's no hot water.",'안녕하세요, 1204호예요. 뜨거운 물이 안 나와요.'],['직원',"I'm sorry. Someone will be there in ten minutes.",'죄송해요. 10분 안에 사람이 갈 거예요.']],
   qs: [{ q: '민지의 방 번호는?', a: '1204호', o: ['1024호','1402호'] }, { q: '방에 무슨 문제가 있었나요?', a: '뜨거운 물이 안 나왔다', o: ['에어컨이 안 됐다','방이 시끄러웠다'] }, { q: '아침 식사는 몇 시까지인가요?', a: '10시', o: ['9시','11시'] }] },
  3: { title: '지수의 생일 저녁', lines: [[N,"It's Jisu's birthday. Minji and Jisu go to an Italian restaurant.",'지수의 생일이에요. 민지와 지수는 이탈리아 식당에 가요.'],['직원','A table for two?','두 분이세요?'],['민지','Yes, please. Can we sit by the window?','네. 창가에 앉아도 될까요?'],['직원','Of course. What would you like?','물론이죠. 뭘 드릴까요?'],['지수',"I'd like the seafood pasta. I'm allergic to nuts.",'해산물 파스타 주세요. 견과류 알레르기가 있어요.'],['민지',"And I'd like the steak, medium, please.",'저는 스테이크, 미디엄으로 주세요.'],[N,'After dinner, Minji pays the bill and says, "Happy birthday!"','저녁을 먹고 민지가 계산하며 "생일 축하해!"라고 말해요.']],
   qs: [{ q: '누구의 생일인가요?', a: '지수', o: ['민지','직원'] }, { q: '지수는 무슨 알레르기가 있나요?', a: '견과류', o: ['새우','우유'] }, { q: '누가 계산했나요?', a: '민지', o: ['지수','둘이 나눠서'] }] },
  4: { title: '버스를 잘못 탄 날', lines: [[N,'Minji wants to go to the museum, but she is lost.','민지는 박물관에 가고 싶은데 길을 잃었어요.'],['민지','Excuse me, how do I get to the museum?','실례합니다, 박물관에 어떻게 가요?'],['행인','Take bus 12. The stop is next to the bank.','12번 버스를 타세요. 정류장은 은행 옆이에요.'],['민지','How long does it take?','얼마나 걸려요?'],['행인','About twenty minutes.','20분쯤이요.'],[N,'Minji takes bus 21 by mistake. She gets off and takes a taxi.','민지는 실수로 21번 버스를 타요. 내려서 택시를 타요.'],['민지','To the museum, please.','박물관으로 가 주세요.']],
   qs: [{ q: '민지는 어디에 가려고 했나요?', a: '박물관', o: ['공항','해변'] }, { q: '원래 타야 했던 버스는?', a: '12번', o: ['21번','2번'] }, { q: '결국 무엇을 타고 갔나요?', a: '택시', o: ['지하철','자전거'] }] },
  5: { title: '엄마 선물 사기', lines: [[N,"Minji is shopping for her mom's gift.",'민지는 엄마 선물을 사고 있어요.'],['점원','Hi, can I help you?','도와드릴까요?'],['민지',"I'm looking for a scarf for my mom.",'엄마께 드릴 스카프를 찾고 있어요.'],['점원',"This one is popular. It's forty dollars.",'이게 인기 있어요. 40달러예요.'],['민지','Do you have it in blue? And could you gift wrap it?','파란색 있나요? 선물 포장도 해 주실 수 있나요?'],['점원',"Yes, here's a blue one. I'll wrap it for you.",'네, 파란색 여기요. 포장해 드릴게요.'],[N,'Minji pays with her card and gets a tax refund at the airport.','민지는 카드로 계산하고 공항에서 세금을 환급받아요.']],
   qs: [{ q: '누구에게 줄 선물인가요?', a: '엄마', o: ['지수','동료'] }, { q: '스카프는 무슨 색으로 샀나요?', a: '파란색', o: ['빨간색','검은색'] }, { q: '스카프 가격은?', a: '40달러', o: ['14달러','50달러'] }] },
  6: { title: '새 동료 알렉스', lines: [[N,"A new coworker, Alex, joins Minji's team today.",'오늘 새 동료 알렉스가 민지의 팀에 왔어요.'],['알렉스',"Hi, I'm Alex. I'm from Canada.",'안녕하세요, 알렉스예요. 캐나다에서 왔어요.'],['민지',"Nice to meet you. I'm Minji. I work in sales.",'반가워요. 민지예요. 영업 일을 해요.'],['알렉스','Nice to meet you, too. Do you live near here?','저도 반가워요. 이 근처 사세요?'],['민지','Yes, I live in Jeju. I like hiking on weekends.','네, 제주에 살아요. 주말엔 등산을 좋아해요.'],['알렉스',"Me too! Let's go hiking together sometime.",'저도요! 언제 같이 등산 가요.'],[N,'They exchange numbers after lunch.','둘은 점심 후에 전화번호를 주고받아요.']],
   qs: [{ q: '알렉스는 어디서 왔나요?', a: '캐나다', o: ['호주','미국'] }, { q: '둘이 같이 하기로 한 것은?', a: '등산', o: ['영화 보기','요리'] }, { q: '언제 번호를 주고받았나요?', a: '점심 후에', o: ['아침에','퇴근할 때'] }] },
  7: { title: '바뀐 영화 약속', lines: [['지수','Are you free this Friday? Do you want to see a movie?','이번 금요일에 시간 있어? 영화 볼래?'],['민지','Sure! What time works for you?','좋아! 몇 시가 괜찮아?'],['지수',"How about seven? Let's meet in front of the theater.",'7시 어때? 극장 앞에서 만나자.'],[N,'On Friday, something comes up at work.','금요일에 회사에서 일이 생겨요.'],['민지',"Sorry, I'm running late. I'll be there in twenty minutes.",'미안, 늦을 것 같아. 20분 안에 갈게.'],['지수',"No problem. I'll buy the popcorn.",'괜찮아. 팝콘은 내가 살게.'],[N,"They watch the nine o'clock movie instead.",'둘은 대신 9시 영화를 봐요.']],
   qs: [{ q: '둘은 무엇을 하기로 했나요?', a: '영화 보기', o: ['저녁 먹기','등산'] }, { q: '민지는 몇 분 늦는다고 했나요?', a: '20분', o: ['10분','한 시간'] }, { q: '결국 몇 시 영화를 봤나요?', a: '9시', o: ['7시','8시'] }] },
  8: { title: '바쁜 월요일', lines: [[N,'It is Monday morning. Minji has a meeting at nine.','월요일 아침이에요. 민지는 9시에 회의가 있어요.'],['팀장','Shall we get started? Minji, can you share your screen?','시작할까요? 민지 씨, 화면 공유해 줄래요?'],['민지',"Sure. These are last month's sales numbers.",'네. 지난달 매출 숫자예요.'],['팀장','Great job. Can you send me the report by Wednesday?','잘했어요. 보고서를 수요일까지 보내 줄래요?'],['민지',"Of course. I'll get it done by Wednesday.",'물론이죠. 수요일까지 끝낼게요.'],[N,"After the meeting, a client calls, but Minji is busy. She says she'll call back later.",'회의 후 거래처에서 전화가 왔지만 민지는 바빠서 나중에 다시 전화하겠다고 해요.']],
   qs: [{ q: '회의는 몇 시였나요?', a: '9시', o: ['10시','8시'] }, { q: '보고서 마감은 언제인가요?', a: '수요일', o: ['월요일','금요일'] }, { q: '거래처 전화에 민지는 어떻게 했나요?', a: '나중에 다시 전화하겠다고 했다', o: ['바로 회의를 잡았다','메일로 답했다'] }] },
  9: { title: '비 오는 토요일', lines: [[N,"It is Saturday. It looks like it's going to rain.",'토요일이에요. 비가 올 것 같아요.'],['엄마',"Minji, we're out of milk and eggs.",'민지야, 우유랑 달걀이 다 떨어졌어.'],['민지',"I'll go to the store. Don't worry.",'제가 가게 다녀올게요. 걱정 마세요.'],['엄마',"Don't forget your umbrella!",'우산 잊지 마!'],[N,'At the store, Minji meets her friend Jisu. Jisu looks tired.','가게에서 민지는 친구 지수를 만나요. 지수는 피곤해 보여요.'],['지수',"I didn't sleep well last night. I have a headache.",'어젯밤에 잘 못 잤어. 머리가 아파.'],['민지','You should get some rest. Feel better!','좀 쉬어. 얼른 나아!']],
   qs: [{ q: '무엇이 다 떨어졌나요?', a: '우유와 달걀', o: ['빵과 쌀','커피'] }, { q: '엄마가 잊지 말라고 한 것은?', a: '우산', o: ['지갑','휴대폰'] }, { q: '지수는 왜 피곤했나요?', a: '잘 못 자서', o: ['일이 많아서','운동을 해서'] }] } };
 C.units.forEach(u => { if (G[u.no]) u.lessons.forEach((l, i) => { if (G[u.no][i]) l.grammar = G[u.no][i]; }); if (ST[u.no]) u.story = ST[u.no]; });
})();

// ---------- 2단계: 더 긴 문장, 과거와 미래 ----------
(() => {
 const C = window.COURSE, 나 = '나';
 const h = (id, t, k, tiles, x, pre, a, post, o, alt) => ({ id, t, k, tiles, x, b: { pre, a, post, o }, ...(alt ? { alt } : {}) });
 const D = (who, arr) => arr.map(([me, t, k]) => me ? { w: 나, me: 1, t, k } : { w: who, t, k });
 const P = (p, k, from, tip, subs) => ({ p, k, from, tip, subs: subs.map(([t, k]) => ({ t, k })) });
 const W = s => s.split('|').map(x => x.split('='));
 const T = t => t.split(' ');
 const g = (t, d, ex, q) => ({ t, d, ex, q: q.map(([s, a, o, why, k]) => ({ s, a, o, why, k })) });
 const N = '이야기';
 const units = [
 { no: 10, title: '지난 일 이야기하기', sub: '주말, 여행, 어제 생긴 일, 예전과 지금', stamp: '과거', lessons: [
  { title: '주말에 한 일', words: W('stayed home=집에 있었다|cleaned=청소했다|met up with=~와 만났다|tried=먹어 봤다·해 봤다|exhausted=녹초가 된'), items: [
   h('pa1-1', 'I stayed home and cleaned my room on Saturday.', '토요일엔 집에 있으면서 방을 청소했어요.', T('I stayed home and cleaned my room on Saturday.'), 'clean', 'I stayed home and', 'cleaned', 'my room on Saturday.', ['clean','cleaning']),
   h('pa1-2', 'On Sunday, I met up with some old friends.', '일요일엔 오랜 친구들을 만났어요.', T('On Sunday, I met up with some old friends.'), 'meet', 'On Sunday, I', 'met', 'up with some old friends.', ['meet','meets']),
   h('pa1-3', 'We tried a new restaurant near the harbor.', '항구 근처 새 식당에 가 봤어요.', T('We tried a new restaurant near the harbor.'), 'try', 'We', 'tried', 'a new restaurant near the harbor.', ['try','trying']),
   h('pa1-4', 'The food was great, but it was a little expensive.', '음식은 훌륭했는데 조금 비쌌어요.', T('The food was great, but it was a little expensive.'), 'were', 'The food was great,', 'but', 'it was a little expensive.', ['so','because']),
   h('pa1-5', 'What did you do last weekend?', '지난 주말에 뭐 했어요?', T('What did you do last weekend?'), 'done', 'What', 'did', 'you do last weekend?', ['do','does']),
   h('pa1-6', "I didn't do much. I was exhausted.", '별로 한 게 없어요. 녹초였거든요.', T("I didn't do much. I was exhausted."), "don't", 'I', "didn't", 'do much. I was exhausted.', ["don't","wasn't"]) ],
  scene: '월요일 아침, 동료와 주말에 한 일을 이야기하는 대화예요.',
  dialog: D('동료', [[0,'What did you do last weekend?','지난 주말에 뭐 했어요?'],[1,'I stayed home and cleaned my room on Saturday.','토요일엔 집에서 방 청소를 했어요.'],[0,'And on Sunday?','일요일엔요?'],[1,'On Sunday, I met up with some old friends. We tried a new restaurant near the harbor.','일요일엔 오랜 친구들을 만났어요. 항구 근처 새 식당에 가 봤어요.'],[0,'How was it?','어땠어요?'],[1,'The food was great, but it was a little expensive. How about you?','음식은 훌륭했는데 조금 비쌌어요. 당신은요?'],[0,"I didn't do much. I was exhausted.",'별로 한 게 없어요. 녹초였거든요.']]),
  pattern: P('I ___ on Saturday.', '토요일에 ~했어요', 'pa1-1', '지난 일은 동사를 과거형으로 바꿔요. 규칙 동사는 끝에 -ed를 붙이고, go → went처럼 모양이 바뀌는 동사도 있어요.', [['I watched a movie on Saturday.','토요일에 영화를 봤어요.'],['I went hiking on Saturday.','토요일에 등산을 갔어요.'],['I visited my parents on Saturday.','토요일에 부모님 댁에 갔어요.']]),
  grammar: g('과거형 -ed와 불규칙 동사', '지난 일은 과거형으로 말해요. clean → cleaned, try → tried처럼 -ed를 붙여요.\nmeet → met, go → went, eat → ate처럼 모양이 바뀌는 동사는 따로 외워 두어야 해요.', [['I cleaned my room.','방을 청소했어요.'],['I met my friends.','친구들을 만났어요.']],
   [['Yesterday I ___ my parents.','visited',['visit','visiting'],'yesterday가 있으니 과거형 visited예요.'],['We ___ to the beach last Sunday.','went',['go','goed'],'go의 과거형은 went예요. goed라는 말은 없어요.'],['She ___ sushi for the first time.','tried',['tryed','tries'],'try처럼 자음+y로 끝나면 y를 i로 바꾸고 -ed를 붙여요.']]) },
  { title: '여행 다녀온 이야기', words: W('just got back=막 돌아왔다|flight=비행편|crowded=붐비는|worth it=그럴 만한 가치가 있는|took photos=사진을 찍었다'), items: [
   h('pa2-1', 'I just got back from a trip to Osaka.', '오사카 여행에서 막 돌아왔어요.', T('I just got back from a trip to Osaka.'), 'get', 'I just', 'got', 'back from a trip to Osaka.', ['get','gets']),
   h('pa2-2', 'The flight was delayed for two hours.', '비행기가 두 시간이나 늦어졌어요.', T('The flight was delayed for two hours.'), 'is', 'The flight', 'was', 'delayed for two hours.', ['is','were']),
   h('pa2-3', 'The streets were really crowded at night.', '밤에는 거리가 정말 붐볐어요.', T('The streets were really crowded at night.'), 'was', 'The streets', 'were', 'really crowded at night.', ['was','are']),
   h('pa2-4', 'We took a lot of photos at the castle.', '성에서 사진을 정말 많이 찍었어요.', T('We took a lot of photos at the castle.'), 'take', 'We', 'took', 'a lot of photos at the castle.', ['take','taked']),
   h('pa2-5', 'It was expensive, but it was worth it.', '비쌌지만 그럴 만한 가치가 있었어요.', T('It was expensive, but it was worth it.'), 'worthy', 'It was expensive, but it was', 'worth', 'it.', ['cheap','late']),
   h('pa2-6', 'How long did you stay there?', '거기서 얼마나 있었어요?', T('How long did you stay there?'), 'stayed', 'How long did you', 'stay', 'there?', ['stayed','stays']) ],
  scene: '친구에게 다녀온 여행 이야기를 들려주는 대화예요.',
  dialog: D('친구', [[0,'Long time no see! Where have you been?','오랜만이야! 어디 갔었어?'],[1,'I just got back from a trip to Osaka.','오사카 여행에서 막 돌아왔어.'],[0,'Nice! How long did you stay there?','좋다! 거기 얼마나 있었어?'],[1,'Four days. The flight was delayed for two hours, though.','4일. 근데 비행기가 두 시간이나 늦어졌어.'],[0,'Oh no. Was it fun?','저런. 재밌었어?'],[1,'Yes! We took a lot of photos at the castle. The streets were really crowded at night.','응! 성에서 사진을 많이 찍었어. 밤엔 거리가 정말 붐볐어.'],[0,'Was it expensive?','비쌌어?'],[1,'It was expensive, but it was worth it.','비쌌지만 그럴 만했어.']]),
  pattern: P('It was ___, but it was worth it.', '~했지만 그럴 만했어요', 'pa2-5', '좋은 점과 아쉬운 점을 한 문장에 담을 때 but으로 이어요. 여행 후기에 자주 써요.', [['It was a long walk, but it was worth it.','오래 걸었지만 그럴 만했어요.'],['It was crowded, but it was worth it.','붐볐지만 그럴 만했어요.'],['It was cold, but it was worth it.','추웠지만 그럴 만했어요.']]),
  grammar: g('was와 were', 'be동사의 과거는 주어에 따라 달라요. I·he·she·it 뒤에는 was, you·we·they와 여러 개를 말할 때는 were예요.\n부정은 wasn\'t, weren\'t예요.', [['The flight was delayed.','비행기가 늦어졌어요.'],['The streets were crowded.','거리가 붐볐어요.']],
   [['The hotel rooms ___ very clean.','were',['was','is'],'rooms처럼 여러 개면 were예요.'],['My suitcase ___ too heavy.','was',['were','are'],'suitcase 하나라서 was예요.'],['We ___ tired after the long flight.','were',['was','are'],'we 뒤에는 were예요.']]) },
  { title: '어제 생긴 일', words: W('locked out=문이 잠겨 못 들어간|left=두고 왔다|lost=잃어버렸다|on my way=가는 길에|luckily=다행히'), items: [
   h('pa3-1', 'I got locked out of my apartment last night.', '어젯밤에 문이 잠겨서 집에 못 들어갔어요.', T('I got locked out of my apartment last night.'), 'get', 'I got locked out of my apartment', 'last', 'night.', ['next','this']),
   h('pa3-2', 'I left my keys at the office.', '열쇠를 사무실에 두고 왔어요.', T('I left my keys at the office.'), 'leave', 'I', 'left', 'my keys at the office.', ['leave','leaved']),
   h('pa3-3', 'I lost my wallet on my way home.', '집에 오는 길에 지갑을 잃어버렸어요.', T('I lost my wallet on my way home.'), 'lose', 'I lost my wallet on my', 'way', 'home.', ['road','time']),
   h('pa3-4', 'Luckily, someone found it and called me.', '다행히 누가 찾아서 전화를 줬어요.', T('Luckily, someone found it and called me.'), 'find', 'Luckily, someone', 'found', 'it and called me.', ['find','finded']),
   h('pa3-5', 'I was waiting for the bus when it started to rain.', '버스를 기다리고 있는데 비가 오기 시작했어요.', T('I was waiting for the bus when it started to rain.'), 'waited', 'I was', 'waiting', 'for the bus when it started to rain.', ['wait','waited']),
   h('pa3-6', 'What happened? Are you okay?', '무슨 일 있었어요? 괜찮아요?', T('What happened? Are you okay?'), 'happen', 'What', 'happened', '? Are you okay?', ['happen','happens']) ],
  scene: '어제 생긴 곤란한 일을 동료에게 이야기하는 대화예요.',
  dialog: D('동료', [[0,'You look tired. What happened? Are you okay?','피곤해 보여요. 무슨 일 있었어요? 괜찮아요?'],[1,'I got locked out of my apartment last night.','어젯밤에 문이 잠겨서 집에 못 들어갔어요.'],[0,'Oh no! How?','저런! 어쩌다요?'],[1,'I left my keys at the office.','열쇠를 사무실에 두고 왔어요.'],[0,'So what did you do?','그래서 어떻게 했어요?'],[1,'I came back here. I was waiting for the bus when it started to rain.','여기로 다시 왔죠. 버스를 기다리는데 비가 오기 시작했어요.'],[0,'What a night!','정말 험한 밤이었네요!']]),
  pattern: P('I was ___ when it started to rain.', '~하고 있는데 비가 오기 시작했어요', 'pa3-5', '과거에 하던 일은 was + -ing, 그 사이에 끼어든 일은 과거형으로 말해요.', [['I was walking home when it started to rain.','걸어서 집에 가는데 비가 오기 시작했어요.'],['I was cooking dinner when it started to rain.','저녁을 하고 있는데 비가 오기 시작했어요.'],['I was driving to work when it started to rain.','차로 출근하는데 비가 오기 시작했어요.']]),
  grammar: g('was -ing (과거 진행)와 when', '과거의 어느 순간에 하고 있던 일은 was/were + -ing예요.\n그 도중에 생긴 일은 when + 과거형으로 붙여요. I was cooking when you called.', [['I was waiting for the bus when it started to rain.','버스를 기다리는데 비가 오기 시작했어요.'],['They were eating when I arrived.','제가 도착했을 때 그들은 먹고 있었어요.']],
   [['I was ___ a shower when the phone rang.','taking',['take','took'],'하고 있던 일은 was + -ing예요.'],['We were watching TV when the lights ___ out.','went',['go','going'],'끼어든 일은 과거형 went예요.'],['She ___ sleeping when I called.','was',['were','is'],'she 뒤에는 was예요.']]) },
  { title: '예전과 지금', words: W('used to=예전엔 ~하곤 했다|anymore=더 이상|grew up=자랐다|moved=이사했다|changed=바뀌었다'), items: [
   h('pa4-1', 'I used to live in Seoul, but now I live in Jeju.', '예전엔 서울에 살았는데 지금은 제주에 살아요.', T('I used to live in Seoul, but now I live in Jeju.'), 'use', 'I', 'used', 'to live in Seoul, but now I live in Jeju.', ['use','using']),
   h('pa4-2', 'I grew up in a small town by the sea.', '바닷가 작은 마을에서 자랐어요.', T('I grew up in a small town by the sea.'), 'grow', 'I', 'grew', 'up in a small town by the sea.', ['grow','growed']),
   h('pa4-3', 'We moved here about five years ago.', '5년쯤 전에 여기로 이사 왔어요.', T('We moved here about five years ago.'), 'before', 'We moved here about five years', 'ago', '.', ['before','after']),
   h('pa4-4', "I don't drink coffee anymore.", '이제 커피는 안 마셔요.', T("I don't drink coffee anymore."), 'yet', "I don't drink coffee", 'anymore', '.', ['yet','again']),
   h('pa4-5', 'This street has changed a lot.', '이 거리는 많이 바뀌었어요.', T('This street has changed a lot.'), 'have', 'This street', 'has', 'changed a lot.', ['have','is']),
   h('pa4-6', 'Did you use to play any sports?', '예전에 운동한 거 있어요?', T('Did you use to play any sports?'), 'used', 'Did you', 'use', 'to play any sports?', ['used','using']) ],
  scene: '새로 사귄 친구와 어릴 적과 지금을 이야기하는 대화예요.',
  dialog: D('친구', [[0,'Where did you grow up?','어디서 자랐어요?'],[1,'I grew up in a small town by the sea.','바닷가 작은 마을에서 자랐어요.'],[0,'And now?','지금은요?'],[1,'I used to live in Seoul, but now I live in Jeju. We moved here about five years ago.','예전엔 서울에 살았는데 지금은 제주에 살아요. 5년쯤 전에 이사 왔어요.'],[0,'Did you use to play any sports?','예전에 운동한 거 있어요?'],[1,'I used to play soccer every weekend, but not anymore.','예전엔 주말마다 축구를 했는데 지금은 안 해요.'],[0,'Jeju has changed a lot, too.','제주도 많이 바뀌었죠.']]),
  pattern: P('I used to ___, but now I ___.', '예전엔 ~했는데 지금은 ~해요', 'pa4-1', '예전에 자주 했지만 지금은 하지 않는 일을 말할 때 used to를 써요.', [['I used to smoke, but now I exercise.','예전엔 담배를 피웠는데 지금은 운동해요.'],['I used to work in sales, but now I teach.','예전엔 영업을 했는데 지금은 가르쳐요.'],['I used to hate vegetables, but now I love them.','예전엔 채소를 싫어했는데 지금은 정말 좋아해요.']]),
  grammar: g('used to · ago · anymore', 'used to + 동사원형은 "예전엔 ~하곤 했다(지금은 아님)"예요. 질문과 부정에서는 use to로 써요. Did you use to ~?\n"~ 전에"는 시간 + ago, "더 이상 안"은 문장 끝의 anymore예요.', [['I used to live in Seoul.','예전엔 서울에 살았어요.'],["I don't smoke anymore.",'이제 담배를 안 피워요.']],
   [['I used to ___ every morning.','run',['ran','running'],'used to 뒤에는 동사원형이 와요.'],['I started this job three years ___.','ago',['before','later'],'지금부터 "~ 전에"는 ago예요.'],["He doesn't live here ___.",'anymore',['yet','still'],'"이제 더 이상 안"은 anymore예요.']]) } ],
  play: { title: '상황극: 오랜만에 만난 친구', who: '친구', lines: [
   { t:"Hey! I haven't seen you in ages. What have you been up to?", k:'와! 정말 오랜만이다. 그동안 뭐 하고 지냈어?', o:[['I just got back from a trip to Osaka.',1],["I'll cook tonight.",0,'지금까지 뭐 했는지 물었어요.']] },
   { t:'Cool! How was it?', k:'멋지다! 어땠어?', o:[['It was expensive, but it was worth it.',1],['I used to play soccer.',0,'여행이 어땠는지 물었어요.']] },
   { t:'Do you still live in Seoul?', k:'아직 서울에 살아?', o:[['No, I moved to Jeju about five years ago.',1],['The flight was delayed.',0,'사는 곳을 물었어요.']] },
   { t:'Wow. Do you still play soccer?', k:'와. 아직 축구해?', o:[["No, I don't play anymore.",1],['I left my keys at the office.',0,'축구를 아직 하는지 물었어요.']] },
   { t:'We should catch up properly sometime.', k:'언제 제대로 얘기 좀 하자.', o:[['Sure! Let me know when you are free.',1],['What happened? Are you okay?',0,'다음에 만나자는 말이에요.']] } ] },
  story: { title: '최악의 금요일', lines: [[N,"Last Friday was the worst day for Minji.",'지난 금요일은 민지에게 최악의 날이었어요.'],[N,'She woke up late because her alarm didn\'t go off.','알람이 울리지 않아서 늦잠을 잤어요.'],[N,'She was running to the bus stop when it started to rain.','버스 정류장으로 뛰어가는데 비가 오기 시작했어요.'],[N,'At work, she found out she had left her laptop at home.','회사에 와서야 노트북을 집에 두고 온 걸 알았어요.'],[N,'In the evening, she got locked out of her apartment.','저녁에는 문이 잠겨 집에 못 들어갔어요.'],['민지','Luckily, my neighbor had a spare key!','다행히 이웃이 여분 열쇠를 갖고 있었어요!'],[N,'She ordered pizza and went to bed early.','민지는 피자를 시켜 먹고 일찍 잤어요.']],
   qs: [{ q: '민지는 왜 늦잠을 잤나요?', a: '알람이 울리지 않아서', o: ['밤늦게까지 일해서','몸이 아파서'] }, { q: '회사에 무엇을 두고 왔나요?', a: '노트북', o: ['지갑','휴대폰'] }, { q: '어떻게 집에 들어갔나요?', a: '이웃의 여분 열쇠로', o: ['관리인이 열어 줬다','창문으로'] }] } },
 { no: 11, title: '계획과 앞날', sub: '이번 주 계획, 즉석 약속, 아직 모르는 일, 목표', stamp: '미래', lessons: [
  { title: '이번 주 계획', words: W("be going to=~할 예정이다|this week=이번 주|visit=방문하다|dentist=치과|get a haircut=머리를 자르다"), items: [
   h('fu1-1', "I'm going to visit my parents this weekend.", '이번 주말에 부모님 댁에 갈 거예요.', T("I'm going to visit my parents this weekend."), 'go', "I'm", 'going', 'to visit my parents this weekend.', ['go','went']),
   h('fu1-2', "I'm meeting a client on Wednesday afternoon.", '수요일 오후에 거래처 사람을 만나요.', T("I'm meeting a client on Wednesday afternoon."), 'meet', "I'm", 'meeting', 'a client on Wednesday afternoon.', ['meet','met']),
   h('fu1-3', 'I have a dentist appointment on Thursday.', '목요일에 치과 예약이 있어요.', T('I have a dentist appointment on Thursday.'), 'in', 'I have a dentist appointment', 'on', 'Thursday.', ['in','at']),
   h('fu1-4', "I'm going to get a haircut after work.", '퇴근하고 머리 자를 거예요.', T("I'm going to get a haircut after work."), 'before', "I'm going to get a haircut", 'after', 'work.', ['before','during']),
   h('fu1-5', 'What are you doing this weekend?', '이번 주말에 뭐 해요?', T('What are you doing this weekend?'), 'do', 'What are you', 'doing', 'this weekend?', ['do','did']),
   h('fu1-6', "I'm not going to work late this week.", '이번 주엔 야근 안 할 거예요.', T("I'm not going to work late this week."), "don't", "I'm", 'not', 'going to work late this week.', ["don't",'no']) ],
  scene: '월요일, 동료와 이번 주 계획을 나누는 대화예요.',
  dialog: D('동료', [[0,'Busy week?','이번 주 바빠요?'],[1,"A little. I'm meeting a client on Wednesday afternoon.",'조금요. 수요일 오후에 거래처 사람을 만나요.'],[0,'And then?','그다음엔요?'],[1,"I have a dentist appointment on Thursday. I'm going to get a haircut after work, too.",'목요일에 치과 예약이 있어요. 퇴근하고 머리도 자를 거예요.'],[0,'What are you doing this weekend?','주말엔 뭐 해요?'],[1,"I'm going to visit my parents this weekend.",'이번 주말엔 부모님 댁에 갈 거예요.'],[0,'Sounds nice.','좋네요.'],[1,"And I'm not going to work late this week!",'그리고 이번 주엔 야근 안 할 거예요!']]),
  pattern: P("I'm going to ___ this weekend.", '이번 주말에 ~할 거예요', 'fu1-1', '미리 정해 둔 계획은 be going to + 동사원형으로 말해요.', [["I'm going to clean the house this weekend.",'이번 주말에 집 청소를 할 거예요.'],["I'm going to go camping this weekend.",'이번 주말에 캠핑 갈 거예요.'],["I'm going to rest this weekend.",'이번 주말엔 쉴 거예요.']]),
  grammar: g('be going to와 현재진행 (정해진 계획)', '미리 정한 계획은 be going to + 동사원형이에요. I\'m going to visit my parents.\n날짜와 상대가 정해진 약속은 현재진행형(be + -ing)으로도 말해요. I\'m meeting a client on Wednesday.', [["I'm going to visit my parents.",'부모님 댁에 갈 거예요.'],["We're having dinner with Jisu tonight.",'오늘 밤 지수랑 저녁 먹기로 했어요.']],
   [["I'm going to ___ a new phone next month.",'buy',['bought','buying'],'be going to 뒤에는 동사원형이 와요.'],['___ you going to come to the party?','Are',['Do','Will'],'be going to 질문은 be동사를 앞으로 보내요.'],["She's ___ the manager at 3 p.m. tomorrow.",'meeting',['meet','met'],'정해진 약속은 be + -ing로 말해요.']]) },
  { title: '그 자리에서 정하기', words: W("I'll=제가 ~할게요|promise=약속하다|right away=바로|let you know=알려 주다|probably=아마"), items: [
   h('fu2-1', "I'll call you back in ten minutes.", '10분 뒤에 다시 전화할게요.', T("I'll call you back in ten minutes."), 'after', "I'll call you back", 'in', 'ten minutes.', ['after','on']),
   h('fu2-2', "Don't worry. I'll take care of it.", '걱정 마세요. 제가 처리할게요.', T("Don't worry. I'll take care of it."), 'took', "Don't worry. I'll", 'take', 'care of it.', ['took','taking']),
   h('fu2-3', "I'll send you the file right away.", '파일을 바로 보내 드릴게요.', T("I'll send you the file right away."), 'sent', "I'll", 'send', 'you the file right away.', ['sent','sending']),
   h('fu2-4', "I'll let you know by Friday.", '금요일까지 알려 드릴게요.', T("I'll let you know by Friday."), 'until', "I'll let you know", 'by', 'Friday.', ['until','in']),
   h('fu2-5', "I promise I won't be late again.", '다시는 안 늦는다고 약속할게요.', T("I promise I won't be late again."), "don't", 'I promise I', "won't", 'be late again.', ["don't","didn't"]),
   h('fu2-6', "It'll probably be busy tomorrow.", '내일은 아마 바쁠 거예요.', T("It'll probably be busy tomorrow."), 'is', "It'll probably", 'be', 'busy tomorrow.', ['is','being']) ],
  scene: '회사에서 그 자리에서 할 일을 약속하는 대화예요.',
  dialog: D('팀장', [[0,'The client wants the report today.','거래처에서 보고서를 오늘 달래요.'],[1,"Don't worry. I'll take care of it.",'걱정 마세요. 제가 처리할게요.'],[0,'Can you send me the file first?','파일 먼저 보내 줄래요?'],[1,"Sure. I'll send you the file right away.",'네. 파일을 바로 보내 드릴게요.'],[0,'And the meeting schedule?','회의 일정은요?'],[1,"I'll let you know by Friday. It'll probably be busy tomorrow.",'금요일까지 알려 드릴게요. 내일은 아마 바쁠 거예요.'],[0,"Thanks. And please don't be late tomorrow.",'고마워요. 그리고 내일은 늦지 말아요.'],[1,"I promise I won't be late again.",'다시는 안 늦을게요, 약속해요.']]),
  pattern: P("I'll ___ right away.", '바로 ~할게요', 'fu2-3', '말하는 그 자리에서 정한 일이나 약속은 will(\'ll)로 말해요.', [["I'll check right away.",'바로 확인할게요.'],["I'll fix it right away.",'바로 고칠게요.'],["I'll reply right away.",'바로 답장할게요.']]),
  grammar: g('will과 be going to의 차이', 'will은 말하는 순간 정한 일, 약속, 짐작에 써요. I\'ll call you back.\n미리 정해 둔 계획은 be going to예요. 부정은 won\'t(will not)예요.\n"~까지(마감)"는 by, "~까지 계속"은 until이에요.', [["I'll send it right away.",'바로 보낼게요.'],["I won't be late.",'안 늦을게요.']],
   [['The phone is ringing. I ___ get it.',"'ll",["'m going to",'did'],'지금 막 정한 일이라 will이에요.'],["Please finish the report ___ Friday.",'by',['until','at'],'마감은 by예요.'],["I promise I ___ tell anyone.","won't",["don't","didn't"],'앞으로의 약속은 won\'t예요.']]) },
  { title: '아직 모르는 일', words: W("might=~할지도 모른다|not sure=잘 모르겠다|depends on=~에 달려 있다|thinking about=~할까 생각 중|weather=날씨"), items: [
   h('fu3-1', "I might go to the beach if it's sunny.", '날이 맑으면 바다에 갈지도 몰라요.', T("I might go to the beach if it's sunny."), 'will', 'I', 'might', "go to the beach if it's sunny.", ['must','can']),
   h('fu3-2', "I'm not sure yet. It depends on the weather.", '아직 잘 모르겠어요. 날씨에 달렸어요.', T("I'm not sure yet. It depends on the weather."), 'in', "I'm not sure yet. It depends", 'on', 'the weather.', ['in','to']),
   h('fu3-3', "I'm thinking about changing jobs next year.", '내년에 이직할까 생각 중이에요.', T("I'm thinking about changing jobs next year."), 'change', "I'm thinking about", 'changing', 'jobs next year.', ['change','changed']),
   h('fu3-4', "If I have time, I'll stop by the store.", '시간 나면 가게에 들를게요.', T("If I have time, I'll stop by the store."), 'will', 'If I', 'have', "time, I'll stop by the store.", ['will have','had']),
   h('fu3-5', "We'll see how it goes.", '어떻게 되는지 봐야죠.', T("We'll see how it goes."), 'go', "We'll see how it", 'goes', '.', ['go','went']),
   h('fu3-6', "Maybe we can meet next week instead.", '대신 다음 주에 만나도 되고요.', T('Maybe we can meet next week instead.'), 'also', 'Maybe we can meet next week', 'instead', '.', ['also','again']) ],
  scene: '주말 계획이 아직 정해지지 않은 친구와의 대화예요.',
  dialog: D('친구', [[0,'Are you free on Saturday?','토요일에 시간 있어?'],[1,"I'm not sure yet. It depends on the weather.",'아직 잘 모르겠어. 날씨에 달렸어.'],[0,'Why?','왜?'],[1,"I might go to the beach if it's sunny.",'맑으면 바다에 갈지도 몰라.'],[0,'I see. Maybe we can meet next week instead.','그렇구나. 대신 다음 주에 만나도 되고.'],[1,"Sounds good. We'll see how it goes.",'좋아. 어떻게 되는지 보자.'],[0,'By the way, how is work?','그건 그렇고, 일은 어때?'],[1,"Busy. I'm thinking about changing jobs next year.",'바빠. 내년에 이직할까 생각 중이야.']]),
  pattern: P("I might ___ if it's sunny.", '맑으면 ~할지도 몰라요', 'fu3-1', '아직 확실하지 않은 일은 might + 동사원형으로 말해요. 조건은 if로 붙여요.', [["I might go hiking if it's sunny.",'맑으면 등산 갈지도 몰라요.'],["I might ride my bike if it's sunny.",'맑으면 자전거 탈지도 몰라요.'],["I might have a picnic if it's sunny.",'맑으면 소풍 갈지도 몰라요.']]),
  grammar: g('might · if 뒤의 현재형', '확실하지 않은 앞일은 might + 동사원형이에요. I might go.\nif로 조건을 말할 때는 앞일이라도 if 쪽은 현재형을 써요. If it rains, I\'ll stay home. (If it will rain ×)', [["I might be late.",'늦을지도 몰라요.'],["If it rains, I'll stay home.",'비가 오면 집에 있을게요.']],
   [['If it ___ tomorrow, we will cancel the trip.','rains',['will rain','rained'],'if 쪽은 앞일이라도 현재형이에요.'],["I'm not sure. I ___ come to the party.",'might',['must','should'],'확실하지 않을 때는 might예요.'],["I'm thinking about ___ a car.",'buying',['buy','bought'],'about 뒤에는 -ing가 와요.']]) },
  { title: '목표와 꿈', words: W("goal=목표|by the end of=~ 말까지|save money=돈을 모으다|someday=언젠가|be able to=~할 수 있다"), items: [
   h('fu4-1', 'My goal is to pass the English test this year.', '올해 목표는 영어 시험에 합격하는 거예요.', T('My goal is to pass the English test this year.'), 'passing', 'My goal is to', 'pass', 'the English test this year.', ['passed','passing']),
   h('fu4-2', "I want to save money for a trip to Europe.", '유럽 여행을 위해 돈을 모으고 싶어요.', T('I want to save money for a trip to Europe.'), 'saving', 'I want to save money', 'for', 'a trip to Europe.', ['to','by']),
   h('fu4-3', 'By the end of this year, I hope to run a marathon.', '올해 말까지 마라톤을 뛰어 보고 싶어요.', T('By the end of this year, I hope to run a marathon.'), 'until', 'By the', 'end', 'of this year, I hope to run a marathon.', ['last','finish']),
   h('fu4-4', 'Someday I want to open my own cafe.', '언젠가 제 카페를 열고 싶어요.', T('Someday I want to open my own cafe.'), 'self', 'Someday I want to open my', 'own', 'cafe.', ['self','alone']),
   h('fu4-5', 'I hope I will be able to speak English well.', '영어를 잘할 수 있게 되면 좋겠어요.', T('I hope I will be able to speak English well.'), 'can', 'I hope I will be', 'able', 'to speak English well.', ['can','could']),
   h('fu4-6', "What do you want to do in five years?", '5년 뒤에는 뭘 하고 싶어요?', T('What do you want to do in five years?'), 'after', 'What do you want to do', 'in', 'five years?', ['after','on']) ],
  scene: '새해를 맞아 친구와 목표를 이야기하는 대화예요.',
  dialog: D('친구', [[0,'Happy New Year! Do you have any goals?','새해 복 많이 받아! 목표 있어?'],[1,'My goal is to pass the English test this year.','올해 목표는 영어 시험에 합격하는 거야.'],[0,'Great! Anything else?','좋다! 또 있어?'],[1,'I want to save money for a trip to Europe.','유럽 여행 가려고 돈을 모으고 싶어.'],[0,'What do you want to do in five years?','5년 뒤에는 뭘 하고 싶어?'],[1,'Someday I want to open my own cafe.','언젠가 내 카페를 열고 싶어.'],[0,"I'll be your first customer!",'내가 첫 손님 할게!']]),
  pattern: P('My goal is to ___ this year.', '올해 목표는 ~하는 거예요', 'fu4-1', '목표나 꿈은 to + 동사원형으로 말해요. want to, hope to도 같은 모양이에요.', [['My goal is to lose five kilos this year.','올해 목표는 5킬로 빼는 거예요.'],['My goal is to read 20 books this year.','올해 목표는 책 20권 읽기예요.'],['My goal is to get a promotion this year.','올해 목표는 승진하는 거예요.']]),
  grammar: g('to + 동사원형 · will be able to', 'goal is to, want to, hope to 뒤에는 동사원형이 와요.\n앞으로 "~할 수 있게 되다"는 will can이 아니라 will be able to예요.\n지금부터 "~ 뒤에"는 in + 기간이에요. in five years.', [['I want to open a cafe.','카페를 열고 싶어요.'],["I'll be able to help you next week.",'다음 주엔 도와줄 수 있을 거예요.']],
   [['I hope ___ visit Japan next year.','to',['for','will'],'hope 뒤에는 to + 동사원형이에요.'],['Next year, I will ___ able to drive.','be',['can','being'],'"할 수 있게 될 것"은 will be able to예요.'],["The train leaves ___ ten minutes.",'in',['after','for'],'지금부터 "~ 뒤에"는 in이에요.']]) } ],
  play: { title: '상황극: 주말 약속 잡기', who: '친구', lines: [
   { t:'What are you doing this weekend?', k:'이번 주말에 뭐 해?', o:[["I'm going to visit my parents on Saturday.",1],['I grew up in a small town.',0,'이번 주말 계획을 물었어요.']] },
   { t:'How about Sunday? Want to go hiking?', k:'일요일은? 등산 갈래?', o:[["I'm not sure yet. It depends on the weather.",1],['It was so much fun.',0,'앞으로의 계획을 묻고 있어요. 과거형은 맞지 않아요.']] },
   { t:'Okay. Can you let me know by Friday?', k:'알았어. 금요일까지 알려 줄래?', o:[["Sure, I'll let you know by Friday.",1],["I used to play soccer.",0,'금요일까지 알려 달라고 했어요.']] },
   { t:'By the way, any goals this year?', k:'그건 그렇고, 올해 목표 있어?', o:[['My goal is to pass the English test.',1],['I left my keys at the office.',0,'올해 목표를 물었어요.']] },
   { t:'Good luck! Talk to you later.', k:'잘되길 바라! 나중에 얘기해.', o:[["Thanks! I'll call you on Friday.",1],['We moved here five years ago.',0,'인사하고 끝내는 장면이에요.']] } ] },
  story: { title: '민지의 새해 계획', lines: [[N,"It's the first day of the new year.",'새해 첫날이에요.'],[N,'Minji is writing her plans in a notebook.','민지는 공책에 계획을 쓰고 있어요.'],['민지',"First, I'm going to study English for thirty minutes every day.",'첫째, 매일 30분씩 영어 공부를 할 거야.'],['민지','I want to save money for a trip to London in October.','10월에 런던 여행 가려고 돈을 모으고 싶어.'],['민지',"I might take a cooking class if I have time.",'시간이 나면 요리 수업을 들을지도 몰라.'],[N,'Her friend Jisu calls and asks about her plans.','친구 지수가 전화해서 계획을 물어요.'],['민지',"I'll tell you everything at lunch tomorrow!",'내일 점심 때 다 말해 줄게!']],
   qs: [{ q: '민지는 매일 영어를 얼마나 공부할 계획인가요?', a: '30분', o: ['한 시간','10분'] }, { q: '민지는 어디로 여행 가려고 하나요?', a: '런던', o: ['파리','도쿄'] }, { q: '시간이 나면 무엇을 할지도 모르나요?', a: '요리 수업 듣기', o: ['운동하기','악기 배우기'] }] } } ];
 units.forEach(u => { u.group = '2단계'; C.units.push(u); });
 C.footNote = '여행 코스 다섯 개, 일상 코스 네 개, 그리고 더 긴 문장으로 과거와 미래를 말하는 2단계 코스가 있어요. 레슨마다 문법 노트와 직접 써 보기가 있고, 코스를 다 걸으면 이야기와 확인 퀴즈가 기다려요.';
})();

// ---------- 2단계: 경험과 의견, 부탁과 문제 해결 ----------
(() => {
 const C = window.COURSE, 나 = '나';
 const h = (id, t, k, tiles, x, pre, a, post, o, alt) => ({ id, t, k, tiles, x, b: { pre, a, post, o }, ...(alt ? { alt } : {}) });
 const D = (who, arr) => arr.map(([me, t, k]) => me ? { w: 나, me: 1, t, k } : { w: who, t, k });
 const P = (p, k, from, tip, subs) => ({ p, k, from, tip, subs: subs.map(([t, k]) => ({ t, k })) });
 const W = s => s.split('|').map(x => x.split('='));
 const T = t => t.split(' ');
 const g = (t, d, ex, q) => ({ t, d, ex, q: q.map(([s, a, o, why, k]) => ({ s, a, o, why, k })) });
 const N = '이야기';
 const units = [
 { no: 12, title: '경험과 의견', sub: '해 본 일, 비교, 내 생각, 추천', stamp: '의견', lessons: [
  { title: '해 본 적 있어요?', words: W('ever=한 번이라도|never=한 번도 ~않다|twice=두 번|been to=~에 가 본 적 있다|so far=지금까지'), items: [
   h('ex1-1', 'Have you ever been to Japan?', '일본에 가 본 적 있어요?', T('Have you ever been to Japan?'), 'went', 'Have you ever', 'been', 'to Japan?', ['went','go']),
   h('ex1-2', "I've been there twice, once for work.", '두 번 가 봤어요. 한 번은 출장이었어요.', T("I've been there twice, once for work."), 'two', "I've been there", 'twice', ', once for work.', ['two','second']),
   h('ex1-3', "I've never tried skydiving.", '스카이다이빙은 한 번도 안 해 봤어요.', T("I've never tried skydiving."), 'ever', "I've", 'never', 'tried skydiving.', ['ever','yet']),
   h('ex1-4', "I've wanted to visit Iceland for years.", '몇 년째 아이슬란드에 가 보고 싶었어요.', T("I've wanted to visit Iceland for years."), 'since', "I've wanted to visit Iceland", 'for', 'years.', ['since','during']),
   h('ex1-5', 'What was the best trip you have taken so far?', '지금까지 다녀온 여행 중 최고는 뭐였어요?', T('What was the best trip you have taken so far?'), 'took', 'What was the best trip you have', 'taken', 'so far?', ['took','take']),
   h('ex1-6', "I haven't finished the book yet.", '그 책은 아직 다 못 읽었어요.', T("I haven't finished the book yet."), 'already', "I haven't finished the book", 'yet', '.', ['already','ever']) ],
  scene: '점심시간에 동료와 해 본 일과 안 해 본 일을 이야기하는 대화예요.',
  dialog: D('동료', [[0,'Have you ever been to Japan?','일본에 가 본 적 있어요?'],[1,"I've been there twice, once for work.",'두 번 가 봤어요. 한 번은 출장이었어요.'],[0,'What was the best trip you have taken so far?','지금까지 다녀온 여행 중 최고는 뭐였어요?'],[1,"Probably Hokkaido. But I've wanted to visit Iceland for years.",'아마 홋카이도요. 그런데 몇 년째 아이슬란드에 가 보고 싶었어요.'],[0,'Me too! I want to try skydiving there.','저도요! 거기서 스카이다이빙을 해 보고 싶어요.'],[1,"Wow. I've never tried skydiving.",'와. 저는 스카이다이빙은 한 번도 안 해 봤어요.']]),
  pattern: P('Have you ever ___?', '~해 본 적 있어요?', 'ex1-1', '경험을 물을 때는 Have you ever + 과거분사예요. 대답은 Yes, I have. / No, I haven\'t.', [['Have you ever eaten raw fish?','회 먹어 본 적 있어요?'],['Have you ever climbed Hallasan?','한라산 올라가 본 적 있어요?'],['Have you ever lost your passport?','여권 잃어버린 적 있어요?']]),
  grammar: g('현재완료 have + 과거분사', '지금까지의 경험은 have/has + 과거분사로 말해요. I\'ve been there twice.\n한 번도 없으면 never, 질문은 Have you ever ~?, 아직 안 한 일은 haven\'t ~ yet이에요.\nfor는 기간(for years), since는 시작 시점(since 2020)이에요.', [["I've been to Osaka twice.",'오사카에 두 번 가 봤어요.'],["She hasn't called yet.",'그녀는 아직 전화 안 했어요.']],
   [['Have you ever ___ sushi?','eaten',['ate','eat'],'have 뒤에는 과거분사 eaten이에요.'],["I've lived here ___ 2020.",'since',['for','from'],'시작 시점 앞에는 since예요.'],["He ___ been to Europe.","has never",["have never","never has"],'he 뒤에는 has, never는 has와 과거분사 사이에 와요.']]) },
  { title: '비교하기', words: W('cheaper=더 싼|more convenient=더 편리한|than=~보다|the most=가장|as ~ as=~만큼'), items: [
   h('ex2-1', 'The bus is cheaper than the taxi.', '버스가 택시보다 싸요.', T('The bus is cheaper than the taxi.'), 'then', 'The bus is cheaper', 'than', 'the taxi.', ['then','that']),
   h('ex2-2', 'But the subway is more convenient.', '그래도 지하철이 더 편해요.', T('But the subway is more convenient.'), 'most', 'But the subway is', 'more', 'convenient.', ['most','much']),
   h('ex2-3', 'This is the most beautiful beach in Jeju.', '여기가 제주에서 가장 예쁜 해변이에요.', T('This is the most beautiful beach in Jeju.'), 'more', 'This is the', 'most', 'beautiful beach in Jeju.', ['more','much']),
   h('ex2-4', "It's not as crowded as it used to be.", '예전만큼 붐비지는 않아요.', T("It's not as crowded as it used to be."), 'than', "It's not as crowded", 'as', 'it used to be.', ['than','like']),
   h('ex2-5', 'Which one is better for beginners?', '초보자한테는 어느 쪽이 더 나아요?', T('Which one is better for beginners?'), 'good', 'Which one is', 'better', 'for beginners?', ['good','best']),
   h('ex2-6', 'The second one is a little bigger.', '두 번째 것이 조금 더 커요.', T('The second one is a little bigger.'), 'big', 'The second one is a little', 'bigger', '.', ['big','biggest']) ],
  scene: '처음 제주에 온 친구에게 교통과 해변을 비교해 알려 주는 대화예요.',
  dialog: D('친구', [[0,'Should I take a taxi or the bus to the beach?','해변까지 택시 탈까, 버스 탈까?'],[1,'The bus is cheaper than the taxi.','버스가 택시보다 싸.'],[0,'Is it slow?','느려?'],[1,'A little. But it goes right to Hyeopjae. This is the most beautiful beach in Jeju.','조금. 그래도 협재까지 바로 가. 거기가 제주에서 가장 예쁜 해변이야.'],[0,'Is it crowded?','붐벼?'],[1,"It's not as crowded as it used to be.",'예전만큼 붐비지는 않아.'],[0,'Which surf school is better for beginners?','초보자한테는 어느 서핑 학교가 나아?'],[1,'The second one. Their boards are a little bigger.','두 번째. 보드가 조금 더 커.']]),
  pattern: P('___ is cheaper than ___.', '~가 ~보다 싸요', 'ex2-1', '짧은 형용사는 -er + than, 긴 형용사는 more + 형용사 + than으로 비교해요.', [['This hotel is cheaper than that one.','이 호텔이 저 호텔보다 싸요.'],['Lunch is cheaper than dinner here.','여기는 점심이 저녁보다 싸요.'],['The train is cheaper than the plane.','기차가 비행기보다 싸요.']]),
  grammar: g('비교급 · 최상급 · as ~ as', '짧은 형용사는 cheap → cheaper → the cheapest, 긴 형용사는 more convenient → the most convenient예요.\ngood → better → the best는 따로 외워요. "~만큼"은 as + 형용사 + as예요.', [['The bus is cheaper than the taxi.','버스가 택시보다 싸요.'],['This is the best cafe in town.','여기가 동네 최고의 카페예요.']],
   [['Today is ___ than yesterday.','colder',['more cold','coldest'],'짧은 형용사는 -er를 붙여요.'],['This is the ___ expensive hotel here.','most',['more','much'],'"가장"은 the most예요.'],['My English is not as good ___ yours.','as',['than','like'],'as ~ as가 짝이에요.']]) },
  { title: '내 생각 말하기', words: W('I think=제 생각엔|in my opinion=제 의견으로는|agree=동의하다|because=왜냐하면|on the other hand=반면에'), items: [
   h('ex3-1', 'I think working from home is more efficient.', '재택근무가 더 효율적인 것 같아요.', T('I think working from home is more efficient.'), 'work', 'I think', 'working', 'from home is more efficient.', ['work','worked']),
   h('ex3-2', "I agree with you, but it's not for everyone.", '동의해요. 그래도 모두에게 맞지는 않아요.', T("I agree with you, but it's not for everyone."), 'to', 'I agree', 'with', "you, but it's not for everyone.", ['to','for']),
   h('ex3-3', "In my opinion, the meeting was too long.", '제 생각엔 회의가 너무 길었어요.', T('In my opinion, the meeting was too long.'), 'On', '', 'In', 'my opinion, the meeting was too long.', ['On','At']),
   h('ex3-4', "I don't think that's a good idea.", '그건 좋은 생각이 아닌 것 같아요.', T("I don't think that's a good idea."), "think not", 'I', "don't", "think that's a good idea.", ['not','no']),
   h('ex3-5', 'It saves time because I don\'t have to commute.', '출퇴근을 안 해도 되니까 시간이 절약돼요.', T("It saves time because I don't have to commute."), 'so', 'It saves time', 'because', "I don't have to commute.", ['so','but']),
   h('ex3-6', 'On the other hand, I miss my coworkers.', '반면에 동료들이 보고 싶어요.', T('On the other hand, I miss my coworkers.'), 'In', 'On the other', 'hand', ', I miss my coworkers.', ['side','way']) ],
  scene: '동료와 재택근무에 대한 생각을 나누는 대화예요.',
  dialog: D('동료', [[0,'What do you think about working from home?','재택근무 어떻게 생각해요?'],[1,'I think working from home is more efficient.','재택근무가 더 효율적인 것 같아요.'],[0,'Why?','왜요?'],[1,"It saves time because I don't have to commute.",'출퇴근을 안 해도 되니까 시간이 절약돼요.'],[0,"Hmm, I don't think that's always true.",'음, 그게 항상 맞는 것 같지는 않아요.'],[1,'You may be right. On the other hand, I miss my coworkers.','맞을 수도 있어요. 반면에 동료들이 보고 싶어요.'],[0,"So maybe two days a week is best.",'그럼 일주일에 이틀이 제일 좋겠네요.'],[1,"I agree with you, but it's not for everyone.",'동의해요. 그래도 모두에게 맞지는 않아요.']]),
  pattern: P('I think ___ because ___.', '~라고 생각해요, 왜냐하면 ~', 'ex3-1', '의견은 I think로 시작하고 이유는 because로 붙여요. 시험의 말하기·쓰기에서도 가장 기본이 되는 틀이에요.', [['I think Jeju is the best place to live because the air is clean.','공기가 맑아서 제주가 살기 제일 좋은 곳 같아요.'],['I think reading is important because it builds vocabulary.','어휘가 늘어서 독서가 중요하다고 생각해요.'],['I think we should leave early because traffic will be bad.','차가 막힐 테니 일찍 출발해야 할 것 같아요.']]),
  grammar: g('I think · I don\'t think · because와 so', '"~가 아닌 것 같아요"는 I think ... not보다 I don\'t think ~가 자연스러워요.\nbecause 뒤에는 이유, so 뒤에는 결과가 와요. 동의는 agree with + 사람이에요.', [["I don't think it will rain.",'비가 올 것 같지 않아요.'],["I was tired, so I went to bed early.",'피곤해서 일찍 잤어요.']],
   [["I ___ think he is right.","don't",['not','no'],'부정의 생각은 I don\'t think예요.'],['I stayed home ___ it was raining.','because',['so','but'],'이유 앞에는 because예요.'],['I completely agree ___ you.','with',['to','for'],'사람에게 동의할 때는 agree with예요.']]) },
  { title: '추천하기', words: W("should=~하는 게 좋다|recommend=추천하다|If I were you=내가 너라면|worth=~할 가치가 있는|definitely=꼭"), items: [
   h('ex4-1', 'You should definitely try the black pork.', '흑돼지는 꼭 드셔 보세요.', T('You should definitely try the black pork.'), 'must to', 'You should definitely', 'try', 'the black pork.', ['to try','trying']),
   h('ex4-2', "I'd recommend going early in the morning.", '아침 일찍 가는 걸 추천해요.', T("I'd recommend going early in the morning."), 'go', "I'd recommend", 'going', 'early in the morning.', ['go','to go']),
   h('ex4-3', "If I were you, I'd book a table in advance.", '저라면 미리 자리를 예약하겠어요.', T("If I were you, I'd book a table in advance."), 'was', 'If I', 'were', "you, I'd book a table in advance.", ['am','be']),
   h('ex4-4', 'The sunrise at Seongsan is worth seeing.', '성산 일출은 볼 만해요.', T('The sunrise at Seongsan is worth seeing.'), 'see', 'The sunrise at Seongsan is worth', 'seeing', '.', ['see','to see']),
   h('ex4-5', "You shouldn't drive there on weekends.", '주말에는 거기 차로 안 가는 게 좋아요.', T("You shouldn't drive there on weekends."), "don't", 'You', "shouldn't", 'drive there on weekends.', ["don't",'not']),
   h('ex4-6', 'Do you have any recommendations?', '추천할 만한 거 있어요?', T('Do you have any recommendations?'), 'recommend', 'Do you have any', 'recommendations', '?', ['recommend','recommended']) ],
  scene: '제주에 놀러 온 외국인 손님에게 갈 곳을 추천하는 대화예요.',
  dialog: D('손님', [[0,"It's my first time in Jeju. Do you have any recommendations?",'제주는 처음이에요. 추천할 만한 거 있어요?'],[1,'You should definitely try the black pork.','흑돼지는 꼭 드셔 보세요.'],[0,'Is the restaurant busy?','식당이 붐비나요?'],[1,"Very. If I were you, I'd book a table in advance.",'정말 붐벼요. 저라면 미리 자리를 예약하겠어요.'],[0,'What about sightseeing?','관광은요?'],[1,"The sunrise at Seongsan is worth seeing. I'd recommend going early in the morning.",'성산 일출은 볼 만해요. 아침 일찍 가는 걸 추천해요.'],[0,'Can I drive there?','차로 가도 돼요?'],[1,"Yes, but you shouldn't drive there on weekends. The traffic is terrible.",'네, 그런데 주말엔 차로 안 가는 게 좋아요. 정말 막혀요.']]),
  pattern: P("I'd recommend ___.", '~하는 걸 추천해요', 'ex4-2', 'recommend 뒤에 동작이 오면 -ing 모양이에요. 장소나 음식이면 명사를 그대로 넣어요.', [["I'd recommend taking the coastal road.",'해안 도로로 가는 걸 추천해요.'],["I'd recommend the seafood stew.",'해물탕을 추천해요.'],["I'd recommend bringing a jacket.",'겉옷을 챙기는 걸 추천해요.']]),
  grammar: g('should · recommend -ing · If I were you', 'should + 동사원형은 "~하는 게 좋아요"예요. 부정은 shouldn\'t.\nrecommend와 worth 뒤의 동작은 -ing예요. worth seeing.\n"내가 너라면"은 If I were you, I\'d ~로 말해요. was가 아니라 were예요.', [['You should rest.','쉬는 게 좋아요.'],["If I were you, I'd take the bus.",'저라면 버스를 타겠어요.']],
   [['You should ___ a jacket.','bring',['to bring','brought'],'should 뒤에는 동사원형이에요.'],['This museum is worth ___.','visiting',['visit','to visit'],'worth 뒤에는 -ing예요.'],["If I ___ you, I'd call her.",'were',['am','was'],'If I were you가 정해진 모양이에요.']]) } ],
  play: { title: '상황극: 여행 상담', who: '친구', lines: [
   { t:'Have you ever been to Osaka?', k:'오사카 가 본 적 있어?', o:[["Yes, I've been there twice.",1],['I think working from home is efficient.',0,'가 본 적 있는지 물었어요.']] },
   { t:'Is Osaka better than Tokyo for food?', k:'음식은 오사카가 도쿄보다 나아?', o:[['I think Osaka is better because the street food is amazing.',1],["I haven't finished the book yet.",0,'두 도시를 비교해 달라고 했어요.']] },
   { t:'Any restaurants you recommend?', k:'추천하는 식당 있어?', o:[['You should definitely try the okonomiyaki near the station.',1],['The bus is cheaper than the taxi.',0,'식당 추천을 물었어요.']] },
   { t:'Should I go in July?', k:'7월에 갈까?', o:[["If I were you, I'd go in October. July is too hot.",1],["I've never tried skydiving.",0,'언제 가면 좋을지 물었어요.']] },
   { t:'Thanks! That really helps.', k:'고마워! 정말 도움 됐어.', o:[['No problem. Have a great trip!',1],["I don't think that's a good idea.",0,'고맙다는 말에 답할 차례예요.']] } ] },
  story: { title: '두 카페 이야기', lines: [[N,'Minji and Alex were looking for a place to work on Saturday.','민지와 알렉스는 토요일에 일할 곳을 찾고 있었어요.'],['알렉스','Have you ever been to the new cafe by the harbor?','항구 옆 새 카페에 가 본 적 있어?'],['민지',"I've been there once. It's bigger than our usual place, but it's much louder.",'한 번 가 봤어. 우리가 늘 가는 곳보다 넓지만 훨씬 시끄러워.'],['알렉스','In my opinion, the usual place is the best for working.','내 생각엔 늘 가는 곳이 일하기엔 제일 좋아.'],['민지','I agree, but their coffee is not as good as before.','동의해. 그런데 커피가 예전만 못해.'],[N,'In the end, they went to the library because it was quiet and free.','결국 둘은 조용하고 무료라서 도서관에 갔어요.'],['알렉스',"If I were you, I'd bring a thermos next time!",'내가 너라면 다음엔 보온병을 챙기겠어!']],
   qs: [{ q: '새 카페는 어떤 곳이었나요?', a: '더 넓지만 훨씬 시끄럽다', o: ['작고 조용하다','비싸고 멀다'] }, { q: '늘 가는 카페의 아쉬운 점은?', a: '커피가 예전만 못하다', o: ['너무 붐빈다','문을 일찍 닫는다'] }, { q: '두 사람은 결국 어디로 갔나요?', a: '도서관', o: ['새 카페','민지네 집'] }] } },
 { no: 13, title: '부탁과 문제 해결', sub: '정중한 부탁, 문제 설명, 불만과 사과, 해결책', stamp: '해결', lessons: [
  { title: '정중하게 부탁하기', words: W("Would you mind=~해 주시겠어요(괜찮으시면)|I was wondering if=혹시 ~할 수 있을까 해서요|possibly=혹시|favor=부탁|in advance=미리"), items: [
   h('rq1-1', 'Would you mind closing the window?', '창문 좀 닫아 주시겠어요?', T('Would you mind closing the window?'), 'close', 'Would you mind', 'closing', 'the window?', ['close','to close']),
   h('rq1-2', 'Could you possibly send it by tomorrow?', '혹시 내일까지 보내 주실 수 있을까요?', T('Could you possibly send it by tomorrow?'), 'until', 'Could you possibly send it', 'by', 'tomorrow?', ['until','on']),
   h('rq1-3', 'I was wondering if you could help me.', '혹시 좀 도와주실 수 있을까 해서요.', T('I was wondering if you could help me.'), 'that', 'I was wondering', 'if', 'you could help me.', ['that','what']),
   h('rq1-4', 'Can I ask you a favor?', '부탁 하나 해도 될까요?', T('Can I ask you a favor?'), 'do', 'Can I', 'ask', 'you a favor?', ['do','make']),
   h('rq1-5', 'Would it be okay if I left a little early today?', '오늘 조금 일찍 가도 괜찮을까요?', T('Would it be okay if I left a little early today?'), 'leave', 'Would it be okay if I', 'left', 'a little early today?', ['leave','leaving']),
   h('rq1-6', 'Thank you in advance for your help.', '도와주셔서 미리 감사드려요.', T('Thank you in advance for your help.'), 'at', 'Thank you', 'in', 'advance for your help.', ['at','on']) ],
  scene: '바쁜 날, 팀장님과 동료에게 정중하게 부탁하는 대화예요.',
  dialog: D('팀장', [[1,'Can I ask you a favor?','부탁 하나 해도 될까요?'],[0,'Sure, what is it?','그럼요, 뭔데요?'],[1,'Would it be okay if I left a little early today? I have a doctor\'s appointment.','오늘 조금 일찍 가도 괜찮을까요? 병원 예약이 있어서요.'],[0,"That's fine. But could you possibly send the report by tomorrow?",'괜찮아요. 그런데 혹시 보고서를 내일까지 보내 줄 수 있어요?'],[1,"Of course. I was wondering if Jisu could help me with the charts.",'물론이죠. 혹시 지수 씨가 차트를 도와줄 수 있을까 해서요.'],[0,"I'll ask her.",'제가 물어볼게요.'],[1,'Thank you in advance for your help.','도와주셔서 미리 감사드려요.']]),
  pattern: P('Would you mind ___?', '~해 주시겠어요?', 'rq1-1', 'Would you mind 뒤에는 -ing가 와요. 직역하면 "~하는 게 싫으세요?"라서, 들어줄 때는 No, not at all.(전혀요)이라고 답해요.', [['Would you mind waiting a moment?','잠깐 기다려 주시겠어요?'],['Would you mind speaking more slowly?','조금 천천히 말씀해 주시겠어요?'],['Would you mind checking this for me?','이것 좀 확인해 주시겠어요?']]),
  grammar: g('정중함의 단계: Can → Could → Would you mind', 'Can you ~?보다 Could you ~?, 그보다 Would you mind -ing?가 더 정중해요.\nI was wondering if ~는 아주 부드러운 부탁이에요. Would it be okay if I + 과거형?도 정중한 허락 구하기예요.', [['Could you help me?','도와주실 수 있나요?'],['Would you mind opening the door?','문 좀 열어 주시겠어요?']],
   [['Would you mind ___ the music down?','turning',['turn','to turn'],'Would you mind 뒤에는 -ing예요.'],['Would it be okay if I ___ your pen?','used',['use','using'],'Would it be okay if I 뒤에는 과거형이 자연스러워요.'],['I was wondering ___ you could join us.','if',['that','what'],'I was wondering if가 정해진 모양이에요.']]) },
  { title: '문제 설명하기', words: W("stopped working=작동을 멈췄다|already=이미|restart=다시 켜다|still=아직도|since=~이후로"), items: [
   h('rq2-1', 'My laptop stopped working this morning.', '오늘 아침에 노트북이 멈췄어요.', T('My laptop stopped working this morning.'), 'to work', 'My laptop stopped', 'working', 'this morning.', ['to work','work']),
   h('rq2-2', "I've already tried restarting it twice.", '이미 두 번이나 다시 켜 봤어요.', T("I've already tried restarting it twice."), 'yet', "I've", 'already', 'tried restarting it twice.', ['yet','still']),
   h('rq2-3', "The screen is still black.", '화면이 아직도 까매요.', T('The screen is still black.'), 'yet', 'The screen is', 'still', 'black.', ['yet','already']),
   h('rq2-4', "It's been making a strange noise since yesterday.", '어제부터 이상한 소리가 나요.', T("It's been making a strange noise since yesterday."), 'for', "It's been making a strange noise", 'since', 'yesterday.', ['for','from']),
   h('rq2-5', "I can't log in to my email.", '메일에 로그인이 안 돼요.', T("I can't log in to my email."), 'on', "I can't log", 'in', 'to my email.', ['on','at']),
   h('rq2-6', 'It says my password is wrong.', '비밀번호가 틀렸다고 나와요.', T('It says my password is wrong.'), 'tells', 'It', 'says', 'my password is wrong.', ['tells','speaks']) ],
  scene: '회사 전산팀에 노트북 문제를 설명하는 대화예요.',
  dialog: D('전산팀', [[0,'IT help desk. How can I help you?','전산팀입니다. 무엇을 도와드릴까요?'],[1,'My laptop stopped working this morning.','오늘 아침에 노트북이 멈췄어요.'],[0,'Have you tried restarting it?','다시 켜 보셨어요?'],[1,"I've already tried restarting it twice. The screen is still black.",'이미 두 번이나 다시 켜 봤어요. 화면이 아직도 까매요.'],[0,'Anything else?','다른 건요?'],[1,"It's been making a strange noise since yesterday.",'어제부터 이상한 소리가 나요.'],[0,"Okay, please bring it to our office. I'll check it.",'알겠어요, 저희 사무실로 가져오세요. 확인해 드릴게요.']]),
  pattern: P('___ stopped working.', '~가 작동을 멈췄어요', 'rq2-1', 'stop -ing는 "하던 것을 멈추다"예요. 기계가 고장 났을 때 가장 많이 쓰는 표현이에요.', [['The printer stopped working.','프린터가 멈췄어요.'],['My phone stopped working.','휴대폰이 안 돼요.'],['The air conditioner stopped working.','에어컨이 멈췄어요.']]),
  grammar: g('stop -ing · already와 still · 현재완료 진행', 'stop working은 "작동을 멈추다", stop to work는 "일하려고 멈추다"로 뜻이 달라요.\nalready는 "벌써·이미", still은 "아직도"예요.\n과거부터 지금까지 계속되는 일은 have been -ing예요. It\'s been raining since morning.', [['It stopped raining.','비가 그쳤어요.'],["I've been waiting for an hour.",'한 시간째 기다리고 있어요.']],
   [['The baby finally stopped ___.','crying',['to cry','cry'],'하던 것을 멈추면 stop -ing예요.'],["I've ___ sent the email.",'already',['still','yet'],'"이미 했다"는 already예요.'],["We've been waiting ___ two hours.",'for',['since','from'],'기간 앞에는 for예요.']]) },
  { title: '불만과 사과', words: W("I'm afraid=죄송하지만·유감이지만|ordered=주문했다|refund=환불|apologize=사과하다|inconvenience=불편"), items: [
   h('rq3-1', "I'm afraid this isn't what I ordered.", '죄송한데 이건 제가 주문한 게 아니에요.', T("I'm afraid this isn't what I ordered."), 'that', "I'm afraid this isn't", 'what', 'I ordered.', ['that','which']),
   h('rq3-2', 'I ordered a large one, but this is a small.', '큰 걸 주문했는데 이건 작은 거예요.', T('I ordered a large one, but this is a small.'), 'so', 'I ordered a large one,', 'but', 'this is a small.', ['so','and']),
   h('rq3-3', "I'd like a refund, please.", '환불받고 싶어요.', T("I'd like a refund, please."), 'refunds', "I'd like a", 'refund', ', please.', ['return','pay']),
   h('rq3-4', 'We apologize for the inconvenience.', '불편을 드려 죄송합니다.', T('We apologize for the inconvenience.'), 'about', 'We apologize', 'for', 'the inconvenience.', ['about','to']),
   h('rq3-5', "I'm sorry for being late.", '늦어서 죄송해요.', T("I'm sorry for being late."), 'be', "I'm sorry for", 'being', 'late.', ['be','been']),
   h('rq3-6', "It won't happen again.", '다시는 이런 일 없을 거예요.', T("It won't happen again."), "doesn't", 'It', "won't", 'happen again.', ["doesn't","didn't"]) ],
  scene: '온라인으로 산 물건이 잘못 와서 가게에 이야기하는 대화예요.',
  dialog: D('직원', [[0,'Hello, how can I help you?','안녕하세요, 무엇을 도와드릴까요?'],[1,"I'm afraid this isn't what I ordered.",'죄송한데 이건 제가 주문한 게 아니에요.'],[0,"I'm sorry. What's the problem?",'죄송합니다. 어떤 문제인가요?'],[1,'I ordered a large one, but this is a small.','큰 걸 주문했는데 이건 작은 거예요.'],[0,'We apologize for the inconvenience. Would you like an exchange?','불편을 드려 죄송합니다. 교환해 드릴까요?'],[1,"No, thank you. I'd like a refund, please.",'아니요, 괜찮아요. 환불받고 싶어요.'],[0,"Of course. It won't happen again.",'물론이죠. 다시는 이런 일 없을 거예요.']]),
  pattern: P("I'm afraid ___.", '죄송하지만 ~예요', 'rq3-1', "I'm afraid는 \"무서워요\"가 아니라 안 좋은 말을 부드럽게 꺼내는 말이에요.", [["I'm afraid there's a mistake on the bill.",'죄송한데 계산서에 실수가 있어요.'],["I'm afraid I can't come tomorrow.",'유감이지만 내일은 못 가요.'],["I'm afraid the room is too noisy.",'죄송한데 방이 너무 시끄러워요.']]),
  grammar: g("I'm afraid · sorry for -ing · apologize for", "I'm afraid ~는 안 좋은 소식을 부드럽게 전할 때 써요.\nsorry for와 apologize for 뒤에 동작이 오면 -ing예요. sorry for being late.\nwhat I ordered는 \"내가 주문한 것\"이에요.", [["I'm afraid we're fully booked.",'죄송하지만 예약이 다 찼어요.'],["I'm sorry for interrupting.",'끼어들어서 죄송해요.']],
   [["I'm sorry for ___ you wait.",'making',['make','made'],'for 뒤에는 -ing예요.'],['We apologize ___ the delay.','for',['about','to'],'apologize for가 짝이에요.'],["This isn't ___ I asked for.",'what',['that','which'],'"내가 부탁한 것"은 what I asked for예요.']]) },
  { title: '해결책 정하기', words: W("How about=~는 어때요|Why don't we=우리 ~하는 게 어때요|instead=대신|works for me=저는 괜찮아요|solution=해결책"), items: [
   h('rq4-1', 'How about moving the meeting to Thursday?', '회의를 목요일로 옮기는 건 어때요?', T('How about moving the meeting to Thursday?'), 'move', 'How about', 'moving', 'the meeting to Thursday?', ['move','to move']),
   h('rq4-2', "Why don't we order lunch instead?", '대신 점심을 시켜 먹는 게 어때요?', T("Why don't we order lunch instead?"), 'ordering', "Why don't we", 'order', 'lunch instead?', ['ordering','to order']),
   h('rq4-3', 'Thursday works for me.', '저는 목요일 괜찮아요.', T('Thursday works for me.'), 'work', 'Thursday', 'works', 'for me.', ['work','working']),
   h('rq4-4', "That's a good solution, but it might be too expensive.", '좋은 해결책인데 너무 비쌀 수도 있어요.', T("That's a good solution, but it might be too expensive."), 'must', "That's a good solution, but it", 'might', 'be too expensive.', ['must','should']),
   h('rq4-5', "Let's split the work between the two of us.", '둘이서 일을 나눠서 해요.', T("Let's split the work between the two of us."), 'among', "Let's split the work", 'between', 'the two of us.', ['among','with']),
   h('rq4-6', "I'll check with the team and get back to you.", '팀과 확인하고 다시 연락드릴게요.', T("I'll check with the team and get back to you."), 'come', "I'll check with the team and", 'get', 'back to you.', ['come','give']) ],
  scene: '일정이 겹친 문제를 동료와 함께 해결하는 대화예요.',
  dialog: D('동료', [[0,"We have a problem. The client meeting and the training are both on Tuesday.",'문제가 생겼어요. 거래처 회의와 교육이 둘 다 화요일이에요.'],[1,'How about moving the meeting to Thursday?','회의를 목요일로 옮기는 건 어때요?'],[0,'Thursday works for me. But the report is due on Wednesday.','저는 목요일 괜찮아요. 그런데 보고서가 수요일까지예요.'],[1,"Let's split the work between the two of us.",'둘이서 일을 나눠서 해요.'],[0,"Good idea. We'll be busy, so why don't we order lunch instead of going out?",'좋아요. 바쁠 테니 나가지 말고 점심을 시켜 먹는 게 어때요?'],[1,"Sounds good. I'll check with the team and get back to you.",'좋아요. 팀과 확인하고 다시 연락드릴게요.']]),
  pattern: P('How about ___?', '~하는 건 어때요?', 'rq4-1', '제안할 때 How about 뒤에는 -ing나 명사가 와요. Why don\'t we 뒤에는 동사원형이에요.', [['How about meeting at the cafe?','카페에서 만나는 건 어때요?'],['How about taking a short break?','잠깐 쉬는 건 어때요?'],['How about Friday afternoon?','금요일 오후는 어때요?']]),
  grammar: g("How about -ing · Why don't we + 동사원형 · Let's", "제안하는 말은 모양이 달라요. How about + -ing, Why don't we + 동사원형, Let's + 동사원형.\n\"나에게 괜찮다\"는 ~ works for me, \"다시 연락하다\"는 get back to you예요.", [['How about going by train?','기차로 가는 건 어때요?'],["Why don't we take a taxi?",'택시 타는 게 어때요?']],
   [['How about ___ a break?','taking',['take','to take'],'How about 뒤에는 -ing예요.'],["Why don't we ___ early tomorrow?",'start',['starting','to start'],"Why don't we 뒤에는 동사원형이에요."],["Monday ___ for me.",'works',['work','working'],'Monday는 하나라서 works예요.']]) } ],
  play: { title: '상황극: 호텔 방 문제 해결', who: '직원', lines: [
   { t:'Front desk. How may I help you?', k:'프런트입니다. 무엇을 도와드릴까요?', o:[["I'm afraid the air conditioner stopped working.",1],['How about moving the meeting?',0,'방의 문제를 말할 차례예요.']] },
   { t:"I'm sorry. Have you tried the remote control?", k:'죄송합니다. 리모컨은 눌러 보셨어요?', o:[["Yes, I've already tried it twice.",1],["I'd recommend going early.",0,'해 봤는지 물었어요.']] },
   { t:'We apologize for the inconvenience. Would you mind waiting ten minutes?', k:'불편을 드려 죄송합니다. 10분만 기다려 주시겠어요?', o:[['No, not at all.',1],['Yes, I would mind.',0,'Would you mind에 들어줄 때는 No, not at all이에요.']] },
   { t:'Or how about moving to another room?', k:'아니면 다른 방으로 옮기시는 건 어때요?', o:[['That works for me. Thank you.',1],["I've never tried skydiving.",0,'방을 옮기자는 제안이에요.']] },
   { t:"I'll send someone with a new key right away.", k:'바로 새 열쇠를 갖고 사람을 보내 드릴게요.', o:[['Thank you in advance for your help.',1],["I'm sorry for being late.",0,'도와준다는 말에 답할 차례예요.']] } ] },
  story: { title: '꼬인 택배', lines: [[N,"Minji ordered a blue jacket online for her mother's birthday.",'민지는 어머니 생신 선물로 파란 재킷을 온라인으로 주문했어요.'],[N,'When the box arrived, the jacket was red, and it was two sizes too big.','상자가 도착했는데 재킷은 빨간색이었고 두 치수나 컸어요.'],[N,'She called the store right away.','민지는 바로 가게에 전화했어요.'],['민지',"I'm afraid this isn't what I ordered. Would you mind sending the right one by Friday?",'죄송한데 제가 주문한 게 아니에요. 금요일까지 맞는 걸 보내 주실 수 있을까요?'],['직원','We apologize for the inconvenience. How about sending it by express delivery for free?','불편을 드려 죄송합니다. 빠른 배송으로 무료로 보내 드리는 건 어떨까요?'],['민지','That works for me. Thank you.','그거면 괜찮아요. 고마워요.'],[N,'The new jacket arrived on Thursday, one day before the birthday.','새 재킷은 생신 하루 전인 목요일에 도착했어요.']],
   qs: [{ q: '민지는 어떤 재킷을 주문했나요?', a: '파란 재킷', o: ['빨간 재킷','검은 재킷'] }, { q: '가게가 내놓은 해결책은?', a: '무료 빠른 배송', o: ['전액 환불','할인 쿠폰'] }, { q: '새 재킷은 언제 도착했나요?', a: '목요일', o: ['금요일','수요일'] }] } } ];
 units.forEach(u => { u.group = '2단계'; C.units.push(u); });
})();

// ---------- 보완 2: 숫자·시간·날짜·가격 (기초) ----------
(() => {
 const C = window.COURSE, 나 = '나';
 const h = (id, t, k, tiles, x, pre, a, post, o, alt) => ({ id, t, k, tiles, x, b: { pre, a, post, o }, ...(alt ? { alt } : {}) });
 const D = (who, arr) => arr.map(([me, t, k]) => me ? { w: 나, me: 1, t, k } : { w: who, t, k });
 const P = (p, k, from, tip, subs) => ({ p, k, from, tip, subs: subs.map(([t, k]) => ({ t, k })) });
 const W = s => s.split('|').map(x => x.split('='));
 const T = t => t.split(' ');
 const g = (t, d, ex, q) => ({ t, d, ex, q: q.map(([s, a, o, why, k]) => ({ s, a, o, why, k })) });
 const N = '이야기';
 const unit = { no: 0, label: '0코스', title: '숫자와 시간', sub: '가격, 시각, 날짜, 나이와 전화번호', stamp: '숫자', group: '기초', lessons: [
  { title: '숫자와 가격', words: W('fifteen=15|fifty=50|hundred=100|thousand=1,000|change=거스름돈·잔돈'), items: [
   h('nb1-1', 'How much is this jacket?', '이 재킷 얼마예요?', T('How much is this jacket?'), 'many', 'How', 'much', 'is this jacket?', ['many','long']),
   h('nb1-2', "It's fifteen dollars.", '15달러예요.', T("It's fifteen dollars."), 'fifty', "It's", 'fifteen', 'dollars.', ['fifty','five']),
   h('nb1-3', 'That comes to fifty-two dollars in total.', '다 합쳐서 52달러예요.', T('That comes to fifty-two dollars in total.'), 'twenty', 'That comes to fifty-two dollars in', 'total', '.', ['all','sum']),
   h('nb1-4', 'Can I get two of these, please?', '이거 두 개 주실래요?', T('Can I get two of these, please?'), 'second', 'Can I get', 'two', 'of these, please?', ['second','twice']),
   h('nb1-5', "It's one hundred and twenty thousand won.", '12만 원이에요.', T("It's one hundred and twenty thousand won."), 'million', "It's one hundred and twenty", 'thousand', 'won.', ['hundreds','thousands']),
   h('nb1-6', 'Do you have change for a fifty?', '50달러짜리 잔돈 있어요?', T('Do you have change for a fifty?'), 'chance', 'Do you have', 'change', 'for a fifty?', ['chance','money']) ],
  scene: '시장에서 물건값을 묻고 계산하는 대화예요.',
  dialog: D('상인', [[1,'How much is this jacket?','이 재킷 얼마예요?'],[0,"It's fifteen dollars.",'15달러예요.'],[1,'Can I get two of these, please?','이거 두 개 주실래요?'],[0,'Sure. And the hat? That comes to fifty-two dollars in total.','그럼요. 모자도요? 다 합쳐서 52달러예요.'],[1,'Here you are. Do you have change for a fifty?','여기요. 50달러짜리 잔돈 있어요?'],[0,'No problem.','문제없어요.']]),
  pattern: P("It's ___ dollars.", '~달러예요', 'nb1-2', '-teen(13~19)과 -ty(30, 40…)는 소리가 비슷해요. -teen은 뒤를 길고 세게, -ty는 앞을 세게 말해요.', [["It's thirteen dollars.",'13달러예요.'],["It's thirty dollars.",'30달러예요.'],["It's ninety-nine dollars.",'99달러예요.']]),
  grammar: g('숫자 읽기: teen과 ty, hundred와 thousand', '13~19는 -teen, 30·40·50…은 -ty예요. 40은 u 없이 forty로 써요.\n숫자 뒤의 hundred, thousand에는 s를 붙이지 않아요. three hundred dollars.\n한국어 "만"은 ten thousand, "십만"은 one hundred thousand예요.', [['It costs three hundred dollars.','300달러예요.'],['Forty people came.','40명이 왔어요.']],
   [['It costs three ___ dollars.','hundred',['hundreds','hundredth'],'숫자 뒤의 hundred에는 s를 붙이지 않아요.'],['The number 40 is written ___.','forty',['fourty','fourteen'],'40은 u 없이 forty예요.'],["I'd like ___ tickets, please.",'two',['second','twice'],'개수는 기수 two예요. second는 "두 번째"예요.','표 두 장 주세요']]) },
  { title: '시각과 일정', words: W("o'clock=정각|half past=~시 반|quarter=15분|from ~ to=~부터 ~까지|in=~ 뒤에"), items: [
   h('nt2-1', 'What time is it now?', '지금 몇 시예요?', T('What time is it now?'), 'hour', 'What', 'time', 'is it now?', ['hour','clock']),
   h('nt2-2', "It's half past three.", '3시 반이에요.', T("It's half past three."), 'quarter', "It's", 'half', 'past three.', ['quarter','third']),
   h('nt2-3', 'The meeting starts at ten in the morning.', '회의는 오전 10시에 시작해요.', T('The meeting starts at ten in the morning.'), 'on', 'The meeting starts', 'at', 'ten in the morning.', ['on','in']),
   h('nt2-4', 'The store is open from nine to six.', '가게는 9시부터 6시까지 열어요.', T('The store is open from nine to six.'), 'until', 'The store is open from nine', 'to', 'six.', ['at','on']),
   h('nt2-5', "I'll be there at a quarter to eight.", '8시 15분 전에 갈게요.', T("I'll be there at a quarter to eight."), 'past', "I'll be there at a quarter", 'to', 'eight.', ['past','of']),
   h('nt2-6', 'The train leaves in twenty minutes.', '기차는 20분 뒤에 떠나요.', T('The train leaves in twenty minutes.'), 'after', 'The train leaves', 'in', 'twenty minutes.', ['after','at']) ],
  scene: '동료와 하루 일정과 시간을 확인하는 대화예요.',
  dialog: D('동료', [[0,'What time is it now?','지금 몇 시예요?'],[1,"It's half past three.",'3시 반이에요.'],[0,'When is the client meeting tomorrow?','내일 거래처 회의는 언제예요?'],[1,'The meeting starts at ten in the morning.','회의는 오전 10시에 시작해요.'],[0,"Okay. I'll be there at a quarter to ten.",'알겠어요. 10시 15분 전에 갈게요.'],[1,"Great. Oh, I have to go. My train leaves in twenty minutes.",'좋아요. 아, 저 가야 해요. 기차가 20분 뒤에 떠나요.']]),
  pattern: P('It starts at ___.', '~에 시작해요', 'nt2-3', '시각 앞에는 at을 써요. 7:30은 seven thirty나 half past seven 둘 다 써요.', [['It starts at seven thirty.','7시 30분에 시작해요.'],['It starts at noon.','정오에 시작해요.'],['It starts at a quarter past nine.','9시 15분에 시작해요.']]),
  grammar: g('at · in · from ~ to, half past와 quarter to', '시각 앞에는 at이에요. at 10 a.m.\n지금부터 "~ 뒤에"는 in이에요. in twenty minutes.\nhalf past three는 3시 반, a quarter to eight는 8시 15분 전(7시 45분), a quarter past nine은 9시 15분이에요.', [['The class starts at nine.','수업은 9시에 시작해요.'],["I'll call you in ten minutes.",'10분 뒤에 전화할게요.']],
   [['The class starts ___ 9 a.m.','at',['on','in'],'시각 앞에는 at이에요.'],["I'll call you ___ ten minutes.",'in',['after','at'],'지금부터 "~ 뒤에"는 in이에요.'],["It's a quarter ___ five.",'to',['past','of'],'4시 45분은 5시 15분 전이라 a quarter to five예요.','4시 45분이에요']]) },
  { title: '날짜와 요일', words: W('Monday=월요일|weekend=주말|first=첫째·1일|birthday=생일|next week=다음 주'), items: [
   h('nd3-1', 'What day is it today?', '오늘 무슨 요일이에요?', T('What day is it today?'), 'date', 'What', 'day', 'is it today?', ['date','time']),
   h('nd3-2', 'Today is Friday, December twenty-sixth.', '오늘은 12월 26일 금요일이에요.', T('Today is Friday, December twenty-sixth.'), 'twenty-six', 'Today is Friday, December', 'twenty-sixth', '.', ['twenty-six','twentieth']),
   h('nd3-3', 'My birthday is on March third.', '제 생일은 3월 3일이에요.', T('My birthday is on March third.'), 'in', 'My birthday is', 'on', 'March third.', ['in','at']),
   h('nd3-4', "I'm free next Tuesday afternoon.", '다음 주 화요일 오후에 시간 있어요.', T("I'm free next Tuesday afternoon."), 'last', "I'm free", 'next', 'Tuesday afternoon.', ['last','ago']),
   h('nd3-5', 'The deadline is the end of this month.', '마감은 이번 달 말이에요.', T('The deadline is the end of this month.'), 'last', 'The deadline is the', 'end', 'of this month.', ['last','finish']),
   h('nd3-6', "We'll leave on the first of April.", '4월 1일에 떠나요.', T("We'll leave on the first of April."), 'one', "We'll leave on the", 'first', 'of April.', ['one','once']) ],
  scene: '친구와 날짜를 맞춰 약속을 정하는 대화예요.',
  dialog: D('친구', [[0,'What day is it today?','오늘 무슨 요일이야?'],[1,'Today is Friday, December twenty-sixth.','오늘은 12월 26일 금요일이야.'],[0,"Let's have dinner next week. When are you free?",'다음 주에 저녁 먹자. 언제 시간 돼?'],[1,"I'm free next Tuesday afternoon.",'다음 주 화요일 오후에 시간 있어.'],[0,'Perfect. By the way, when is your birthday?','좋아. 그런데 네 생일은 언제야?'],[1,'My birthday is on March third.','내 생일은 3월 3일이야.']]),
  pattern: P('My birthday is on ___.', '제 생일은 ~이에요', 'nd3-3', '날짜는 first, second, third, fourth…처럼 서수로 읽어요. 앞에는 on을 써요.', [['My birthday is on May fifth.','제 생일은 5월 5일이에요.'],['My birthday is on July twenty-second.','제 생일은 7월 22일이에요.'],['My birthday is on October first.','제 생일은 10월 1일이에요.']]),
  grammar: g('서수와 on · in', '날짜는 서수(first, second, third, fourth, twenty-first)로 읽어요.\n요일과 날짜 앞에는 on, 달과 연도 앞에는 in이에요. on Monday, on May 5th, in May, in 2027.', [['See you on Monday.','월요일에 봐요.'],['I was born in 1990.','저는 1990년에 태어났어요.']],
   [['I was born ___ 1990.','in',['on','at'],'연도 앞에는 in이에요.'],['See you ___ Monday.','on',['in','at'],'요일 앞에는 on이에요.'],['Today is June ___.','second',['two','twice'],'날짜는 서수로 읽어서 second예요.','오늘은 6월 2일이에요']]) },
  { title: '나이·전화번호·횟수', words: W('years old=~살|phone number=전화번호|twice=두 번|times=~번|How many=몇 개·몇 명'), items: [
   h('na4-1', 'How old is your daughter?', '따님은 몇 살이에요?', T('How old is your daughter?'), 'much', 'How', 'old', 'is your daughter?', ['much','many']),
   h('na4-2', "She's seven years old.", '일곱 살이에요.', T("She's seven years old."), 'year', "She's seven", 'years', 'old.', ['year','ages']),
   h('na4-3', 'My phone number is zero one zero, two three four five.', '제 전화번호는 010-2345예요.', T('My phone number is zero one zero, two three four five.'), 'zeros', 'My phone number is', 'zero', 'one zero, two three four five.', ['zeros','none']),
   h('na4-4', 'I go to the gym twice a week.', '일주일에 두 번 헬스장에 가요.', T('I go to the gym twice a week.'), 'two', 'I go to the gym', 'twice', 'a week.', ['two','second']),
   h('na4-5', 'How many people are in your family?', '가족이 몇 명이에요?', T('How many people are in your family?'), 'much', 'How', 'many', 'people are in your family?', ['much','long']),
   h('na4-6', 'There are four of us, including me.', '저를 포함해서 네 명이에요.', T('There are four of us, including me.'), 'fourth', 'There are', 'four', 'of us, including me.', ['fourth','for']) ],
  scene: '새로 만난 이웃과 가족과 연락처를 이야기하는 대화예요.',
  dialog: D('이웃', [[0,'How many people are in your family?','가족이 몇 명이에요?'],[1,'There are four of us, including me.','저를 포함해서 네 명이에요.'],[0,'How old is your daughter?','따님은 몇 살이에요?'],[1,"She's seven years old. She goes swimming twice a week.",'일곱 살이에요. 일주일에 두 번 수영하러 가요.'],[0,"Let's keep in touch. What's your number?",'연락하고 지내요. 번호가 어떻게 돼요?'],[1,'My phone number is zero one zero, two three four five.','제 전화번호는 010-2345예요.']]),
  pattern: P('I ___ twice a week.', '일주일에 두 번 ~해요', 'na4-4', '한 번은 once, 두 번은 twice, 세 번부터는 three times처럼 말해요.', [['I swim twice a week.','일주일에 두 번 수영해요.'],['I call my mom twice a week.','일주일에 두 번 엄마에게 전화해요.'],['I eat out twice a week.','일주일에 두 번 외식해요.']]),
  grammar: g('How old · How many · How much, once · twice · times', '나이는 How old, 셀 수 있는 것은 How many, 셀 수 없는 것과 값은 How much로 물어요.\n횟수는 once, twice, three times예요.\n전화번호의 0은 zero나 oh로 읽어요.', [['How many brothers do you have?','형제가 몇 명이에요?'],['I visited Seoul three times.','서울에 세 번 가 봤어요.']],
   [['How ___ water do you drink a day?','much',['many','old'],'물은 셀 수 없어서 much예요.'],['I have visited Busan three ___.','times',['twice','time'],'세 번부터는 숫자 + times예요.'],['How ___ brothers do you have?','many',['much','old'],'형제는 셀 수 있어서 many예요.']]) } ],
  play: { title: '상황극: 시장에서 장보기', who: '상인', lines: [
   { t:'Good morning! What can I get you?', k:'좋은 아침이에요! 뭘 드릴까요?', o:[['How much are these apples?',1],["I'm free next Tuesday.",0,'물건을 사려는 장면이에요.']] },
   { t:"They're three dollars each, or five for ten dollars.", k:'하나에 3달러, 다섯 개에 10달러예요.', o:[["I'll take five, please.",1],["She's seven years old.",0,'몇 개를 살지 말할 차례예요.']] },
   { t:'Anything else?', k:'또 필요한 거 있어요?', o:[['How much is that cheese?',1],['The meeting starts at ten.',0,'다른 물건을 물어볼 차례예요.']] },
   { t:"It's fifteen dollars. That comes to twenty-five dollars in total.", k:'15달러예요. 다 합쳐서 25달러예요.', o:[['Here you are. Do you have change for a fifty?',1],['What day is it today?',0,'돈을 낼 차례예요.']] },
   { t:"Sure. Here's your change.", k:'그럼요. 거스름돈 여기 있어요.', o:[['Thank you. Have a nice day!',1],['I go to the gym twice a week.',0,'인사하고 끝낼 차례예요.']] } ] },
  story: { title: '바쁜 금요일 일정표', lines: [[N,'On Friday, December twenty-sixth, Minji had a very busy day.','12월 26일 금요일, 민지는 아주 바쁜 하루를 보냈어요.'],[N,'Her first meeting started at nine thirty in the morning.','첫 회의는 오전 9시 30분에 시작했어요.'],[N,'At noon, she bought lunch for her team. It came to forty-eight dollars.','정오에 팀 점심을 샀는데, 48달러가 나왔어요.'],[N,'Her train to Busan left at a quarter to four.','부산행 기차는 4시 15분 전에 떠났어요.'],['민지',"I'll arrive in two hours and forty minutes.",'2시간 40분 뒤에 도착할 거야.'],[N,'She called her mom, who turns sixty on Sunday.','민지는 일요일에 예순이 되시는 엄마에게 전화했어요.']],
   qs: [{ q: '첫 회의는 몇 시에 시작했나요?', a: '오전 9시 30분', o: ['오전 10시','오후 3시 30분'] }, { q: '점심값은 얼마였나요?', a: '48달러', o: ['84달러','14달러'] }, { q: '기차는 몇 시에 떠났나요?', a: '3시 45분', o: ['4시 15분','4시 45분'] }] } };
 C.units.unshift(unit);
})();

// ---------- 보완 4: 수준표 ----------
(() => {
 const C = window.COURSE;
 C.levels = [
  { id: 'A1', name: '입문', can: '숫자·시간과 여행에서 꼭 쓰는 짧은 문장으로 묻고 답할 수 있어요.' },
  { id: 'A2', name: '기초', can: '일상과 회사에서 자기 이야기, 지난 일과 계획, 의견과 부탁을 말할 수 있어요.' },
  { id: 'B1', name: '중급', can: '가정과 조건, 전해 들은 말, 수동 표현으로 더 길고 자연스럽게 말할 수 있어요.' } ];
 C.levelNote = '유럽 언어 기준(CEFR)에 맞춰 코스를 나눈 대략적인 단계예요.';
 C.units.forEach(u => { u.level = u.level || (u.no <= 5 ? 'A1' : u.no <= 13 ? 'A2' : 'B1'); });
})();

// ---------- 보완 5: 3단계 중급 (B1) ----------
(() => {
 const C = window.COURSE, 나 = '나';
 const h = (id, t, k, tiles, x, pre, a, post, o) => ({ id, t, k, tiles, x, b: { pre, a, post, o } });
 const D = (who, arr) => arr.map(([me, t, k]) => me ? { w: 나, me: 1, t, k } : { w: who, t, k });
 const P = (p, k, from, tip, subs) => ({ p, k, from, tip, subs: subs.map(([t, k]) => ({ t, k })) });
 const W = s => s.split('|').map(x => x.split('='));
 const T = t => t.split(' ');
 const g = (t, d, ex, q) => ({ t, d, ex, q: q.map(([s, a, o, why, k]) => ({ s, a, o, why, k })) });
 const N = '이야기';
 const units = [
 { no: 14, title: '가정과 조건', sub: '조건, 가정, 바람과 아쉬움, 과거의 가정', stamp: '가정', level: 'B1', lessons: [
  { title: '~하면 (현실 조건)', words: W('unless=~하지 않으면|as long as=~하기만 하면|in case=~할 경우에 대비해|cancel=취소하다|miss=놓치다'), items: [
   h('cd1-1', "If it rains tomorrow, we'll cancel the picnic.", '내일 비가 오면 소풍은 취소할 거예요.', T("If it rains tomorrow, we'll cancel the picnic."), 'rained', 'If it', 'rains', "tomorrow, we'll cancel the picnic.", ['will rain','rained']),
   h('cd1-2', "Unless you hurry, you'll miss the bus.", '서두르지 않으면 버스를 놓칠 거예요.', T("Unless you hurry, you'll miss the bus."), 'Until', '', 'Unless', "you hurry, you'll miss the bus.", ['If','Until']),
   h('cd1-3', 'You can borrow my car as long as you drive carefully.', '조심히 운전하기만 하면 제 차를 빌려 가도 돼요.', T('You can borrow my car as long as you drive carefully.'), 'soon', 'You can borrow my car as', 'long', 'as you drive carefully.', ['soon','far']),
   h('cd1-4', 'If you heat ice, it melts.', '얼음을 데우면 녹아요.', T('If you heat ice, it melts.'), 'melting', 'If you heat ice, it', 'melts', '.', ['melting','melt']),
   h('cd1-5', 'In case it gets cold, bring a jacket.', '추워질 수도 있으니 겉옷을 챙기세요.', T('In case it gets cold, bring a jacket.'), 'fact', 'In', 'case', 'it gets cold, bring a jacket.', ['fact','time']),
   h('cd1-6', "What will you do if you don't get the job?", '그 일자리를 못 얻으면 어떻게 할 거예요?', T("What will you do if you don't get the job?"), "won't", 'What will you do if you', "don't", 'get the job?', ["won't","didn't"]) ],
  scene: '주말 소풍 계획을 세우며 날씨를 걱정하는 대화예요.',
  dialog: D('친구', [[0,"What's the plan for Saturday?",'토요일 계획이 뭐야?'],[1,"If it rains tomorrow, we'll cancel the picnic.",'내일 비가 오면 소풍은 취소할 거야.'],[0,'And if it doesn\'t?','안 오면?'],[1,"We'll meet at ten. Unless you hurry, you'll miss the bus.",'10시에 만나. 서두르지 않으면 버스를 놓칠 거야.'],[0,"Okay. Should I bring anything?",'알았어. 뭐 챙길까?'],[1,'In case it gets cold, bring a jacket.','추워질 수도 있으니 겉옷 챙겨.']]),
  pattern: P("If ___, I'll ___.", '~하면 ~할 거예요', 'cd1-1', '앞으로 일어날 수 있는 일을 조건으로 말할 때 if 쪽은 현재형, 결과 쪽은 will이에요.', [["If I finish early, I'll call you.",'일찍 끝나면 전화할게요.'],["If the price goes down, I'll buy it.",'값이 내려가면 살 거예요.'],["If you're tired, I'll drive.",'피곤하면 제가 운전할게요.']]),
  grammar: g('if · unless · as long as · in case', '현실적인 조건은 if + 현재형, 결과는 will이에요. If it rains, we\'ll stay home.\nunless는 if ... not(~하지 않으면), as long as는 "~하기만 하면", in case는 "~할 경우에 대비해"예요.\n항상 그런 사실은 if + 현재형, 결과도 현재형이에요. If you heat ice, it melts.', [["Unless you study, you'll fail.",'공부하지 않으면 떨어질 거예요.'],["Take an umbrella in case it rains.",'비가 올 경우에 대비해 우산을 챙기세요.']],
   [["If she ___ late, we'll start without her.",'is',['will be','was'],'if 쪽은 앞일이라도 현재형이에요.'],["___ you leave now, you'll be late.",'Unless',['If','As'],'"지금 출발하지 않으면"은 Unless예요.','지금 출발하지 않으면 늦을 거예요'],['Bring snacks ___ case we get hungry.','in',['on','at'],'"~할 경우에 대비해"는 in case예요.']]) },
  { title: '내가 만약 ~라면 (가정)', words: W('would=~할 텐데|could=~할 수 있을 텐데|lottery=복권|rich=부자인|closer=더 가까이'), items: [
   h('cd2-1', 'If I had more time, I would learn to surf.', '시간이 더 있다면 서핑을 배울 텐데요.', T('If I had more time, I would learn to surf.'), 'have', 'If I', 'had', 'more time, I would learn to surf.', ['have','will have']),
   h('cd2-2', "If I were rich, I'd buy a house by the sea.", '제가 부자라면 바닷가에 집을 살 거예요.', T("If I were rich, I'd buy a house by the sea."), 'am', 'If I', 'were', "rich, I'd buy a house by the sea.", ['am','will be']),
   h('cd2-3', 'What would you do if you won the lottery?', '복권에 당첨되면 뭘 하시겠어요?', T('What would you do if you won the lottery?'), 'will', 'What', 'would', 'you do if you won the lottery?', ['will','do']),
   h('cd2-4', "I wouldn't say that if I were you.", '저라면 그렇게 말하지 않을 거예요.', T("I wouldn't say that if I were you."), "won't", 'I', "wouldn't", 'say that if I were you.', ["won't","don't"]),
   h('cd2-5', 'If we lived closer, we could meet more often.', '더 가까이 산다면 더 자주 만날 수 있을 텐데요.', T('If we lived closer, we could meet more often.'), 'can', 'If we lived closer, we', 'could', 'meet more often.', ['can','will']),
   h('cd2-6', 'It would be great if you could join us.', '함께해 주시면 정말 좋겠어요.', T('It would be great if you could join us.'), 'will', 'It', 'would', 'be great if you could join us.', ['will','is']) ],
  scene: '친구와 "만약 ~라면" 하고 상상하며 이야기하는 대화예요.',
  dialog: D('친구', [[0,'What would you do if you won the lottery?','복권에 당첨되면 뭘 할 거야?'],[1,"If I were rich, I'd buy a house by the sea.",'내가 부자라면 바닷가에 집을 살 거야.'],[0,'Nice. And your job?','좋다. 일은?'],[1,'If I had more time, I would learn to surf.','시간이 더 있다면 서핑을 배울 텐데.'],[0,"We should do that together. If we lived closer, we could meet more often.",'같이 하자. 더 가까이 살면 더 자주 만날 수 있을 텐데.'],[1,"Come to Jeju this summer! It would be great if you could join us.",'이번 여름에 제주 와! 같이하면 정말 좋겠다.']]),
  pattern: P('If I ___, I would ___.', '내가 ~라면 ~할 텐데요', 'cd2-1', '지금 사실과 다른 상상은 if + 과거형, 결과는 would + 동사원형이에요. 모양은 과거지만 뜻은 지금이에요.', [['If I knew her number, I would call her.','그녀 번호를 안다면 전화할 텐데요.'],['If I had a car, I would drive to work.','차가 있다면 차로 출근할 텐데요.'],['If I lived in Seoul, I would visit you every week.','서울에 산다면 매주 찾아갈 텐데요.']]),
  grammar: g('가정법 과거: If + 과거형, would + 동사원형', '지금 사실이 아닌 일을 상상할 때 if 쪽은 과거형, 결과 쪽은 would/could + 동사원형이에요.\n이때 be동사는 주어와 상관없이 were를 쓰는 게 기본이에요. If I were you.\nIt would be great if ~는 아주 정중한 부탁이 되기도 해요.', [['If I had wings, I would fly.','날개가 있다면 날아갈 텐데요.'],["If she were here, she'd help us.",'그녀가 여기 있다면 도와줄 텐데요.']],
   [['If I ___ his address, I would send a card.','knew',['know','will know'],'지금과 다른 상상은 if + 과거형이에요.'],["If I ___ you, I'd take the job.",'were',['am','will be'],'If I were you가 기본 모양이에요.'],['If we had a bigger car, we ___ take everyone.','could',['can','will'],'결과 쪽은 could/would예요.']]) },
  { title: '바람과 아쉬움', words: W('wish=~라면 좋을 텐데|should have=~했어야 했다|regret=후회하다|if only=~하기만 했더라면|fluently=유창하게'), items: [
   h('cd3-1', 'I wish I could speak English fluently.', '영어를 유창하게 할 수 있으면 좋겠어요.', T('I wish I could speak English fluently.'), 'can', 'I wish I', 'could', 'speak English fluently.', ['can','will']),
   h('cd3-2', "I wish it weren't so cold today.", '오늘 이렇게 춥지 않으면 좋겠어요.', T("I wish it weren't so cold today."), "isn't", 'I wish it', "weren't", 'so cold today.', ["isn't","won't"]),
   h('cd3-3', 'I should have left earlier.', '더 일찍 출발했어야 했어요.', T('I should have left earlier.'), 'had', 'I should', 'have', 'left earlier.', ['had','has']),
   h('cd3-4', "You shouldn't have paid for me.", '저 대신 안 내셔도 됐는데요.', T("You shouldn't have paid for me."), "didn't", 'You', "shouldn't", 'have paid for me.', ["didn't","don't"]),
   h('cd3-5', 'If only I had brought an umbrella.', '우산만 챙겨 왔더라면.', T('If only I had brought an umbrella.'), 'just', 'If', 'only', 'I had brought an umbrella.', ['just','ever']),
   h('cd3-6', 'I regret not studying harder in school.', '학교 다닐 때 더 열심히 공부하지 않은 게 후회돼요.', T('I regret not studying harder in school.'), 'studied', 'I regret not', 'studying', 'harder in school.', ['study','studied']) ],
  scene: '비 오는 날 지각한 동료와 아쉬움을 이야기하는 대화예요.',
  dialog: D('동료', [[0,"You're soaking wet!",'흠뻑 젖었네요!'],[1,'If only I had brought an umbrella.','우산만 챙겨 왔더라면.'],[0,"And you're a bit late.",'그리고 조금 늦었어요.'],[1,'I know. I should have left earlier.','알아요. 더 일찍 출발했어야 했어요.'],[0,'Here, I bought you a coffee.','여기, 커피 사 왔어요.'],[1,"Thank you! You shouldn't have paid for me. I wish it weren't so cold today.",'고마워요! 안 사 주셔도 됐는데요. 오늘 이렇게 춥지 않으면 좋겠어요.']]),
  pattern: P('I wish I ___.', '~라면 좋을 텐데요', 'cd3-1', '지금 이루어지지 않는 바람은 I wish + 과거형이에요. 지난 일의 아쉬움은 should have + 과거분사예요.', [['I wish I had more free time.','자유 시간이 더 있으면 좋을 텐데요.'],['I wish I lived near the beach.','해변 가까이 살면 좋을 텐데요.'],['I wish I knew the answer.','답을 알면 좋을 텐데요.']]),
  grammar: g('I wish · should have · regret -ing', '지금에 대한 바람은 I wish + 과거형(be는 were)이에요. I wish I could ~.\n과거에 하지 않은 일에 대한 아쉬움은 should have + 과거분사, 한 일에 대한 아쉬움은 shouldn\'t have + 과거분사예요.\nregret 뒤의 동작은 -ing예요.', [['I wish I were taller.','키가 더 크면 좋을 텐데요.'],['We should have booked a table.','자리를 예약했어야 했어요.']],
   [['I wish I ___ drive.','could',['can','will'],'지금에 대한 바람은 과거형 could예요.'],['You should have ___ me.','told',['tell','telling'],'should have 뒤에는 과거분사예요.'],["I regret ___ that.",'saying',['say','said'],'regret 뒤의 동작은 -ing예요.','그 말을 한 게 후회돼요']]) },
  { title: '그랬더라면 (과거 가정)', words: W("had known=알았더라면|would have=~했을 텐데|without=~이 없었다면|might have=~했을지도 모른다|in my place=내 입장이라면"), items: [
   h('cd4-1', 'If I had known, I would have called you.', '알았더라면 전화했을 거예요.', T('If I had known, I would have called you.'), 'knew', 'If I had', 'known', ', I would have called you.', ['knew','know']),
   h('cd4-2', 'We would have missed the flight if we had left later.', '더 늦게 출발했더라면 비행기를 놓쳤을 거예요.', T('We would have missed the flight if we had left later.'), 'has', 'We would', 'have', 'missed the flight if we had left later.', ['had','has']),
   h('cd4-3', 'If you had told me earlier, I could have helped.', '더 일찍 말해 줬더라면 도와줄 수 있었을 텐데요.', T('If you had told me earlier, I could have helped.'), 'tell', 'If you had', 'told', 'me earlier, I could have helped.', ['tell','telling']),
   h('cd4-4', "I wouldn't have found the cafe without your map.", '당신 지도가 없었다면 그 카페를 못 찾았을 거예요.', T("I wouldn't have found the cafe without your map."), 'with', "I wouldn't have found the cafe", 'without', 'your map.', ['with','unless']),
   h('cd4-5', 'Things might have been different.', '상황이 달라졌을 수도 있어요.', T('Things might have been different.'), 'must', 'Things', 'might', 'have been different.', ['must','will']),
   h('cd4-6', 'What would you have done in my place?', '제 입장이었다면 어떻게 했을 거예요?', T('What would you have done in my place?'), 'side', 'What would you have done in my', 'place', '?', ['side','seat']) ],
  scene: '친구의 이사 소식을 늦게 듣고 아쉬워하는 대화예요.',
  dialog: D('친구', [[0,'I moved last weekend. It was so hard!','지난 주말에 이사했어. 정말 힘들었어!'],[1,'If I had known, I would have called you.','알았더라면 전화했을 텐데.'],[0,'I know, I should have asked.','그러게, 부탁할 걸 그랬어.'],[1,'If you had told me earlier, I could have helped.','더 일찍 말해 줬더라면 도와줄 수 있었을 텐데.'],[0,'Next time! What would you have done in my place?','다음엔 꼭! 너라면 어떻게 했을 것 같아?'],[1,'I would have hired movers. Things might have been different.','이삿짐센터를 불렀을 거야. 상황이 달라졌을 수도 있지.']]),
  pattern: P('If I had ___, I would have ___.', '~했더라면 ~했을 거예요', 'cd4-1', '이미 지난 일을 반대로 상상할 때 if + had + 과거분사, 결과는 would have + 과거분사예요.', [['If I had studied, I would have passed.','공부했더라면 합격했을 거예요.'],['If I had seen you, I would have said hello.','당신을 봤더라면 인사했을 거예요.'],['If it had been sunny, we would have gone hiking.','날이 맑았더라면 등산 갔을 거예요.']]),
  grammar: g('가정법 과거완료: If + had p.p., would have p.p.', '이미 지난 일을 반대로 상상할 때 if 쪽은 had + 과거분사, 결과 쪽은 would/could/might have + 과거분사예요.\nwithout ~(~이 없었다면)도 같은 뜻으로 써요.', [['If I had left earlier, I would have caught the train.','더 일찍 나왔더라면 기차를 탔을 거예요.'],["Without your help, I couldn't have finished.",'당신 도움이 없었다면 끝내지 못했을 거예요.']],
   [['If I had ___ about the party, I would have come.','known',['knew','know'],'if 쪽은 had + 과거분사예요.'],['If we had taken a taxi, we would have ___ on time.','arrived',['arrive','arriving'],'결과 쪽은 would have + 과거분사예요.'],['___ your advice, I would have made a mistake.','Without',['With','Unless'],'"~이 없었다면"은 without이에요.']]) } ],
  play: { title: '상황극: 여행 계획 다시 짜기', who: '친구', lines: [
   { t:'The ferry might be cancelled tomorrow because of the wind.', k:'바람 때문에 내일 배가 취소될 수도 있대.', o:[["If it's cancelled, we'll go to the museum instead.",1],['I regret not studying harder.',0,'배가 취소될 경우의 계획을 말할 차례예요.']] },
   { t:'Good idea. I wish we had more days here.', k:'좋은 생각이야. 여기서 며칠 더 있으면 좋을 텐데.', o:[['Me too. If I had more time, I would stay a week.',1],['The package will be delivered tomorrow.',0,'더 머물고 싶다는 말에 답할 차례예요.']] },
   { t:'We should have booked the hotel earlier. It was so expensive.', k:'호텔을 더 일찍 예약했어야 했어. 너무 비쌌어.', o:[['If we had booked in May, it would have been cheaper.',1],["I'll call you back in ten minutes.",0,'지난 일을 반대로 상상해 말할 차례예요.']] },
   { t:'Next time, let\'s plan earlier.', k:'다음엔 일찍 계획하자.', o:[["Sure, as long as you remind me!",1],['If you heat ice, it melts.',0,'다음 계획에 대한 대답이에요.']] } ] },
  story: { title: '놓친 배', lines: [[N,'Minji and Alex planned to visit Udo island on Sunday.','민지와 알렉스는 일요일에 우도에 가기로 했어요.'],[N,'They overslept and arrived at the port ten minutes late.','둘은 늦잠을 자서 항구에 10분 늦게 도착했어요.'],['알렉스','If we had left earlier, we would have caught the ferry.','더 일찍 나왔더라면 배를 탔을 텐데.'],['민지','I wish the next ferry weren\'t two hours later.','다음 배가 두 시간 뒤가 아니면 좋을 텐데.'],[N,'While they were waiting, they found a small cafe near the port.','기다리는 동안 둘은 항구 근처 작은 카페를 발견했어요.'],['민지','If we hadn\'t missed the ferry, we wouldn\'t have found this place!','배를 놓치지 않았더라면 여기를 못 찾았을 거야!']],
   qs: [{ q: '둘은 왜 배를 놓쳤나요?', a: '늦잠을 자서', o: ['길을 잃어서','배가 취소돼서'] }, { q: '다음 배는 언제였나요?', a: '두 시간 뒤', o: ['30분 뒤','다음 날'] }, { q: '배를 놓친 덕분에 무엇을 찾았나요?', a: '항구 근처 작은 카페', o: ['새 호텔','숨은 해변'] }] } },
 { no: 15, title: '전하는 말과 수동태', sub: '들은 말 전하기, 수동태, 안내문, 맡겨서 하기', stamp: '전달', level: 'B1', lessons: [
  { title: '들은 말 전하기', words: W('said=말했다|told=~에게 말했다|asked if=~인지 물었다|would=~할 거라고|not to=~하지 말라고'), items: [
   h('rp1-1', 'She said that she was tired.', '그녀가 피곤하다고 했어요.', T('She said that she was tired.'), 'is', 'She said that she', 'was', 'tired.', ['is','will be']),
   h('rp1-2', 'He told me he would be late.', '그가 늦을 거라고 저에게 말했어요.', T('He told me he would be late.'), 'said', 'He', 'told', 'me he would be late.', ['said','spoke']),
   h('rp1-3', 'The manager asked if I could work on Saturday.', '팀장님이 토요일에 일할 수 있는지 물었어요.', T('The manager asked if I could work on Saturday.'), 'that', 'The manager asked', 'if', 'I could work on Saturday.', ['that','what']),
   h('rp1-4', 'They said the store had closed.', '가게가 문을 닫았다고 하더라고요.', T('They said the store had closed.'), 'has', 'They said the store', 'had', 'closed.', ['has','have']),
   h('rp1-5', 'She asked me where I lived.', '그녀가 저에게 어디 사는지 물었어요.', T('She asked me where I lived.'), 'live', 'She asked me where I', 'lived', '.', ['live','living']),
   h('rp1-6', 'He told us not to worry.', '그가 우리에게 걱정하지 말라고 했어요.', T('He told us not to worry.'), "don't", 'He told us', 'not', 'to worry.', ["don't",'no']) ],
  scene: '회의에 빠진 동료에게 들은 말을 전해 주는 대화예요.',
  dialog: D('동료', [[0,'I missed the meeting. What did the manager say?','회의에 못 갔어요. 팀장님이 뭐라고 했어요?'],[1,'The manager asked if I could work on Saturday.','팀장님이 제가 토요일에 일할 수 있는지 물었어요.'],[0,'And Jisu?','지수 씨는요?'],[1,'She said that she was tired. She told me she would leave early.','피곤하다고 했어요. 일찍 갈 거라고 저한테 말했어요.'],[0,'Is the project okay?','프로젝트는 괜찮아요?'],[1,'He told us not to worry.','걱정하지 말라고 했어요.']]),
  pattern: P('She said that ___.', '그녀가 ~라고 했어요', 'rp1-1', '들은 말을 전할 때는 시제를 한 칸 과거로 옮겨요. "I am tired." → She said she was tired.', [['She said that she was busy.','그녀가 바쁘다고 했어요.'],['She said that she had a cold.','그녀가 감기에 걸렸다고 했어요.'],['She said that the train was late.','그녀가 기차가 늦는다고 했어요.']]),
  grammar: g('간접화법: said · told · asked if', '들은 말을 전할 때는 시제를 한 칸 과거로 옮겨요. is → was, will → would, did → had done.\nsay 뒤에는 바로 that, tell 뒤에는 사람이 와요. He told me ~.\n질문은 asked if ~, 의문사 질문은 asked where/what + 주어 + 동사예요. 명령은 told + 사람 + (not) to ~예요.', [['He said he was hungry.','그가 배고프다고 했어요.'],['She asked me what I wanted.','그녀가 저에게 뭘 원하는지 물었어요.']],
   [['He ___ me that he was busy.','told',['said','spoke'],'뒤에 사람(me)이 오면 told예요.'],['She said she ___ come tomorrow.','would',['will','can'],'will은 전할 때 would로 바뀌어요.'],['The doctor told me ___ smoke.','not to',["don't",'no'],'"~하지 말라고"는 told + 사람 + not to예요.']]) },
  { title: '수동태 기본', words: W('built=지어진|spoken=말해지는|stolen=도둑맞은|cancelled=취소된|delivered=배달된'), items: [
   h('rp2-1', 'This bridge was built in 1990.', '이 다리는 1990년에 지어졌어요.', T('This bridge was built in 1990.'), 'build', 'This bridge was', 'built', 'in 1990.', ['build','building']),
   h('rp2-2', 'English is spoken in many countries.', '영어는 많은 나라에서 쓰여요.', T('English is spoken in many countries.'), 'spoke', 'English is', 'spoken', 'in many countries.', ['speaking','spoke']),
   h('rp2-3', 'My bag was stolen at the station.', '역에서 가방을 도둑맞았어요.', T('My bag was stolen at the station.'), 'stole', 'My bag was', 'stolen', 'at the station.', ['stole','steal']),
   h('rp2-4', 'The meeting has been cancelled.', '회의가 취소됐어요.', T('The meeting has been cancelled.'), 'being', 'The meeting has', 'been', 'cancelled.', ['be','being']),
   h('rp2-5', 'The package will be delivered tomorrow.', '소포는 내일 배달될 거예요.', T('The package will be delivered tomorrow.'), 'been', 'The package will', 'be', 'delivered tomorrow.', ['been','is']),
   h('rp2-6', 'Breakfast is served from seven to ten.', '아침 식사는 7시부터 10시까지 제공돼요.', T('Breakfast is served from seven to ten.'), 'serve', 'Breakfast is', 'served', 'from seven to ten.', ['serving','serve']) ],
  scene: '여행 중 가방을 잃어버리고 경찰서에서 이야기하는 대화예요.',
  dialog: D('경찰', [[0,'How can I help you?','무엇을 도와드릴까요?'],[1,'My bag was stolen at the station.','역에서 가방을 도둑맞았어요.'],[0,"I'm sorry. What was in it?",'저런. 안에 뭐가 있었나요?'],[1,'My wallet and my passport. And my flight has been cancelled, too!','지갑이랑 여권이요. 게다가 비행기도 취소됐어요!'],[0,"Don't worry. If we find it, it will be delivered to your hotel.",'걱정 마세요. 찾으면 호텔로 보내 드릴게요.'],[1,'Thank you so much.','정말 감사합니다.']]),
  pattern: P('___ was built in ___.', '~는 ~에 지어졌어요', 'rp2-1', '누가 했는지보다 무엇이 되었는지가 중요할 때 be + 과거분사(수동태)를 써요.', [['This temple was built in 1650.','이 절은 1650년에 지어졌어요.'],['The museum was built in 2005.','그 박물관은 2005년에 지어졌어요.'],['Our office was built in the 1980s.','우리 사무실은 1980년대에 지어졌어요.']]),
  grammar: g('수동태 be + 과거분사', '"~되다, ~받다"는 be + 과거분사예요. 시제는 be로 나타내요. is built(현재), was built(과거), will be built(미래), has been built(완료).\n불규칙 동사의 과거분사는 따로 외워요. speak - spoke - spoken, steal - stole - stolen.', [['The room is cleaned every day.','방은 매일 청소돼요.'],['The concert has been postponed.','콘서트가 연기됐어요.']],
   [['This book was ___ in 1950.','written',['wrote','write'],'수동태는 be + 과거분사예요.'],['The results will ___ announced next week.','be',['been','is'],'미래 수동태는 will be + 과거분사예요.'],['My order has ___ shipped.','been',['be','being'],'완료 수동태는 has been + 과거분사예요.']]) },
  { title: '안내문과 뉴스 이해하기', words: W('allowed=허용된|due to=~ 때문에|being repaired=수리 중인|by=~에 의해|It is said=~라고들 한다'), items: [
   h('rp3-1', 'Photos are not allowed inside the museum.', '박물관 안에서는 사진 촬영이 안 돼요.', T('Photos are not allowed inside the museum.'), 'allow', 'Photos are not', 'allowed', 'inside the museum.', ['allow','allowing']),
   h('rp3-2', 'The flight has been delayed due to bad weather.', '악천후로 비행편이 지연됐어요.', T('The flight has been delayed due to bad weather.'), 'because', 'The flight has been delayed', 'due', 'to bad weather.', ['because','since']),
   h('rp3-3', 'The road is being repaired this week.', '이번 주에 도로가 수리 중이에요.', T('The road is being repaired this week.'), 'been', 'The road is', 'being', 'repaired this week.', ['been','be']),
   h('rp3-4', 'This song was written by a famous singer.', '이 노래는 유명한 가수가 썼어요.', T('This song was written by a famous singer.'), 'from', 'This song was written', 'by', 'a famous singer.', ['from','with']),
   h('rp3-5', 'Passengers are asked to keep their seatbelts on.', '승객 여러분은 안전벨트를 계속 매 주시기 바랍니다.', T('Passengers are asked to keep their seatbelts on.'), 'ask', 'Passengers are', 'asked', 'to keep their seatbelts on.', ['asking','ask']),
   h('rp3-6', 'It is said that Jeju has the best tangerines.', '제주 귤이 최고라고들 해요.', T('It is said that Jeju has the best tangerines.'), 'say', 'It is', 'said', 'that Jeju has the best tangerines.', ['say','saying']) ],
  scene: '공항에서 안내 방송과 안내문을 함께 읽는 대화예요.',
  dialog: D('친구', [[0,'Did you hear the announcement?','안내 방송 들었어?'],[1,'Yes. The flight has been delayed due to bad weather.','응. 악천후로 비행편이 지연됐대.'],[0,"Let's look around the shops then.",'그럼 가게들 구경하자.'],[1,'Okay. It is said that Jeju has the best tangerines. Let\'s buy some.','좋아. 제주 귤이 최고라고들 하잖아. 좀 사자.'],[0,'Look, that sign says photos are not allowed in the duty-free area.','봐, 저 안내문에 면세 구역에서는 사진 촬영 금지래.'],[1,'Good to know.','알아 둬야겠다.']]),
  pattern: P('___ are not allowed ___.', '~는 ~에서 안 돼요', 'rp3-1', '안내문과 방송은 수동태를 많이 써요. are not allowed(금지), are asked to(~해 주세요)를 알아 두면 잘 들려요.', [['Pets are not allowed in the restaurant.','식당에 반려동물은 들어올 수 없어요.'],['Drinks are not allowed in the library.','도서관에서는 음료를 마실 수 없어요.'],['Phones are not allowed during the exam.','시험 중에는 휴대폰을 쓸 수 없어요.']]),
  grammar: g('진행 수동태 · by · It is said that', '"~되는 중"은 be being + 과거분사예요. is being repaired.\n누가 했는지 밝힐 때는 by + 사람이에요. written by a singer.\n"~라고들 한다"는 It is said that ~이에요. due to는 "~ 때문에"로, 뒤에 명사가 와요.', [['The bridge is being painted.','다리를 칠하는 중이에요.'],['The class was cancelled due to snow.','눈 때문에 수업이 취소됐어요.']],
   [['The house is ___ cleaned right now.','being',['been','be'],'"지금 ~되는 중"은 is being + 과거분사예요.'],['This picture was painted ___ my grandfather.','by',['from','with'],'누가 했는지는 by예요.'],['The game was cancelled ___ to the rain.','due',['because','since'],'뒤에 명사가 오는 "~ 때문에"는 due to예요.']]) },
  { title: '맡겨서 하기 (have something done)', words: W('had ~ cut=~을 잘랐다(맡겨서)|get ~ repaired=~을 수리 맡기다|painted=칠해진|translated=번역된|checked=검사받은'), items: [
   h('rp4-1', 'I had my hair cut yesterday.', '어제 미용실에서 머리를 잘랐어요.', T('I had my hair cut yesterday.'), 'cutting', 'I had my hair', 'cut', 'yesterday.', ['cutting','to cut']),
   h('rp4-2', 'I need to get my car repaired.', '차를 수리 맡겨야 해요.', T('I need to get my car repaired.'), 'repair', 'I need to get my car', 'repaired', '.', ['repair','repairing']),
   h('rp4-3', "We're having our kitchen painted next week.", '다음 주에 부엌 페인트칠을 맡겼어요.', T("We're having our kitchen painted next week."), 'paint', "We're having our kitchen", 'painted', 'next week.', ['paint','painting']),
   h('rp4-4', 'Where can I get this document translated?', '이 서류는 어디서 번역을 맡길 수 있어요?', T('Where can I get this document translated?'), 'translate', 'Where can I get this document', 'translated', '?', ['translate','translating']),
   h('rp4-5', 'She got her phone fixed for free.', '그녀는 휴대폰을 무료로 고쳤어요.', T('She got her phone fixed for free.'), 'fix', 'She got her phone', 'fixed', 'for free.', ['fix','fixing']),
   h('rp4-6', 'You should have your eyes checked.', '눈 검사를 받아 보는 게 좋겠어요.', T('You should have your eyes checked.'), 'check', 'You should have your eyes', 'checked', '.', ['check','checking']) ],
  scene: '동료와 주말에 맡길 일들을 이야기하는 대화예요.',
  dialog: D('동료', [[0,'Your hair looks great!','머리 멋있네요!'],[1,'Thanks. I had my hair cut yesterday.','고마워요. 어제 미용실에서 잘랐어요.'],[0,'Any plans this weekend?','주말에 계획 있어요?'],[1,'I need to get my car repaired. And we\'re having our kitchen painted next week.','차를 수리 맡겨야 해요. 다음 주엔 부엌 페인트칠도 맡겼고요.'],[0,'Busy! By the way, you look tired. Your eyes are red.','바쁘네요! 그런데 피곤해 보여요. 눈이 빨개요.'],[1,'I know. Maybe I should have my eyes checked.','그러게요. 눈 검사를 받아 봐야겠어요.']]),
  pattern: P('I need to get my ___ ___.', '~을 ~ 맡겨야 해요', 'rp4-2', '내가 직접 하지 않고 다른 사람에게 맡겨서 할 때 have/get + 물건 + 과거분사예요.', [['I need to get my phone fixed.','휴대폰을 고치러 맡겨야 해요.'],['I need to get my suit cleaned.','정장을 세탁 맡겨야 해요.'],['I need to get my passport renewed.','여권을 갱신해야 해요.']]),
  grammar: g('have / get + 물건 + 과거분사', '다른 사람에게 맡겨서 하는 일은 have 또는 get + 물건 + 과거분사예요.\nI cut my hair.는 내가 직접 잘랐다는 뜻, I had my hair cut.은 미용실에서 잘랐다는 뜻이에요.', [['I had my car washed.','세차를 맡겼어요.'],['She got her nails done.','그녀는 네일을 받았어요.']],
   [['I had my watch ___.','repaired',['repair','repairing'],'have + 물건 + 과거분사예요.'],["We're getting the roof ___ next month.",'fixed',['fix','to fix'],'get + 물건 + 과거분사예요.'],['You should ___ your teeth checked.','have',['make','take'],'"~을 받다"는 have + 물건 + 과거분사예요.']]) } ],
  play: { title: '상황극: 휴대폰 수리 맡기기', who: '직원', lines: [
   { t:'Hello, what can I do for you?', k:'안녕하세요, 무엇을 도와드릴까요?', o:[['I need to get my phone repaired. The screen is broken.',1],['This bridge was built in 1990.',0,'수리를 맡기러 온 장면이에요.']] },
   { t:'When did it happen?', k:'언제 그랬나요?', o:[['It was dropped yesterday. My friend said it couldn\'t be fixed.',1],["I'll cancel the picnic.",0,'언제 그랬는지 물었어요.']] },
   { t:"Don't worry. It can be fixed in about an hour.", k:'걱정 마세요. 한 시간쯤이면 고칠 수 있어요.', o:[["Great. If I had known, I would have come earlier.",1],['Photos are not allowed.',0,'고칠 수 있다는 말에 답할 차례예요.']] },
   { t:'Your phone will be ready at three.', k:'휴대폰은 3시에 준비될 거예요.', o:[["Thank you. I'll be back at three.",1],['She asked me where I lived.',0,'다시 오겠다고 말할 차례예요.']] } ] },
  story: { title: '뉴스 한 토막', lines: [[N,'Here is the evening news from Jeju.','제주 저녁 뉴스입니다.'],[N,'Several flights were cancelled today due to strong winds.','오늘 강풍으로 여러 항공편이 결항됐습니다.'],[N,'Passengers were asked to check the airline website.','승객들은 항공사 홈페이지를 확인해 달라는 안내를 받았습니다.'],[N,'A spokesperson said that most flights would resume tomorrow morning.','대변인은 대부분의 항공편이 내일 아침 다시 운항될 거라고 말했습니다.'],[N,'Meanwhile, the coastal road is being repaired after last week\'s storm.','한편 지난주 폭풍으로 해안 도로는 수리 중입니다.'],[N,'It is expected to reopen on Friday.','도로는 금요일에 다시 열릴 예정입니다.']],
   qs: [{ q: '항공편이 결항된 이유는?', a: '강풍', o: ['폭설','안개'] }, { q: '대부분의 항공편은 언제 다시 운항하나요?', a: '내일 아침', o: ['오늘 밤','금요일'] }, { q: '해안 도로는 언제 다시 열릴 예정인가요?', a: '금요일', o: ['내일 아침','다음 주'] }] } } ];
 units.forEach(u => { u.group = '3단계'; C.units.push(u); });
})();
