/* 영어 개념서 어휘 2장 — 전치사(부사). 『괜찮아! 어휘편』 2장의 순서와 구성(번호 + 전치사 → 핵심 그림과 영어 한 줄 → 뜻 ❶❷❸ → Challenge).
   전치사 하나를 공간 그림 하나로 잡고, 시간·추상 뜻을 그 그림을 넓혀서 설명한다
   (Tyler, Mueller & Ho 2010; Boers & Demecheleer 1998: 공간 그림으로 설명받은 학생이 처음 보는 쓰임도 더 잘 맞혔다).
   그림은 새로 그렸다(book_pic.js). 예문은 수능·모평 문장(src)이거나 새로 쓴 문장이다.
   같은 전치사가 한 문장에 두 번 나오면 h(0부터)로 공부할 쪽만 칠한다. */
window.EBOOK = window.EBOOK || { gram: [], voc: [] };
window.EBOOK.voc.push(
{ id: 'from', no: 1, c: 2, w: 'from', f: ['from'], cap: 'a ball rolling away **from** the box',
  core: '**출발점에서 떨어져 나오다.** 처음엔 붙어 있었지만 지금은 떨어져 나와 있다. 장소·시간의 출발점, 무엇이 나온 곳(출처·원인), 떨어져 있으니 분리·구별.',
  s: [
    { m: '(장소·시간) ~에서, ~부터', why: '출발점 그대로.', ex: [
      { s: 'Process writing shifts the emphasis in teaching writing from evaluation to revision.', src: '2026학년도 9월 모평 34번', k: '과정 중심 글쓰기는 글쓰기 교육의 중점을 평가**에서** 고쳐 쓰기로 옮긴다.' },
      { s: 'The museum is open from nine in the morning.', k: '박물관은 아침 9시**부터** 연다.' }] },
    { m: '(출처·원인) ~에게서 나온, ~ 때문에', why: '무엇이 나온 곳. suffer from = ~로 고통받다(고통이 나온 곳), result from = ~에서 비롯되다.', ex: [
      { s: 'Suppose we know that Paula suffers from a severe phobia.', src: '2020학년도 수능 32번', k: 'Paula가 심한 공포증**으로** 고통받는다는 것을 안다고 해 보자.' },
      { s: 'Hence, places can be full of tourists and thus suffer from overtourism.', src: '2024학년도 수능 22번', k: '그래서 어떤 곳은 관광객으로 가득 차 과잉 관광**으로** 몸살을 앓을 수 있다.' }] },
    { m: '(분리·구별) ~와 떨어져, ~와 달리', why: '출발점에서 떨어져 나와 있다. different from = ~와 다른, prevent(keep, stop) A from -ing = A를 그 행동에서 떼어 놓다 → ~하지 못하게 막다.', ex: [
      { s: 'A domestic population could be created quickly that would be quite different from the initial wild ancestors.', src: '2027학년도 9월 모평 34번', k: '처음의 야생 조상**과는** 꽤 다른 가축 집단이 빠르게 만들어질 수 있었다.' },
      { s: 'Rules do not prevent people from playing baseball; they create the very practice that allows people to play baseball.', src: '2025학년도 수능 34번', k: '규칙은 사람들이 야구를 하지 **못하게** 막지 않는다. 규칙은 사람들이 야구를 할 수 있게 하는 바로 그 활동을 만든다.' }] }
  ],
  ch: [
    { s: 'Lack of a standard interpretation or of an agreed reduction to rules will not prevent a paradigm from guiding research.', src: '2022학년도 수능 23번', k: '표준 해석이나 규칙으로의 합의된 환원이 없다고 해서 패러다임이 연구를 이끌지 **못하게** 되지는 않을 것이다.', a: 2 },
    { s: 'Most of the plastic in the ocean comes from land.', k: '바다의 플라스틱 대부분은 육지**에서** 나온다.', a: 1 }
  ] },

{ id: 'to', no: 2, c: 2, w: 'to', f: ['to'], cap: 'a ball rolling **to** the finish line',
  core: '**도착점까지 가서 닿다.** from이 출발점에서 떨어지는 그림이라면 to는 도착점에 닿는 그림. 장소의 도착점, 바뀌어 닿는 상태(결과), 행동이 가서 닿는 대상, 서로 맞대어 보는 비교.',
  s: [
    { m: '(도착점·방향) ~로, ~까지', why: '도착점 그대로.', ex: [
      { s: 'The butterflies help us grow some other plants because they carry pollen from flower to flower.', src: '2019학년도 수능 41번', k: '나비는 꽃가루를 이 꽃에서 저 꽃**으로** 옮겨서 우리가 다른 식물을 기르는 것을 돕는다.' },
      { s: 'She walked up to the door and knocked.', k: '그녀는 문**까지** 걸어가 노크했다.' }] },
    { m: '(결과·상태 변화) ~하게도, ~로 (바뀌다)', why: '어떤 상태에 가서 닿는다. to one’s surprise = 놀랍게도(놀람에 닿을 만큼), from A to B = A에서 B로.', ex: [
      { s: 'To my surprise, the shy boy won the speech contest.', k: '놀랍게**도** 그 수줍은 소년이 말하기 대회에서 우승했다.' },
      { s: 'The shift from analog to digital technology significantly influenced how music was produced.', src: '2024학년도 9월 모평 38번', k: '아날로그에서 디지털 기술**로**의 전환은 음악 만드는 방식에 큰 영향을 주었다.' }] },
    { m: '(대상) ~에게, ~에 대해', why: '행동이나 감정이 가서 닿는 대상. important to = ~에게 중요한, respond to = ~에 반응하다.', ex: [
      { s: 'This decision is very important to me.', k: '이 결정은 나**에게** 아주 중요하다.' },
      { s: 'Plants respond quickly to changes in light.', k: '식물은 빛의 변화**에** 빠르게 반응한다.' }] },
    { m: '(비교·대응) ~에 비해, ~에 빗대어', why: '두 개를 맞대어 본다. compared to = ~와 비교해, similar to = ~와 비슷한, prefer A to B = B보다 A를 좋아하다.', ex: [
      { s: 'An animal’s territory has an internal arrangement that Heini Hediger compared to the inside of a person’s house.', src: '2023학년도 9월 모평 31번', k: '동물의 영역에는 Heini Hediger가 사람의 집 안**에** 빗댄 내부 배치가 있다.' },
      { s: 'Many children prefer games over books, but some prefer books to games.', h: 0, k: '많은 아이가 책보다 게임을 좋아하지만, 어떤 아이들은 게임**보다** 책을 좋아한다.' }] }
  ],
  ch: [
    { s: 'This phenomenon leads to the notion of circularity in pitch perception, and is similar to circularity in colors.', src: '2026학년도 9월 모평 23번', h: 1, k: '이 현상은 음높이 지각의 순환성이라는 개념으로 이어지며, 색의 순환성**과** 비슷하다.', a: 3 },
    { s: 'The news came as a shock to everyone in the village.', k: '그 소식은 마을 사람 모두**에게** 충격이었다.', a: 2 }
  ] },

{ id: 'outof', no: 3, c: 2, w: 'out of', f: ['out of'], cap: 'a ball jumping **out of** the box',
  core: '**안에 있던 것이 경계 밖으로 나오다.** 그릇 밖으로 나오면 ~ 밖으로, 정상 상태 밖으로 벗어나면 ~을 벗어난·~이 떨어진, 재료 안에서 나와 만들어지면 ~로(재료), 마음속에서 나온 동기면 ~에서, 전체에서 몇 개를 꺼내면 ~ 중에서.',
  s: [
    { m: '~ 밖으로, ~에서 꺼내', why: '경계 밖으로 나오는 그림 그대로.', ex: [
      { s: 'I had to run out of the concert hall to settle down.', src: '2021학년도 수능 19번', k: '마음을 가라앉히려고 공연장 **밖으로** 뛰어나가야 했다.' },
      { s: 'He took a key out of his pocket.', k: '그는 주머니**에서** 열쇠를 꺼냈다.' }] },
    { m: '(상태를) 벗어난; ~이 다 떨어진', why: '정상인 범위 밖으로 나가 있다. out of control = 통제를 벗어난, out of date = 시대에 뒤떨어진, run out of = ~이 다 떨어지다.', ex: [
      { s: 'The car went out of control on the icy road.', k: '차가 빙판길에서 통제**를 벗어났다**.' },
      { s: 'We have run out of milk.', k: '우유가 다 **떨어졌다**.' }] },
    { m: '(재료·동기) ~로, ~에서', why: '재료 안에서 나와 만들어지고, 마음속 동기에서 행동이 나온다. out of curiosity = 호기심에서.', ex: [
      { s: 'The table is made out of old doors.', k: '그 탁자는 낡은 문짝**으로** 만들었다.' },
      { s: 'She opened the box out of curiosity.', k: '그녀는 호기심**에서** 상자를 열었다.' }] },
    { m: '(전체) ~ 중에서', why: '전체 안에서 몇 개를 꺼낸다.', ex: [
      { s: 'Nine out of ten students passed the test.', k: '학생 열 명 **중** 아홉 명이 시험에 붙었다.' }] }
  ],
  ch: [
    { s: 'Many people help strangers out of kindness, not for a reward.', k: '많은 사람이 보상이 아니라 친절한 마음**에서** 낯선 사람을 돕는다.', a: 2 },
    { s: 'The fire was soon out of control.', k: '불은 곧 손쓸 수 **없게** 되었다.', a: 1 }
  ] },

{ id: 'into', no: 4, c: 2, w: 'into', f: ['into'], cap: 'a ball dropping **into** the box',
  core: '**경계를 넘어 안으로 들어가다.** 공간 안으로 들어가면 ~ 안으로, 다른 상태 안으로 들어가면 ~로 바뀌다(turn into), 멈추지 못하고 들어가면 부딪히다(run into), 속으로 파고들면 조사·관심(look into, be into).',
  s: [
    { m: '~ 안으로', why: '들어가는 그림 그대로.', ex: [
      { s: 'A bird flew into the classroom.', k: '새 한 마리가 교실 **안으로** 날아 들어왔다.' }] },
    { m: '(변화) ~로 (바뀌다)', why: '다른 상태 안으로 들어간다. turn(change, transform) A into B, translate A into B, divide A into B.', ex: [
      { s: 'It’s like transforming yourself into a nonstick frying pan.', src: '2024학년도 수능 23번', k: '그것은 자신을 눌어붙지 않는 프라이팬**으로** 바꾸는 것과 같다.' },
      { s: 'Kleiber’s book, The Fire of Life, was published in 1961 and subsequently translated into German, Polish, Spanish, and Japanese.', src: '2026학년도 수능 26번', k: 'Kleiber의 책 The Fire of Life는 1961년에 출판되었고 이후 독일어, 폴란드어, 스페인어, 일본어**로** 번역되었다.' }] },
    { m: '(충돌·우연) ~에 부딪혀, 우연히 만나', why: '멈추지 못하고 안으로 들어간다. run into = ~와 부딪히다, 우연히 마주치다.', ex: [
      { s: 'The truck ran into a tree.', k: '트럭이 나무**를 들이받았다**.' },
      { s: 'I ran into an old friend at the market.', k: '시장에서 옛 친구를 **우연히 만났다**.' }] },
    { m: '(조사·관심) ~을 깊이 살피다, ~에 빠지다', why: '속으로 파고든다. look into = 조사하다, be into = ~에 빠져 있다, insight into = ~에 대한 통찰.', ex: [
      { s: 'The police are looking into the cause of the fire.', k: '경찰이 화재 원인을 **조사하고** 있다.' },
      { s: 'My brother is really into old movies these days.', k: '형은 요즘 옛날 영화**에** 푹 **빠져** 있다.' }] }
  ],
  ch: [
    { s: 'Here the Forestry Commission has drained, fertilized, and fenced extensive areas of wetlands to facilitate turning them into forests.', src: '2026학년도 9월 모평 35번', k: '여기서 산림청은 넓은 습지를 숲**으로** 바꾸기 쉽게 하려고 물을 빼고 비료를 주고 울타리를 쳤다.', a: 1 },
    { s: 'Scientists are looking into why some people never catch colds.', k: '과학자들은 왜 어떤 사람은 감기에 전혀 안 걸리는지 **조사하고** 있다.', a: 3 }
  ] },

{ id: 'over', no: 5, c: 2, w: 'over', f: ['over'], cap: 'a ball flying **over** the wall',
  core: '**무언가의 위를 덮듯이 호를 그리며 넘어가다.** 위를 넘어가면 ~ 너머로, 위를 덮으면 ~ 전체에, 한 기간을 처음부터 끝까지 넘어가면 ~ 동안, 기준선을 넘으면 ~ 넘게, 위에서 누르면 지배, 문제 위에 모여 다투면 ~을 두고, 다 넘어가면 끝난.',
  s: [
    { m: '~ 위로 넘어; ~ 전체를 덮어', why: '넘어가는(덮는) 그림 그대로.', ex: [
      { s: 'It threw itself up and over the rushing water above, but in vain.', src: '2020학년도 수능 41번', k: '그것은 위쪽의 세찬 물**을 넘으려고** 몸을 던졌지만 헛수고였다.' },
      { s: 'There was snow all over the mountain.', k: '산 **전체에** 눈이 덮여 있었다.' }] },
    { m: '(기간) ~ 동안 (내내)', why: '그 기간을 처음부터 끝까지 넘어간다. over time = 시간이 흐르면서.', ex: [
      { s: 'The village had changed a lot over time.', src: '2026학년도 수능 19번', k: '마을은 시간이 **흐르면서** 많이 변해 있었다.' },
      { s: 'Prices have doubled over the past ten years.', k: '지난 10년 **동안** 물가가 두 배가 되었다.' }] },
    { m: '(수량) ~ 넘게; (지배) ~에 대한', why: '기준선을 넘는다. 위에서 누른다. over 50 = 50 넘게, control over = ~에 대한 통제.', ex: [
      { s: 'Or control over ‘the most valued’? ‘Political’ systems may be about both, either, or conceivably neither.', src: '2021학년도 수능 40번', k: '아니면 ‘가장 가치 있는 것’**에 대한** 통제인가? ‘정치’ 체제는 둘 다일 수도, 둘 중 하나일 수도, 어쩌면 둘 다 아닐 수도 있다.' },
      { s: 'Over 300 people came to the concert.', k: '300명 **넘는** 사람이 음악회에 왔다.' }] },
    { m: '(주제) ~을 두고, ~에 관해', why: '문제 위에 모여 다툰다. argue(fight, worry) over ~ = ~을 두고 다투다(걱정하다).', ex: [
      { s: 'The two countries fought over the island for years.', k: '두 나라는 그 섬**을 두고** 여러 해 동안 싸웠다.' }] },
    { m: '끝난 (부사)', why: '끝까지 다 넘어갔다.', ex: [
      { s: 'The game was over before we arrived.', k: '우리가 도착하기 전에 경기가 **끝났다**.' }] }
  ],
  ch: [
    { s: 'As far as we know, the speed hasn’t changed over time.', src: '2021학년도 수능 32번', k: '우리가 아는 한 그 속도는 시간이 **흘러도** 변하지 않았다.', a: 1 },
    { s: 'Parents often argue over how much screen time children should have.', k: '부모들은 아이에게 화면을 얼마나 보게 할지**를 두고** 자주 다툰다.', a: 3 },
    { s: 'Over half of the students walk to school.', k: '학생의 절반 **넘게** 걸어서 등교한다.', a: 2 }
  ] },

{ id: 'under', no: 6, c: 2, w: 'under', f: ['under'], cap: 'a ball **under** the table',
  core: '**무언가의 아래에 덮여 있다.** 위치가 아래면 ~ 아래에, 수가 기준 아래면 ~ 미만, 힘이나 조건 아래 놓이면 ~을 받는(under pressure), 어떤 과정 아래 놓이면 ~ 중인(under construction).',
  s: [
    { m: '~ 아래에', why: '덮여 있는 그림 그대로.', ex: [
      { s: 'She hurriedly gathered her assignment leaving the shoe bag behind under the table.', src: '2024학년도 6월 모평 41번', k: '그녀는 신발 주머니를 탁자 **아래에** 둔 채 서둘러 과제를 챙겼다.' }] },
    { m: '(수량) ~ 미만', why: '기준선 아래.', ex: [
      { s: 'Children under 12 must be with an adult.', k: '12세 **미만** 어린이는 어른과 함께 있어야 한다.' }] },
    { m: '(영향·조건) ~을 받는, ~에 따라', why: '힘에 눌려 아래에 놓인다. under pressure = 압박을 받는, under the law = 법에 따라.', ex: [
      { s: 'It can turn a threat into a challenge and can help you do your best under pressure.', src: '2024학년도 9월 모평 31번', k: '그것은 위협을 도전으로 바꾸고 압박**을 받을 때도** 최선을 다하게 도와줄 수 있다.' },
      { s: 'Under the new rule, students can choose their own seats.', k: '새 규칙**에 따라** 학생들은 자리를 직접 고를 수 있다.' }] },
    { m: '(진행) ~ 중인', why: '어떤 과정 아래 놓여 있다. under construction = 공사 중인, under discussion = 논의 중인.', ex: [
      { s: 'I would love to join your club, but your website appears to be under construction.', src: '2023학년도 수능 18번', k: '동아리에 꼭 가입하고 싶은데, 웹사이트가 공사 **중인** 것 같습니다.' }] }
  ],
  ch: [
    { s: 'The plan is still under discussion.', k: '그 계획은 아직 논의 **중이다**.', a: 3 },
    { s: 'Many workers make poor decisions under stress.', k: '많은 직원이 스트레스**를 받으면** 잘못된 결정을 내린다.', a: 2 }
  ] },

{ id: 'in', no: 7, c: 2, w: 'in', f: ['in'], cap: 'a ball **in** the box',
  core: '**경계가 있는 공간 안에 들어 있다.** 공간 안, 시간의 테두리 안(연도·달·계절, ~ 뒤에), 어떤 상태 안(in danger), 분야나 방식의 테두리 안(in science, in English, in a ~ way).',
  s: [
    { m: '(공간) ~ 안에', why: '들어 있는 그림 그대로.', ex: [
      { s: 'The keys are in the top drawer.', k: '열쇠는 맨 위 서랍 **안에** 있다.' }] },
    { m: '(시간) ~에; ~ 뒤에', why: '시간의 테두리 안. 연도·달·계절 앞에 in. in + 기간 = (지금부터) ~ 뒤에.', ex: [
      { s: 'His science project was due in a few days and he had no idea where to start.', src: '2025학년도 6월 모평 19번', k: '과학 과제 마감이 며칠 **뒤**였는데 그는 어디서부터 시작해야 할지 몰랐다.' },
      { s: 'The bridge was built in 1932.', k: '그 다리는 1932년**에** 지어졌다.' }] },
    { m: '(상태) ~한 상태에', why: '어떤 상태 안에 들어가 있다. in need = 어려움에 처한, in danger = 위험에 처한.', ex: [
      { s: 'On the one hand, we respond strongly to aid a single individual in need.', src: '2019학년도 수능 22번', k: '한편으로 우리는 도움이 **필요한** 한 사람을 돕는 데에는 강하게 반응한다.' },
      { s: 'The old bridge is in poor condition.', k: '그 낡은 다리는 상태가 좋지 **않다**.' }] },
    { m: '(분야·방식) ~에서, ~로', why: '분야나 방식의 테두리 안. in science = 과학 분야에서, in English = 영어로, in a ~ way = ~한 방식으로.', ex: [
      { s: 'Yet she responded to the hardship in a constructive way.', src: '2024학년도 수능 41번', k: '그러나 그녀는 그 어려움에 건설적인 방식**으로** 대응했다.' },
      { s: 'Please write your answer in pencil.', k: '답은 연필**로** 쓰세요.' }] }
  ],
  ch: [
    { s: 'Emotions dispose one to see the world in a distorted way.', src: '2027학년도 6월 모평 35번', k: '감정은 사람이 세상을 왜곡된 방식**으로** 보게 만든다.', a: 3 },
    { s: 'The library will reopen in two weeks.', k: '도서관은 2주 **뒤에** 다시 문을 연다.', a: 1 },
    { s: 'Many species are now in danger of disappearing.', k: '많은 종이 지금 사라질 위험**에 처해** 있다.', a: 2 }
  ] },

{ id: 'out', no: 8, c: 2, w: 'out', f: ['out'], cap: 'walking **out** of the room',
  core: '**안에서 밖으로 나오다.** 밖으로 나가면 밖에, 숨어 있던 것이 밖으로 나오면 드러나다(find out, turn out), 있던 것이 다 나가 버리면 사라지다·다 떨어지다(sold out), 끝까지 다 나오면 끝까지 해내다(carry out), 사방으로 퍼져 나가면 나누어 주다(hand out).',
  s: [
    { m: '밖으로, 밖에서', why: '나오는 그림 그대로.', ex: [
      { s: 'Let’s eat out tonight.', k: '오늘 저녁엔 **밖에서** 먹자.' }] },
    { m: '(드러남) 알아내다, ~로 드러나다', why: '숨어 있던 것이 밖으로 나온다. find out = 알아내다, point out = 지적하다, turn out = ~로 밝혀지다.', ex: [
      { s: 'And this insight turned out to be particularly useful for zoo husbandry.', src: '2023학년도 9월 모평 31번', k: '그리고 이 통찰은 동물원 사육에 특히 쓸모 있는 것으로 **드러났다**.' },
      { s: 'She found out the truth from a letter.', k: '그녀는 편지로 진실을 **알아냈다**.' }] },
    { m: '(사라짐) 다 없어지다, 꺼지다', why: '있던 것이 다 밖으로 나가 버린다. sold out = 다 팔린, put out = (불을) 끄다, die out = 멸종하다.', ex: [
      { s: 'The tickets sold out in ten minutes.', k: '표가 10분 만에 **매진되었다**.' },
      { s: 'Many species have died out because of climate change.', k: '기후 변화 때문에 많은 종이 **멸종했다**.' }] },
    { m: '(끝까지·퍼짐) 해내다, 나누어 주다', why: '끝까지 다 나오고, 사방으로 퍼져 나간다. carry out = 수행하다, work out = 풀어내다, hand out = 나누어 주다.', ex: [
      { s: 'You can carry out an experiment to see for yourself.', src: '2021학년도 수능 24번', k: '직접 확인하려면 실험을 **해 볼** 수 있다.' },
      { s: 'The teacher handed out the test papers.', k: '선생님이 시험지를 **나누어 주었다**.' }] }
  ],
  ch: [
    { s: 'Scientists finally figured out why the bridge collapsed.', k: '과학자들은 마침내 다리가 무너진 까닭을 **알아냈다**.', a: 1 },
    { s: 'The candles went out one by one.', k: '촛불이 하나씩 **꺼졌다**.', a: 2 }
  ] },

{ id: 'down', no: 9, c: 2, w: 'down', f: ['down'], cap: 'a ball rolling **down** the stairs',
  core: '**위에서 아래로 내려가다.** 위치가 내려가면 아래로, 수나 힘이 내려가면 줄다(slow down, cut down), 내려와 한곳에 자리 잡으면 고정·기록(settle down, write down), 맨 아래까지 내려앉으면 무너지다·멈추다(break down, shut down).',
  s: [
    { m: '아래로', why: '내려가는 그림 그대로.', ex: [
      { s: 'He sat down on the bench.', k: '그는 벤치에 **앉았다**.' }] },
    { m: '(감소) 줄이다, 낮추다', why: '수나 힘이 내려간다.', ex: [
      { s: 'For example, the transition from magnetic stripe to embedded chip slightly slowed down transactions, sometimes frustrating customers in a hurry.', src: '2023학년도 9월 모평 34번', k: '예를 들어 마그네틱 띠에서 내장 칩으로 바뀌면서 거래가 조금 **느려져**, 바쁜 손님을 답답하게 하기도 했다.' },
      { s: 'The doctor told him to cut down on sugar.', k: '의사는 그에게 설탕을 **줄이라고** 했다.' }] },
    { m: '(고정·진정) 자리 잡다, 적어 두다', why: '내려와서 한곳에 붙는다. settle down = 정착하다, 마음을 가라앉히다, write down = 적어 두다.', ex: [
      { s: 'After years of travel, she settled down in a small town.', k: '여러 해 여행한 끝에 그녀는 작은 마을에 **정착했다**.' },
      { s: 'Write down the new words in your notebook.', k: '새 단어를 공책에 **적어 둬**.' }] },
    { m: '(완전히 멈춤) 무너지다, 고장 나다', why: '맨 아래까지 내려앉는다. break down = 고장 나다, 무너지다, shut down = 문을 닫다.', ex: [
      { s: 'At the next step in the argument, however, the analogy breaks down.', src: '2024학년도 수능 34번', k: '그러나 논증의 다음 단계에서 그 비유는 **무너진다**.' },
      { s: 'The factory shut down last year.', k: '그 공장은 작년에 **문을 닫았다**.' }] }
  ],
  ch: [
    { s: 'The car broke down on the way to the airport.', k: '공항 가는 길에 차가 **고장 났다**.', a: 3 },
    { s: 'Please turn down the music.', k: '음악 소리 좀 **줄여** 줘.', a: 1 }
  ] },

{ id: 'up', no: 10, c: 2, w: 'up', f: ['up'], cap: 'a balloon going **up**',
  core: '**아래에서 위로 올라가다.** 위치가 올라가면 위로, 수나 힘이 올라가면 늘다(speed up), 위 끝까지 꽉 차면 완전히·다(use up, give up), 보이는 곳으로 올라오면 나타나다(show up, come up with).',
  s: [
    { m: '위로', why: '올라가는 그림 그대로.', ex: [
      { s: 'The balloon rose up into the sky.', k: '풍선이 하늘로 **올라갔다**.' }] },
    { m: '(증가) 오르다, 높이다', why: '수나 힘이 올라간다. speak up = 크게 말하다.', ex: [
      { s: 'Prices went up again this month.', k: '이달에 물가가 또 **올랐다**.' },
      { s: 'Can you speak up? I can’t hear you.', k: '좀 **크게** 말해 줄래? 안 들려.' }] },
    { m: '(완전히) 다 ~하다; 끝내다', why: '위 끝까지 꽉 찬다. use up = 다 써 버리다, give up = 놓아 버리다(포기하다), end up = 결국 ~하게 되다.', ex: [
      { s: 'Architecture became his main interest, but he did not give up painting.', src: '2022학년도 수능 26번', k: '건축이 그의 주된 관심사가 되었지만 그는 그림을 **그만두지** 않았다.' },
      { s: 'We used up all the paper.', k: '종이를 **다 써 버렸다**.' }] },
    { m: '(나타남) 나타나다, 떠오르다', why: '보이는 곳으로 올라온다. show up = 나타나다, come up with = (생각을) 떠올리다.', ex: [
      { s: 'Many families show up to help.', src: '2024학년도 6월 모평 32번', k: '많은 가족이 도우러 **온다**.' },
      { s: 'She came up with a clever idea.', k: '그녀는 기발한 생각을 **떠올렸다**.' }] }
  ],
  ch: [
    { s: 'Don’t give up before you try.', k: '해 보기도 전에 **포기하지** 마.', a: 2 },
    { s: 'Only five people showed up for the meeting.', k: '회의에 다섯 명만 **나타났다**.', a: 3 }
  ] },

{ id: 'off', no: 11, c: 2, w: 'off', f: ['off'], cap: 'a leaf falling **off** the branch',
  core: '**붙어 있던 곳에서 떨어져 나가다.** 몸이 떨어져 나가면 내리다·떠나다(get off, set off), 전기나 계획에서 떨어지면 끄다·취소하다(turn off, call off), 값에서 떨어지면 할인, 일에서 떨어지면 쉬는(a day off).',
  s: [
    { m: '(분리) 떨어져, 떼어', why: '떨어져 나가는 그림 그대로. take off = 벗다, drop off = 내려놓다.', ex: [
      { s: 'Take off your shoes at the door.', k: '현관에서 신발을 **벗어**.' },
      { s: 'Just drop off the items there during usual library hours from December 4 to 23.', src: '2021학년도 수능 18번', k: '12월 4일부터 23일까지 평소 도서관 운영 시간에 그곳에 물건을 **두고 가시면** 됩니다.' }] },
    { m: '(출발) 떠나다', why: '있던 곳에서 떨어져 나간다. set off = 출발하다, take off = 이륙하다(→ 갑자기 잘되다, 급격히 퍼지다).', ex: [
      { s: 'We set off early in the morning.', k: '우리는 아침 일찍 **출발했다**.' },
      { s: 'It spreads outward, in a manner not unlike transmissible disease, which itself typically “takes off” in cities.', src: '2023학년도 수능 32번', k: '그것은 전염병과 다르지 않은 방식으로 바깥으로 퍼지는데, 전염병 자체도 대개 도시에서 “**급격히 퍼진다**”.' }] },
    { m: '(중단) 끄다, 취소하다', why: '전기나 계획에서 떨어진다. turn off = 끄다, call off = 취소하다.', ex: [
      { s: 'Turn off the lights when you leave.', k: '나갈 때 불을 **꺼**.' },
      { s: 'The game was called off because of rain.', k: '경기가 비 때문에 **취소되었다**.' }] },
    { m: '(값·일에서 떨어짐) 할인, 쉬는', why: '값에서 떨어져 나간 만큼 = 할인, 일에서 떨어진 날 = 쉬는 날.', ex: [
      { s: 'All shoes are 30 percent off this week.', k: '이번 주에는 모든 신발이 30퍼센트 **할인**이다.' },
      { s: 'I have the day off tomorrow.', k: '나는 내일 **쉬는** 날이야.' }] }
  ],
  ch: [
    { s: 'The concert was called off at the last minute.', k: '공연이 마지막 순간에 **취소되었다**.', a: 2 },
    { s: 'The plane took off an hour late.', k: '비행기가 한 시간 늦게 **이륙했다**.', a: 1 }
  ] },

{ id: 'on', no: 12, c: 2, w: 'on', f: ['on'], cap: 'a cup **on** the table',
  core: '**표면에 붙어 닿아 있다.** 위에 닿아 있으면 ~ 위에, 무엇에 기대어 붙어 있으면 의존(depend on), 붙은 채 끊기지 않으면 계속(go on), 주제에 딱 붙어 있으면 ~에 관한, 전기가 붙어 있으면 켜진.',
  s: [
    { m: '(접촉) ~ 위에, ~에 붙어', why: '닿아 있는 그림 그대로. 벽이나 천장에 붙어 있어도 on.', ex: [
      { s: 'Jenny, his three-year-old toddler, was drawing a big circle on a piece of paper.', src: '2023학년도 9월 모평 19번', k: '세 살배기 딸 Jenny가 종이 **위에** 커다란 동그라미를 그리고 있었다.' },
      { s: 'There is a map of the world on the wall.', k: '벽**에** 세계 지도가 붙어 있다.' }] },
    { m: '(의존) ~에 기대어, ~에 달려', why: '무엇에 기대어 붙어 있다. depend on, rely on, be based on, live on.', ex: [
      { s: 'Internalization depends on supports for autonomy.', src: '2025학년도 6월 모평 30번', k: '내면화는 자율성에 대한 지원**에 달려 있다**.' },
      { s: 'Exhaustion is overcome in different ways based on its severity.', src: '2025학년도 6월 모평 23번', k: '탈진은 그 심한 정도**에 따라** 다른 방식으로 극복된다.' }] },
    { m: '(계속) 계속해서', why: '붙은 채 끊기지 않는다. go on, keep on, carry on.', ex: [
      { s: 'The meeting went on for three hours.', k: '회의는 세 시간 동안 **계속되었다**.' }] },
    { m: '(주제·초점) ~에 관한, ~에 (집중)', why: '그 주제에 딱 붙어 있다. a book on history = 역사에 관한 책, focus on = ~에 집중하다.', ex: [
      { s: 'Instead, I should focus on myself and my own improvement.', src: '2021학년도 수능 19번', k: '대신 나는 나 자신과 나의 발전**에** 집중해야 한다.' },
      { s: 'She gave a lecture about climate change, and later wrote a book on it.', h: 0, k: '그녀는 기후 변화에 대해 강의했고, 나중에 그것**에 관한** 책을 썼다.' }] },
    { m: '(작동) 켜진, 진행 중인', why: '전기가 붙어 있다.', ex: [
      { s: 'Leave the light on, please.', k: '불을 **켜** 둬.' }] }
  ],
  ch: [
    { s: 'The success of the project depends on teamwork.', k: '그 프로젝트의 성공은 팀워크**에 달려 있다**.', a: 1 },
    { s: 'He wrote several books about ancient history and one on modern art.', k: '그는 고대사에 대한 책을 여러 권, 현대 미술**에 관한** 책을 한 권 썼다.', a: 3 },
    { s: 'Despite the rain, the players played on.', k: '비가 오는데도 선수들은 **계속** 경기했다.', a: 2 }
  ] },

{ id: 'for', no: 13, c: 2, w: 'for', f: ['for'], cap: 'reaching **for** the star',
  core: '**무언가를 향해 손을 뻗고 있다(아직 닿지는 않았다).** to가 도착해서 닿는 그림이라면 for는 향하기만 하는 그림. 얻으려고 향하면 목적·대상, 가려고 향하면 방향, 맞바꾸려고 향하면 교환·대가, 끝을 향해 이어지면 기간, 결과가 원인을 향하면 이유.',
  s: [
    { m: '(목적·대상) ~을 위해, ~을 얻으려고', why: '원하는 것을 향해 있다. look for, wait for, ask for, search for.', ex: [
      { s: 'She began eagerly searching for them.', src: '2022학년도 수능 19번', k: '그녀는 그것들을 열심히 **찾기** 시작했다.' },
      { s: 'Garcia stood outside Frontcountry Mall, waiting for his brother, Jeff.', src: '2025학년도 6월 모평 45번', k: 'Garcia는 Frontcountry 쇼핑몰 밖에 서서 형 Jeff를 **기다렸다**.' }] },
    { m: '(방향) ~을 향해, ~행', why: '가려는 쪽을 향해 있다. leave for = ~로 떠나다.', ex: [
      { s: 'The train for Busan leaves at noon.', k: '부산**행** 기차는 정오에 떠난다.' }] },
    { m: '(교환·대가) ~의 값으로, ~에 대해', why: '무엇과 맞바꾸려고 향한다. pay for = ~의 값을 치르다, thank A for B = B에 대해 A에게 고마워하다.', ex: [
      { s: 'I paid ten dollars for this book.', k: '이 책**값으로** 10달러를 냈다.' },
      { s: 'Thank you for your help.', k: '도와준 것**에 대해** 고마워.' }] },
    { m: '(기간) ~ 동안', why: '그 기간 끝을 향해 쭉 이어진다.', ex: [
      { s: 'His buildings influenced other architects for centuries.', src: '2022학년도 수능 26번', k: '그의 건물은 수백 년 **동안** 다른 건축가들에게 영향을 주었다.' },
      { s: 'Gregor Mendel’s 1865 theories of genetic heredity were correct but ignored for 35 years.', src: '2024학년도 9월 모평 35번', k: 'Gregor Mendel의 1865년 유전 이론은 옳았지만 35년 **동안** 무시되었다.' }] },
    { m: '(이유·찬성) ~ 때문에, ~로; ~에 찬성하여', why: '결과가 원인 쪽을 향한다. famous for = ~로 유명한. for와 against = 찬성과 반대.', ex: [
      { s: 'The city is famous for its old temples.', k: '그 도시는 오래된 절**로** 유명하다.' },
      { s: 'Are you for the plan, or against it?', k: '그 계획에 **찬성**이야, 반대야?' }] }
  ],
  ch: [
    { s: 'Therefore, we are asking for parent volunteers to help with directing traffic.', src: '2024학년도 9월 모평 18번', k: '그래서 교통 안내를 도와주실 학부모 자원봉사자를 **요청드립니다**.', a: 0 },
    { s: 'She has lived in this town for twenty years.', k: '그녀는 이 마을에서 20년 **동안** 살았다.', a: 3 },
    { s: 'He was fined for parking in the wrong place.', k: '그는 엉뚱한 곳에 주차**해서** 벌금을 냈다.', a: 4 }
  ] },

{ id: 'against', no: 14, c: 2, w: 'against', f: ['against'], cap: 'pushing **against** the wall',
  core: '**맞서는 힘에 부딪쳐 버티다.** 반대쪽에서 미는 힘이면 반대·거슬러, 벽에 몸을 맞대면 ~에 기대어, 배경에 맞대어 보면 ~을 배경으로·~와 견주어, 위험에 맞서 막으면 ~에 대비하여.',
  s: [
    { m: '~에 반대하여, ~에 맞서, ~을 거슬러', why: '맞서는 그림 그대로.', ex: [
      { s: 'Dorothy and her three friends work hard to get to the Emerald City, overcoming barriers, persisting against all adversaries.', src: '2024학년도 6월 모평 31번', k: 'Dorothy와 세 친구는 장애물을 넘고 모든 적**에 맞서** 버티며 에메랄드 시에 가려고 애쓴다.' },
      { s: 'Most of the villagers voted against the new dam.', k: '마을 사람 대부분이 새 댐에 **반대** 표를 던졌다.' }] },
    { m: '~에 기대어, ~에 부딪혀', why: '몸을 맞대고 있다.', ex: [
      { s: 'He leaned his bike against the wall.', k: '그는 자전거를 벽**에 기대어** 세웠다.' },
      { s: 'The rain was beating against the window.', k: '빗방울이 창문**에** 세차게 **부딪히고** 있었다.' }] },
    { m: '(비교·배경) ~와 견주어, ~을 배경으로', why: '두 개를 맞대어 놓는다. balance A against B = A를 B와 견주어 균형을 잡다.', ex: [
      { s: 'This is something that planners and stakeholders will need to balance against potential financial gain.', src: '2026학년도 수능 22번', k: '이것은 계획자와 이해관계자가 잠재적인 금전 이익**과 견주어** 균형을 잡아야 할 문제다.' },
      { s: 'The white tower stood out against the blue sky.', k: '하얀 탑이 파란 하늘**을 배경으로** 두드러졌다.' }] },
    { m: '(대비·방지) ~에 대비하여, ~을 막아', why: '위험에 맞서 막는다. protect A against B = B로부터 A를 지키다.', ex: [
      { s: 'Vaccines protect us against many diseases.', k: '백신은 여러 질병**으로부터** 우리를 지켜 준다.' }] }
  ],
  ch: [
    { s: 'Salmon swim against the current to lay their eggs.', k: '연어는 알을 낳으려고 물살**을 거슬러** 헤엄친다.', a: 0 },
    { s: 'Wear a hat to protect your face against the sun.', k: '햇빛**으로부터** 얼굴을 지키려면 모자를 써.', a: 3 }
  ] },

{ id: 'before', no: 15, c: 2, w: 'before', f: ['before'], cap: 'one runner **before** the others',
  core: '**앞에 있다.** 시간의 앞은 ~ 전에, 순서의 앞은 ~보다 먼저(우선), 공간에서 누군가의 앞이면 ~ 앞에서(청중·판사 앞).',
  s: [
    { m: '(시간) ~ 전에', why: '시간 줄에서 앞.', ex: [
      { s: 'Long before we had the writings of the prophets, we had the writings of the profits.', src: '2020학년도 수능 24번', k: '예언자의 글을 갖기 훨씬 **전에** 우리에게는 이익(장사)의 글이 있었다.' },
      { s: 'Katie and Sarah hugged each other tightly and laughed the way they always did before.', src: '2027학년도 9월 모평 19번', k: 'Katie와 Sarah는 서로 꼭 껴안고 **예전에** 늘 그랬던 것처럼 웃었다.' }] },
    { m: '(순서·중요도) ~보다 먼저, ~보다 우선', why: '줄 세웠을 때 앞.', ex: [
      { s: 'He always puts his family before his work.', k: '그는 늘 일**보다** 가족을 **먼저** 생각한다.' }] },
    { m: '(공간) ~ 앞에서', why: '주로 사람 앞에 서는 장면. before a judge = 판사 앞에.', ex: [
      { s: 'She had to speak before a large audience.', k: '그녀는 많은 청중 **앞에서** 말해야 했다.' }] }
  ],
  ch: [
    { s: 'Safety comes before speed.', k: '안전이 속도**보다 먼저**다.', a: 1 },
    { s: 'Mathematics had been going on for a long time before the dashes and squiggles were invented.', src: '2026학년도 9월 모평 34번', k: '줄표와 구불구불한 기호가 발명되기 **전에도** 수학은 오랫동안 이어져 왔다.', a: 0 }
  ] },

{ id: 'after', no: 16, c: 2, w: 'after', f: ['after'], cap: 'running **after** the ball',
  core: '**뒤에 있다, 뒤를 따라가다.** 시간의 뒤는 ~ 후에, 앞서가는 것을 뒤따르면 ~을 쫓아(run after), 뒤에서 지켜보며 따라가면 돌보다(look after), 앞사람을 따라 하면 ~의 이름을 따서(named after)·닮다(take after).',
  s: [
    { m: '(시간·순서) ~ 후에, ~ 다음에', why: '시간 줄에서 뒤.', ex: [
      { s: 'After the war, the city was rebuilt.', k: '전쟁 **후에** 도시가 다시 세워졌다.' }] },
    { m: '(추구) ~을 뒤쫓아, ~을 노려', why: '앞서가는 것을 따라간다. run(chase) after = 쫓아가다, be after = ~을 노리다.', ex: [
      { s: 'The dog ran after the ball.', k: '개가 공**을 쫓아** 달려갔다.' },
      { s: 'Many companies are after young customers.', k: '많은 회사가 젊은 고객**을 노린다**.' }] },
    { m: '(look after) 돌보다', why: '뒤에서 지켜보며 따라간다.', ex: [
      { s: 'Who will look after your cat while you are away?', k: '너 없는 동안 고양이는 누가 **돌봐**?' }] },
    { m: '(본뜸) ~의 이름을 따서, ~을 닮아', why: '앞사람의 뒤를 따른다. named after = ~의 이름을 따서 지은, take after = ~을 닮다.', ex: [
      { s: 'The street was named after a famous poet.', k: '그 거리는 유명한 시인**의 이름을 따서** 지었다.' },
      { s: 'She takes after her grandmother.', k: '그녀는 할머니를 **닮았다**.' }] }
  ],
  ch: [
    { s: 'The new planet was named after a Greek goddess.', k: '새 행성은 그리스 여신**의 이름을 따서** 지었다.', a: 3 },
    { s: 'Nurses look after patients day and night.', k: '간호사들은 밤낮으로 환자를 **돌본다**.', a: 2 }
  ] },

{ id: 'about', no: 17, c: 2, w: 'about', f: ['about'], cap: 'bees flying **about** the hive',
  core: '**무언가의 둘레에 흩어져 있다.** 중심 둘레 이곳저곳이면 여기저기, 주제 둘레를 맴돌면 ~에 대해, 정확한 숫자 둘레면 대략, 막 일어날 일 바로 둘레에 와 있으면 막 ~하려는(be about to).',
  s: [
    { m: '~에 대해, ~에 관한', why: '주제 둘레를 맴돈다.', ex: [
      { s: 'This book is about a girl who travels in time.', k: '이 책은 시간 여행을 하는 소녀**에 관한** 이야기다.' }] },
    { m: '대략, 약', why: '정확한 숫자 둘레.', ex: [
      { s: 'But cast shadows do not appear in Western art until about 400 BCE in Athens.', src: '2025학년도 6월 모평 24번', k: '그러나 드리운 그림자는 **약** 기원전 400년 아테네에 이르러서야 서양 미술에 나타난다.' }] },
    { m: '(be about to) 막 ~하려는 참이다', why: '그 일 바로 둘레에 와 있다.', ex: [
      { s: 'She was about to give up when she got to the top.', src: '2023학년도 6월 모평 19번', k: '그녀가 막 포기하**려던 참에** 꼭대기에 다다랐다.' },
      { s: 'Her life-long dream to find rare fossils of dinosaurs was about to come true.', src: '2022학년도 수능 19번', k: '희귀한 공룡 화석을 찾겠다는 그녀의 평생 꿈이 막 이루어지**려는 참이었다**.' }] },
    { m: '여기저기, 이리저리', why: '중심 둘레 이곳저곳.', ex: [
      { s: 'Children were running about in the yard.', k: '아이들이 마당에서 **이리저리** 뛰어다니고 있었다.' }] }
  ],
  ch: [
    { s: 'They were about to visit one of the world’s most famous art galleries.', src: '2023학년도 9월 모평 43번', k: '그들은 세계에서 가장 유명한 미술관 중 한 곳을 막 방문하**려던 참이었다**.', a: 2 },
    { s: 'It takes about two hours to get there by train.', k: '거기까지 기차로 **약** 두 시간 걸린다.', a: 1 },
    { s: 'We talked about our plans for the summer.', k: '우리는 여름 계획**에 대해** 이야기했다.', a: 0 }
  ] },

{ id: 'around', no: 18, c: 2, w: 'around', f: ['around'], cap: 'the moon going **around** the earth',
  core: '**중심을 빙 둘러 돌다.** 둘레를 돌면 ~ 둘레를, 이곳저곳 돌면 여기저기, 정확한 숫자 둘레면 대략(around six), 중심축을 두고 돌면 ~을 중심으로(revolve around).',
  s: [
    { m: '~ 둘레에, ~을 돌아', why: '도는 그림 그대로.', ex: [
      { s: 'The earth moves around the sun.', k: '지구는 태양 **둘레를** 돈다.' }] },
    { m: '여기저기, 주위를', why: '이곳저곳을 돈다. look around = 둘러보다.', ex: [
      { s: 'Uncertain, she awkwardly looked around at her surroundings.', src: '2026학년도 수능 19번', k: '확신이 없어서 그녀는 어색하게 **주위를 둘러보았다**.' }] },
    { m: '대략, ~쯤', why: '정확한 숫자 둘레.', ex: [
      { s: 'Let’s meet around six.', k: '여섯 시**쯤** 만나자.' }] },
    { m: '~을 중심으로', why: '중심축을 두고 돈다. revolve around = ~을 중심으로 돌아가다, be organized around = ~을 중심으로 짜이다.', ex: [
      { s: 'The Nuer are a cattle-raising people, whose everyday lives revolve around their cattle.', src: '2020학년도 수능 26번', k: '누에르족은 소를 기르는 민족으로, 그들의 일상은 소**를 중심으로** 돌아간다.' }] }
  ],
  ch: [
    { s: 'His whole life revolves around music.', k: '그의 삶 전체가 음악**을 중심으로** 돌아간다.', a: 3 },
    { s: 'Around 200 people came to the opening.', k: '개막식에 200명**쯤** 왔다.', a: 2 }
  ] },

{ id: 'at', no: 19, c: 2, w: 'at', f: ['at'], cap: 'an arrow **at** the target',
  core: '**한 점을 콕 짚다.** 장소의 한 점은 ~에서, 시간의 한 점은 ~에(at nine), 목표의 한 점을 노리면 ~을 겨냥해(look at, aim at), 어떤 상태의 한 점에 있으면 ~ 중인(at risk, at work), 눈금 위의 한 점이면 ~의 속도·값으로.',
  s: [
    { m: '(지점·시점) ~에서, ~에', why: '한 점 그대로. 넓은 공간이 아니라 한 지점으로 볼 때 at.', ex: [
      { s: 'The class starts at nine.', k: '수업은 9시**에** 시작한다.' },
      { s: 'He works at a small bakery.', k: '그는 작은 빵집**에서** 일한다.' }] },
    { m: '(목표) ~을 겨냥해, ~을 향해', why: '한 점을 노린다. look at, stare at, point at, aim at.', ex: [
      { s: 'Christine stared at the bread mixture in the bowl.', src: '2027학년도 수능 19번', k: 'Christine은 그릇 안의 빵 반죽**을** 빤히 **바라보았다**.' },
      { s: 'Garcia asked, pointing at a patterned red shirt and yellow pants he had found in the store.', src: '2025학년도 6월 모평 41번', k: 'Garcia가 가게에서 찾은 무늬 있는 빨간 셔츠와 노란 바지**를 가리키며** 물었다.' }] },
    { m: '(상태) ~ 중인, ~에 처한', why: '어떤 상태의 한 점에 있다. at risk = 위험에 처한, at peace = 평화로운, at work = 일하는 중.', ex: [
      { s: 'Thousands of animals are at risk of losing their homes.', k: '수천 마리 동물이 집을 잃을 **위험에 처해** 있다.' }] },
    { m: '(속도·값·비율) ~으로', why: '눈금 위의 한 점. at a speed of ~, at a low price.', ex: [
      { s: 'The train was traveling at 300 kilometers per hour.', k: '기차는 시속 300킬로미터**로** 달리고 있었다.' },
      { s: 'We bought the house at a good price.', k: '우리는 그 집을 좋은 값**에** 샀다.' }] }
  ],
  ch: [
    { s: 'He was about to give up when he looked at the sea one last time.', src: '2019학년도 수능 19번', k: '그가 막 포기하려던 참에 마지막으로 바다**를 바라보았다**.', a: 1 },
    { s: 'Children who sleep poorly are at greater risk of obesity.', k: '잠을 잘 못 자는 아이는 비만 **위험이** 더 크다.', a: 2 }
  ] },

{ id: 'away', no: 20, c: 2, w: 'away', f: ['away'], cap: 'a bird flying **away**',
  core: '**있던 곳에서 점점 멀어지다.** 멀어지는 움직임은 떠나다·치우다, 멀어진 거리는 ~ 떨어져(10 minutes away), 멀어지다 마침내 안 보이면 사라지다(fade away), 손에서 멀어지면 줘 버리다(give away).',
  s: [
    { m: '멀리, 떠나서, 치워', why: '멀어지는 그림 그대로.', ex: [
      { s: 'Christine sighed loudly and pushed the bowl away.', src: '2027학년도 수능 19번', k: 'Christine은 크게 한숨을 쉬고 그릇을 **밀어냈다**.' },
      { s: 'Put your phone away during class.', k: '수업 중에는 휴대 전화를 **치워** 둬.' }] },
    { m: '(거리·시간) ~ 떨어져, ~ 남아', why: '멀어진 만큼의 거리.', ex: [
      { s: 'Ellen suddenly realized that her father’s birthday was just two days away.', src: '2024학년도 6월 모평 43번', k: 'Ellen은 아버지 생신이 겨우 이틀 **남았다는** 것을 문득 깨달았다.' },
      { s: 'The beach is only ten minutes away.', k: '해변은 10분 **거리**밖에 안 된다.' }] },
    { m: '(사라짐) 점점 사라져, 줘 버려', why: '멀어져 마침내 보이지 않는다. fade away = 서서히 사라지다, give away = 거저 주다.', ex: [
      { s: 'The sound of the music slowly faded away.', k: '음악 소리가 천천히 **사라졌다**.' },
      { s: 'He gave away most of his money to the poor.', k: '그는 재산 대부분을 가난한 사람들에게 **나누어 주었다**.' }] }
  ],
  ch: [
    { s: 'The town is about fifty kilometers away from the sea.', k: '그 마을은 바다에서 약 50킬로미터 **떨어져** 있다.', a: 1 },
    { s: 'Over the years, the old customs have faded away.', k: '세월이 흐르며 옛 풍습이 **사라졌다**.', a: 2 }
  ] },

{ id: 'beyond', no: 21, c: 2, w: 'beyond', f: ['beyond'], cap: 'a village **beyond** the mountain',
  core: '**경계를 넘어 그 너머에 있다.** 공간의 경계 너머는 ~ 저편에, 능력이나 범위의 경계를 넘으면 ~을 넘어선·~할 수 없는(beyond description), 말한 범위를 넘으면 ~ 이상으로.',
  s: [
    { m: '(공간) ~ 너머에, ~ 저편에', why: '너머의 그림 그대로.', ex: [
      { s: 'There is a small village beyond the hills.', k: '언덕 **너머에** 작은 마을이 있다.' }] },
    { m: '(범위·한계) ~을 넘어선, ~할 수 없는', why: '능력이나 범위의 경계를 넘는다. beyond description = 말로 다 할 수 없는, beyond one’s reach = 손이 닿지 않는.', ex: [
      { s: 'The breathtaking scene that surrounded them was beyond description.', src: '2024학년도 수능 45번', k: '그들을 둘러싼 숨 막히는 풍경은 말로 **다 할 수 없었다**.' },
      { s: 'Now, the sun was beginning to set, and her goal was still far beyond her reach.', src: '2022학년도 수능 19번', k: '이제 해가 지기 시작했는데 그녀의 목표는 여전히 손이 **닿지 않는** 먼 곳에 있었다.' }] },
    { m: '(이외에) ~ 이상으로, ~ 말고도', why: '말한 범위 너머까지.', ex: [
      { s: 'They make meanings beyond what seems to be on offer.', src: '2023학년도 9월 모평 32번', k: '그들은 주어진 것처럼 보이는 것 **이상의** 의미를 만들어 낸다.' }] }
  ],
  ch: [
    { s: 'The causes of the accident were beyond our control.', k: '사고 원인은 우리가 **어찌할 수 없는** 것이었다.', a: 1 },
    { s: 'A thick forest lies beyond the river.', k: '강 **건너편에** 울창한 숲이 있다.', a: 0 }
  ] },

{ id: 'within', no: 22, c: 2, w: 'within', f: ['within'], cap: 'staying **within** the line',
  core: '**정해진 경계선 안쪽에 머물다.** in이 그냥 "안"이라면 within은 "선을 넘지 않고 그 안에"를 강조한다. 공간의 선 안, 시간의 선 안(~ 이내에), 능력·규칙의 선 안(~의 범위 안에서).',
  s: [
    { m: '(공간·집단) ~ 안에서', why: '경계선 안쪽 그대로.', ex: [
      { s: 'But sometimes frustration occurs within the boundaries of such ritualistic events.', src: '2026학년도 수능 40번', k: '그러나 때로는 그런 의식 같은 행사의 경계 **안에서** 좌절이 생긴다.' }] },
    { m: '(시간) ~ 이내에', why: '시간에 그은 선을 넘지 않는다.', ex: [
      { s: 'Make a reservation for any cruise departing within the next six months and enjoy a 15% discount.', src: '2025학년도 9월 모평 18번', k: '앞으로 6개월 **이내에** 출발하는 크루즈를 예약하고 15% 할인을 받으세요.' }] },
    { m: '(범위·한도) ~의 범위 안에서', why: 'within budget = 예산 안에서, within walking distance = 걸어갈 수 있는 거리에.', ex: [
      { s: 'The hotel is within walking distance of the station.', k: '호텔은 역에서 걸어갈 수 있는 **거리 안에** 있다.' },
      { s: 'We must finish the project within budget.', k: '우리는 예산 **안에서** 프로젝트를 끝내야 한다.' }] }
  ],
  ch: [
    { s: 'Please reply within three days.', k: '3일 **이내에** 답해 주세요.', a: 1 },
    { s: 'Doctors must act within the law.', k: '의사는 법의 테두리 **안에서** 행동해야 한다.', a: 2 }
  ] },

{ id: 'by', no: 23, c: 2, w: 'by', f: ['by'], cap: 'a tree **by** the house',
  core: '**바로 옆에 붙어 있다.** 공간의 옆은 ~ 옆에, 옆을 스쳐 가면 지나, 옆에서 일을 해 주면 행위자(~에 의해)·수단(~으로), 시간 옆에 와 닿으면 ~까지(기한), 둘을 나란히 놓고 재면 차이(~만큼)·단위(by the hour).',
  s: [
    { m: '~ 옆에; 지나서', why: '옆의 그림 그대로. pass by = 옆을 지나가다.', ex: [
      { s: 'She sat by the window.', k: '그녀는 창문 **옆에** 앉았다.' },
      { s: 'Time goes by so quickly.', k: '시간이 참 빨리 **지나간다**.' }] },
    { m: '(행위자) ~에 의해', why: '그 일을 옆에서 해 준 사람·원인. 수동태의 by.', ex: [
      { s: 'Darwin saw blushing as uniquely human, representing an involuntary physical reaction caused by embarrassment and self-consciousness in a social environment.', src: '2024학년도 6월 모평 34번', k: '다윈은 얼굴 붉힘을 사회적 환경에서 당황과 자의식**에 의해** 생기는 비자발적 신체 반응으로 보아 인간만의 것으로 여겼다.' }] },
    { m: '(수단) ~으로, ~함으로써', why: '옆에서 도와주는 수단. by bus = 버스로, by -ing = ~함으로써.', ex: [
      { s: 'International festivals bring tourists closer to the community by offering a highly interactive and engaging experience.', src: '2027학년도 9월 모평 35번', k: '국제 축제는 서로 주고받으며 빠져드는 경험을 제공**함으로써** 관광객을 지역 사회에 더 가까이 데려온다.' },
      { s: 'Experiences were ‘democratised’ by translating them into cheap images.', src: '2024학년도 9월 모평 34번', k: '경험은 값싼 이미지로 옮겨**짐으로써** ‘민주화’되었다.' }] },
    { m: '(기한) ~까지', why: '그 시간 옆에 와 닿아 있어야 한다. until(~까지 계속)과 다르다.', ex: [
      { s: 'Please hand in your report by Friday.', k: '금요일**까지** 보고서를 내세요.' }] },
    { m: '(차이·단위) ~만큼; ~ 단위로', why: '두 개를 나란히 놓고 잰다.', ex: [
      { s: 'Prices rose by 5 percent.', k: '물가가 5퍼센트 올랐다(5퍼센트**만큼**).' },
      { s: 'Workers here are paid by the hour.', k: '이곳 직원은 시간 **단위로** 급여를 받는다.' }] }
  ],
  ch: [
    { s: 'You can save energy by turning off unused lights.', k: '쓰지 않는 불을 끄**는 것으로** 에너지를 아낄 수 있다.', a: 2 },
    { s: 'The number of visitors fell by half.', k: '방문객 수가 절반**만큼** 줄었다.', a: 4 },
    { s: 'The application must be submitted by June 30.', k: '신청서는 6월 30일**까지** 내야 한다.', a: 3 }
  ] },

{ id: 'of', no: 24, c: 2, w: 'of', f: ['of'], cap: 'a slice **of** the pie',
  core: '**전체에서 떼어 낸 한 조각, 그리고 그 조각이 나온 전체.** A of B는 "B에 딸린 A"가 기본. 부분과 전체, 재료(made of), 내용·대상(the fear of failure = 실패에 대한 두려움), 떼어 냄(rob A of B).',
  s: [
    { m: '(소속·부분) ~의, ~ 중의', why: '조각과 전체 그대로.', ex: [
      { s: 'Some of the students were late.', k: '학생**들 중** 몇몇이 늦었다.' }] },
    { m: '(재료) ~로 된', why: 'made of = 재료가 그대로 보이는 경우(made from은 모양이 바뀐 경우).', ex: [
      { s: 'The bridge is made of stone.', k: '그 다리는 돌**로** 만들어졌다.' }] },
    { m: '(대상·내용) ~에 대한, ~라는', why: 'A of B에서 B가 A의 내용이나 대상. the fear of failure = 실패에 대한 두려움, aware of = ~을 아는.', ex: [
      { s: 'The fear of failure stops many people from trying.', k: '실패**에 대한** 두려움 때문에 많은 사람이 시도조차 하지 않는다.' },
      { s: 'Nor are painters themselves unaware of the fact.', src: '2027학년도 수능 34번', k: '화가들 자신도 그 사실**을** 모르지 않는다.' }] },
    { m: '(분리) ~을 떼어 내어, ~이 없는', why: '전체에서 조각을 떼어 낸다. rob(deprive) A of B = A에게서 B를 빼앗다, free of = ~이 없는.', ex: [
      { s: 'The thief robbed her of her bag.', k: '도둑이 그녀**에게서** 가방을 빼앗았다.' }] }
  ],
  ch: [
    { s: 'Now a former champion, she was thinking of retiring from boxing.', src: '2020학년도 수능 43번', k: '이제 전 챔피언이 된 그녀는 권투에서 은퇴하는 것**을** 생각하고 있었다.', a: 2 },
    { s: 'Lack of sleep deprives the brain of time to rest.', h: 1, k: '잠이 부족하면 뇌**에게서** 쉴 시간을 빼앗는다.', a: 3 }
  ] },

{ id: 'with', no: 25, c: 2, w: 'with', f: ['with'], cap: 'walking **with** a friend',
  core: '**두 개가 나란히 함께 있다.** 사람과 함께면 ~와 함께, 손에 함께 들면 도구(~으로), 몸에 함께 붙어 있으면 특징(~이 있는), 원인이 함께 있으면 ~ 때문에(shake with fear), 상대와 함께 붙으면 ~와(deal with, agree with).',
  s: [
    { m: '~와 함께', why: '나란히 있는 그림 그대로.', ex: [
      { s: 'I went to the museum with my sister.', k: '나는 언니**와 함께** 박물관에 갔다.' }] },
    { m: '(도구) ~을 가지고, ~으로', why: '손에 함께 든 것.', ex: [
      { s: 'She cut the paper with scissors.', k: '그녀는 가위**로** 종이를 잘랐다.' }] },
    { m: '(특징·소유) ~이 있는, ~을 가진', why: '몸에 함께 붙어 있는 것.', ex: [
      { s: 'He lives in a house with a big garden.', k: '그는 큰 정원**이 있는** 집에 산다.' }] },
    { m: '(원인) ~ 때문에, ~으로', why: '그 감정이나 상태가 함께 있어서. shake with fear = 두려움으로 떨다.', ex: [
      { s: 'The child was shaking with cold.', k: '아이는 추위**로** 떨고 있었다.' }] },
    { m: '(상대·관련) ~와, ~을', why: '상대와 함께 붙는다. deal with = ~을 다루다, be associated with = ~와 관련되다.', ex: [
      { s: 'How you focus your attention plays a critical role in how you deal with stress.', src: '2024학년도 수능 23번', k: '주의를 어떻게 모으느냐가 스트레스**를** 어떻게 다루느냐에 결정적인 역할을 한다.' },
      { s: 'One word is inextricably associated with geography: where.', src: '2026학년도 6월 모평 34번', k: '지리학**과** 떼려야 뗄 수 없이 연결된 단어가 하나 있다. 바로 ‘어디’다.' }] }
  ],
  ch: [
    { s: 'The old man was trembling with fear.', k: '노인은 두려움**으로** 떨고 있었다.', a: 3 },
    { s: 'Teachers must learn how to deal with difficult students.', k: '교사는 다루기 힘든 학생을 **대하는** 법을 배워야 한다.', a: 4 }
  ] },

{ id: 'through', no: 26, c: 2, w: 'through', f: ['through'], cap: 'a train going **through** the tunnel',
  core: '**한쪽으로 들어가 반대쪽으로 꿰뚫고 나오다.** 공간을 꿰뚫으면 ~을 통과해, 어떤 과정을 거쳐 나오면 ~을 통해(수단), 시간을 처음부터 끝까지 꿰뚫으면 ~ 내내, 어려운 일을 끝까지 지나오면 겪어 내다.',
  s: [
    { m: '(공간) ~을 통과해, ~을 지나', why: '꿰뚫는 그림 그대로.', ex: [
      { s: 'The train passed through a long tunnel.', k: '기차가 긴 터널을 **통과했다**.' }] },
    { m: '(수단) ~을 통해', why: '그 과정을 거쳐 나온다.', ex: [
      { s: 'The brain seeks to create meaning through establishing or refining existing neural networks.', src: '2021학년도 수능 35번', k: '뇌는 신경망을 새로 세우거나 기존 신경망을 다듬는 것**을 통해** 의미를 만들어 내려 한다.' },
      { s: 'A striving to demonstrate individual personality through designs should not be surprising.', src: '2023학년도 9월 모평 40번', k: '디자인**을 통해** 개인의 개성을 드러내려는 노력은 놀랄 일이 아니다.' }] },
    { m: '(기간) 처음부터 끝까지, ~ 내내', why: '시간을 꿰뚫는다. Monday through Friday = 월요일부터 금요일까지.', ex: [
      { s: 'The baby slept through the night.', k: '아기가 밤**새** 깨지 않고 잤다.' }] },
    { m: '(경험) 겪어 내다, 끝까지 따져 보다', why: '어려운 일을 끝까지 지나온다. go through = 겪다, think through = 끝까지 따져 보다.', ex: [
      { s: 'To some extent, thinking through potential scenarios can be helpful.', src: '2026학년도 6월 모평 20번', k: '어느 정도는 일어날 수 있는 상황을 **끝까지 따져 보는** 것이 도움이 될 수 있다.' },
      { s: 'She went through a hard time after the accident.', k: '그녀는 사고 뒤 힘든 시기를 **겪었다**.' }] }
  ],
  ch: [
    { s: 'Many students learn new words through reading.', k: '많은 학생이 읽기**를 통해** 새 단어를 배운다.', a: 1 },
    { s: 'The store is open Monday through Friday.', k: '가게는 월요일**부터** 금요일**까지** 연다.', a: 2 }
  ] },

{ id: 'behind', no: 27, c: 2, w: 'behind', f: ['behind'], cap: 'a ball **behind** the box',
  core: '**무언가의 뒤에 (가려져) 있다.** 공간의 뒤, 일정이나 경쟁에서 뒤에 처지면 ~보다 늦은, 겉으로 보이는 것 뒤에 숨어 있으면 ~의 이면에(the reason behind), 누군가 뒤에서 받쳐 주면 지지하는.',
  s: [
    { m: '(공간) ~ 뒤에', why: '가려져 있는 그림 그대로.', ex: [
      { s: 'We might recess the control into the control panel or place it behind a barrier.', src: '2027학년도 수능 31번', k: '조작 장치를 제어판 안으로 집어넣거나 가림막 **뒤에** 둘 수도 있다.' }] },
    { m: '(뒤처짐) ~보다 늦은, 뒤떨어진', why: '줄에서 뒤에 처져 있다.', ex: [
      { s: 'The project is two weeks behind schedule.', k: '그 프로젝트는 일정**보다** 2주 **늦어져** 있다.' }] },
    { m: '(이면) ~ 뒤에 숨은, ~의 바탕에 깔린', why: '겉으로 보이는 것 뒤에서 작동한다.', ex: [
      { s: 'But thanks to the nonlinear and chaotic mathematics usually behind them, this doesn’t happen.', src: '2023학년도 9월 모평 23번', k: '그러나 보통 그 **바탕에 깔린** 비선형적이고 혼돈스러운 수학 덕분에 이런 일은 일어나지 않는다.' },
      { s: 'Scientists want to understand the reason behind this behavior.', k: '과학자들은 이 행동 **뒤에 숨은** 이유를 알고 싶어 한다.' }] },
    { m: '(지지) ~을 지지하는', why: '뒤에서 받쳐 준다.', ex: [
      { s: 'Don’t worry. We are all behind you.', k: '걱정 마. 우리 모두 너를 **응원해**.' }] }
  ],
  ch: [
    { s: 'What is the idea behind the new design?', k: '새 디자인 **바탕에 깔린** 생각은 무엇인가?', a: 2 },
    { s: 'Our country is still behind in renewable energy.', k: '우리나라는 재생 에너지에서 아직 **뒤처져** 있다.', a: 1 }
  ] },

{ id: 'above', no: 28, c: 2, w: 'above', f: ['above'], cap: 'a lamp **above** the table',
  core: '**닿지 않고 더 높은 곳에 있다.** over가 덮듯이 넘어가는 그림이라면 above는 그냥 "더 높은 곳". 위치가 높으면 ~ 위에, 기준선보다 높으면 ~보다 높은(above average), 수준을 넘어 높으면 ~을 넘어선(above all), 글에서 앞부분이면 위의.',
  s: [
    { m: '(위치) ~ 위에, ~보다 높이', why: '닿지 않고 높은 그림 그대로.', ex: [
      { s: 'Just as he started feeling sleepy, the monorail rose above the clouds.', src: '2027학년도 6월 모평 19번', k: '그가 막 졸리기 시작할 때 모노레일이 구름 **위로** 올라갔다.' }] },
    { m: '(기준) ~보다 높은, ~ 이상', why: '기준선보다 높다.', ex: [
      { s: 'Temperatures were above average this summer.', k: '올여름 기온은 평균**보다 높았다**.' }] },
    { m: '(수준) ~을 넘어선; 무엇보다', why: '수준을 넘어 높다. above all = 무엇보다도.', ex: [
      { s: 'Above all, be honest with yourself.', k: '**무엇보다도** 자기 자신에게 정직해라.' }] },
    { m: '(글) 위의, 앞에 나온', why: '종이 위쪽에 있는 것.', ex: [
      { s: 'The above graph shows the world population access to electricity in 1997 and in 2017.', src: '2020학년도 수능 25번', k: '**위** 그래프는 1997년과 2017년 세계 인구의 전기 이용 정도를 보여 준다.' }] }
  ],
  ch: [
    { s: 'The table above shows the number of visitors to five museums.', k: '**위** 표는 다섯 박물관의 방문객 수를 보여 준다.', a: 3 },
    { s: 'Her score was well above the class average.', k: '그녀의 점수는 반 평균**보다** 훨씬 **높았다**.', a: 1 }
  ] },

{ id: 'across', no: 29, c: 2, w: 'across', f: ['across'], cap: 'swimming **across** the river',
  core: '**한쪽 끝에서 반대쪽 끝까지 가로지르다.** 가로질러 가면 ~을 건너, 다 건너간 곳은 ~ 건너편에, 넓은 면 전체를 가로지르면 ~ 전체에 걸쳐(across cultures), 가로지르다 마주치면 우연히 만나다(come across).',
  s: [
    { m: '~을 가로질러, 건너서', why: '가로지르는 그림 그대로.', ex: [
      { s: 'They swam across the river.', k: '그들은 강**을 헤엄쳐 건넜다**.' },
      { s: 'Take, for example, the installation of fibre-optic communications cable across the African continent.', src: '2025학년도 9월 모평 32번', k: '예를 들어 아프리카 대륙**을 가로지르는** 광섬유 통신 케이블 설치를 생각해 보라.' }] },
    { m: '~ 건너편에', why: '다 건너간 곳.', ex: [
      { s: 'The bank is across the street.', k: '은행은 길 **건너편에** 있다.' }] },
    { m: '(전체) ~ 전체에 걸쳐, 여러 ~에 두루', why: '넓은 면을 처음부터 끝까지 가로지른다. 지문에서 자주 나오는 뜻.', ex: [
      { s: 'However, the emotional states themselves are likely to be quite invariant across cultures.', src: '2023학년도 6월 모평 23번', k: '그러나 감정 상태 자체는 여러 문화**에 걸쳐** 꽤 변함없을 가능성이 크다.' },
      { s: 'The new views about and questions being asked about aging could be detected across society.', src: '2027학년도 9월 모평 22번', k: '노화에 관한 새로운 시각과 질문은 사회 **전반에서** 찾아볼 수 있었다.' }] },
    { m: '(come across) 우연히 만나다, 발견하다', why: '가로지르다 마주친다.', ex: [
      { s: 'I came across an old photo of my parents.', k: '부모님의 옛날 사진을 **우연히 발견했다**.' }] }
  ],
  ch: [
    { s: 'The same pattern was found across all age groups.', k: '같은 경향이 모든 연령대**에 걸쳐** 나타났다.', a: 2 },
    { s: 'While cleaning, I came across a letter from my grandfather.', k: '청소하다가 할아버지의 편지를 **우연히 발견했다**.', a: 3 }
  ] },

{ id: 'along', no: 30, c: 2, w: 'along', f: ['along'], cap: 'walking **along** the road',
  core: '**길고 가는 선을 따라 나아가다.** 길을 따라가면 ~을 따라, 누군가를 따라 같이 가면 함께(bring along), 일이 길을 따라 나아가면 진행되다·나타나다(come along), 사람 사이가 나란히 잘 나아가면 잘 지내다(get along).',
  s: [
    { m: '~을 따라', why: '선을 따라가는 그림 그대로.', ex: [
      { s: 'Just after sunrise, they finished their preparations for the bicycle ride along the beach road.', src: '2024학년도 수능 45번', k: '해가 뜬 직후 그들은 해변 도로**를 따라** 자전거를 탈 준비를 마쳤다.' }] },
    { m: '함께, 같이', why: '따라서 같이 간다. bring along = 데려오다, along with = ~와 함께.', ex: [
      { s: 'You can bring a friend along.', k: '친구를 **데려와도** 돼.' }] },
    { m: '(진행·관계) 나아가다, 나타나다, 잘 지내다', why: '길을 따라 나아간다. come along = 나타나다, 진행되다, get along (with) = ~와 잘 지내다.', ex: [
      { s: 'When photography came along in the nineteenth century, painting was put in crisis.', src: '2019학년도 수능 35번', k: '19세기에 사진이 **등장하자** 회화는 위기에 놓였다.' },
      { s: 'Do you get along with your new classmates?', k: '새 반 친구들이랑 **잘 지내**?' }] }
  ],
  ch: [
    { s: 'Trees were planted along both sides of the road.', k: '길 양쪽**을 따라** 나무가 심어졌다.', a: 0 },
    { s: 'Society helps them along in this mad chase.', src: '2019학년도 수능 23번', k: '사회는 이 미친 듯한 쫓기에서 그들이 **계속 나아가도록** 돕는다.', a: 2 }
  ] },

{ id: 'below', no: 31, c: 2, w: 'below', f: ['below'], cap: 'a fish **below** the surface',
  core: '**닿지 않고 더 낮은 곳에 있다.** under가 덮여 있는 아래라면 below는 그냥 "더 낮은 곳". 위치가 낮으면 ~ 아래에, 기준선보다 낮으면 ~보다 낮은(below zero, below average), 글에서 뒷부분이면 아래의.',
  s: [
    { m: '(위치) ~보다 아래에', why: '닿지 않고 낮은 그림 그대로.', ex: [
      { s: 'The sun sank below the horizon.', k: '해가 지평선 **아래로** 졌다.' }] },
    { m: '(기준) ~보다 낮은, ~ 이하', why: '기준선보다 낮다.', ex: [
      { s: 'The temperature fell below zero last night.', k: '어젯밤 기온이 영**하로** 떨어졌다.' }] },
    { m: '(글) 아래의, 다음의', why: '종이 아래쪽에 있는 것.', ex: [
      { s: 'Therefore, we will be renovating some areas of the resort, according to the schedule below.', src: '2023학년도 수능 25번', k: '그래서 **아래** 일정에 따라 리조트 일부 구역을 보수할 예정입니다.' }] }
  ],
  ch: [
    { s: 'His grades fell below the level needed for the scholarship.', k: '그의 성적이 장학금에 필요한 수준 **아래로** 떨어졌다.', a: 1 },
    { s: 'Please fill in the form below.', k: '**아래** 양식을 채워 주세요.', a: 2 }
  ] }
);
