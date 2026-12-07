/* 영어 개념서 문법 2부 문장편 1장 문장의 기본 구조 — 『시작해! 수능영어 처음부터 ①』의 단원 순서와 구성
   (단원 이름 = 문장 모양과 그 뜻 → 1. Intro 점 목록, 덩어리 만들기 그림, 대표 동사 표 → 2. 예문 → 도전 문장)을 따랐다.
   예문은 새로 썼고, 도전 문장(ch2)은 실제 수능·모평 문장이다 (출처 src).
   문장 표시: {S 주어} {V 동사} {O 목적어} {C 보어} {I 받는 대상} {OC 목적격 보어} {M 수식어} {A 표시 없음}, [ ]는 앞말을 꾸미는 말,
   !를 붙인 덩어리를 "무슨 역할?"로 묻는다. q가 있으면 그 질문을 대신 묻는다. dia: 덩어리 만들기 그림 (~~지움~~, ((자리)), __합친 덩어리__) */
window.EBOOK = window.EBOOK || { gram: [], voc: [] };
window.EBOOK.gram.push(
{ id: 's1', part: 2, ch: 1, no: 1, t: 'S V', st: 'S(주어)는 V(동사)하다',
  body: [
    { li: ['주어와 동사만으로 뜻이 끝나는 문장. 동사 뒤에 "~을/를"에 해당하는 말이 필요 없다.', '그래서 동사 뒤에 오는 말은 대부분 언제, 어디서, 어떻게를 덧붙이는 **수식어**다. 명사처럼 생겨도(thousands of miles, last year) 수식어일 수 있다.', '**There + V + S**는 "S가 있다". There는 자리만 채우는 말이고 진짜 주어는 동사 **뒤**에 있다. 그래서 동사는 뒤의 주어에 수를 맞춘다.'] },
    { tb: { h: ['S V로 잘 쓰는 동사', '뜻'], r: [['happen, occur', '일어나다'], ['exist', '존재하다'], ['appear / disappear', '나타나다 / 사라지다'], ['emerge, arise', '생겨나다'], ['matter, count', '중요하다'], ['work', '일하다, 효과가 있다'], ['rise / fall', '오르다 / 떨어지다'], ['last', '계속되다'], ['vary', '서로 다르다, 달라지다']] } },
    { e: [['Accidents **happen**.', '사고는 일어나기 마련이다.'], ['This medicine **works** fast.', '이 약은 빨리 듣는다. (work = 효과가 있다)']] },
    { chk: { q: '빈칸에 알맞은 것은?', s: 'There ___ many reasons for his success.', o: ['are', 'is', 'be'], a: 0, why: 'There 뒤의 진짜 주어 many reasons(복수) → **are**' } }
  ],
  ex: [
    { s: '{S The story} {V starts} {M! here}.', k: '이야기는 여기서 시작한다.' },
    { s: '{S Prices} {V rose} {M! sharply} {M last year}.', k: '작년에 가격이 급격히 올랐다.' },
    { s: '{S Some birds} {V travel} {M! thousands of miles} {M every year}.', k: '어떤 새들은 해마다 수천 마일을 이동한다.', n: 'thousands of miles는 명사처럼 보이지만 "얼마나 멀리"를 말하는 수식어. travel은 여기서 목적어가 필요 없다.' },
    { s: '{A There} {V is} {S! a small café} {M near the station}.', k: '역 근처에 작은 카페가 있다.' },
    { s: '{S Your opinion} {V matters} {M! to me}.', k: '네 의견은 나에게 중요하다.' },
    { s: '{M Once upon a time}, {A there} {V lived} {S! a king} {M in a small country}.', k: '옛날 옛적에 작은 나라에 한 왕이 살았다.' }
  ],
  ch2: [
    { s: '{S The evolutionary process} {V works} {M! on the genetic variation [that is available]}.', k: '진화 과정은 이용할 수 있는 유전적 변이에 작용한다.', src: '2024학년도 6월 모평 40번' },
    { s: 'But {M sometimes} {S frustration} {V occurs} {M! within the boundaries [of such ritualistic events]}.', k: '하지만 때때로 그런 의례적인 행사의 테두리 안에서 좌절이 일어난다.', src: '2026학년도 수능 40번' }
  ] },

{ id: 's2', part: 2, ch: 1, no: 2, t: 'S V C', st: 'S(주어)는 C(보어)이다 / C하게 V하다',
  body: [
    { li: ['보어 C는 주어가 **무엇인지, 어떤 상태인지** 채운다. 그래서 **S = C** 관계가 된다.', 'C 자리에는 명사나 **형용사**가 온다. 우리말로 "~하게"라고 옮겨져도 영어에서는 부사가 아니라 형용사다 (sounds good, ○ / sounds well, ×).'] },
    { tb: { h: ['갈래', '동사', '뜻'], r: [['상태', 'be, remain, stay, keep', 'C이다, C인 채로 있다'], ['변화', 'become, get, grow, turn, go', 'C가 되다'], ['감각', 'look, sound, smell, taste, feel', 'C하게 보이다, 들리다, 냄새 나다, 맛이 나다, 느껴지다'], ['판단', 'seem, appear', 'C인 것 같다']] } },
    { dia: [['The water is cold.', 'S = C'], ['The water felt __cold__.', 'felt 자리에 is를 넣어도 말이 된다 → 보어']] },
    { chk: { q: '빈칸에 알맞은 것은?', s: 'The leaves turned ___ in autumn.', o: ['red', 'redly', 'redness'], a: 0, why: 'turn + C: 잎이 빨개졌다. 잎 = 빨강 → 형용사 **red**' } }
  ],
  ex: [
    { h: '1) 주어의 상태' },
    { s: '{S Life} {V is} {C! a long journey}.', k: '인생은 긴 여정이다.' },
    { s: '{S The choices} {V are} {C! endless}.', k: '선택지는 끝이 없다.' },
    { s: '{S Everyone} {V remains} {C! unique} {M in their own way}.', k: '모든 사람은 저마다의 방식으로 특별한 존재로 남는다.' },
    { h: '2) 주어에 대한 감각적 판단' },
    { s: '{S His voice} {V seemed} {C! impatient}.', k: '그의 목소리는 초조해 보였다.' },
    { s: '{S The metal} {V felt} {C! smooth and cold}.', k: '그 금속은 매끈하고 차갑게 느껴졌다.' },
    { s: '{S The plan} {V sounded} {C! strange} {M to me}.', k: '그 계획은 내게 이상하게 들렸다.' }
  ],
  ch2: [
    { s: '{M In the mid-1950s}, however, {S a number of faults [in this view of history]} {V became} {C! apparent}.', k: '그러나 1950년대 중반에 이 역사관의 여러 결함이 분명해졌다.', src: '2020학년도 수능 34번' },
    { s: '{S Pinpointing what individual words or phrases may mean} {V becomes} {C! less important} {M than pursuing the development of the story}.', k: '개별 단어나 구절이 무슨 뜻일지 정확히 짚어 내는 것은 이야기의 전개를 따라가는 것보다 덜 중요해진다.', src: '2025학년도 수능 31번', n: '주어가 길다. Pinpointing부터 mean까지가 한 덩어리 주어이고 진짜 동사는 becomes.' }
  ] },

{ id: 's3', part: 2, ch: 1, no: 3, t: 'S V O', st: 'S(주어)는 O(목적어)를 V(동사)하다',
  body: [
    { li: ['목적어 O는 동작을 **받는 대상**, 우리말 "~을/를"이다.', 'S V O의 동사는 목적어를 **바로** 받는다. 우리말로 "~에, ~와, ~에 대해"로 옮겨져도 영어에서는 전치사 없이 목적어를 받는 동사가 있다.', '목적어 자리에는 명사뿐 아니라 **명사 덩어리**(to V, V-ing, that 절)도 온다. 이것은 5단원부터 차례로 배운다.'] },
    { tb: { h: ['전치사 없이 목적어를 받는 동사', '뜻'], r: [['discuss O', 'O에 대해 논의하다 (discuss about ×)'], ['enter O', 'O에 들어가다'], ['reach O', 'O에 이르다'], ['approach O', 'O에 다가가다'], ['attend O', 'O에 참석하다'], ['marry O', 'O와 결혼하다'], ['resemble O', 'O와 닮다']] } },
    { chk: { q: '어법상 맞는 것은?', o: ['We discussed the plan.', 'We discussed about the plan.', 'We discussed on the plan.'], a: 0, why: 'discuss는 목적어를 바로 받는다: discuss **the plan**' } }
  ],
  ex: [
    { s: '{S Gaudí} {V completed} {O! Park Güell} {M in 1914}.', k: '가우디는 1914년에 구엘 공원을 완성했다.' },
    { s: '{S The king} {V disguised} {O! himself} {M as a simple farmer}.', k: '왕은 평범한 농부로 변장했다.' },
    { s: '{S The climbers} {V reached} {O! the top} {M before noon}.', k: '등반가들은 정오 전에 정상에 도착했다.' },
    { s: '{S We} {V discussed} {O! the problem} {M for hours}.', k: '우리는 몇 시간 동안 그 문제를 논의했다.' },
    { s: '{S Successful play} {M sometimes} {V requires} {O! a degree of selfishness}.', k: '성공적인 경기는 때로 어느 정도의 이기심을 필요로 한다.' },
    { s: '{S The competition} {V attracted} {O! 25 teams} {M from around the world}.', k: '그 대회는 전 세계에서 25개 팀을 끌어모았다.' }
  ],
  ch2: [
    { s: '{S Historians} {V use} {O! evidence} {M in order to understand what happened and why it happened}.', k: '역사가들은 무슨 일이 일어났고 그것이 왜 일어났는지 이해하기 위해 증거를 사용한다.', src: '2026학년도 9월 모평 34번' },
    { s: '{S Many negotiators} {V assume} {O! that all negotiations involve a fixed pie}.', k: '많은 협상가는 모든 협상에 크기가 정해진 파이가 걸려 있다고 가정한다.', src: '2024학년도 6월 모평 41번', n: '목적어가 that 덩어리(절)다. 11단원에서 자세히 본다.' }
  ] },

{ id: 's4', part: 2, ch: 1, no: 4, t: 'S V 받는 대상 O', st: 'S(주어)는 받는 대상에게 O(목적어)를 V(동사)해 주다',
  body: [
    { li: ['give 같은 동사는 목적어를 **두 개** 받는다. 앞은 **받는 대상**(~에게), 뒤는 **주는 것**(~을).', '순서를 바꾸면 받는 대상 앞에 전치사가 붙는다: S V O **to / for** 받는 대상.', 'to: 상대가 있어야 되는 동작 (give, send, show, tell, teach, lend) / for: 상대 없이도 되는 동작 (buy, make, cook, find)'] },
    { dia: [['My uncle gave me a watch.', 'S V 받는 대상 O'], ['My uncle gave a watch __to me__.', 'S V O to 받는 대상']] },
    { tb: { h: ['동사', '뜻'], r: [['give', '받는 대상에게 O를 주다'], ['tell', '받는 대상에게 O를 말해 주다'], ['show', '받는 대상에게 O를 보여 주다'], ['send', '받는 대상에게 O를 보내다'], ['teach', '받는 대상에게 O를 가르치다'], ['offer', '받는 대상에게 O를 제공하다'], ['bring', '받는 대상에게 O를 가져다주다'], ['buy, make', '받는 대상에게 O를 사 주다, 만들어 주다']] } }
  ],
  ex: [
    { s: '{S My uncle} {V gave} {I! me} {O a short explanation [of the machine]}.', k: '삼촌은 내게 그 기계에 대해 짧게 설명해 주었다.' },
    { s: '{S The guide} {V showed} {I us} {O! a map [of the old city]}.', k: '가이드는 우리에게 옛 도시의 지도를 보여 주었다.' },
    { s: '{S She} {V told} {I! the children} {O a funny story}.', k: '그녀는 아이들에게 재미있는 이야기를 해 주었다.' },
    { s: '{S Group work} {V will teach} {I you} {O! time management}.', k: '모둠 활동은 여러분에게 시간 관리를 가르쳐 줄 것이다.' },
    { s: '{S Dad} {V bought} {I! me} {O a new bike} {M for my birthday}.', k: '아빠는 내 생일에 새 자전거를 사 주셨다.' }
  ],
  ch2: [
    { s: '{M When they got home}, {S Mike} {V told} {I his mom} {O all about his favorite plays} and {V showed} {I! her} {O the ball [he caught]}.', k: '집에 오자 Mike는 엄마에게 가장 좋았던 경기 장면들을 모두 이야기하고, 자기가 잡은 공을 보여 드렸다.', src: '2026학년도 9월 모평 41번' },
    { s: '{S This} {V gives} {I! you} {O a much better map [of the future] [on which to base your decisions about which path to choose]}.', k: '이것은 어느 길을 고를지 결정할 때 바탕으로 삼을 수 있는, 훨씬 더 나은 미래 지도를 여러분에게 준다.', src: '2023학년도 수능 20번' }
  ] },

{ id: 's5', part: 2, ch: 1, no: 5, t: 'S V ToV', st: 'S(주어)는 ToV하는 것을 V(동사)하다',
  body: [
    { li: ['문장의 동사를 **to + 동사원형**으로 바꾸면 "~하는 것"이라는 **ToV 덩어리 명사**가 된다. 이 덩어리는 동사의 목적어 자리에 들어간다.', 'S V ToV에서 S는 V와 ToV **둘 다의 주인**이다. (I decided to join: 결정한 것도, 가입하는 것도 나)'] },
    { dia: [['I join the club.', '문장'], ['~~I~~ to join the club', 'ToV 덩어리 명사 (주어는 지움)'], ['I decided ((it)).', '그것을 결정했다'], ['I decided __to join the club__.', '덩어리를 자리에 넣음']] },
    { tb: { h: ['동사 + ToV', '뜻', '동사 + ToV', '뜻'], r: [['want ToV', 'ToV하기를 원하다', 'agree ToV', 'ToV하기로 동의하다'], ['try ToV', 'ToV하려고 애쓰다', 'choose ToV', 'ToV하기로 선택하다'], ['decide ToV', 'ToV하기로 결정하다', 'promise ToV', 'ToV하기로 약속하다'], ['tend ToV', 'ToV하는 경향이 있다', 'expect ToV', 'ToV할 것으로 예상하다'], ['need ToV', 'ToV할 필요가 있다', 'refuse ToV', 'ToV하기를 거부하다'], ['plan ToV', 'ToV할 계획이다', 'fail ToV', 'ToV하지 못하다'], ['hope ToV', 'ToV하기를 바라다', 'manage ToV', '용케 ToV해 내다']] } },
    { p: '**ToV는 앞으로 할 일(아직 안 한 일)**을 가리키는 느낌이 있다. 그래서 remember, forget 뒤에서 ToV와 V-ing(22단원)의 뜻이 갈린다.' },
    { e: [['I remembered **to lock** the door.', '나는 문을 잠가야 한다는 것을 기억했다. (잠글 일)'], ['I remember **locking** the door.', '나는 문을 잠갔던 것을 기억한다. (이미 한 일)']] }
  ],
  ex: [
    { s: '{S She} {M quietly} {V refused} {O! to give up her seat}.', k: '그녀는 조용히 자리를 내주기를 거부했다.' },
    { s: '{S He} {V decided} {O! to head to Prague}.', k: '그는 프라하로 향하기로 결정했다.' },
    { s: '{S People} {V tend} {O! to trust familiar faces}.', k: '사람들은 익숙한 얼굴을 믿는 경향이 있다.' },
    { s: '{S Many students} {V hope} {O! to study abroad}.', k: '많은 학생이 유학하기를 바란다.' },
    { s: '{S I} {V forgot} {O! to send the email}.', k: '나는 이메일 보내는 것을 잊었다. (그래서 안 보냈다)' }
  ],
  ch2: [
    { s: 'So, {S he} {V decided} {O! to sign up for a dog training course}.', k: '그래서 그는 개 훈련 과정에 등록하기로 했다.', src: '2027학년도 9월 모평 45번' },
    { s: '{M Typically}, {S people} {V want} {O! to search using words} (rather than, say, example sketches).', k: '대체로 사람들은 (이를테면 예시 스케치보다는) 단어를 써서 검색하고 싶어 한다.', src: '2024학년도 9월 모평 32번' }
  ] },

{ id: 's6', part: 2, ch: 1, no: 6, t: 'S V O ToV', st: 'S(주어)는 O가 ToV하는 것을 V(동사)하다',
  body: [
    { li: ['5단원과 달리 ToV의 주인이 **O**다. (I want **you** to win: 이기는 것은 you)', '해석은 "O가 ToV하도록 V하다". ToV는 O가 할 일을 말하는 **목적격 보어**다.'] },
    { dia: [['Students think for themselves.', '문장'], ['students to think for themselves', 'ToV 덩어리 (주어를 남김)'], ['The teacher encourages ((it)).', '선생님은 그것을 격려한다'], ['The teacher encourages __students to think for themselves__.', '학생들이 스스로 생각하도록 격려한다']] },
    { tb: { h: ['동사 + O + ToV', '뜻'], r: [['allow / permit O ToV', 'O가 ToV하도록 허락하다, ToV할 수 있게 하다'], ['enable O ToV', 'O가 ToV할 수 있게 하다'], ['encourage O ToV', 'O가 ToV하도록 격려하다'], ['cause / lead O ToV', 'O가 ToV하게 만들다, 이끌다'], ['force O ToV', 'O가 억지로 ToV하게 하다'], ['ask O ToV', 'O에게 ToV해 달라고 부탁하다'], ['tell / order O ToV', 'O에게 ToV하라고 말하다, 명령하다'], ['want / expect O ToV', 'O가 ToV하기를 원하다, 기대하다'], ['require O ToV', 'O가 ToV하도록 요구하다'], ['advise O ToV', 'O에게 ToV하라고 충고하다']] } },
    { chk: { q: '"그는 내게 창문을 열어 달라고 부탁했다"를 바르게 옮긴 것은?', o: ['He asked me to open the window.', 'He asked me open the window.', 'He asked to me open the window.'], a: 0, why: 'ask + O + **ToV**' } }
  ],
  ex: [
    { s: '{S The teacher} {V encouraged} {O us} {OC! to ask questions}.', k: '선생님은 우리가 질문하도록 격려하셨다.' },
    { s: '{S The rain} {V forced} {O the players} {OC! to stop the game}.', k: '비 때문에 선수들은 경기를 멈춰야 했다. (비가 선수들이 경기를 멈추게 강요했다)', n: '사물 주어 + force/cause/allow는 "S 때문에 O가 ToV하다"로 옮기면 자연스럽다.' },
    { s: '{S My parents} {V allowed} {O me} {OC! to stay out late}.', k: '부모님은 내가 늦게까지 밖에 있도록 허락하셨다.' },
    { s: '{S She} {V asked} {O! her neighbor} {OC to water the plants}.', k: '그녀는 이웃에게 화분에 물을 줘 달라고 부탁했다.', n: '물을 주는 사람은 she가 아니라 her neighbor(O).' },
    { s: '{S Volunteering} {V allowed} {O me} {OC! to connect with people [in Tanzania]}.', k: '자원봉사 덕분에 나는 탄자니아 사람들과 교류할 수 있었다.' }
  ],
  ch2: [
    { s: '{S Philosophy} {V allows} {O us} {OC! to ask much broader questions [than many other scientific disciplines]}.', k: '철학은 우리가 다른 많은 과학 분야보다 훨씬 더 폭넓은 질문을 할 수 있게 해 준다.', src: '2026학년도 수능 34번' },
    { s: '{S This} {V encourages} {O you} {OC! to reduce your use of paper cups}.', k: '이것은 여러분이 종이컵 사용을 줄이도록 장려합니다.', src: '2022학년도 수능 25번' }
  ] },

{ id: 's7', part: 2, ch: 1, no: 7, t: 'S V O (To)V', st: 'S(주어)는 O가 V하게 V(동사)하다 / O가 V하는 것을 보다, 듣다',
  body: [
    { li: ['6단원과 모양은 같은데 **to가 빠지는** 동사들이 있다. O 뒤에 **동사원형**이 온다.', '**시키는 동사**(사역동사) make, have, let: "O가 V하게 하다"', '**감각 동사**(지각동사) see, watch, hear, feel, notice: "O가 V하는 것을 보다, 듣다, 느끼다"', '**help**는 to를 써도 되고 빼도 된다: help O (to) V'] },
    { dia: [['He cried.', '문장'], ['him (to) cry', '덩어리 (지각동사 뒤라 to를 뺌)'], ['I saw ((it)).', '나는 그것을 보았다'], ['I saw __him cry__.', '나는 그가 우는 것을 보았다']] },
    { tb: { h: ['동사 + O + V원형', '뜻'], r: [['make O V', 'O가 V하게 만들다 (억지로라도)'], ['have O V', 'O가 V하게 하다 (맡겨서)'], ['let O V', 'O가 V하게 두다, 허락하다'], ['help O (to) V', 'O가 V하도록 돕다'], ['see / watch O V', 'O가 V하는 것을 보다'], ['hear O V', 'O가 V하는 것을 듣다'], ['feel O V', 'O가 V하는 것을 느끼다']] } },
    { chk: { q: '빈칸에 알맞은 것은?', s: 'My mom made me ___ my room.', o: ['clean', 'to clean', 'cleaned'], a: 0, why: 'make + O + **동사원형**' } }
  ],
  ex: [
    { s: '{V Let} {O me} {OC! help you with your homework}.', k: '네 숙제를 도와줄게. (내가 돕게 해 줘)' },
    { s: '{S Music} {V helps} {O me} {OC! relax}.', k: '음악은 내가 긴장을 푸는 데 도움이 된다.' },
    { s: '{S The coach} {V made} {O the players} {OC! run ten laps}.', k: '코치는 선수들에게 열 바퀴를 뛰게 했다.' },
    { s: '{S I} {V heard} {O someone} {OC! call my name}.', k: '나는 누군가 내 이름을 부르는 것을 들었다.' },
    { s: '{S We} {V watched} {O the sun} {OC! rise} {M over the sea}.', k: '우리는 바다 위로 해가 뜨는 것을 지켜보았다.' }
  ],
  ch2: [
    { s: '{S The butterflies} {V help} {O us} {OC! grow some other plants} {M because they carry pollen from flower to flower}.”', k: '나비는 꽃에서 꽃으로 꽃가루를 옮기기 때문에 우리가 다른 식물들을 기르는 것을 도와준단다.', src: '2019학년도 수능 41번' },
    { s: '{S It} {V can turn} {O a threat} {M into a challenge} and {V can help} {O you} {OC! do your best} {M under pressure}.', k: '그것은 위협을 도전으로 바꿀 수 있고, 압박 속에서 여러분이 최선을 다하도록 도울 수 있다.', src: '2024학년도 9월 모평 31번' }
  ] },

{ id: 's8', part: 2, ch: 1, no: 8, t: 'S V O (ToBe) C', st: 'S(주어)는 O가 C이도록 / C라고 V(동사)하다',
  body: [
    { li: ['O 뒤의 C가 **O가 무엇인지, 어떤 상태인지** 채운다. **O = C** 관계 (O to be C에서 to be가 빠진 모양).', 'C 자리에는 명사나 **형용사**. "O를 C하게"로 옮겨져도 부사가 아니다 (keep it safe, ○ / keep it safely, ×).', 'O가 ToV처럼 길면 그 자리에 **it**을 두고 진짜 목적어는 뒤로 보낸다: find **it** difficult **to imagine** …'] },
    { dia: [['My room is clean.', '문장: room = clean'], ['my room (to be) clean', '덩어리'], ['I keep ((it)).', '나는 그것을 유지한다'], ['I keep __my room clean__.', '나는 내 방을 깨끗하게 유지한다']] },
    { tb: { h: ['동사 + O + C', '뜻'], r: [['make O C', 'O를 C하게 만들다'], ['keep O C', 'O를 C한 채로 두다'], ['leave O C', 'O를 C한 상태로 내버려 두다'], ['find O C', 'O가 C하다는 것을 알게 되다'], ['consider / believe O (to be) C', 'O를 C라고 여기다'], ['call / name O C', 'O를 C라고 부르다, 이름 짓다'], ['elect O C', 'O를 C로 뽑다']] } }
  ],
  ex: [
    { s: '{S The storm} {V left} {O many people} {OC! homeless}.', k: '폭풍으로 많은 사람이 집을 잃었다.' },
    { s: '{S I} {V found} {O the book} {OC! boring}.', k: '나는 그 책이 지루하다는 것을 알았다. (읽어 보니 지루했다)' },
    { s: '{S They} {V named} {O their dog} {OC! Max}.', k: '그들은 개의 이름을 Max라고 지었다.' },
    { s: '{S We} {V consider} {O him} {OC! a hero}.', k: '우리는 그를 영웅으로 여긴다.' },
    { s: '{S The light} {V made} {O the road} {OC! easier to see}.', k: '그 불빛 덕분에 길이 더 잘 보였다. (불빛이 길을 보기 더 쉽게 만들었다)' }
  ],
  ch2: [
    { s: '{S The economic benefit [of culturtainment]} {V makes} {O it} {OC! attractive} {M to politicians and policy makers alike}.', k: '컬처테인먼트(문화와 오락의 결합)의 경제적 이점은 그것을 정치인과 정책 입안자 모두에게 매력적으로 만든다.', src: '2026학년도 수능 22번' },
    { s: '{M Centuries ago}, {S people} {V found} {O it} {OC! difficult} {RO to imagine how someone could see an object without seeing what color it is}.', k: '수 세기 전 사람들은, 물체가 무슨 색인지 보지 않고 어떻게 그 물체를 볼 수 있는지 상상하기 어려웠다.', src: '2023학년도 수능 24번', n: 'it은 자리만 채우는 가목적어, 진짜 목적어는 뒤의 to imagine 덩어리.' }
  ] },

{ id: 's9', part: 2, ch: 1, no: 9, t: 'S V O (ToBe) V-ing / V-ed', st: '① S는 O가 V-ing 하는 것을 V하다 ② S는 O가 V-ed 되도록 V하다',
  body: [
    { li: ['8단원의 C 자리에 **V-ing**나 **V-ed**가 들어간 모양.', 'O가 **스스로 하는 중**이면 V-ing: I saw him **running**. (그가 달리는 중)', 'O가 **당하는 것**이면 V-ed: I had my hair **cut**. (머리카락이 잘린 것)', '7단원 see him run은 "달리는 것 전체를", see him running은 "달리고 있는 한 장면을" 본 느낌.'] },
    { dia: [['A man was running out of the woods.', '문장 (하는 중)'], ['a man (to be) running out of the woods', '덩어리'], ['The hunter saw ((it)).', ''], ['The hunter saw __a man running out of the woods__.', '사냥꾼은 한 남자가 숲에서 달려 나오는 것을 보았다']] },
    { tb: { h: ['S V O V-ing', '뜻', 'S V O V-ed', '뜻'], r: [['see / watch O V-ing', 'O가 V하고 있는 것을 보다', 'have / get O V-ed', 'O가 V되게 하다 (남을 시켜)'], ['hear O V-ing', 'O가 V하고 있는 것을 듣다', 'keep O V-ed', 'O를 V된 채로 두다'], ['find O V-ing', 'O가 V하고 있는 것을 발견하다', 'find O V-ed', 'O가 V되어 있는 것을 발견하다'], ['keep / leave O V-ing', 'O가 계속 V하게 두다', 'leave O V-ed', 'O를 V된 채로 내버려 두다']] } },
    { chk: { q: '빈칸에 알맞은 것은?', s: 'I had my bike ___ yesterday.', o: ['repaired', 'repairing', 'repair'], a: 0, why: '자전거는 고쳐지는 것(당함) → **repaired**' } }
  ],
  ex: [
    { s: '{S The hunter} {V saw} {O a man} {OC! running out of the woods}.', k: '사냥꾼은 한 남자가 숲에서 달려 나오는 것을 보았다.' },
    { s: '{S I} {V found} {O my sister} {OC! crying} {M in her room}.', k: '나는 여동생이 자기 방에서 울고 있는 것을 발견했다.' },
    { s: '{V Don’t keep} {O me} {OC! waiting}.', k: '나를 계속 기다리게 하지 마.' },
    { s: '{S I} {V had} {O my hair} {OC! cut} {M yesterday}.', k: '나는 어제 머리를 잘랐다. (머리카락이 잘리게 했다)' },
    { s: '{S He} {V left} {O the door} {OC! unlocked}.', k: '그는 문을 잠그지 않은 채로 두었다.' }
  ],
  ch2: [
    { s: '{S His article “Meaning”} {V was written} {M in 1948}, but {S he} {V did not have} {O it} {OC! published} {M until 1957}.', k: '그의 논문 "Meaning"은 1948년에 쓰였지만, 그는 1957년이 되어서야 그것을 출판했다.', src: '2027학년도 6월 모평 26번', n: 'not A until B: B가 되어서야 A하다' },
    { s: '{S We} {V could hear} {O the rain} {OC! beating against the windows} {M all night}.', k: '우리는 밤새 빗방울이 창문을 두드리는 소리를 들을 수 있었다.' }
  ] },

{ id: 's10', part: 2, ch: 1, no: 10, t: 'S Be V-ed', st: 'S(주어)는 V되다 (수동태)',
  body: [
    { li: ['동작을 **받는 쪽**을 주어로 세운 문장. 모양은 **be + V-ed(과거분사)**, 해석은 "S가 V되다, V당하다".', '하는 쪽은 **by + 명사**로 붙이거나, 중요하지 않으면 뺀다.', 'be동사가 시제를 맡는다: is made / was made / will be made / has been made / is being made', '목적어를 받지 않는 동사(happen, occur, appear, disappear, arise, belong to, consist of)는 수동태가 없다.'] },
    { dia: [['People speak English in many countries.', '능동: 하는 쪽이 주어'], ['English is spoken in many countries (by people).', '수동: 받는 쪽이 주어']] },
    { chk: { q: '어법상 맞는 것은?', o: ['The accident happened last night.', 'The accident was happened last night.', 'The accident was happening by last night.'], a: 0, why: 'happen은 목적어를 받지 않는 동사라 수동태가 없다 → **happened**' } }
  ],
  ex: [
    { s: '{S This bridge} {V was built} {M! in 1890}.', k: '이 다리는 1890년에 지어졌다.' },
    { s: '{S The rules} {V are followed} {M! by every player}.', k: '그 규칙은 모든 선수가 따른다. (모든 선수에 의해 지켜진다)' },
    { s: '{S! The winner} {V will be announced} {M tomorrow}.', k: '우승자는 내일 발표될 것이다.' },
    { s: '{S Thousands of trees} {V were cut down} {M! for the new road}.', k: '새 도로를 내느라 나무 수천 그루가 베어졌다.' },
    { s: '{S The letter} {V has not been delivered} {M! yet}.', k: '그 편지는 아직 배달되지 않았다.' }
  ],
  ch2: [
    { s: '{M By 2005}, {S! approximately 7.5 billion trips} {V were made} {M each day} {M in cities worldwide}.', k: '2005년 무렵에는 전 세계 도시에서 하루에 약 75억 번의 이동이 이루어졌다.', src: '2024학년도 6월 모평 24번' },
    { s: 'Moreover, {S these courses} {V are designed} {M! to suit any level}, {M from beginner to advanced}.', k: '게다가 이 강좌들은 초급부터 고급까지 어느 수준에나 맞도록 짜여 있습니다.', src: '2024학년도 수능 18번' }
  ] }
);
