/* 영어 개념서 어휘 1장 2단계 — 아는 뜻을 깨야 할 어휘(통념 깨기). 『괜찮아! 어휘편』의 단어 순서와 구성.
   흔히 아는 한 가지 뜻(통념)만으로는 지문이 안 읽히는 단어들. 핵심 그림에서 지문에 나오는 뜻이 어떻게 나왔는지 잇는다.
   예문은 수능·모평 문장(src)이거나 새로 쓴 문장이다. 형식은 book_voc1.js와 같다. */
window.EBOOK = window.EBOOK || { gram: [], voc: [] };
window.EBOOK.voc.push(
{ id: 'account', no: 14, c: 1, step: 2, w: 'account', f: ['account*'],
  core: 'ac(~에) + count(세다) → **하나하나 세어 장부에 적다.** 돈을 적은 장부는 계좌·계정, 일어난 일을 차례로 적으면 설명·이야기, 전체에서 몫을 세면 (비율을) 차지하다, 셈에 넣으면 고려하다.',
  s: [
    { m: '(account for) 설명하다; 설명, 이야기', why: '왜 그런지 하나하나 따져 적는다. 수능에서 가장 많이 나오는 뜻. an account of ~ = ~에 대한 설명(이야기).', ex: [
      { s: 'No doubt it is this utopian aspect of movies that accounts for why we enjoy them so much.', src: '2020학년도 수능 36번', k: '우리가 영화를 그토록 즐기는 까닭을 **설명해 주는** 것은 틀림없이 영화의 이런 이상향적인 면이다.' },
      { s: 'A black-and-white view cannot account for the variety of burnout experience, though.', src: '2025학년도 6월 모평 23번', k: '하지만 흑백 논리로는 다양한 번아웃 경험을 **설명할** 수 없다.' },
      { s: 'She gave a detailed account of the accident.', k: '그녀는 그 사고의 경위를 자세히 **이야기했다**.' }] },
    { m: '(account for) (비율을) 차지하다', why: '전체 가운데 몇 개로 세어지는지. account for 뒤에 숫자나 비율이 오면 "차지하다".', ex: [
      { s: 'Coal accounts for about 40 percent of the country’s electricity.', k: '석탄이 그 나라 전기의 약 40퍼센트를 **차지한다**.' }] },
    { m: '계좌, 계정', why: '돈이나 기록을 적어 두는 장부.', ex: [
      { s: 'I opened a bank account to save my allowance.', k: '용돈을 모으려고 은행 **계좌**를 만들었다.' },
      { s: 'But they all inevitably add a burden to the use of the account.', src: '2023학년도 9월 모평 34번', k: '그러나 그것들은 모두 그 **계정**을 쓰는 데 부담을 더할 수밖에 없다.' }] },
    { m: '(take into account) 고려하다; (on account of) ~ 때문에', why: '셈에 넣는다. take A into account = take into account A = A를 고려하다.', ex: [
      { s: 'Situational ethics is an ethical theory that takes into account the context of a situation or an act when judging whether it is ethical.', src: '2026학년도 수능 30번', k: '상황 윤리는 어떤 상황이나 행위가 윤리적인지 판단할 때 그 맥락을 **고려하는** 윤리 이론이다.' },
      { s: 'The game was canceled on account of the rain.', k: '경기가 비 **때문에** 취소되었다.' }] }
  ],
  ch: [
    { s: 'For the physicist, understanding the ordinary, the habitual, and the frequent thus allows us to account for the frightening and the singular.', src: '2025학년도 9월 모평 23번', k: '따라서 물리학자에게는 평범하고 습관적이고 흔한 것을 이해하는 일이 무섭고 특이한 것을 **설명할** 수 있게 해 준다.', a: 0 },
    { s: 'Women account for more than half of the university’s students.', k: '여성이 그 대학 학생의 절반 넘게를 **차지한다**.', a: 1 },
    { s: 'There are significant externalities to take into account and there are also macroeconomic effects.', src: '2021학년도 수능 34번', k: '**고려해야** 할 중요한 외부 효과가 있고, 거시 경제적 효과도 있다.', a: 3 }
  ] },

{ id: 'affect', no: 15, c: 1, step: 2, w: 'affect', f: ['affect*'],
  core: 'af(~에) + fect(하다, 만들다) → **~에 작용해서 무언가를 바꾸다.** 다른 것에 작용하면 영향을 미치다, 마음에 작용해 생긴 것은 정서(명사 affect)·애정(affection), 겉모습만 꾸며 만들면 ~인 척하다.',
  s: [
    { m: '영향을 미치다', why: '가장 흔한 뜻. effect(결과, 효과)는 명사, affect는 동사로 구별한다.', ex: [
      { s: 'The hard truth has always been that pharma devotes more research and development resources to diseases that affect the rich.', src: '2027학년도 6월 모평 40번', k: '냉혹한 진실은 제약 업계가 늘 부자들이 **걸리는** 질병에 연구 개발 자원을 더 쏟아 왔다는 것이다.' },
      { s: 'Lack of sleep affects your mood and memory.', k: '잠이 부족하면 기분과 기억력에 **영향을 준다**.' }] },
    { m: '정서, 감정 (명사); affective 정서적인', why: '마음에 작용한 결과. 명사는 앞에 힘을 준다(ÁF-fect). 심리학 지문에서 feeling, emotion과 같은 뜻.', ex: [
      { s: 'Indeed, large numbers have been found to lack meaning and to be underestimated in decisions unless they convey affect (feeling).', src: '2019학년도 수능 22번', k: '실제로 큰 숫자는 **정서**(느낌)를 전하지 않으면 의미가 없고 결정에서 과소평가된다고 밝혀졌다.' },
      { s: 'Music has a strong affective power.', k: '음악에는 강한 **정서적** 힘이 있다.' }] },
    { m: '(affection) 애정; affectionate 다정한', why: '마음이 움직여 생긴 따뜻한 감정.', ex: [
      { s: 'But, more often, individual experiences are embedded in social contexts where other people with shared attachments socialize around the object of their affections.', src: '2023학년도 9월 모평 32번', k: '그러나 더 흔히 개인의 경험은 같은 애착을 가진 사람들이 자기 **애정**의 대상을 두고 어울리는 사회적 맥락 속에 놓여 있다.' },
      { s: 'The old man looked at his dog with great affection.', k: '노인은 큰 **애정**을 담아 개를 바라보았다.' }] },
    { m: '~인 척하다, 가장하다', why: '겉모습만 꾸며 만든다. affected = 꾸민, 가식적인.', ex: [
      { s: 'He affected an air of confidence, but he was nervous.', k: '그는 자신 있는 **척했지만** 긴장하고 있었다.' }] }
  ],
  ch: [
    { s: 'The study looked at how positive affect influences creative thinking.', k: '그 연구는 긍정적 **정서**가 창의적 사고에 어떤 영향을 주는지 살펴보았다.', a: 1 },
    { s: 'Rising sea levels will affect millions of people living near the coast.', k: '해수면 상승은 해안 가까이 사는 수백만 명에게 **영향을 미칠** 것이다.', a: 0 }
  ] },

{ id: 'chance', no: 16, c: 1, step: 2, w: 'chance', f: ['chance', 'chances'],
  core: '**어떻게 떨어질지 모르는 주사위**(라틴어 "떨어지다"에서). 일어날지 모르는 정도는 가능성, 내게 떨어진 좋은 때는 기회, 계획 없이 떨어진 일은 우연, 결과를 운에 맡기면 모험.',
  s: [
    { m: '가능성, 확률', why: '수능 지문에서는 "기회"보다 이 뜻이 훨씬 많다. The chances are (that) ~ = 아마 ~일 것이다.', ex: [
      { s: 'The more confidently you give instructions, the higher the chance of a positive class response.', src: '2023학년도 수능 35번', k: '더 자신 있게 지시할수록 학급이 긍정적으로 반응할 **가능성**이 높아진다.' },
      { s: 'The chances are that it will rain tomorrow.', k: '**아마** 내일 비가 올 **것이다**.' }] },
    { m: '기회', why: '내게 떨어진 좋은 때.', ex: [
      { s: 'Could it mean that, if computers conclude you won’t like something, you will never get the chance to see it?', src: '2023학년도 9월 모평 23번', k: '컴퓨터가 당신이 무언가를 좋아하지 않을 거라고 결론 내리면, 당신은 그것을 볼 **기회**조차 얻지 못한다는 뜻일까?' }] },
    { m: '우연, 운 (by chance)', why: '계획하지 않았는데 떨어진 일. by chance = 우연히, leave nothing to chance = 아무것도 운에 맡기지 않다.', ex: [
      { s: 'I met my old teacher by chance at the station.', k: '역에서 **우연히** 옛 선생님을 만났다.' },
      { s: 'She plans everything carefully and leaves nothing to chance.', k: '그녀는 모든 것을 꼼꼼히 계획하고 아무것도 **운**에 맡기지 않는다.' }] },
    { m: '(take a chance) 모험하다', why: '결과를 주사위에 맡긴다.', ex: [
      { s: 'He took a chance and quit his job to start a business.', k: '그는 **모험을 걸고** 직장을 그만두고 사업을 시작했다.' }] }
  ],
  ch: [
    { s: 'In turn, they can circulate their own contacts with ‘want-lists’ of desired items or subjects, multiplying their client collectors’ chances of expanding their collections.', src: '2025학년도 9월 모평 35번', k: '그 결과 그들은 원하는 물품이나 주제의 ‘희망 목록’을 자기 인맥에 돌려, 고객 수집가들이 소장품을 늘릴 **가능성**을 크게 높일 수 있다.', a: 0 },
    { s: 'The discovery of penicillin was partly a matter of chance.', k: '페니실린의 발견은 어느 정도 **우연**의 문제였다.', a: 2 }
  ] },

{ id: 'consist', no: 17, c: 1, step: 2, w: 'consist', f: ['consist*'],
  core: 'con(함께) + sist(서다) → **함께 서 있다.** 여러 부분이 함께 서서 전체를 이루면 ~로 이루어지다(consist of), 본질이 그 안에 서 있으면 ~에 있다(consist in), 앞뒤가 함께 서 있으면 일관된(consistent).',
  s: [
    { m: '(consist of) ~로 이루어지다', why: '부분들이 함께 서서 전체가 된다. 수동태로 쓰지 않는다 (is consisted of는 틀림).', ex: [
      { s: 'Each course consists of ten units that help improve your drawing and story-telling skills.', src: '2024학년도 수능 18번', k: '각 강좌는 그림 실력과 이야기 실력을 높여 주는 10개 단원으로 **이루어져 있다**.' },
      { s: 'According to it, a scientific explanation of a phenomenon consists of uncovering the mechanisms that produced the phenomenon of interest.', src: '2022학년도 수능 40번', k: '그것에 따르면 어떤 현상의 과학적 설명은 그 현상을 만들어 낸 메커니즘을 밝혀내는 것으로 **이루어진다**.' }] },
    { m: '(consist in) (본질이) ~에 있다', why: '핵심이 그 안에 서 있다. consist in = lie in.', ex: [
      { s: 'One is the view that scientific explanation consists in the unification of broad bodies of phenomena under a minimal number of generalizations.', src: '2022학년도 수능 40번', k: '하나는 과학적 설명이란 넓은 범위의 현상을 최소한의 일반화 아래로 통합하는 데 **있다**는 견해다.' },
      { s: 'Happiness consists in being content with what you have.', k: '행복은 가진 것에 만족하는 데 **있다**.' }] },
    { m: '(consistent) 일관된, (with) ~와 일치하는; consistency 일관성', why: '앞뒤가 함께 서 있다 → 흔들림 없이 같다. be consistent with = ~와 들어맞다.', ex: [
      { s: 'The results are consistent with earlier studies.', k: '그 결과는 이전 연구들과 **일치한다**.' },
      { s: 'Farmers and landowners develop reputations for honesty, fairness, producing high yields, and consistently demonstrating that they are good at what they do.', src: '2025학년도 수능 34번', k: '농부와 지주는 정직함, 공정함, 높은 수확량, 그리고 자기 일을 잘한다는 것을 **꾸준히** 보여 주는 것으로 평판을 쌓는다.' }] }
  ],
  ch: [
    { s: 'A healthy diet consists of a variety of foods.', k: '건강한 식단은 여러 가지 음식으로 **이루어진다**.', a: 0 },
    { s: 'What he says is not consistent with what he does.', k: '그가 하는 말은 그가 하는 행동과 **일치하지** 않는다.', a: 2 },
    { s: 'The beauty of the poem consists in its simplicity.', k: '그 시의 아름다움은 단순함에 **있다**.', a: 1 }
  ] },

{ id: 'construct', no: 18, c: 1, step: 2, w: 'construct', f: ['construct*'],
  core: 'con(함께) + struct(쌓다) → **재료를 함께 쌓아 올리다.** 벽돌을 쌓으면 건설하다, 생각을 쌓으면 (의미·이론·정체성을) 구성하다, 쌓아 올린 생각 그 자체는 구성 개념(construct), 쌓아 가는 쪽이면 건설적인.',
  s: [
    { m: '건설하다; construction 건설, 공사', why: '가장 기본 그림 그대로.', ex: [
      { s: 'The bridge was constructed in 1932.', k: '그 다리는 1932년에 **건설되었다**.' },
      { s: 'I would love to join your club, but your website appears to be under construction.', src: '2023학년도 수능 18번', k: '동아리에 꼭 가입하고 싶은데, 웹사이트가 **공사** 중인 것 같습니다.' }] },
    { m: '(생각·의미·정체성을) 구성하다, 만들어 내다', why: '보이지 않는 것을 쌓아 올린다. 수능 지문에서 가장 중요한 뜻. socially constructed = 사회적으로 만들어진.', ex: [
      { s: 'Diaries were central media through which enlightened and free subjects could be constructed.', src: '2023학년도 수능 23번', k: '일기는 계몽되고 자유로운 주체가 **만들어질** 수 있었던 핵심 매체였다.' },
      { s: 'Children actively construct their own understanding of the world.', k: '아이들은 세상에 대한 자기만의 이해를 능동적으로 **쌓아 간다**.' }] },
    { m: '구성 개념, 머릿속에서 만든 것 (명사)', why: '쌓아 올린 생각의 결과물. 실제 물건이 아니라 사람이 만든 개념.', ex: [
      { s: 'There is no single, universal or authoritative version that makes sense, other than as a theoretical construct.', src: '2023학년도 6월 모평 23번', k: '이론적 **구성물**로서가 아니라면, 이치에 맞는 단 하나의 보편적이고 권위 있는 판본은 없다.' },
      { s: 'Race is a social construct, not a biological fact.', k: '인종은 생물학적 사실이 아니라 사회적 **구성물**이다.' }] },
    { m: '(constructive) 건설적인', why: '허무는 쪽이 아니라 쌓아 가는 쪽.', ex: [
      { s: 'Yet she responded to the hardship in a constructive way.', src: '2024학년도 수능 41번', k: '그러나 그녀는 그 어려움에 **건설적인** 방식으로 대응했다.' }] }
  ],
  ch: [
    { s: 'Our memories are not recordings; they are constructed each time we recall them.', k: '기억은 녹화물이 아니다. 떠올릴 때마다 새로 **구성된다**.', a: 1 },
    { s: 'As you may know, there is major road construction scheduled to take place in front of our school next month.', src: '2024학년도 9월 모평 18번', k: '아시다시피 다음 달 학교 앞에서 대규모 도로 **공사**가 예정되어 있습니다.', a: 0 },
    { s: 'Intelligence is a construct that psychologists define in many different ways.', k: '지능은 심리학자들이 여러 방식으로 정의하는 **구성 개념**이다.', a: 2 }
  ] },

{ id: 'contain', no: 19, c: 1, step: 2, w: 'contain', f: ['contain', 'contains', 'contained', 'containing'],
  core: 'con(함께) + tain(붙잡다) → **안에 붙잡아 두다.** 그릇이 붙잡고 있으면 담다·포함하다, 밖으로 퍼지려는 것을 붙잡으면 억제하다(막다), 감정을 붙잡으면 참다.',
  s: [
    { m: '담다, 포함하다', why: '가장 기본 그림 그대로.', ex: [
      { s: 'Even though all of our brains contain the same basic structures, our neural networks are as unique as our fingerprints.', src: '2021학년도 수능 35번', k: '우리 모두의 뇌에는 같은 기본 구조가 **들어 있지만**, 신경망은 지문만큼이나 저마다 다르다.' },
      { s: 'Most designers are educated to work as individuals, and design literature contains countless references to ‘the designer’.', src: '2023학년도 9월 모평 40번', k: '대부분의 디자이너는 개인으로 일하도록 교육받고, 디자인 문헌에는 ‘디자이너’라는 말이 셀 수 없이 **나온다**.' }] },
    { m: '억제하다, (퍼지지 않게) 막다', why: '밖으로 퍼지려는 것을 안에 붙잡아 둔다. 통념에 없는 뜻이라 지문에서 자주 틀린다.', ex: [
      { s: 'Firefighters worked all night to contain the fire.', k: '소방관들은 불이 **번지지 않게** 밤새 애썼다.' },
      { s: 'The city closed its schools to contain the spread of the disease.', k: '시는 질병 확산을 **막으려고** 학교 문을 닫았다.' }] },
    { m: '(감정을) 참다, 억누르다', why: '감정이 새어 나가지 않게 붙잡는다.', ex: [
      { s: 'She could hardly contain her excitement.', k: '그녀는 흥분을 거의 **감추지** 못했다.' }] }
  ],
  ch: [
    { s: 'Health officials are trying to contain the outbreak before it reaches the capital.', k: '보건 당국은 병이 수도까지 번지기 전에 **막으려고** 애쓰고 있다.', a: 1 },
    { s: 'Since humor can easily capture people’s attention, commercials tend to contain humorous elements, such as funny faces and gestures.', src: '2021학년도 수능 35번', k: '유머는 사람들의 주의를 쉽게 끌기 때문에 광고에는 우스운 표정과 몸짓 같은 유머 요소가 **들어가는** 경향이 있다.', a: 0 }
  ] },

{ id: 'contract', no: 20, c: 1, step: 2, w: 'contract', f: ['contract*'],
  core: 'con(함께) + tract(끌다) → **함께 끌어당기다.** 두 사람을 끌어당겨 묶으면 계약(하다), 물체가 안으로 끌어당겨지면 수축하다·줄어들다, 병을 몸 안으로 끌어들이면 (병에) 걸리다.',
  s: [
    { m: '계약(하다)', why: '두 사람을 약속으로 묶는다. contractor = 계약자, 도급업자.', ex: [
      { s: 'As such, early human writing is dominated by wheeling and dealing: a collection of bets, bills, and contracts.', src: '2020학년도 수능 24번', k: '이처럼 초기 인류의 글은 흥정과 거래, 즉 내기, 청구서, **계약서**의 모음이 대부분이다.' },
      { s: 'The singer signed a five-year contract with a new label.', k: '그 가수는 새 음반사와 5년 **계약**을 맺었다.' }] },
    { m: '수축하다, 줄어들다; contraction 수축', why: '안쪽으로 끌어당겨진다. 반대말 expand(팽창하다).', ex: [
      { s: 'Imagine if we had to consider every single muscle that needed to be contracted or relaxed just to stand up and walk.', src: '2025학년도 수능 31번', k: '그저 일어서서 걷기 위해 **수축하거나** 이완해야 하는 근육 하나하나를 다 생각해야 한다고 상상해 보라.' },
      { s: 'Metals expand when heated and contract when cooled.', k: '금속은 데우면 팽창하고 식히면 **수축한다**.' }] },
    { m: '(병에) 걸리다', why: '병을 몸 안으로 끌어들인다.', ex: [
      { s: 'He contracted malaria while traveling in Africa.', k: '그는 아프리카를 여행하다가 말라리아에 **걸렸다**.' }] }
  ],
  ch: [
    { s: 'The economy contracted by 2 percent last year.', k: '작년에 경제가 2퍼센트 **줄어들었다**.', a: 1 },
    { s: 'The potential for market enforcement is greater when contracting parties have developed reputational capital that can be devalued when contracts are violated.', src: '2025학년도 수능 36번', k: '**계약** 당사자들이 **계약**을 어기면 깎일 수 있는 평판 자본을 쌓아 두었을 때 시장에 의한 이행 가능성이 더 크다.', a: 0 },
    { s: 'Many sailors contracted the disease on long voyages.', k: '많은 선원이 긴 항해 중에 그 병에 **걸렸다**.', a: 2 }
  ] },

{ id: 'credit', no: 21, c: 1, step: 2, w: 'credit', f: ['credit*'],
  core: 'cred(믿다) → **믿어 주다.** 돈을 갚을 거라고 믿어 주면 신용(외상), 잘한 일을 그 사람 것이라고 믿어 주면 공로·인정, 공부한 것을 인정해 주면 학점, 돈이 들어왔다고 장부에 적으면 입금.',
  s: [
    { m: '신용, 외상', why: '나중에 갚을 거라고 믿어 준다. credit card = 신용 카드.', ex: [
      { s: 'Payment can be made only by credit card.', src: '2021학년도 수능 25번', k: '결제는 **신용** 카드로만 할 수 있습니다.' },
      { s: 'Many families bought furniture on credit.', k: '많은 가정이 가구를 **외상**으로 샀다.' }] },
    { m: '공로, 인정; (be credited with) ~의 공으로 여겨지다', why: '잘한 일을 그 사람 것이라고 믿어 준다. take credit for = ~을 자기 공으로 삼다.', ex: [
      { s: 'In all these cases, the good or bad feelings you have are not based on something you can take credit for.', src: '2026학년도 6월 모평 23번', k: '이 모든 경우에 당신이 느끼는 좋거나 나쁜 감정은 당신이 **자기 공으로 삼을** 수 있는 무언가에 바탕을 둔 것이 아니다.' },
      { s: 'Edison is often credited with inventing the light bulb.', k: '전구 발명은 흔히 에디슨의 **공으로 여겨진다**.' }] },
    { m: '학점, 이수 단위', why: '공부한 것을 인정해 준 단위.', ex: [
      { s: 'You need 120 credits to graduate.', k: '졸업하려면 120**학점**이 필요하다.' }] },
    { m: '입금(하다)', why: '돈이 들어왔다고 장부에 적는다.', ex: [
      { s: 'The money will be credited to your account within three days.', k: '돈은 3일 안에 계좌로 **입금됩니다**.' }] }
  ],
  ch: [
    { s: 'She deserves credit for keeping the team together.', k: '팀을 하나로 묶어 둔 것은 그녀의 **공**으로 인정받아 마땅하다.', a: 1 },
    { s: 'Students can earn extra credit by joining the science fair.', k: '학생들은 과학 박람회에 참가해 추가 **학점**을 받을 수 있다.', a: 2 }
  ] },

{ id: 'discipline', no: 22, c: 1, step: 2, w: 'discipline', f: ['disciplin*'],
  core: 'disciple(제자) → **제자가 스승 밑에서 받는 가르침과 훈련.** 훈련으로 지키는 질서는 규율·자제력, 규율을 어긴 사람에게 주는 것은 징계, 제자들이 배우는 한 갈래의 학문은 학문 분야.',
  s: [
    { m: '규율, 훈련, 자제력', why: '몸과 마음을 훈련해 스스로 지키는 질서.', ex: [
      { s: 'Learning a musical instrument requires discipline.', k: '악기를 배우려면 **자기 통제력**이 필요하다.' },
      { s: 'The school is known for its strict discipline.', k: '그 학교는 엄격한 **규율**로 유명하다.' }] },
    { m: '훈육하다, 징계하다; disciplinary 징계의', why: '규율을 어긴 사람을 바로잡는다.', ex: [
      { s: 'Parents should discipline their children without shouting.', k: '부모는 소리 지르지 않고 아이를 **훈육해야** 한다.' },
      { s: 'The player faced disciplinary action for fighting.', k: '그 선수는 싸움으로 **징계** 조치를 받았다.' }] },
    { m: '학문 분야, 학과', why: '제자들이 스승에게서 배우는 한 갈래의 학문. 수능 지문에서는 이 뜻이 가장 많다. interdisciplinary = 여러 학문에 걸친.', ex: [
      { s: 'Philosophy allows us to ask much broader questions than many other scientific disciplines.', src: '2026학년도 수능 34번', k: '철학은 다른 많은 과학 **분야**보다 훨씬 폭넓은 질문을 던지게 해 준다.' },
      { s: 'Mobilities in transit offer a broad field to be explored by different disciplines in all faculties, in addition to the humanities.', src: '2023학년도 6월 모평 40번', k: '이동 중의 모빌리티는 인문학뿐 아니라 모든 학부의 여러 **학문 분야**가 탐구할 넓은 영역을 제공한다.' }] }
  ],
  ch: [
    { s: 'Psychology and economics are two disciplines that study human decision-making.', k: '심리학과 경제학은 인간의 의사 결정을 연구하는 두 **학문 분야**다.', a: 2 },
    { s: 'It takes discipline to study every day without a teacher.', k: '선생님 없이 매일 공부하려면 **자기 통제력**이 필요하다.', a: 0 }
  ] },

{ id: 'dispose', no: 23, c: 1, step: 2, w: 'dispose', f: ['dispos*'],
  core: 'dis(따로) + pose(놓다) → **따로따로 알맞은 곳에 놓다.** 필요 없는 것을 치워 놓으면 처리하다·없애다(dispose of), 마음이 어느 쪽으로 놓여 있으면 ~하는 경향이 있다(be disposed to), 그렇게 놓인 마음의 모양은 성향(disposition).',
  s: [
    { m: '(dispose of) 처리하다, 없애다; disposable 일회용의, 처분할 수 있는', why: '필요 없는 것을 따로 치워 놓는다. disposal = 처리.', ex: [
      { s: 'How should we dispose of old batteries?', k: '다 쓴 건전지는 어떻게 **버려야** 할까?' },
      { s: 'Forest, wetlands, wastelands, coastal zones, eco-sensitive zones, they are all seen as disposable for the accelerating demands of human population.', src: '2021학년도 수능 23번', k: '숲, 습지, 황무지, 해안 지대, 생태 민감 지역 모두 빠르게 늘어나는 인구의 요구를 위해 **없애도 되는** 것으로 여겨진다.' }] },
    { m: '(be disposed to) ~하는 경향이 있다, ~할 마음이 있다; (dispose A to V) A가 ~하게 만들다', why: '마음이 한쪽으로 놓여 있다.', ex: [
      { s: 'Emotions dispose one to see the world in a distorted way.', src: '2027학년도 6월 모평 35번', k: '감정은 사람이 세상을 왜곡해서 보게 **만든다**.' },
      { s: 'I am not disposed to accept his offer.', k: '나는 그의 제안을 받아들일 **마음이 없다**.' }] },
    { m: '(disposition) 성향, 기질', why: '마음이 놓인 모양 그 자체.', ex: [
      { s: 'A number of studies provide substantial evidence of an innate human disposition to respond differentially to social stimuli.', src: '2024학년도 수능 31번', k: '많은 연구가 사회적 자극에 다르게 반응하는 인간의 타고난 **성향**에 대한 상당한 증거를 제시한다.' },
      { s: 'She has a cheerful disposition.', k: '그녀는 **성격**이 밝다.' }] }
  ],
  ch: [
    { s: 'While the central organ of sense normally functions by comparing similarities and differences, emotions dispose one to discern objects inaccurately.', src: '2027학년도 6월 모평 35번', k: '중심 감각 기관은 보통 비슷한 점과 다른 점을 비교하며 일하지만, 감정은 사람이 대상을 부정확하게 분별하도록 **만든다**.', a: 1 },
    { s: 'The company was fined for disposing of chemical waste in the river.', k: '그 회사는 화학 폐기물을 강에 **버려서** 벌금을 물었다.', a: 0 }
  ] },

{ id: 'doubt', no: 24, c: 1, step: 2, w: 'doubt', title: 'Doubt / Suspect', f: ['doubt*', 'suspect*', 'suspicio*'],
  core: '둘 다 "의심하다"로 외우면 뜻이 정반대가 된다. **doubt**: 그렇다는 말에 고개를 젓다 → "~가 **아닐** 것 같다". **suspect**: sub(밑에서) + spect(들여다보다) → 숨은 것을 들여다보다 → "~**일** 것 같다(주로 나쁜 쪽으로)".',
  s: [
    { m: '(doubt that ~) ~가 아닐 것 같다, 믿지 않다', why: 'I doubt that he will come. = 그가 안 올 것 같다(= I don’t think he will come).', ex: [
      { s: 'I doubt that he will finish the work on time.', k: '그가 제때 일을 끝낼 **것 같지 않다**.' },
      { s: 'Many scientists doubted whether the drug really worked.', k: '많은 과학자가 그 약이 정말 듣는지 **의심했다**(듣지 않을 거라고 봤다).' }] },
    { m: '(doubt 명사) 의심, 의문; no doubt 틀림없이', why: 'cast doubt on = ~에 의문을 던지다, There is no doubt that ~ = ~임이 틀림없다.', ex: [
      { s: 'However, recent behavioral research casts doubt on this fundamental assumption.', src: '2019학년도 수능 22번', k: '그러나 최근 행동 연구는 이 근본적인 가정에 **의문**을 던진다.' },
      { s: 'Based on the popularity you gained from the video, we have no doubt the crowds here will love you.', src: '2027학년도 6월 모평 18번', k: '영상으로 얻으신 인기를 보면 이곳 관중이 당신을 좋아할 것이 **틀림없습니다**.' }] },
    { m: '(suspect that ~) ~일 것 같다, ~가 아닐까 의심하다', why: 'I suspect that he is lying. = 그가 거짓말하는 것 같다(= I think he is lying). doubt와 정반대.', ex: [
      { s: 'I suspect that she already knows the answer.', k: '그녀는 이미 답을 아는 **것 같다**.' },
      { s: 'Doctors suspected that the patient had a rare disease.', k: '의사들은 환자가 희귀병에 걸린 **것 같다고 봤다**.' }] },
    { m: '(suspect 명사) 용의자; suspicion 의심, suspicious 수상한', why: '숨은 잘못이 있을 것 같은 사람.', ex: [
      { s: 'The police arrested two suspects near the bank.', k: '경찰은 은행 근처에서 **용의자** 두 명을 체포했다.' }] }
  ],
  ch: [
    { s: 'Many voters doubt that the new tax will reduce inequality.', k: '많은 유권자가 새 세금이 불평등을 줄일 **것 같지 않다고 생각한다**.', a: 0 },
    { s: 'Researchers suspect that the virus first spread from bats.', k: '연구자들은 그 바이러스가 박쥐에게서 처음 퍼졌을 **것으로 본다**.', a: 2 },
    { s: 'No doubt it is this utopian aspect of movies that accounts for why we enjoy them so much.', src: '2020학년도 수능 36번', k: '**틀림없이** 우리가 영화를 그토록 즐기는 까닭은 영화의 이런 이상향적인 면 때문이다.', a: 1 }
  ] },

{ id: 'edge', no: 25, c: 1, step: 2, w: 'edge', f: ['edge', 'edges', 'edged'],
  core: '**칼날처럼 날카로운 끝.** 물건이나 땅의 끝은 가장자리, 남보다 날카롭게 한발 앞선 끝은 우위·강점, 끝을 따라 살금살금 움직이면 조금씩 나아가다(동사).',
  s: [
    { m: '가장자리, 끝, (칼)날', why: '가장 기본 그림 그대로.', ex: [
      { s: 'Don’t stand too close to the edge of the cliff.', k: '절벽 **끝**에 너무 가까이 서지 마.' },
      { s: 'The town lies on the edge of a large forest.', k: '그 마을은 큰 숲 **가장자리**에 있다.' }] },
    { m: '우위, 강점 (an edge over)', why: '남보다 한발 앞선 날카로운 끝. have an edge over = ~보다 유리하다, cutting-edge = 최첨단의.', ex: [
      { s: 'Speaking two languages gives you an edge in the job market.', k: '두 언어를 하면 취업 시장에서 **유리하다**.' },
      { s: 'The company stays on the cutting edge of technology.', k: '그 회사는 기술의 **최첨단**에 있다.' }] },
    { m: '(동사) 조금씩 움직이다, 조금씩 오르다(내리다)', why: '끝을 따라 살금살금 나아간다. edge up = 조금씩 오르다.', ex: [
      { s: 'She edged closer to the door.', k: '그녀는 문 쪽으로 **조금씩 다가갔다**.' },
      { s: 'Prices edged up by 0.2 percent last month.', k: '지난달 물가가 0.2퍼센트 **소폭 올랐다**.' }] }
  ],
  ch: [
    { s: 'Home teams usually have a slight edge over visiting teams.', k: '홈 팀이 보통 원정 팀보다 약간 **유리하다**.', a: 1 },
    { s: 'Unemployment edged down to 3 percent in May.', k: '5월에 실업률이 3퍼센트로 **조금 내려갔다**.', a: 2 }
  ] },

{ id: 'figure', no: 26, c: 1, step: 2, w: 'figure', f: ['figur*'],
  core: '**눈에 보이는 모양, 윤곽.** 숫자의 모양은 수치, 사람의 모양은 인물, 그려 놓은 모양은 형체·그림(Figure 1), 머릿속에서 모양을 잡으면 알아내다(figure out)·생각하다.',
  s: [
    { m: '수치, 숫자', why: '숫자로 나타난 모양. 도표 문제(25번)에 자주 나온다.', ex: [
      { s: 'Official figures show a sharp rise in unemployment.', k: '공식 **수치**는 실업률이 급격히 올랐음을 보여 준다.' },
      { s: 'The figure for 2020 was twice that of 2010.', k: '2020년 **수치**는 2010년의 두 배였다.' }] },
    { m: '인물, 사람', why: '사람의 모양 → 눈에 띄는 사람. public figure = 유명 인사.', ex: [
      { s: 'When she died in 1996, she was remembered as one of the leading figures in the field of science education.', src: '2026학년도 6월 모평 26번', k: '1996년 세상을 떠났을 때 그녀는 과학 교육 분야를 이끈 **인물** 가운데 하나로 기억되었다.' },
      { s: 'Although empathy is widely praised by scholars and public figures, not everyone is an empathy booster.', src: '2026학년도 9월 모평 32번', k: '공감은 학자와 유명 **인사**들에게 널리 칭송받지만, 모두가 공감을 북돋우는 사람은 아니다.' }] },
    { m: '형체, 모양; 그림, 도형', why: '윤곽만 보이는 모양, 또는 그려 놓은 모양.', ex: [
      { s: 'For instance, perception suggests that a figure in the distance is smaller than it really is.', src: '2024학년도 6월 모평 34번', k: '예를 들어 지각은 멀리 있는 **형체**가 실제보다 작다고 알려 준다.' },
      { s: 'As shown in Figure 2, the number of visitors fell sharply.', k: '**그림** 2에서 보듯 방문객 수가 급격히 줄었다.' }] },
    { m: '(figure out) 알아내다, 이해하다; (figure that) ~라고 생각하다', why: '머릿속에서 모양을 잡는다.', ex: [
      { s: 'And the way to win is to figure out who you are and do your best.', src: '2021학년도 수능 19번', k: '그리고 이기는 방법은 네가 누구인지 **알아내고** 최선을 다하는 것이다.' },
      { s: 'I figured that you would be hungry, so I made some sandwiches.', k: '네가 배고플 **것 같아서** 샌드위치를 좀 만들었어.' }] }
  ],
  ch: [
    { s: 'Yet, the application of logical reasoning will reveal that the figure only appears small because it obeys the laws of geometrical perspective.', src: '2024학년도 6월 모평 34번', k: '그러나 논리적 추론을 적용해 보면, 그 **형체**는 기하학적 원근법을 따르기 때문에 작아 보일 뿐이라는 것이 드러난다.', a: 2 },
    { s: 'Sales figures for electric cars rose by 30 percent this year.', k: '올해 전기차 판매 **수치**가 30퍼센트 올랐다.', a: 0 },
    { s: 'It took me a week to figure out how the machine worked.', k: '그 기계가 어떻게 돌아가는지 **알아내는** 데 일주일이 걸렸다.', a: 3 }
  ] },

{ id: 'identify', no: 27, c: 1, step: 2, w: 'identify', f: ['identif*', 'identity', 'identities'],
  core: 'idem(같은) → **"이것은 그것과 같다"고 짚어 내다.** 무엇인지 짚어 내면 확인하다·알아보다, 문제나 원인을 짚어 내면 찾아내다, 나를 남과 같다고 여기면 동일시하다·공감하다(identify with), 나를 나이게 하는 같음은 정체성.',
  s: [
    { m: '(누구·무엇인지) 확인하다, 알아보다', why: '가장 기본 그림 그대로.', ex: [
      { s: 'I have always enjoyed watching birds in my yard and identifying them by sight and sound.', src: '2023학년도 수능 18번', k: '저는 늘 마당의 새를 지켜보며 모습과 소리로 **어떤 새인지 알아보는** 것을 즐겨 왔습니다.' },
      { s: 'He’ll most likely identify it at once.', src: '2021학년도 수능 24번', k: '그는 아마 그것을 곧바로 **알아볼** 것이다.' }] },
    { m: '(문제·원인·목표를) 찾아내다, 밝히다', why: '여럿 가운데 그것을 짚어 낸다.', ex: [
      { s: 'Listening to the needs of employees enable leaders to clearly identify what makes them feel heard.', src: '2027학년도 9월 모평 31번', k: '직원의 요구에 귀 기울이면 리더는 무엇이 직원에게 존중받는다고 느끼게 하는지 분명히 **찾아낼** 수 있다.' },
      { s: 'Creating tax policy requires identifying a moral goal, which is a task that must involve ethics and moral analysis.', src: '2023학년도 9월 모평 24번', k: '조세 정책을 만들려면 도덕적 목표를 **정해야** 하는데, 이는 윤리와 도덕적 분석이 반드시 들어가야 하는 일이다.' }] },
    { m: '(identify with) 동일시하다, 공감하다', why: '나를 그 사람과 같다고 여긴다. identify A with B = A를 B와 같은 것으로 보다.', ex: [
      { s: 'Many readers identify with the main character.', k: '많은 독자가 주인공에게 **자신을 겹쳐 본다**.' },
      { s: 'People tend to identify wealth with success.', k: '사람들은 부를 성공과 **같은 것으로 보는** 경향이 있다.' }] },
    { m: '(identity) 정체성, 신원', why: '나를 나이게 하는 같음.', ex: [
      { s: 'Language is an important part of cultural identity.', k: '언어는 문화 **정체성**의 중요한 부분이다.' }] }
  ],
  ch: [
    { s: 'Young children often identify with characters in cartoons.', k: '어린아이들은 흔히 만화 속 인물과 **자신을 동일시한다**.', a: 2 },
    { s: 'The first step is to identify the cause of the problem.', k: '첫 단계는 문제의 원인을 **찾아내는** 것이다.', a: 1 }
  ] },

{ id: 'observe', no: 28, c: 1, step: 2, w: 'observe', f: ['observ*'],
  core: 'ob(앞에) + serve(지키다) → **앞에 두고 지켜보다.** 눈으로 지켜보면 관찰하다, 지켜본 것을 말로 내놓으면 말하다(논평하다), 규칙을 지켜 따르면 준수하다, 기념일을 지키면 기념하다.',
  s: [
    { m: '관찰하다, 보다; observation 관찰, observer 관찰자', why: '가장 기본 그림 그대로.', ex: [
      { s: 'Simply knowing they are being observed may cause people to behave differently (such as more politely!).', src: '2019학년도 수능 34번', k: '그저 자신이 **관찰되고** 있다는 것을 아는 것만으로 사람들은 다르게(이를테면 더 예의 바르게!) 행동할 수 있다.' },
      { s: 'They will observe the regularity of behavior and decide on their own that they ought to conform.', src: '2024학년도 수능 34번', k: '그들은 행동의 규칙성을 **보고** 자기도 따라야 한다고 스스로 결정할 것이다.' }] },
    { m: '(관찰한 것을) 말하다, 논평하다', why: '지켜본 것을 말로 꺼낸다. as ~ has observed = ~가 말했듯이.', ex: [
      { s: 'Among hunter-gatherers, animals are not only good to eat, they are also good to think about, as Claude Lévi-Strauss has observed.', src: '2020학년도 수능 31번', k: 'Claude Lévi-Strauss가 **말했듯이**, 수렵 채집인에게 동물은 먹기에 좋을 뿐 아니라 생각하기에도 좋다.' },
      { s: '“It looks like rain,” she observed.', k: '“비가 올 것 같네.” 그녀가 **말했다**.' }] },
    { m: '(규칙·법을) 지키다, 준수하다', why: '규칙을 앞에 두고 지킨다. observance = 준수.', ex: [
      { s: 'They did all this while apparently observing self-imposed isolation from the wider community.', src: '2026학년도 9월 모평 24번', k: '그들은 겉보기에 바깥 사회와 스스로 정한 고립을 **지키면서** 이 모든 일을 했다.' },
      { s: 'All drivers must observe the speed limit.', k: '모든 운전자는 제한 속도를 **지켜야** 한다.' }] },
    { m: '(명절·기념일을) 기념하다, 쇠다', why: '그날을 지킨다.', ex: [
      { s: 'Many families observe the holiday by visiting their ancestors’ graves.', k: '많은 가족이 조상의 묘를 찾아 그 명절을 **쇤다**.' }] }
  ],
  ch: [
    { s: 'Visitors must observe the museum’s rules about photography.', k: '방문객은 사진 촬영에 관한 박물관 규칙을 **지켜야** 한다.', a: 2 },
    { s: 'Environmental learning occurs when farmers base decisions on observations of “payoff ” information.', src: '2023학년도 9월 모평 23번', k: '환경 학습은 농부들이 “보상” 정보를 **관찰**한 것을 바탕으로 결정을 내릴 때 일어난다.', a: 0 }
  ] },

{ id: 'respect', no: 29, c: 1, step: 2, w: 'respect', f: ['respect*'],
  core: 're(다시) + spect(보다) → **다시 돌아보다.** 사람을 우러러 돌아보면 존경·존중, 하나씩 돌아본 각각의 점은 측면(in this respect), 그것에 관해 돌아보면 ~에 관하여(with respect to), 각자를 따로 돌아보면 각각의(respective).',
  s: [
    { m: '존경, 존중; 존중하다', why: '가장 흔히 아는 뜻.', ex: [
      { s: 'Information provision, by contrast, respects freedom of choice.', src: '2023학년도 수능 23번', k: '반면에 정보 제공은 선택의 자유를 **존중한다**.' },
      { s: 'Students should treat their classmates with respect.', k: '학생들은 반 친구를 **존중**하며 대해야 한다.' }] },
    { m: '(측)면, 점', why: '하나씩 돌아본 각각의 점. in this respect = 이 점에서, in some respects = 몇 가지 면에서. 지문에서 놓치기 쉽다.', ex: [
      { s: 'In spite of the likeness between the fictional and real world, the fictional world deviates from the real one in one important respect.', src: '2022학년도 수능 34번', k: '허구 세계와 실제 세계는 닮았지만, 허구 세계는 한 가지 중요한 **점**에서 실제 세계와 다르다.' },
      { s: 'In many respects, the new phone is better than the old one.', k: '여러 **면**에서 새 휴대 전화가 예전 것보다 낫다.' }] },
    { m: '(with respect to) ~에 관하여', why: '그것에 관해 돌아본다.', ex: [
      { s: 'With respect to the category of Vegetarian, Group A, the youngest age group, showed the highest percentage among the four age groups.', src: '2027학년도 9월 모평 25번', k: '채식주의 항목에 **관해서는** 가장 어린 연령 집단인 A 집단이 네 집단 가운데 가장 높은 비율을 보였다.' }] },
    { m: '(respective) 각각의; respectively 각각', why: '각자를 따로따로 돌아본다. respectful(공손한), respectable(존경할 만한)과 헷갈리기 쉽다.', ex: [
      { s: 'Each of the four countries in the graph had a higher capacity to generate renewable energy in 2020 than its respective capacity in 2011.', src: '2023학년도 9월 모평 25번', k: '그래프의 네 나라는 모두 2020년의 재생 에너지 발전 용량이 **각자의** 2011년 용량보다 높았다.' },
      { s: 'Among the six cities, Cairo showed a greater number of very hot days than any other city in 2023 and in 2024, respectively.', src: '2027학년도 수능 25번', k: '여섯 도시 가운데 카이로는 2023년과 2024년 **각각** 다른 어느 도시보다 매우 더운 날이 많았다.' }] }
  ],
  ch: [
    { s: 'The two plans are similar in one respect: both cost too much.', k: '두 계획은 한 가지 **점**에서 비슷하다. 둘 다 돈이 너무 많이 든다.', a: 1 },
    { s: 'After the meeting, the members returned to their respective offices.', k: '회의가 끝나고 위원들은 **각자의** 사무실로 돌아갔다.', a: 3 }
  ] },

{ id: 'relevant', no: 30, c: 1, step: 2, w: 'relevant', f: ['relevan*', 'irrelevan*'],
  core: 're(다시) + levare(들어 올리다) → **지금 이 일에 들어 올려 쓸 수 있는.** 지금 이야기와 이어져 있으면 관련 있는, 지금 쓸모가 있으면 의미 있는·적절한. 반대말 irrelevant = 상관없는.',
  s: [
    { m: '관련 있는 (to)', why: '지금 이야기와 이어져 있다.', ex: [
      { s: 'Also, there have been some comments that are not relevant to this channel.', src: '2025학년도 6월 모평 18번', k: '또한 이 채널과 **관련 없는** 댓글이 몇 개 달렸습니다.' },
      { s: 'Because most pictures don’t come with words attached, it is natural to try and build tagging systems that tag images with relevant words.', src: '2024학년도 9월 모평 32번', k: '대부분의 그림에는 말이 붙어 있지 않으니, 그림에 **관련된** 단어를 붙이는 태그 시스템을 만들려는 것은 자연스럽다.' }] },
    { m: '의미 있는, 적절한, 쓸모 있는; relevance 타당성', why: '지금 상황에서 쓸모가 있다. 지문에서 "relevant하다"는 "따져 볼 만하다, 중요하다"일 때가 많다.', ex: [
      { s: 'Only that which survived in some form in the present was considered relevant.', src: '2020학년도 수능 34번', k: '어떤 형태로든 현재까지 살아남은 것만 **의미 있는** 것으로 여겨졌다.' },
      { s: 'In some cases lay people ― farmers, fishermen, patients, native peoples ― may have relevant experiences that scientists can learn from.', src: '2022학년도 수능 23번', k: '어떤 경우에는 일반인들, 즉 농부, 어부, 환자, 원주민이 과학자가 배울 만한 **유용한** 경험을 갖고 있을 수 있다.' }] }
  ],
  ch: [
    { s: 'Old laws may no longer be relevant in a digital age.', k: '옛 법은 디지털 시대에 더는 **맞지 않을** 수 있다.', a: 1 },
    { s: 'Please include only the information that is relevant to your question.', k: '질문과 **관련된** 정보만 넣어 주세요.', a: 0 }
  ] },

{ id: 'subject', no: 31, c: 1, step: 2, w: 'subject', title: 'Subject / Object', f: ['subject*', 'object*'],
  core: '**subject**: sub(아래) + ject(던지다) → 아래에 던져진 것. 생각이나 실험 아래에 놓인 것은 주제·피험자, 무엇의 아래에 놓이면 ~의 지배를 받는·~하기 쉬운(be subject to), 보는 사람 아래에 놓이면 주관적인. **object**: ob(앞에) + ject(던지다) → 앞에 던져진 것. 눈앞의 것은 물체·대상, 앞에 던져 둔 과녁은 목적, 앞을 막아서면 반대하다(object to).',
  s: [
    { m: '(subject) 주제, 과목; 피험자, 연구 대상', why: '생각이나 실험 아래에 놓인 것. 실험 지문의 subjects는 "피험자, 실험 참가자".', ex: [
      { s: 'Regulations covering scientific experiments on human subjects are strict.', src: '2021학년도 수능 31번', k: '사람 **피험자**를 대상으로 하는 과학 실험에 관한 규정은 엄격하다.' },
      { s: 'The various rocks and minerals contained in glaciers have become a popular subject of science projects in schools.', src: '2026학년도 6월 모평 35번', k: '빙하에 들어 있는 다양한 암석과 광물은 학교 과학 프로젝트의 인기 있는 **주제**가 되었다.' }] },
    { m: '(be subject to) ~의 영향(지배)을 받는, ~하기 쉬운', why: '무언가의 아래에 놓여 있다. subject to change = 바뀔 수 있음. subject A to B = A가 B를 겪게 하다.', ex: [
      { s: 'Presentational styles have been subject to a tension between an informational-educational purpose and the need to engage us entertainingly.', src: '2022학년도 수능 32번', k: '표현 방식은 정보·교육적 목적과 우리를 재미있게 끌어들여야 할 필요 사이의 긴장에 **영향을 받아** 왔다.' },
      { s: 'Prices are subject to change without notice.', k: '가격은 예고 없이 **바뀔 수 있습니다**.' }] },
    { m: '(subjective) 주관적인', why: '보는 사람(주체) 아래에 놓인 → 사람마다 다른.', ex: [
      { s: 'A subjectively held belief attains the status of objectivity when the belief is socially shared.', src: '2025학년도 6월 모평 35번', h: 0, k: '**주관적으로** 가진 믿음은 사회적으로 공유될 때 객관성의 지위를 얻는다.' }] },
    { m: '(object) 물체, 대상; 목적', why: '눈앞에 던져진 것. the object of ~ = ~의 대상, ~의 목적.', ex: [
      { s: 'Mending and restoring objects often require even more creativity than original production.', src: '2022학년도 수능 24번', k: '**물건**을 고치고 복원하는 일은 흔히 처음 만드는 것보다 더 많은 창의성이 필요하다.' },
      { s: 'The coward sees the enemy, while the lover sees the object of desire everywhere.', src: '2027학년도 6월 모평 35번', k: '겁쟁이는 어디서나 적을 보고, 사랑에 빠진 사람은 어디서나 욕망의 **대상**을 본다.' },
      { s: 'The object of the game is to collect as many points as possible.', k: '그 게임의 **목적**은 점수를 최대한 많이 모으는 것이다.' }] },
    { m: '(object to) ~에 반대하다; (objective) 객관적인, 목표', why: '앞을 막아선다. objective는 형용사 "객관적인"과 명사 "목표" 둘 다.', ex: [
      { s: 'Many residents objected to the new highway.', k: '많은 주민이 새 고속도로에 **반대했다**.' },
      { s: 'In all these domains, craftsmanship focuses on objective standards, on the thing in itself.', src: '2023학년도 수능 40번', k: '이 모든 영역에서 장인 정신은 **객관적인** 기준, 즉 그 물건 자체에 집중한다.' }] }
  ],
  ch: [
    { s: 'Subjects in the experiment were asked to remember a list of words.', k: '실험 **참가자들**은 단어 목록을 기억하라는 요청을 받았다.', a: 0 },
    { s: 'All visitors are subject to a security check.', k: '모든 방문객은 보안 검사를 **받아야** 한다.', a: 1 },
    { s: 'Nobody objected when she suggested taking a short break.', k: '그녀가 잠깐 쉬자고 했을 때 아무도 **반대하지** 않았다.', a: 4 }
  ] },

{ id: 'succeed', no: 32, c: 1, step: 2, w: 'succeed', f: ['succe*'],
  core: 'suc(뒤에) + ceed(가다) → **뒤를 이어 가다.** 앞사람 뒤를 이어 가면 계승하다·뒤를 잇다, 차례차례 이어지면 연속(succession), 목표까지 끝내 이어 가면 성공하다.',
  s: [
    { m: '성공하다; success 성공, successful 성공한', why: '흔히 아는 뜻.', ex: [
      { s: 'Leaders who are unable to surround themselves with competent employees will not be successful.', src: '2027학년도 9월 모평 31번', k: '유능한 직원을 곁에 두지 못하는 리더는 **성공하지** 못할 것이다.' },
      { s: 'To achieve commercial success, that audience must be as large as possible.', src: '2024학년도 9월 모평 23번', k: '상업적으로 **성공**하려면 그 관객층이 최대한 커야 한다.' }] },
    { m: '뒤를 잇다, 계승하다; successor 후임자', why: '앞사람 뒤를 이어 간다. succeed A = A의 뒤를 잇다, succeed to the throne = 왕위를 잇다.', ex: [
      { s: 'The prince succeeded his father as king.', k: '왕자는 아버지의 **뒤를 이어** 왕이 되었다.' },
      { s: 'After Kidd resigned his position, Buckland was appointed his successor at the college.', src: '2023학년도 6월 모평 26번', k: 'Kidd가 물러난 뒤 Buckland가 그 대학에서 그의 **후임자**로 임명되었다.' }] },
    { m: '(succession) 연속; (successive) 연속적인, 잇따른', why: '차례차례 뒤를 잇는다. in succession = 연이어.', ex: [
      { s: 'The team won three games in succession.', k: '그 팀은 세 경기를 **연달아** 이겼다.' },
      { s: 'Successive governments have failed to solve the housing problem.', k: '**잇따른** 정부들이 주택 문제를 해결하지 못했다.' }] }
  ],
  ch: [
    { s: 'Who will succeed him as head of the company?', k: '누가 그의 **뒤를 이어** 회사 대표가 될까?', a: 1 },
    { s: 'A succession of storms hit the island in October.', k: '10월에 폭풍이 **잇따라** 섬을 덮쳤다.', a: 2 },
    { s: 'Data on male mating success collected in the wild supports their hypothesis.', src: '2026학년도 9월 모평 31번', k: '야생에서 모은 수컷 짝짓기 **성공**에 관한 자료가 그들의 가설을 뒷받침한다.', a: 0 }
  ] },

{ id: 'term', no: 33, c: 1, step: 2, w: 'term', f: ['term', 'terms', 'termed'],
  core: '**끝을 긋는 경계선**(terminal과 같은 뿌리). 시간에 선을 그으면 기간·학기, 뜻에 선을 그으면 용어, 약속에 선을 그으면 조건(terms), 두 사람 사이의 선은 사이·관계, 어떤 틀의 선 안에서 보면 ~의 면에서(in terms of).',
  s: [
    { m: '용어, 말; (be termed) ~라고 부르다', why: '뜻의 경계를 그어 정한 말.', ex: [
      { s: 'Doctors use the term “acute” to describe a sudden illness.', k: '의사들은 갑작스러운 병을 가리킬 때 “acute”라는 **용어**를 쓴다.' },
      { s: 'This kind of plant is termed a “succulent.”', k: '이런 종류의 식물을 “다육 식물”이라고 **부른다**.' }] },
    { m: '기간, 학기, 임기', why: '시간에 그은 선. long-term = 장기적인, short-term = 단기적인.', ex: [
      { s: 'The new term starts in March.', k: '새 **학기**는 3월에 시작한다.' },
      { s: 'Regular exercise has long-term benefits for the brain.', k: '꾸준한 운동은 뇌에 **장기적인** 이로움을 준다.' }] },
    { m: '(terms) 조건; 사이, 관계', why: '약속이나 관계에 그은 선. on good terms with = ~와 사이가 좋은.', ex: [
      { s: 'It may be easier to reach an agreement when settlement terms don’t have to be implemented until months in the future.', src: '2023학년도 수능 34번', k: '합의 **조건**을 몇 달 뒤에야 이행해도 될 때 합의에 이르기가 더 쉬울 수 있다.' },
      { s: 'She is on good terms with her neighbors.', k: '그녀는 이웃과 **사이**가 좋다.' }] },
    { m: '(in terms of) ~의 면에서, ~의 관점에서', why: '어떤 틀의 선 안에서 본다. 수능 지문에서 아주 많이 나온다.', ex: [
      { s: 'Many modern structures exceed those of Egypt in terms of purely physical size.', src: '2019학년도 수능 31번', k: '많은 현대 구조물은 순전히 물리적 크기 **면에서** 이집트의 구조물을 넘어선다.' },
      { s: 'Thus the natural world is conceptualized in terms of human social relations.', src: '2020학년도 수능 31번', k: '그래서 자연 세계는 인간의 사회적 관계의 **관점에서** 개념화된다.' }] }
  ],
  ch: [
    { s: 'In terms of communications, people were equal and therefore it was believed they should be equal, or at least relatively so.', src: '2025학년도 6월 모평 24번', k: '의사소통 **면에서** 사람들은 평등했고, 그래서 사람들이 평등해야 한다고, 적어도 비교적 그래야 한다고 여겨졌다.', a: 3 },
    { s: 'The two countries finally agreed on the terms of the peace treaty.', k: '두 나라는 마침내 평화 조약의 **조건**에 합의했다.', a: 2 },
    { s: 'Scientists use the term “species” in slightly different ways.', k: '과학자들은 “종”이라는 **용어**를 조금씩 다르게 쓴다.', a: 0 }
  ] }
);
