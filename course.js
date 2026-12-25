// 바당톡 · 여행 영어 코스 데이터
// 문장: t 영어, k 뜻, tiles 단어 배열 정답 순서, x 배열 함정 단어, b 빈칸 문제, alt 듣기 함정 문장
window.COURSE = {
 id: 'badangtalk', name: '바당톡', version: '웹 시험판 0.1', langName: '영어', tts: 'en-US', join: ' ', cls: '', furigana: false,
 itemWord: '문장', sample: 'Could I get a window seat?',
 theme: { stamp: '#12355b' },
 logo: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="2" y="4" width="26" height="20" rx="8" fill="#12355b"/><path d="M8 28l3-5h-3z" fill="#12355b"/><path d="M6 16c2.5-3 5-3 7.5 0s5 3 7.5 0 4-2 5 0" fill="none" stroke="#7fc6ee" stroke-width="2.4" stroke-linecap="round"/><circle cx="25" cy="8" r="4" fill="#f28c28"/></svg>',
 footNote: '1코스 공항에서부터 열려 있어요. 다음 코스는 업데이트로 이어져요.',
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
  { no: 2, title: '숙소에서', sub: '체크인, 부탁하기', stamp: '숙소' },
  { no: 3, title: '식당에서', sub: '주문하고 계산하기', stamp: '식당' },
  { no: 4, title: '길 찾기', sub: '묻고 따라가기', stamp: '길' },
  { no: 5, title: '쇼핑', sub: '고르고 사기', stamp: '쇼핑' } ]
};
