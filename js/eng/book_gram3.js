/* 영어 개념서 문법 2부 문장편 2장 문장이 길어지는 경우, 3장 절의 축약, 4장 특수한 문장 — 『시작해! 수능영어 처음부터 ①』 순서.
   표시 방법은 book_gram2.js 머리말과 같다. 예문은 새로 썼고 도전 문장(ch2)의 src가 있는 것은 실제 수능·모평 문장이다. */
window.EBOOK = window.EBOOK || { gram: [], voc: [] };
window.EBOOK.gram.push(
/* ── 2장 문장이 길어지는 경우 ── */
{ id: 's11', part: 2, ch: 2, no: 11, t: '접속사를 이용한 명사절', st: 'that S V (S가 V한다는 것), whether / if S V (S가 V하는지)',
  body: [
    { li: ['문장 앞에 **that**을 붙이면 "S가 V한다는 것"이라는 **명사 덩어리**(명사절)가 된다. 이 덩어리는 주어, 목적어, 보어 자리에 들어간다.', '**whether / if**를 붙이면 "S가 V하는지 (아닌지)". if 명사절은 주로 목적어 자리에만.', '주어 자리의 that 덩어리가 길면 **it**을 앞에 두고 덩어리는 뒤로 보낸다: **It** is clear **that** … (가주어 it, 진주어 that절)', '목적어 자리의 that은 자주 생략된다: I think (that) he is right.'] },
    { dia: [['The plan failed.', '문장'], ['that the plan failed', '명사 덩어리: 그 계획이 실패했다는 것'], ['((It)) is clear.', '그것은 분명하다'], ['It is clear __that the plan failed__.', '그 계획이 실패했다는 것은 분명하다']] },
    { chk: { q: '밑줄 친 that 덩어리의 역할은? (I believe __that you will pass__.)', o: ['목적어', '주어', '수식어'], a: 0, why: 'believe의 대상 "네가 붙을 거라는 것을" → **목적어**' } }
  ],
  ex: [
    { s: '{ES It} {V is} {C clear} {RS! that the plan failed}.', k: '그 계획이 실패했다는 것은 분명하다.' },
    { s: '{S I} {V believe} {O! that you will pass the test}.', k: '나는 네가 시험에 붙을 거라고 믿는다.' },
    { s: '{S The truth} {V is} {C! that nobody knew the answer}.', k: '사실은 아무도 답을 몰랐다는 것이다.' },
    { s: '{S Nobody} {V knows} {O! whether the store is open today}.', k: '그 가게가 오늘 문을 여는지 아무도 모른다.' },
    { s: '{S The problem} {V is} {C! that we don’t have enough time}.', k: '문제는 우리에게 시간이 충분하지 않다는 것이다.' }
  ],
  ch2: [
    { s: '{S Many designers} {V would argue} {O! that the most important element of lighting is visibility}.', k: '많은 디자이너는 조명의 가장 중요한 요소가 잘 보이게 하는 것이라고 주장할 것이다.', src: '2027학년도 9월 모평 40번' },
    { s: '{S Ellen} {M suddenly} {V realized} {O! that her father’s birthday was just two days away}.', k: 'Ellen은 아버지의 생신이 겨우 이틀 남았다는 것을 갑자기 깨달았다.', src: '2024학년도 6월 모평 43번' }
  ] },

{ id: 's12', part: 2, ch: 2, no: 12, t: '관계사를 이용한 명사절', st: 'what S V (S가 V하는 것), wh- S V (누가, 무엇을, 언제, 어디서, 왜, 어떻게 S가 V하는지)',
  body: [
    { li: ['**what**은 "~하는 것"이라는 명사 덩어리를 만든다. what 안에 "것"이 들어 있어서 앞에 명사가 없다: what I need (내게 필요한 것)', '**who, when, where, why, how**도 명사 덩어리를 만든다. 순서는 의문문이 아니라 **wh- + S + V**.', '이 덩어리도 주어, 목적어, 보어 자리에 들어간다. 덩어리 안의 동사는 진짜 동사가 아니다.'] },
    { tb: { h: ['말', '덩어리의 뜻'], r: [['what S V', 'S가 V하는 것'], ['who V', '누가 V하는지'], ['when / where S V', '언제 / 어디서 S가 V하는지'], ['why S V', '왜 S가 V하는지'], ['how S V', '어떻게 S가 V하는지'], ['how + 형용사 S V', '얼마나 ~하게 S가 V하는지']] } },
    { chk: { q: '어법상 맞는 것은?', o: ['Do you know where he lives?', 'Do you know where does he live?', 'Do you know where lives he?'], a: 0, why: '덩어리 안은 wh- + **S + V** 순서' } }
  ],
  ex: [
    { s: '{S! What I need most} {V is} {C a good night’s sleep}.', k: '내게 가장 필요한 것은 하룻밤 푹 자는 것이다.' },
    { s: '{S Nobody} {V knows} {O! where the old map is}.', k: '그 낡은 지도가 어디 있는지 아무도 모른다.' },
    { s: '{S! How you feel about yourself} {V matters}.', k: '네가 너 자신을 어떻게 느끼는지가 중요하다.' },
    { s: '{S She} {V asked} {O! what was wrong}.', k: '그녀는 무엇이 잘못됐는지 물었다.' },
    { s: '{S Words} {V cannot express} {O! how beautiful they were}.', k: '그것들이 얼마나 아름다웠는지 말로 다 할 수 없다.' }
  ],
  ch2: [
    { s: '{S She} {V checked} {O the recipe} {M again} but {V didn’t know} {O! what went wrong}.', k: '그녀는 조리법을 다시 확인했지만 무엇이 잘못됐는지 알 수 없었다.', src: '2027학년도 수능 19번' },
    { s: '{S It} {M also} {V explains} {O! why it is worthwhile for following generations to repeat the same repertoire}.', k: '그것은 또한 뒤따르는 세대가 같은 레퍼토리를 되풀이하는 것이 왜 가치 있는지도 설명해 준다.', src: '2023학년도 9월 모평 24번' }
  ] },

{ id: 's13', part: 2, ch: 2, no: 13, t: '관계대명사를 이용한 형용사절', st: '명사 + who / which / that (S) V — S가 V하는 명사',
  body: [
    { li: ['명사 바로 뒤에 **who(사람), which(사물), that(둘 다)**가 오면, 그 명사를 뒤에서 꾸미는 **형용사 덩어리**(형용사절)가 시작된다.', '덩어리 안에는 주어나 목적어 하나가 **빠져** 있다. 빠진 자리가 앞의 명사다.', '목적어가 빠진 경우 관계대명사는 자주 생략된다: the book (that) you lent me', '**whose + 명사**: "그 명사의 ~가"', '수능 핵심: 긴 꾸밈 덩어리를 걷어 내면 **진짜 주어와 진짜 동사**가 붙어 있다.'] },
    { dia: [['The man lives next door.', '문장'], ['who lives next door', 'The man이 빠진 자리에 who'], ['((The man)) is a doctor.', ''], ['The man __who lives next door__ is a doctor.', '옆집에 사는 그 남자는 의사다']] },
    { chk: { q: '진짜 동사는? (The students who finished the test early left the room.)', o: ['left', 'finished', 'early'], a: 0, why: 'who finished the test early는 The students를 꾸미는 덩어리. 진짜 동사는 **left**' } }
  ],
  ex: [
    { s: '{S The man [who lives next door]} {V is} {C a doctor}.', k: '옆집에 사는 그 남자는 의사다.', q: { t: '진짜 주어의 중심 명사는?', o: ['The man', 'next door', 'a doctor'], a: 0 } },
    { s: '{S I} {V lost} {O! the book [that you lent me]}.', k: '나는 네가 빌려준 책을 잃어버렸다.', q: { t: 'that you lent me가 꾸미는 말은?', o: ['the book', 'I', 'me'], a: 0 } },
    { s: '{S The goals [which you set]} {V should be} {C! just for you}.', k: '네가 세우는 목표는 오직 너를 위한 것이어야 한다.' },
    { s: '{S This} {V is} {C! the house [which my grandfather built]}.', k: '이것이 할아버지께서 지으신 집이다.', q: { t: 'which my grandfather built 안에서 빠진 것은?', o: ['built의 목적어 (the house)', 'built의 주어', '빠진 것 없음'], a: 0 } },
    { s: '{S A writer [whose books are loved by millions]} {V visited} {O! our school}.', k: '수백만 명이 사랑하는 책을 쓴 작가가 우리 학교를 방문했다.' }
  ],
  ch2: [
    { s: '{S You} {V get} {O! people [who are great improvisers but don’t have depth of knowledge]}.', k: '즉흥 연주는 훌륭하지만 깊이 있는 지식은 없는 사람들이 생겨난다.', src: '2020학년도 수능 23번', q: { t: 'who 덩어리가 꾸미는 말은?', o: ['people', 'You', 'knowledge'], a: 0 } },
    { s: '{S Leaders [who are unable to surround themselves with competent employees]} {V will not be} {C! successful}.', k: '유능한 직원들을 곁에 두지 못하는 리더는 성공하지 못할 것이다.', src: '2027학년도 9월 모평 31번' }
  ] },

{ id: 's14', part: 2, ch: 2, no: 14, t: '관계부사 및 전치사 + wh-를 이용한 형용사절', st: '명사 + where / when / why / 전치사 + which + S V',
  body: [
    { li: ['장소 명사 뒤 **where**, 때 명사 뒤 **when**, 이유(the reason) 뒤 **why**: 뒤의 문장은 빠진 것 없이 **완전**하다.', '**전치사 + which / whom**도 같은 일을 한다: the town **in which** I was born = the town **where** I was born', '덩어리가 꾸미는 명사를 찾고, 그 명사 덩어리째 하나의 성분으로 본다.'] },
    { tb: { h: ['앞 명사', '말', '= 전치사 + which'], r: [['장소 (the town, the place)', 'where', 'in / at / on which'], ['때 (the day, the year)', 'when', 'on / in / at which'], ['이유 (the reason)', 'why', 'for which'], ['방법 (the way)', 'how — the way와 how는 같이 안 씀', 'in which']] } }
  ],
  ex: [
    { s: '{S This} {V is} {C! the town [where I was born]}.', k: '이곳이 내가 태어난 마을이다.' },
    { s: '{S I} {V remember} {O! the day [when we first met]}.', k: '나는 우리가 처음 만난 날을 기억한다.' },
    { s: '{S That} {V is} {C! the reason [why I called you]}.', k: '그게 내가 너에게 전화한 이유다.' },
    { s: '{S The chair [on which she sat]} {V was} {C! broken}.', k: '그녀가 앉은 의자는 부서져 있었다.', n: 'on which she sat = which she sat on. 진짜 주어 The chair, 진짜 동사 was.' },
    { s: '{A There} {V are} {S! places [where you can see stars clearly]}.', k: '별을 또렷이 볼 수 있는 곳들이 있다.' }
  ],
  ch2: [
    { s: '{S Diaries} {V were} {C! central media [through which enlightened and free subjects could be constructed]}.', k: '일기는 계몽되고 자유로운 주체가 만들어질 수 있었던 중심 매체였다.', src: '2023학년도 수능 23번', q: { t: 'through which 덩어리가 꾸미는 말은?', o: ['central media', 'Diaries', 'free subjects'], a: 0 } },
    { s: '{S Those hidden aspects} {V are} {C the very foundation [of culture]} and {V are} {C! the reason [why culture is actually more than meets the eye]}.', k: '그 숨은 측면들은 문화의 바로 그 토대이며, 문화가 실제로 눈에 보이는 것 이상인 이유이다.', src: '2023학년도 9월 모평 20번' }
  ] },

{ id: 's15', part: 2, ch: 2, no: 15, t: '관계부사 when, where / wh-ever를 이용한 부사절', st: '~할 때, ~하는 곳에서 / 언제 ~하든, 무엇을 ~하든, 아무리 ~해도',
  body: [
    { li: ['when, where가 앞 명사 없이 쓰이면 **부사 덩어리**: "~할 때, ~하는 곳에서"', '**wh-ever**는 두 가지 뜻: 덩어리 위치가 문장 앞이나 뒤의 덤이면 "**~하든 (상관없이)**", 명사 자리에 있으면 "~하는 것은 무엇이든".', '부사 덩어리는 빼도 문장이 된다. 쉼표 뒤에서 진짜 주어와 동사를 찾자.'] },
    { tb: { h: ['말', '부사 덩어리의 뜻'], r: [['whenever S V', 'S가 V할 때마다, 언제 V하든'], ['wherever S V', 'S가 어디서 V하든'], ['whatever S V', 'S가 무엇을 V하든'], ['whoever V', '누가 V하든'], ['however + 형용사 S V', 'S가 아무리 ~하더라도']] } }
  ],
  ex: [
    { s: '{M! Whenever I feel sad}, {S I} {V listen} {M to music}.', k: '나는 슬플 때마다 음악을 듣는다.' },
    { s: '{S We} {V can’t be} {C truly happy} {M! when those around us are sad}.', k: '주변 사람들이 슬플 때 우리는 진정으로 행복할 수 없다.' },
    { s: '{M! Wherever you go}, {S I} {V will follow} {O you}.', k: '네가 어디에 가든 나는 너를 따라갈 거야.' },
    { s: '{M! Whatever you do}, {V do} {O it} {M well}.', k: '무엇을 하든 잘해라.' },
    { s: '{M! However hard it is}, {S we} {V must keep} {O going}.', k: '아무리 힘들어도 우리는 계속 가야 한다.' }
  ],
  ch2: [
    { s: '{S Your hometown supporters} {V will cheer} {M for you} {M! whenever you perform on the ice}.', k: '여러분이 빙판 위에서 공연할 때마다 고향 응원단이 여러분을 응원할 것입니다.', src: '2023학년도 9월 모평 18번' },
    { s: '{M! However carefully we plan}, {S life} {M always} {V surprises} {O us} {M in some way}.', k: '아무리 신중하게 계획해도 인생은 늘 어떤 식으로든 우리를 놀라게 한다.' }
  ] },

{ id: 's16', part: 2, ch: 2, no: 16, t: '접속사를 이용한 부사절', st: '이유, 양보, 조건, 시간, 결과, 목적을 덧붙이는 덩어리',
  body: [
    { li: ['접속사 + S V는 문장에 **이유, 조건, 시간** 같은 덤을 붙이는 부사 덩어리다.', '한 문장에 동사가 둘이면, 접속사가 붙은 쪽은 덤이고 **안 붙은 쪽이 진짜 동사**다.', '접속사 뒤에는 S V(문장), 전치사 뒤에는 명사 (because S V / because of 명사)'] },
    { tb: { h: ['뜻', '접속사'], r: [['이유 (~ 때문에)', 'because, since, as'], ['양보 (~지만, ~라도)', 'although, though, even if, even though, while'], ['조건 (~면, ~하지 않으면)', 'if, unless, once (일단 ~하면)'], ['시간', 'when, while, before, after, until, as soon as'], ['결과 (너무 ~해서 …하다)', 'so + 형용사/부사 + that'], ['목적 (~하도록)', 'so that S can V']] } },
    { chk: { q: '빈칸에 알맞은 것은?', s: '___ it was raining, we went hiking.', o: ['Although', 'Because', 'Despite'], a: 0, why: '비가 왔지만 갔다: 양보. 뒤에 문장(S V)이 오니 접속사 **Although** (Despite는 전치사)' } }
  ],
  ex: [
    { s: '{M! Because the road was icy}, {S the bus} {V arrived} {M late}.', k: '길이 얼어서 버스가 늦게 도착했다.' },
    { s: '{M! Although it was raining}, {S they} {V continued} {O the game}.', k: '비가 오고 있었지만 그들은 경기를 계속했다.' },
    { s: '{S You} {V won’t pass} {M! unless you study harder}.', k: '더 열심히 공부하지 않으면 너는 통과하지 못할 거야.' },
    { s: '{S She} {V was} {C so tired} {M! that she fell asleep at once}.', k: '그녀는 너무 피곤해서 곧바로 잠들었다.' },
    { s: '{S I} {V left} {M early} {M! so that I could catch the first train}.', k: '나는 첫 기차를 탈 수 있도록 일찍 나섰다.' }
  ],
  ch2: [
    { s: '{M! Although her budget was tight}, {S Anna} {V bought} {I Cora} {O a taekwondo uniform}.', k: '예산이 빠듯했지만 Anna는 Cora에게 태권도복을 사 주었다.', src: '2022학년도 수능 41번' },
    { s: '{M! If a result fit what they expected}, {S they} {V kept} {O it}.', k: '결과가 그들이 예상한 것과 맞으면 그들은 그것을 남겨 두었다.', src: '2021학년도 수능 32번' }
  ] },

{ id: 's17', part: 2, ch: 2, no: 17, t: '비교 표현', st: '~만큼 …한, ~보다 더 …한, ~할수록 더 …한',
  body: [
    { li: ['**as + 원급 + as B**: B만큼 ~한. 부정 not as(so) ~ as B: B만큼 ~하지 않은', '**비교급 + than B**: B보다 더 ~한. less ~ than B: B보다 덜 ~한', '**배수 + 비교**: three times as big as B = three times bigger than B (B보다 세 배 큰)', '**The 비교급 S V, the 비교급 S V**: ~할수록 더 …하다 (앞뒤 덩어리의 순서가 바뀐 모양)', '비교 덩어리는 길어도 **형용사 하나처럼** 앞 명사를 꾸미거나 보어가 된다.'] },
    { chk: { q: '"연습할수록 더 잘하게 된다"를 바르게 옮긴 것은?', o: ['The more you practice, the better you get.', 'More you practice, better you get.', 'The more you practice, you get the better.'], a: 0, why: 'The 비교급 S V, **the 비교급** S V' } }
  ],
  ex: [
    { s: '{S Some towers} {V were} {C! as big as mountains}.', k: '어떤 탑들은 산만큼 컸다.' },
    { s: '{S Greenland} {V may not be} {C! as green as its name}.', k: '그린란드는 이름만큼 푸르지 않을지도 모른다.' },
    { s: '{S This bag} {V is} {C! three times heavier than that one}.', k: '이 가방은 저 가방보다 세 배 무겁다.' },
    { s: '{M The more you practice}, {C! the better} {S you} {V get}.', k: '연습할수록 너는 더 잘하게 된다.', n: 'you get better에서 better가 앞으로 나간 모양 → 보어' },
    { s: '{S Health} {V is} {C! more important than wealth}.', k: '건강은 재산보다 더 중요하다.' }
  ],
  ch2: [
    { s: '{S One anxiety-provoking detail} {V is} {C! less important than the bigger picture}.', k: '불안을 일으키는 세부 사항 하나는 더 큰 그림보다 덜 중요하다.', src: '2024학년도 수능 23번' },
    { s: '{S Plants} {V have evolved} {O! defenses [almost as diverse as the number of genera]}.', k: '식물은 속(屬)의 수만큼이나 거의 다양한 방어 수단을 진화시켜 왔다.', src: '2027학년도 6월 모평 36번', n: 'almost as diverse as … 가 앞의 defenses를 꾸민다.' }
  ] },

{ id: 's18', part: 2, ch: 2, no: 18, t: '수동태 문장이 길어지는 경우', st: 'S be V-ed O / S be V-ed ToV / S be V-ed C',
  body: [
    { li: ['1장의 문장 모양이 수동태가 되면 동사 **뒤에 말이 남는다**. 남은 말은 그대로 해석한다.', 'S V 받는 대상 O → **받는 대상 be V-ed O**: I was given a book. (나는 책을 받았다)', 'S V O ToV → **O be V-ed ToV**: He was asked to wait. (그는 기다려 달라는 부탁을 받았다)', 'S V O C → **O be V-ed C**: She was elected captain. (그녀는 주장으로 뽑혔다)'] },
    { dia: [['They asked him to wait.', 'S V O ToV'], ['__He was asked__ to wait.', 'O를 주어로: 그는 기다리라는 요청을 받았다']] },
    { tb: { h: ['자주 나오는 모양', '뜻'], r: [['be expected to V', 'V할 것으로 예상되다'], ['be supposed to V', 'V하기로 되어 있다, V해야 한다'], ['be allowed to V', 'V하는 것이 허락되다'], ['be required to V', 'V하도록 요구되다'], ['be said to V', 'V한다고 한다'], ['be considered (to be) C', 'C로 여겨지다'], ['be called C', 'C라고 불리다']] } }
  ],
  ex: [
    { s: '{S The farmer} {V was handed} {O! some money}.', k: '농부는 돈을 좀 건네받았다.' },
    { s: '{S I} {V was not asked} {O! any questions} {M in the classroom}.', k: '나는 교실에서 아무 질문도 받지 않았다.' },
    { s: '{S Students} {V are expected} {C! to arrive on time}.', k: '학생들은 제시간에 도착해야 한다. (도착할 것이 기대된다)' },
    { s: '{S She} {V was elected} {C! captain} {M of the team}.', k: '그녀는 팀의 주장으로 뽑혔다.' },
    { s: '{S A person [with an old way of thinking]} {V may be called} {C! “a dinosaur”} {M in English}.', k: '낡은 사고방식을 가진 사람은 영어로 "공룡"이라고 불릴 수 있다.' }
  ],
  ch2: [
    { s: '{ES It} {V is considered} {C! embarrassing} {RS to “lose your cool” in public}.', k: '사람들 앞에서 "냉정을 잃는 것"은 창피한 일로 여겨진다.', src: '2023학년도 6월 모평 41번' },
    { s: '{S Most characters} {V are supposed} {C! to be types [with whom we are familiar]}.', k: '대부분의 등장인물은 우리에게 익숙한 유형이어야 한다.', src: '2026학년도 6월 모평 31번' }
  ] },

/* ── 3장 절의 축약 ── */
{ id: 's19', part: 2, ch: 3, no: 19, t: 'ToV 명사', st: 'ToV하는 것',
  body: [
    { li: ['to + 동사원형은 "~하는 것"이라는 명사 덩어리. 주어, 목적어(5단원), 보어 자리에 들어간다.', '주어 자리의 ToV는 길어서 보통 **It ~ to V**로 뒤로 보낸다 (가주어 it).', 'ToV의 주인을 밝히려면 **for + 명사**를 앞에 붙인다: It is difficult **for him** to walk. (그가 걷는 것은 어렵다)', '**wh- + to V**: what to do (무엇을 할지), how to swim (수영하는 법), where to go (어디로 갈지)'] },
    { dia: [['You find good cleaners.', '문장'], ['to find good cleaners', 'ToV 덩어리 명사'], ['((It)) is hard.', ''], ['__To find good cleaners__ is hard. = It is hard __to find good cleaners__.', '좋은 청소부를 구하는 것은 어렵다']] }
  ],
  ex: [
    { s: '{S! To find good cleaners} {V is} {C hard}.', k: '좋은 청소부를 구하는 것은 어렵다.' },
    { s: '{ES It} {V is} {C better} {RS! to be yourself}.', k: '너 자신으로 있는 것이 더 낫다.' },
    { s: '{S My goal} {V is} {C! to read one book a week}.', k: '내 목표는 일주일에 책 한 권을 읽는 것이다.' },
    { s: '{S I} {V did not know} {O! what to think}.', k: '나는 무엇을 생각해야 할지 몰랐다.' },
    { s: '{ES It} {V is} {C difficult} {RS! for him to walk}.', k: '그가 걷는 것은 어렵다.' }
  ],
  ch2: [
    { s: '{M To be a good communicator}, {S you} {V need} {O! to choose the right container}.', k: '좋은 의사소통자가 되려면 알맞은 그릇을 골라야 한다.', src: '2026학년도 9월 모평 41번', n: '앞의 To be는 "~하려면"(21단원 부사), 뒤의 to choose는 need의 목적어.' },
    { s: 'Hence, {S the decision [of whether to speak with the media]} {V tends} {O! to be highly individualized}.', k: '그래서 언론과 이야기할지 말지에 대한 결정은 사람마다 크게 다른 경향이 있다.', src: '2024학년도 수능 41번' }
  ] },

{ id: 's20', part: 2, ch: 3, no: 20, t: 'ToV 형용사', st: 'ToV할 (명사), ToV하는 (명사)',
  body: [
    { li: ['명사 바로 뒤의 ToV는 그 명사를 꾸미는 **형용사 덩어리**: "~할 명사"', '꾸밈을 받는 명사는 ToV의 **주어**(no one to help me: 나를 도와줄 사람)이거나 **목적어**(a book to read: 읽을 책)다.', '전치사가 필요하면 끝에 남는다: a chair to sit **on** (앉을 의자), a pen to write **with** (쓸 펜)'] },
    { dia: [['One saves him.', '문장'], ['one to save him', '그를 구할 사람'], ['There is no ((one)).', ''], ['There is no __one to save him__.', '그를 구할 사람이 아무도 없다']] }
  ],
  ex: [
    { s: '{A There} {V is} {S! no one [to save him]}.', k: '그를 구해 줄 사람이 아무도 없다.', q: { t: 'to save him이 꾸미는 말은?', o: ['no one', 'There', 'him'], a: 0 } },
    { s: '{S I} {V didn’t have} {O! a towel [to dry my hands with]}.', k: '나는 손을 닦을 수건이 없었다.', q: { t: 'with가 끝에 남은 까닭은?', o: ['수건"으로" 손을 닦으니까 (dry my hands with a towel)', '실수로 들어간 말', 'my hands를 꾸미려고'], a: 0 } },
    { s: '{S He} {V has} {O! the ability [to solve hard problems]}.', k: '그는 어려운 문제를 푸는 능력이 있다.', q: { t: 'to solve hard problems가 꾸미는 말은?', o: ['the ability', 'He', 'hard problems'], a: 0 } },
    { s: '{S Lots of people} {V enjoy} {O riddles} {M because they give a chance [to think in fun ways]}.', k: '많은 사람이 수수께끼를 즐기는데, 재미있는 방식으로 생각할 기회를 주기 때문이다.', q: { t: 'to think in fun ways가 꾸미는 말은?', o: ['a chance', 'riddles', 'Lots of people'], a: 0 } },
    { s: '{A There} {V are} {M still} {S! many people [without a place [to live]]}.', k: '아직도 살 곳이 없는 사람이 많다.', q: { t: 'to live가 꾸미는 말은?', o: ['a place', 'many people', 'There'], a: 0 } }
  ],
  ch2: [
    { s: '{S This} {V provides} {O students} {M! with an opportunity [to make additional clubs]}.', k: '이것은 학생들에게 동아리를 더 만들 기회를 줍니다.', src: '2026학년도 수능 18번', q: { t: 'to make additional clubs가 꾸미는 말은?', o: ['an opportunity', 'students', 'This'], a: 0 } },
    { s: '{S Craftsmanship} {V names} {O! an enduring, basic human impulse, the desire [to do a job well for its own sake]}.', k: '장인 정신이란 오래 이어져 온 인간의 기본적인 충동, 곧 일 그 자체를 위해 일을 잘 해내려는 욕구를 가리킨다.', src: '2023학년도 수능 40번', q: { t: 'to do a job well이 꾸미는 말은?', o: ['the desire', 'Craftsmanship', 'a job'], a: 0 } }
  ] },

{ id: 's21', part: 2, ch: 3, no: 21, t: 'ToV 부사', st: 'ToV하기 위해, ToV해서, ToV할 만큼, 그 결과 ToV했다',
  body: [
    { li: ['문장이 이미 완성된 뒤에 붙은 ToV는 **덤(부사 덩어리)**이다. 빼도 문장이 된다.', '뜻은 앞 내용을 보고 고른다. 가장 많은 것은 **목적 "~하기 위해"** (in order to V, so as to V로 분명히 하기도 함).'] },
    { tb: { h: ['뜻', '모양', '예'], r: [['목적', '~하기 위해, ~하려면', 'He needs blood to survive.'], ['감정의 원인', '감정 형용사 + ToV: ~해서', 'I was glad to see you.'], ['판단의 근거', '~하다니', 'You must be crazy to say so.'], ['결과', 'grow up to be, only to V: ~해서 결국 …하다', 'He grew up to be a pianist.'], ['형용사 꾸밈', '형용사 + ToV: ~하기에', 'The question is hard to answer.'], ['정도', 'too ~ to V / ~ enough to V', 'too tired to walk']] } },
    { chk: { q: '밑줄 친 ToV의 뜻은? (I was delighted __to see their happy faces__.)', o: ['그들의 행복한 얼굴을 봐서', '그들의 행복한 얼굴을 보기 위해', '그들의 행복한 얼굴을 볼'], a: 0, why: '감정 형용사 delighted 뒤: **감정의 원인** "~해서"' } }
  ],
  ex: [
    { s: '{S He} {V needs} {O more blood} {M! to survive}.', k: '그는 살아남기 위해 피가 더 필요하다.' },
    { s: '{S I} {V was} {C delighted} {M! to see their happy faces}.', k: '나는 그들의 행복한 얼굴을 보고 기뻤다.' },
    { s: '{S He} {V grew up} {M! to be a famous pianist}.', k: '그는 자라서 유명한 피아니스트가 되었다.' },
    { s: '{S This question} {V is} {C hard} {M! to answer}.', k: '이 질문은 대답하기 어렵다.' },
    { s: '{S The box} {V was} {C! too heavy for me to lift}.', k: '그 상자는 너무 무거워서 내가 들 수 없었다.' }
  ],
  ch2: [
    { s: '{M! To achieve commercial success}, {S that audience} {V must be} {C as large as possible}.', k: '상업적 성공을 거두려면 그 관객층이 가능한 한 커야 한다.', src: '2024학년도 9월 모평 23번' },
    { s: '{S We} {V use} {O stories} {M! to make sense of the world around us}.', k: '우리는 주변 세상을 이해하기 위해 이야기를 사용한다.' }
  ] },

{ id: 's22', part: 2, ch: 3, no: 22, t: '동명사 ING', st: 'V-ing하는 것',
  body: [
    { li: ['V-ing도 "~하는 것"이라는 명사 덩어리가 된다(동명사). 주어, 목적어, 보어, **전치사 뒤** 자리에 들어간다.', '동명사가 주어면 **단수** 취급: Reading books **is** fun.', '동명사의 주인은 앞에 소유격이나 목적격으로 붙인다: I am proud of **you** being my student.', 'enjoy, avoid, finish, mind, consider, keep, give up, practice 뒤에는 ToV가 아니라 **V-ing**.'] },
    { dia: [['I mix clothes.', '문장'], ['mixing clothes', 'V-ing 덩어리 명사'], ['((It)) is a lot of fun.', ''], ['__Mixing clothes__ is a lot of fun.', '옷을 섞어 입는 것은 아주 재미있다']] },
    { tb: { h: ['동사', 'to V 뒤', 'V-ing 뒤'], r: [['remember', '(앞으로) ~할 것을 기억하다', '(이미) ~한 것을 기억하다'], ['forget', '~할 것을 잊다', '~한 것을 잊다'], ['stop', '~하기 위해 멈추다', '~하던 것을 멈추다'], ['try', '~하려고 애쓰다', '시험 삼아 ~해 보다']] } }
  ],
  ex: [
    { s: '{S! Mixing and matching clothes} {V is} {C a lot of fun}.', k: '옷을 섞어 맞춰 입는 것은 아주 재미있다.' },
    { s: '{S! Reusing what you already have} {V helps} {O you} {OC save money}.', k: '이미 가진 것을 다시 쓰면 돈을 아끼는 데 도움이 된다.' },
    { s: '{S She} {V avoided} {O! standing out in public}.', k: '그녀는 사람들 앞에서 눈에 띄는 것을 피했다.' },
    { s: '{S I} {V will never forget} {O! traveling in Paris}.', k: '나는 파리를 여행했던 것을 결코 잊지 못할 것이다.' },
    { s: '{S Nobody} {V learns} {M! without making mistakes}.', k: '실수하지 않고 배우는 사람은 없다.' }
  ],
  ch2: [
    { s: '{S! Recognizing ethical issues} {V is} {C the most important step [in understanding business ethics]}.', k: '윤리적 문제를 알아보는 것이 기업 윤리를 이해하는 가장 중요한 단계이다.', src: '2023학년도 9월 모평 31번' },
    { s: '{S! Mending and restoring objects} {M often} {V require} {O even more creativity [than original production]}.', k: '물건을 고치고 복원하는 일은 처음 만드는 것보다 훨씬 더 많은 창의성을 필요로 할 때가 많다.', src: '2022학년도 수능 24번' }
  ] },

{ id: 's23', part: 2, ch: 3, no: 23, t: '현재분사', st: 'V-ing하는 (명사)',
  body: [
    { li: ['V-ing가 명사를 꾸미면 "~하는, ~하고 있는" (명사가 **스스로 하는** 것).', '한 단어면 명사 앞, 다른 말이 붙어 길어지면 명사 **뒤**: a sleeping baby / a baby sleeping in the room', '감정 동사의 -ing는 **감정을 일으키는**: an amazing person (놀라움을 주는 사람), a boring movie (지루하게 만드는 영화)', '명사 뒤의 V-ing 덩어리 = 명사 + who/which is V-ing (관계대명사 + be가 줄어든 모양)'] },
    { dia: [['A couple lived in England.', '문장'], ['a couple living in England', 'V-ing 덩어리가 a couple을 꾸밈'], ['There was ((a couple)).', ''], ['There was __a couple living in England__.', '잉글랜드에 사는 한 부부가 있었다']] }
  ],
  ex: [
    { s: '{S Jobs} {V was} {C! an amazing person}.', k: '잡스는 놀라운 사람이었다.', q: { t: 'amazing의 뜻은?', o: ['놀라움을 주는', '놀란', '놀라게 된'], a: 0 } },
    { s: '{A There} {V was} {S! a couple [living in England in the 1100s]}.', k: '1100년대에 잉글랜드에 사는 한 부부가 있었다.', q: { t: 'living in England가 꾸미는 말은?', o: ['a couple', 'England', 'There'], a: 0 } },
    { s: '{S The man [standing at the door]} {V looks} {C! tired}.', k: '문가에 서 있는 남자는 피곤해 보인다.' },
    { s: '{S The lights} {V looked} {C! like candle flames [waving in the wind]}.', k: '불빛들은 바람에 흔들리는 촛불처럼 보였다.', q: { t: 'waving in the wind가 꾸미는 말은?', o: ['candle flames', 'The lights', 'the wind'], a: 0 } },
    { s: '{S The number [of people [using smartphones]]} {V keeps} {O! growing}.', k: '스마트폰을 쓰는 사람의 수가 계속 늘고 있다.', q: { t: 'using smartphones가 꾸미는 말은?', o: ['people', 'The number', 'smartphones'], a: 0 } }
  ],
  ch2: [
    { s: '{S This} {V is} {C! why we give considerable leeway to people [telling funny stories]}.', k: '이것이 우리가 웃긴 이야기를 하는 사람들에게 상당한 재량을 주는 이유이다.', src: '2022학년도 수능 31번', q: { t: 'telling funny stories가 꾸미는 말은?', o: ['people', 'considerable leeway', 'This'], a: 0 } },
    { s: '{S Norms} {V emerge} {M in groups} {M! as a result of people conforming to the behavior of others}.', k: '규범은 사람들이 다른 사람들의 행동에 순응한 결과로 집단 안에서 생겨난다.', src: '2024학년도 수능 34번', n: 'people conforming은 "사람들이 순응하는 것"(동명사 + 그 주인 people). 사람들을 꾸미는 말로 읽으면 뜻이 꼬인다.' }
  ] },

{ id: 's24', part: 2, ch: 3, no: 24, t: '과거분사', st: 'V-ed된 (명사)',
  body: [
    { li: ['V-ed(과거분사)가 명사를 꾸미면 "~된, ~당한" (명사가 **당하는** 것).', '한 단어면 명사 앞, 길어지면 명사 뒤: a broken window / a window broken by the storm', '감정 동사의 -ed는 **감정을 느끼는**: surprised people (놀란 사람들), a bored student (지루해하는 학생)', '수능 함정: 명사 뒤 V-ed를 진짜 동사(과거형)로 읽으면 문장이 무너진다. 뒤에 진짜 동사가 또 있는지 보자.'] },
    { dia: [['The loggers were surprised.', '문장'], ['the surprised loggers', '-ed가 loggers를 꾸밈'], ['((The loggers)) fled.', ''], ['__The surprised loggers__ fled.', '놀란 벌목꾼들은 달아났다']] },
    { chk: { q: '진짜 동사는? (The car parked outside belongs to my uncle.)', o: ['belongs', 'parked', 'outside'], a: 0, why: 'parked outside는 The car를 꾸미는 덩어리(주차된). 진짜 동사는 **belongs**' } }
  ],
  ex: [
    { s: '{S The surprised loggers} {V fled}.', k: '놀란 벌목꾼들은 달아났다.', q: { t: 'surprised의 뜻은?', o: ['놀란', '놀라게 하는', '놀라운'], a: 0 } },
    { s: '{S Recently conducted research} {V has proved} {O! the theory}.', k: '최근에 실시된 연구가 그 이론을 증명했다.' },
    { s: '{S The armor [called jagap]} {V was} {C! tough enough to stop arrows}.', k: '자갑이라고 불린 갑옷은 화살을 막을 만큼 튼튼했다.' },
    { s: '{S Most of the food [wasted at home]} {V could be saved}.', k: '집에서 버려지는 음식의 대부분은 아낄 수 있다.', q: { t: 'wasted at home이 꾸미는 말은?', o: ['the food', 'Most', 'home'], a: 0 } },
    { s: '{S The winner} {V was} {C! a team [led by a young engineer]}.', k: '우승자는 젊은 공학자가 이끄는 팀이었다.', q: { t: 'led by a young engineer가 꾸미는 말은?', o: ['a team', 'The winner', 'a young engineer'], a: 0 } }
  ],
  ch2: [
    { s: '{M In economics}, {A there} {V is} {S! a principle [known as the sunk cost fallacy]}.', k: '경제학에는 매몰 비용의 오류라고 알려진 원리가 있다.', src: '2023학년도 6월 모평 34번', q: { t: 'known as ~가 꾸미는 말은?', o: ['a principle', 'economics', 'the sunk cost fallacy'], a: 0 } },
    { s: '{S Only that [which survived in some form in the present]} {V was considered} {C! relevant}.', k: '어떤 형태로든 현재까지 살아남은 것만이 의미 있는 것으로 여겨졌다.', src: '2020학년도 수능 34번' }
  ] },

{ id: 's25', part: 2, ch: 3, no: 25, t: '-ing 분사구문', st: 'V-ing ~, S V (~할 때, ~해서, ~하면서)',
  body: [
    { li: ['부사 덩어리(접속사 + S V)에서 **접속사와 주어를 지우고 동사를 V-ing**로 바꾼 모양. 두 문장의 주어가 같을 때만 쓴다.', '뜻(때, 이유, 동시 동작, 조건)은 앞뒤 내용으로 고른다. 대부분 "~하고, ~하면서"로 자연스럽게 이어 읽으면 된다.', '쉼표 뒤의 S V가 **진짜 주어와 진짜 동사**다.'] },
    { dia: [['When he sensed the end was near, he wrote the note.', '접속사 + S V, S V'], ['~~When he~~ sensed → __Sensing__ the end was near', '접속사와 주어를 지우고 V-ing'], ['__Sensing the end was near__, he wrote the note.', '끝이 가까웠다는 것을 느끼고 그는 쪽지를 썼다']] }
  ],
  ex: [
    { s: '{M! Sensing the end was near}, {S Mike} {V wrote} {O the note}.', k: '끝이 가까웠다는 것을 느끼고 Mike는 쪽지를 썼다.' },
    { s: '{M! Shivering with cold}, {S she} {V wrapped} {O her body} {M in the blankets}.', k: '추위에 떨며 그녀는 담요로 몸을 감쌌다.' },
    { s: '{M! Feeling anxious and unhappy}, {S he} {V had to find} {O a way [to calm down]}.', k: '불안하고 불행하다고 느껴서 그는 마음을 가라앉힐 방법을 찾아야 했다.' },
    { s: '{M! Standing on the hill}, {S you} {V can see} {O the whole village}.', k: '언덕 위에 서면 마을 전체를 볼 수 있다.' },
    { s: '{S The bus} {V left} {M at seven}, {M! arriving in Seoul at noon}.', k: '버스는 7시에 떠나 정오에 서울에 도착했다.' }
  ],
  ch2: [
    { s: '{M! Taking a deep breath}, {S he} {V picked up} {O his board} and {V ran} {M into the water}.', k: '심호흡을 하고 그는 보드를 집어 들고 물속으로 달려 들어갔다.', src: '2019학년도 수능 19번' },
    { s: '{S Nathan} {V approached} {O her}, {M! wondering why she was calling him}.', k: 'Nathan은 그녀가 왜 자기를 부르는지 궁금해하며 다가갔다.', src: '2023학년도 9월 모평 19번' }
  ] },

{ id: 's26', part: 2, ch: 3, no: 26, t: 'p.p. 분사구문', st: '(Being) V-ed ~, S V (~되어서, ~된 채)',
  body: [
    { li: ['25단원 분사구문의 동사가 **수동(be V-ed)**이면 Being V-ed가 되고, Being은 보통 지운다. 그래서 문장이 **V-ed로 시작**한다.', '주어가 **당하거나 그런 감정을 느끼는** 것: Surprised, he … (놀라서 그는)', 'Born in ~, Built in ~, Founded in ~: "~에 태어난 / 지어진 / 세워진" 소개 문장의 단골'] },
    { dia: [['As I was frustrated, I looked up.', '접속사 + S be V-ed'], ['~~As I was~~ → (Being) __Frustrated__', '접속사, 주어, be를 지움'], ['__Frustrated__, I looked up.', '좌절해서 나는 고개를 들었다']] }
  ],
  ex: [
    { s: '{M! Frustrated}, {S I} {V looked up} and {V saw} {O Emma} {OC sitting in the front row}.', k: '좌절한 채 고개를 들었더니 Emma가 앞줄에 앉아 있는 게 보였다.' },
    { s: '{M! Inspired by the video}, {S Whitney} {V decided} {O to make a video [of her own]}.', k: '그 영상에 영감을 받아 Whitney는 자기만의 영상을 만들기로 했다.' },
    { s: '{M! Built in 1877}, {S the original building} {V was} {C very different [from what it is today]}.', k: '1877년에 지어진 원래 건물은 지금과 무척 달랐다.' },
    { s: '{M! Left alone}, {S the baby} {V began} {O to cry}.', k: '혼자 남겨지자 아기는 울기 시작했다.' },
    { s: '{M! Seen from space}, {S the Earth} {V looks} {C! like a blue marble}.', k: '우주에서 보면 지구는 파란 구슬처럼 보인다.' }
  ],
  ch2: [
    { s: '{M! Filled with joy and happiness}, {S Nathan} {V gave} {I her} {O a big hug}.', k: '기쁨과 행복으로 가득 차서 Nathan은 그녀를 꼭 안아 주었다.', src: '2023학년도 9월 모평 19번' },
    { s: '{M! Born in 1913 in Birmingham, England}, {S he} {V was} {C the son [of Herbert Grice, a businessman and musician]}.', k: '1913년 영국 버밍엄에서 태어난 그는 사업가이자 음악가인 Herbert Grice의 아들이었다.', src: '2027학년도 6월 모평 26번' }
  ] },

/* ── 4장 특수한 문장 ── */
{ id: 's27', part: 2, ch: 4, no: 27, t: '강조', st: 'It is ~ that … (…한 것은 바로 ~이다), do + V (정말 V하다)',
  body: [
    { li: ['**It is(was) + 강조할 말 + that …**: 강조할 말을 It is와 that 사이에 끼운다. 해석은 "…한 것은 **바로 ~**이다".', '강조할 말이 사람이면 that 대신 who, 사물이면 which도 쓴다.', 'It is와 that을 지우면 원래 문장이 남는다. 그래서 **가주어 It ~ that**(11단원)과 구별된다: 가주어 문장은 지우면 문장이 안 된다.', '동사를 강조할 때는 **do / does / did + 동사원형**: "정말 ~하다"'] },
    { dia: [['My brother bought a new car from our neighbor.', '원래 문장'], ['It was __my brother__ that bought a new car from our neighbor.', '이웃에게서 새 차를 산 건 바로 내 동생이었다'], ['It was __a new car__ that my brother bought from our neighbor.', '동생이 이웃에게서 산 것은 바로 새 차였다'], ['It was __from our neighbor__ that my brother bought a new car.', '동생이 새 차를 산 곳은 바로 이웃이었다']] }
  ],
  ex: [
    { s: '{A It} {V was} {E! my brother} {A that bought a new car from our neighbor}.', k: '이웃에게서 새 차를 산 사람은 바로 내 동생이었다.', q: { t: '강조된 말은?', o: ['my brother', 'a new car', 'our neighbor'], a: 0 } },
    { s: '{A It} {V is} {E! in friendship} {A that we find true comfort}.', k: '우리가 진정한 위안을 찾는 곳은 바로 우정 속이다.', q: { t: '강조된 말은?', o: ['in friendship', 'true comfort', 'we'], a: 0 } },
    { s: '{S Earth} {V does contain} {O! over a billion trillion liters of water}.', k: '지구는 정말로 10해 리터가 넘는 물을 담고 있다.', q: { t: 'does의 역할은?', o: ['뒤의 동사 contain을 강조', '의문문을 만듦', '부정문을 만듦'], a: 0 } },
    { s: '{S I} {V did call} {O! you}, but {S you} {V didn’t answer}.', k: '나는 정말 너에게 전화했어. 그런데 네가 안 받았잖아.', q: { t: 'did call의 뜻은?', o: ['정말 전화했다', '전화하지 않았다', '전화할 것이다'], a: 0 } },
    { s: '{A It} {V was} {E! at the train station} {A that the police found the evidence}.', k: '경찰이 증거를 찾은 곳은 바로 기차역이었다.', q: { t: '이 문장의 원래 문장은?', o: ['The police found the evidence at the train station.', 'The train station found the evidence.', 'It was the police at the station.'], a: 0 } }
  ],
  ch2: [
    { s: '{A It} {V is} {E! not the media itself but the information [on the media]} {A that needs to be preserved}.', k: '보존해야 하는 것은 매체 자체가 아니라 바로 매체에 담긴 정보이다.', src: '2025학년도 6월 모평 31번', q: { t: '강조된 말은?', o: ['not the media itself but the information on the media', 'the media itself', 'to be preserved'], a: 0 } },
    { s: '{A It} {V was} {E! only after the storm} {A that we realized how lucky we were}.', k: '우리가 얼마나 운이 좋았는지 깨달은 것은 폭풍이 지나간 뒤였다.', q: { t: '강조된 말은?', o: ['only after the storm', 'how lucky we were', 'we'], a: 0 } }
  ] },

{ id: 's28', part: 2, ch: 4, no: 28, t: '도치', st: '부정어 / Only ~ + 조동사 + S + V',
  body: [
    { li: ['**부정의 말**(Never, Rarely, Seldom, Hardly, Little, Not only, Nor)이나 **Only + 꾸밈말**이 문장 맨 앞에 나오면, 뒤는 **의문문 순서**가 된다: 조동사(do, have, be, can …) + S + V', '그래서 도치 문장에서는 **주어가 동사 뒤**에 숨어 있다. 맨 앞 말을 주어로 읽지 않도록 조심.', '**So / Neither + 조동사 + S**: "S도 그렇다 / S도 안 그렇다"'] },
    { dia: [['I rarely hear Howard say bad words.', '원래 문장'], ['__Rarely__ do I hear Howard say bad words.', 'Rarely가 앞으로 → do I hear (의문문 순서)']] },
    { tb: { h: ['맨 앞에 오는 말', '뜻'], r: [['Never / Rarely / Seldom', '결코 / 좀처럼 ~않다'], ['Hardly / Scarcely', '거의 ~않다'], ['Little', '전혀 ~않다 (모르다)'], ['Not only A but (also) B', 'A일 뿐 아니라 B'], ['Not until A', 'A하고 나서야 비로소'], ['Only + 때나 조건', '오직 ~해서야, ~할 때만']] } },
    { chk: { q: '이 문장의 주어는? (Never have I seen such a beautiful sunset.)', o: ['I', 'Never', 'a beautiful sunset'], a: 0, why: 'Never가 앞으로 나와서 have I seen. 주어는 **I**' } }
  ],
  ex: [
    { s: '{M Rarely} {V do} {S! I} {V hear} {O Howard} {OC say bad words}.', k: '나는 Howard가 험한 말을 하는 것을 좀처럼 듣지 못한다.', q: { t: '이 문장의 주어는?', o: ['I', 'Rarely', 'Howard'], a: 0 } },
    { s: '{M Never} {V will} {S! I} {V forget} {O what I saw yesterday}.', k: '나는 어제 본 것을 결코 잊지 못할 것이다.', q: { t: '이 문장의 주어는?', o: ['I', 'Never', 'what I saw'], a: 0 } },
    { s: '{M Little} {V did} {S! I} {V know} {O that my sister was good at giving speeches}.', k: '나는 언니가 연설을 잘한다는 것을 전혀 몰랐다.', q: { t: 'Little did I know의 뜻은?', o: ['전혀 몰랐다', '조금 알았다', '작은 것을 알았다'], a: 0 } },
    { s: '{M Only after I lost all my money} {V did} {S! I} {V realize} {O the importance [of saving]}.', k: '돈을 다 잃고 나서야 나는 저축이 얼마나 중요한지 깨달았다.', q: { t: '이 문장의 주어는?', o: ['I', 'all my money', 'the importance'], a: 0 } },
    { s: '{S She} {V doesn’t like} {O horror movies}, and {M neither} {V do} {S! I}.', k: '그녀는 공포 영화를 좋아하지 않고, 나도 그렇다.', q: { t: 'neither do I의 뜻은?', o: ['나도 좋아하지 않는다', '나는 좋아한다', '나는 둘 다 싫다'], a: 0 } }
  ],
  ch2: [
    { s: '{M Never before and never since} {V has} {S! the quality [of monumentality]} {V been achieved} {M as fully as it did in Egypt}.', k: '그 전에도 그 후에도 기념비성이라는 특성이 이집트에서만큼 온전히 이루어진 적은 없었다.', src: '2019학년도 수능 31번', q: { t: '이 문장의 주어는?', o: ['the quality of monumentality', 'Never before', 'Egypt'], a: 0 } },
    { s: 'Not only {V are} {S! our sensory systems} {V organized} {M to detect change}, but {S they} {V are} {M most} {V tuned} {M to stimuli [that are unexpected and surprising]}.', k: '우리의 감각 체계는 변화를 감지하도록 짜여 있을 뿐 아니라, 예상하지 못한 놀라운 자극에 가장 예민하게 맞춰져 있다.', src: '2027학년도 9월 모평 32번', q: { t: 'Not only 뒤의 주어는?', o: ['our sensory systems', 'change', 'stimuli'], a: 0 } }
  ] }
);
