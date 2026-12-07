/* 영어 개념서 어휘 1장 1단계 — 그림을 넓혀야 할 어휘. 『괜찮아! 어휘편』의 단어 순서와 구성
   (번호 + 단어 → 그림 → 뜻 ❶❷❸ 마다 예문 → Challenge)을 따랐다.
   그림은 새로 그렸고(book_pic.js), 예문은 수능·모평 문장(src)이거나 새로 쓴 문장이다. 교재 문장은 옮기지 않았다.
   핵심(core): 하나의 핵심 그림에서 뜻이 어떻게 갈라져 나오는지 (Verspoor & Lowie 2003: 핵심 뜻과 이어서 배우면 새 뜻을 더 잘 맞히고 오래 기억한다).
   why: 그 뜻이 핵심 그림에서 어떻게 나왔는지. ch: 도전 문장, a = 정답 뜻 번호(0부터). f: 형광펜 칠할 꼴(* = 그 줄기로 시작하는 낱말 전부). */
window.EBOOK = window.EBOOK || { gram: [], voc: [] };
window.EBOOK.voc.push(
{ id: 'address', no: 1, c: 1, step: 1, w: 'address', f: ['address*'], cap: '말도, 편지도, 힘도 한 곳을 향해 똑바로',
  core: 'ad(~쪽으로) + dress(똑바로 하다) → **어떤 대상 쪽으로 똑바로 향하게 하다.** 편지를 향하게 하면 주소, 말을 향하게 하면 연설하다, 힘을 향하게 하면 (문제를) 다루다.',
  s: [
    { m: '주소', why: '편지가 똑바로 찾아가야 할 곳.', ex: [
      { s: 'I could not find any information except for this contact email address.', src: '2023학년도 수능 18번', k: '이 연락용 이메일 **주소** 말고는 아무 정보도 찾을 수 없었습니다.' },
      { s: 'Please write your name and address on the back of the form.', k: '신청서 뒷면에 이름과 **주소**를 적어 주세요.' }] },
    { m: '(문제를) 다루다, 처리하다', why: '문제 쪽으로 힘을 똑바로 향한다 → 피하지 않고 맞붙는다. 수능 지문에서 가장 많이 나오는 뜻.', ex: [
      { s: 'In order to address serious noise issues in school, students, parents and teachers should search for a solution together.', src: '2023학년도 수능 35번', k: '학교의 심각한 소음 문제를 **해결하기** 위해 학생, 학부모, 교사가 함께 해결책을 찾아야 한다.' },
      { s: 'The report fails to address the real cause of the problem.', k: '그 보고서는 문제의 진짜 원인을 **다루지** 못한다.' }] },
    { m: '(~에게) 연설하다, 말을 걸다', why: '사람들 쪽으로 말을 향한다. 명사로는 "연설"(a public address).', ex: [
      { s: 'The principal addressed the students at the opening ceremony.', k: '교장 선생님이 개학식에서 학생들에게 **연설했다**.' },
      { s: 'She turned and addressed her question to the teacher.', k: '그녀는 돌아서서 선생님에게 질문을 **던졌다**.' }] },
    { m: '(address oneself to) ~에 전념하다', why: '자기 자신을 그 일 쪽으로 똑바로 향한다.', ex: [
      { s: 'After the break, he addressed himself to the final chapter.', k: '쉬는 시간 뒤 그는 마지막 장에 **매달렸다**.' }] }
  ],
  ch: [
    { s: 'Teachers need to address students’ different learning needs.', k: '교사는 학생들의 서로 다른 학습 요구를 **다룰** 필요가 있다.', a: 1 },
    { s: 'The president will address the nation on television tonight.', k: '대통령이 오늘 밤 텔레비전으로 국민에게 **연설한다**.', a: 2 }
  ] },

{ id: 'attend', no: 2, c: 1, step: 1, w: 'attend', f: ['attend*', 'attention', 'attentive'], cap: '몸이 가면 참석, 마음이 가면 주의',
  core: 'at(~쪽으로) + tend(뻗다) → **~쪽으로 몸이나 마음을 뻗어 두다.** 몸을 뻗으면 참석하다, 마음을 뻗으면 주의를 기울이다, 남을 위해 손을 뻗으면 돌보다.',
  s: [
    { m: '참석하다, (학교에) 다니다', why: '몸이 그 자리로 간다. 목적어를 바로 쓴다: attend the meeting (attend to the meeting이 아님). 명사 attendance = 참석, 출석.', ex: [
      { s: 'He developed his scientific knowledge there while attending John Kidd’s lectures on mineralogy and chemistry.', src: '2023학년도 6월 모평 26번', k: '그는 그곳에서 광물학과 화학에 관한 John Kidd의 강의를 **들으며** 과학 지식을 키웠다.' },
      { s: 'In their diaries, Bostonians of the 1800s described being part of the crowds at concerts as part of the pleasure of attendance.', src: '2023학년도 9월 모평 32번', k: '1800년대 보스턴 사람들은 일기에 음악회 군중의 일부가 되는 것을 **참석**의 즐거움 중 하나로 적었다.' }] },
    { m: '(attend to) 주의를 기울이다, 처리하다', why: '마음을 그쪽으로 뻗는다. 이때는 to가 붙는다. 명사 attention = 주의, 관심.', ex: [
      { s: 'Good drivers attend to small changes on the road.', k: '운전을 잘하는 사람은 도로의 작은 변화에 **주의를 기울인다**.' },
      { s: 'Infants pay more attention to faces than to other objects.', k: '아기들은 다른 물체보다 얼굴에 더 많은 **주의**를 기울인다.' }] },
    { m: '(attend to) 돌보다, 시중들다', why: '남을 위해 손을 뻗는다. 명사 attendant = 안내원, 승무원(flight attendant).', ex: [
      { s: 'A nurse attended to the injured man.', k: '간호사가 다친 남자를 **돌봤다**.' },
      { s: 'The flight attendant brought me a glass of water.', k: '**승무원**이 물 한 잔을 가져다주었다.' }] }
  ],
  ch: [
    { s: 'More than 300 people attended the opening of the new library.', k: '300명이 넘는 사람이 새 도서관 개관식에 **참석했다**.', a: 0 },
    { s: 'Before you can solve the problem, you must first attend to what the data actually show.', k: '그 문제를 풀려면 먼저 자료가 실제로 보여 주는 것에 **주의를 기울여야** 한다.', a: 1 }
  ] },

{ id: 'attribute', no: 3, c: 1, step: 1, w: 'attribute', f: ['attribut*'], cap: '결과에 원인이라는 꼬리표를 붙인다',
  core: 'at(~에) + tribute(나누어 주다) → **결과나 성질을 누구·무엇에 "붙여 주다".** 결과를 원인에 붙이면 "~ 탓(덕분)으로 여기다", 성질을 대상에 붙이면 "속성".',
  s: [
    { m: '(attribute A to B) A를 B의 탓(덕분)으로 여기다', why: '결과 A에 원인 B라는 꼬리표를 붙인다. 수동태 A is attributed to B (A는 B 때문이다)로 자주 나온다.', ex: [
      { s: 'He attributed his success to hard work and a little luck.', k: '그는 자신의 성공을 노력과 약간의 운 **덕분으로 돌렸다**.' },
      { s: 'A violent act and its larger political intention must also be attributed to one side at some point during the confrontation.', src: '2021학년도 수능 34번', k: '폭력 행위와 그 뒤의 더 큰 정치적 의도도 대립 중 어느 시점에는 한쪽 편의 **것으로 돌려져야** 한다.' }] },
    { m: '(성질·작품이) ~에게 있다고 보다, ~의 것으로 보다', why: '성질이나 작품을 대상에 붙인다. 의식을 동물에 붙이면 "동물에게 의식이 있다고 보다", 그림을 화가에 붙이면 "그 화가의 작품으로 보다".', ex: [
      { s: 'In fact, scientists attributing consciousness to any animal is so recent that the internet is older.', src: '2027학년도 6월 모평 23번', k: '사실 과학자들이 동물에게 의식이 **있다고 보게** 된 것은 아주 최근 일이라 인터넷이 그보다 더 오래되었다.' },
      { s: 'This painting was once attributed to Rembrandt.', k: '이 그림은 한때 렘브란트의 **작품으로 여겨졌다**.' }] },
    { m: '속성, 특성 (명사)', why: '대상에 붙어 있는 성질 그 자체. 명사는 앞에 힘을 준다(ÁT-tri-bute).', ex: [
      { s: 'There have been many attempts to define what music is in terms of the specific attributes of musical sounds.', src: '2020학년도 수능 34번', k: '음악적 소리의 특정한 **속성**으로 음악이 무엇인지 정의하려는 시도가 많이 있었다.' },
      { s: 'Patience is one of the most important attributes of a good teacher.', k: '인내심은 좋은 교사의 가장 중요한 **자질** 가운데 하나다.' }] }
  ],
  ch: [
    { s: 'Researchers attribute the decline in bee populations to pesticides and habitat loss.', k: '연구자들은 벌 개체 수 감소를 살충제와 서식지 손실 **탓으로 본다**.', a: 0 },
    { s: 'Size, color, and weight are physical attributes that we can measure.', k: '크기, 색, 무게는 우리가 잴 수 있는 물리적 **속성**이다.', a: 2 }
  ] },

{ id: 'appreciate', no: 4, c: 1, step: 1, w: 'appreciate', f: ['appreciat*'], cap: '값을 제대로 매긴다',
  core: 'ap(~에) + preci(값, price) → **값을 제대로 매기다.** 남이 해 준 일에 값을 매기면 고마워하다, 작품에 매기면 진가를 알아보다, 상황에 매기면 제대로 이해하다, 값 자체가 올라가면 가치가 오르다.',
  s: [
    { m: '고마워하다', why: '상대가 해 준 일의 값을 알아준다. 목적어는 사람이 아니라 그 일이다: appreciate your help.', ex: [
      { s: 'We truly appreciate your help.', src: '2021학년도 수능 18번', k: '도와주셔서 정말 **감사드립니다**.' },
      { s: 'I would appreciate it if you could reply by Friday.', k: '금요일까지 답을 주시면 **감사하겠습니다**.', n: 'I would appreciate it if ~: 18번 편지글의 단골 표현. it이 if 뒤의 내용을 가리킨다.' }] },
    { m: '(진가를) 알아보다, 감상하다', why: '작품이나 사람의 값어치를 제대로 알아본다.', ex: [
      { s: 'You need time to appreciate a great painting.', k: '훌륭한 그림을 **제대로 감상하려면** 시간이 필요하다.' },
      { s: 'Few people appreciated her talent while she was alive.', k: '그녀가 살아 있을 때 그 재능을 **알아본** 사람은 거의 없었다.' }] },
    { m: '(제대로) 이해하다, 실감하다', why: '상황의 무게를 정확히 잰다. 지문에서는 "충분히 인식하다"로 자주 옮긴다.', ex: [
      { s: 'It is hard to appreciate how large the universe really is.', k: '우주가 실제로 얼마나 큰지 **실감하기**는 어렵다.' },
      { s: 'Children often fail to appreciate the risks of sharing personal information online.', k: '아이들은 온라인에 개인 정보를 올리는 위험을 **제대로 알지** 못할 때가 많다.' }] },
    { m: '(가치가) 오르다', why: '값 자체가 올라간다. 반대말 depreciate = 가치가 떨어지다.', ex: [
      { s: 'Land in this area has appreciated rapidly over the past ten years.', k: '이 지역 땅값은 지난 10년 동안 빠르게 **올랐다**.' }] }
  ],
  ch: [
    { s: 'Only later did I appreciate how much my parents had given up for me.', k: '나중에서야 나는 부모님이 나를 위해 얼마나 많은 것을 포기하셨는지 **깨달았다**.', a: 2 },
    { s: 'Visitors can appreciate the old city walls best from the river.', k: '방문객은 강에서 볼 때 옛 성벽의 **아름다움을 가장 잘 느낄** 수 있다.', a: 1 },
    { s: 'We sincerely appreciate your understanding.', src: '2023학년도 수능 25번', k: '양해해 주셔서 진심으로 **감사드립니다**.', a: 0 }
  ] },

{ id: 'assume', no: 5, c: 1, step: 1, w: 'assume', f: ['assum*'], cap: '확인하지 않은 생각을 손에 쥔다',
  core: 'as(~에) + sume(취하다, 잡다) → **손에 잡아 내 것으로 삼다.** 확인 안 된 생각을 사실로 잡으면 가정하다(당연히 여기다), 책임을 잡으면 떠맡다, 모습을 잡으면 (모양·성질을) 띠다.',
  s: [
    { m: '(사실이라고) 가정하다, 당연하게 여기다', why: '증거 없이 생각을 사실로 쥔다. 지문에서 "흔히 ~라고 생각한다(assume)" 뒤에는 그 생각을 뒤집는 말이 잘 온다.', ex: [
      { s: 'People often assume that synthetic food ingredients are more harmful than natural ones, but this is not always the case.', src: '2025학년도 수능 40번', k: '사람들은 흔히 합성 식품 원료가 천연 원료보다 더 해롭다고 **생각하지만**, 늘 그런 것은 아니다.' },
      { s: 'Many negotiators assume that all negotiations involve a fixed pie.', src: '2024학년도 6월 모평 41번', k: '많은 협상가는 모든 협상에 크기가 정해진 파이가 걸려 있다고 **가정한다**.' }] },
    { m: '가정, 추정 (assumption)', why: '사실로 쥐어 둔 생각 그 자체.', ex: [
      { s: 'However, recent behavioral research casts doubt on this fundamental assumption.', src: '2019학년도 수능 22번', k: '그러나 최근 행동 연구는 이 근본적인 **가정**에 의문을 던진다.' },
      { s: 'Such ideas may eventually turn out to be false, if the assumptions underlying them largely rely on subjective observations.', src: '2027학년도 수능 31번', k: '그런 생각들은 밑에 깔린 **가정**이 주로 주관적인 관찰에 기대고 있다면 결국 틀린 것으로 드러날 수 있다.' }] },
    { m: '(책임·역할을) 떠맡다, (자리에) 오르다', why: '일이나 자리를 손에 쥔다.', ex: [
      { s: 'She assumed responsibility for the whole project.', k: '그녀가 프로젝트 전체의 책임을 **맡았다**.' },
      { s: 'The new president will assume office next month.', k: '새 대통령은 다음 달 **취임한다**.' }] },
    { m: '(모습·성질을) 띠다', why: '어떤 모양을 쥐어 입는다.', ex: [
      { s: 'In the story, the god assumed the form of a swan.', k: '이야기에서 그 신은 백조의 **모습을 취했다**.' },
      { s: 'After the accident, the problem assumed new importance.', k: '사고 뒤 그 문제는 새로운 중요성을 **띠게 되었다**.' }] }
  ],
  ch: [
    { s: 'It is natural to assume that anyone who sees an object sees everything about it ― the shape, color, location, and movement.', src: '2023학년도 수능 24번', k: '어떤 물체를 보는 사람은 누구나 그것의 모든 것, 즉 모양, 색, 위치, 움직임을 본다고 **생각하는** 것은 자연스럽다.', a: 0 },
    { s: 'When the manager got sick, his assistant assumed his duties.', k: '관리자가 아프자 조수가 그의 업무를 **떠맡았다**.', a: 2 }
  ] },

{ id: 'charge', no: 6, c: 1, step: 1, w: 'charge', f: ['charg*'], cap: '가득 싣고, 가득 채운다',
  core: '(수레에 짐을) **싣다, 채우다.** 돈을 실으면 요금을 청구하다, 일을 실으면 책임(을 맡기다), 죄를 실으면 고발하다, 전기를 실으면 충전하다, 온 힘을 실어 달려가면 돌진하다.',
  s: [
    { m: '(요금을) 청구하다; 요금', why: '상대에게 돈이라는 짐을 싣는다. charge A for B = B에 대해 A에게 돈을 물리다. free of charge = 무료로.', ex: [
      { s: 'Mass travel to spectator sports, especially football and horse-racing, where people could be charged for entry, was now possible.', src: '2019학년도 수능 41번', k: '사람들에게 입장료를 **물릴** 수 있는 관람 스포츠, 특히 축구와 경마로의 대규모 이동이 이제 가능해졌다.' },
      { s: 'Delivery is free of charge for orders over 30 dollars.', k: '30달러가 넘는 주문은 배송이 **무료**다.' }] },
    { m: '책임, 담당 (in charge of); (일을) 맡기다', why: '어깨에 일이 실린 상태. be in charge of = ~을 책임지다, 담당하다.', ex: [
      { s: 'Early in his career, he worked for the State of Lower Saxony, where he was in charge of educational reform.', src: '2023학년도 수능 26번', k: '경력 초기에 그는 Lower Saxony 주에서 일했는데, 그곳에서 교육 개혁을 **담당했다**.' },
      { s: 'The committee was charged with finding a new site for the school.', k: '위원회는 학교 새 부지를 찾는 일을 **맡았다**.' }] },
    { m: '고발하다, 기소하다; 혐의', why: '죄를 사람에게 싣는다. charge A with B = A를 B 혐의로 고발하다.', ex: [
      { s: 'The driver was charged with dangerous driving.', k: '그 운전자는 난폭 운전 **혐의로 기소되었다**.' },
      { s: 'He denied all the charges against him.', k: '그는 자신에 대한 모든 **혐의**를 부인했다.' }] },
    { m: '충전하다', why: '전기를 가득 채워 싣는다.', ex: [
      { s: 'Don’t forget to charge your phone before the trip.', k: '여행 전에 휴대 전화 **충전하는** 거 잊지 마.' }] },
    { m: '돌진하다', why: '온 힘을 실어 앞으로 달려든다.', ex: [
      { s: 'The bull lowered its head and charged at the crowd.', k: '황소가 머리를 숙이고 사람들에게 **돌진했다**.' }] }
  ],
  ch: [
    { s: 'Some hotels charge guests extra for a late check-out.', k: '어떤 호텔은 늦게 체크아웃하는 손님에게 추가 요금을 **물린다**.', a: 0 },
    { s: 'The person in charge of safety must check the equipment every morning.', k: '안전 **책임자**는 매일 아침 장비를 점검해야 한다.', a: 1 },
    { s: 'Three men were charged with stealing the paintings.', k: '세 남자가 그림을 훔친 **혐의로 기소되었다**.', a: 2 }
  ] },

{ id: 'compromise', no: 7, c: 1, step: 1, w: 'compromise', title: 'Compromise / Negotiate', f: ['compromis*', 'negotiat*'], cap: '한 걸음씩 물러나 가운데서 만난다',
  core: '**compromise**: com(함께) + promise(약속하다) → 양쪽이 조금씩 물러나 가운데서 만나다. 물러나 내준 것이 원칙이나 안전이면 "손상하다". **negotiate**: 장애물 사이로 길을 내며 나아가다 → 사람 사이에서는 협상하다, 길에서는 (어려운 곳을) 헤쳐 나가다.',
  s: [
    { m: '(compromise) 타협하다; 타협', why: '둘이 한 걸음씩 양보해 만나는 점.', ex: [
      { s: 'After hours of talks, both sides agreed to compromise.', k: '몇 시간의 대화 끝에 양쪽은 **타협하기로** 했다.' },
      { s: 'A good compromise often leaves both sides a little unhappy.', k: '좋은 **타협안**은 흔히 양쪽 모두를 조금씩 불만스럽게 한다.' }] },
    { m: '(compromise) (원칙·안전·질을) 손상하다, 위태롭게 하다', why: '타협하느라 내주면 안 될 것까지 내준다. 지문에서는 이 뜻이 더 자주 나온다.', ex: [
      { s: 'Cutting costs should never compromise patient safety.', k: '비용을 줄이느라 환자 안전을 **위태롭게 해서는** 절대 안 된다.' },
      { s: 'Lack of sleep can compromise your immune system.', k: '잠이 부족하면 면역 체계가 **약해질** 수 있다.' }] },
    { m: '(negotiate) 협상하다', why: '서로 다른 입장 사이로 길을 낸다. 명사 negotiation = 협상, negotiator = 협상가.', ex: [
      { s: 'Negotiators should try to find ways to slice a large issue into smaller pieces, known as using salami tactics.', src: '2023학년도 수능 34번', k: '**협상가**는 큰 쟁점을 더 작은 조각으로 자르는 방법을 찾아야 하는데, 이를 살라미 전술이라고 한다.' },
      { s: 'The union negotiated a new contract with the company.', k: '노조는 회사와 새 계약을 **협상했다**.' }] },
    { m: '(negotiate) (장애물·길을) 헤쳐 나가다', why: '길 위의 장애물 사이로 길을 낸다.', ex: [
      { s: 'The driver carefully negotiated the narrow mountain road.', k: '운전자는 좁은 산길을 조심스럽게 **빠져나갔다**.' }] }
  ],
  ch: [
    { s: 'Using cheaper materials may compromise the quality of the building.', k: '더 싼 재료를 쓰면 건물의 품질이 **떨어질** 수 있다.', a: 1 },
    { s: 'Young children learn to negotiate with their friends over toys.', k: '어린아이들은 장난감을 두고 친구들과 **협상하는** 법을 배운다.', a: 2 }
  ] },

{ id: 'hold', no: 8, c: 1, step: 1, w: 'hold', f: ['hold', 'holds', 'holding', 'held'], cap: '쥐고, 그대로 붙잡아 둔다',
  core: '**손에 쥐고, 그 상태 그대로 붙잡아 두다.** 물건을 쥐면 잡다, 행사를 일정 시간 붙잡아 두면 열다, 생각을 쥐면 (믿음을) 갖다, 상태를 붙잡으면 유지하다·견디다, 주장이 무너지지 않고 버티면 들어맞다.',
  s: [
    { m: '잡다, 들다', why: '가장 기본 그림 그대로.', ex: [
      { s: 'She held her artwork up proudly.', src: '2023학년도 9월 모평 19번', k: '그녀는 자기 작품을 자랑스럽게 **들어 올렸다**.' }] },
    { m: '(회의·행사를) 열다, 개최하다', why: '사람들을 한자리에 일정 시간 붙잡아 둔다.', ex: [
      { s: 'Mia’s family held their first book club meeting on Saturday afternoon.', src: '2026학년도 수능 41번', k: 'Mia의 가족은 토요일 오후에 첫 독서 모임을 **열었다**.' },
      { s: 'We hope you understand and we promise to hold another race in the near future.', src: '2025학년도 수능 18번', k: '양해해 주시길 바라며, 가까운 시일 안에 다른 경주를 **열** 것을 약속드립니다.' }] },
    { m: '(생각·믿음을) 갖다, 주장하다', why: '생각을 머릿속에 쥐고 있다. hold that ~ = ~라고 생각하다(주장하다).', ex: [
      { s: 'A subjectively held belief attains the status of objectivity when the belief is socially shared.', src: '2025학년도 6월 모평 35번', k: '주관적으로 **가진** 믿음은 사회적으로 공유될 때 객관성의 지위를 얻는다.' },
      { s: 'Some scientists hold that language is unique to humans.', k: '일부 과학자들은 언어가 인간에게만 있다고 **주장한다**.' }] },
    { m: '(그대로) 유지하다, 견디다; 수용하다', why: '그 상태를 놓지 않고 붙잡는다. 그릇이 붙잡고 있으면 "담다, 수용하다".', ex: [
      { s: 'How long can you hold your breath?', k: '숨을 얼마나 오래 **참을** 수 있니?' },
      { s: 'The hall can hold up to 500 people.', k: '그 강당은 500명까지 **수용할** 수 있다.' }] },
    { m: '(hold true) 들어맞다, 유효하다', why: '주장이 무너지지 않고 버틴다.', ex: [
      { s: 'This rule does not hold true for very small animals.', k: '이 규칙은 아주 작은 동물에게는 **들어맞지** 않는다.' }] }
  ],
  ch: [
    { s: 'The town holds a music festival every summer.', k: '그 마을은 매년 여름 음악 축제를 **연다**.', a: 1 },
    { s: 'What is true of one culture may not hold for another.', k: '한 문화에 맞는 것이 다른 문화에는 **들어맞지** 않을 수도 있다.', a: 4 },
    { s: 'Many people still hold the view that talent matters more than effort.', k: '많은 사람이 아직도 재능이 노력보다 중요하다는 생각을 **갖고 있다**.', a: 2 }
  ] },

{ id: 'promote', no: 9, c: 1, step: 1, w: 'promote', f: ['promot*'], cap: '앞으로, 위로 밀어 올린다',
  core: 'pro(앞으로) + mote(움직이다) → **앞으로(위로) 밀어 올리다.** 일이나 변화를 밀면 촉진하다, 사람을 밀어 올리면 승진시키다, 상품을 사람들 앞으로 밀면 홍보하다.',
  s: [
    { m: '촉진하다, 증진하다, 장려하다', why: '어떤 일이 더 잘 일어나도록 민다. 수능에서 가장 많이 나오는 뜻. 나쁜 것을 밀면 "부추기다".', ex: [
      { s: 'Trade secret law aims to promote innovation, although it accomplishes this objective in a very different manner than patent protection.', src: '2025학년도 수능 38번', k: '영업 비밀법은 혁신을 **촉진하는** 것을 목표로 하지만, 특허 보호와는 아주 다른 방식으로 이 목표를 이룬다.' },
      { s: 'But schematic knowledge can also hurt you, promoting errors in perception and memory.', src: '2019학년도 수능 34번', k: '그러나 도식적 지식은 지각과 기억의 오류를 **부추겨** 해가 될 수도 있다.' }] },
    { m: '승진시키다', why: '사람을 윗자리로 밀어 올린다. 주로 수동태 be promoted.', ex: [
      { s: 'Jones began his career in animation in 1930 and was quickly promoted.', src: '2027학년도 9월 모평 26번', k: 'Jones는 1930년에 애니메이션 일을 시작해 빠르게 **승진했다**.' }] },
    { m: '홍보하다, 판촉하다; promotion 판촉 행사', why: '상품을 사람들 앞으로 밀어낸다.', ex: [
      { s: 'The band is touring the country to promote its new album.', k: '그 밴드는 새 앨범을 **홍보하려고** 전국을 돌고 있다.' },
      { s: 'To thank you for your loyalty, we are thrilled to offer you an exclusive promotion!', src: '2025학년도 9월 모평 18번', k: '꾸준한 이용에 감사드리며, 고객님께만 드리는 **특별 할인 행사**를 알려 드리게 되어 기쁩니다!' }] }
  ],
  ch: [
    { s: 'Disclosure does not interfere with, and should even promote, the autonomy (and quality) of individual decision-making.', src: '2023학년도 수능 23번', k: '정보 공개는 개인 의사 결정의 자율성(과 질)을 방해하지 않으며 오히려 **높여야** 한다.', a: 0 },
    { s: 'She was promoted to team leader after only two years.', k: '그녀는 2년 만에 팀장으로 **승진했다**.', a: 1 }
  ] },

{ id: 'reserve', no: 10, c: 1, step: 1, w: 'reserve', f: ['reserv*'], cap: '뒤에 따로 떼어 둔다',
  core: 're(뒤로) + serve(지키다) → **뒤에 따로 떼어 지켜 두다.** 자리를 떼어 두면 예약하다, 판단을 떼어 두면 보류하다, 쓸 것을 떼어 쌓아 두면 비축(량), 마음 한쪽을 떼어 두면 의구심(reservation)·말수 적은(reserved).',
  s: [
    { m: '예약하다; reservation 예약', why: '자리나 방을 남이 못 쓰게 내 몫으로 떼어 둔다.', ex: [
      { s: 'He smiled as he called the restaurant and asked for a reservation for Friday.', src: '2025학년도 수능 19번', k: '그는 웃으며 식당에 전화해 금요일 **예약**을 부탁했다.' },
      { s: 'Unfortunately, his smile quickly disappeared when he was told that the restaurant was fully reserved.', src: '2025학년도 수능 19번', k: '안타깝게도 식당 **예약**이 다 찼다는 말을 듣자 그의 미소는 금세 사라졌다.' }] },
    { m: '(나중을 위해) 남겨 두다, 보류하다', why: '지금 쓰지 않고 뒤로 떼어 둔다. reserve judgment = 판단을 보류하다. All rights reserved = 모든 권리 보유.', ex: [
      { s: 'Reserve some energy for the last part of the race.', k: '경주 마지막 구간을 위해 힘을 좀 **남겨 둬**.' },
      { s: 'Scientists should reserve judgment until more data are available.', k: '과학자는 자료가 더 모일 때까지 판단을 **보류해야** 한다.' }] },
    { m: '비축(량), 매장량 (명사)', why: '떼어서 쌓아 둔 양.', ex: [
      { s: 'The country has large oil reserves.', k: '그 나라에는 석유 **매장량**이 많다.' },
      { s: 'Camels can survive on their fat reserves for days.', k: '낙타는 몸에 **쌓아 둔** 지방으로 며칠을 버틸 수 있다.' }] },
    { m: '(reservation) 의구심, 망설임 / (reserved) 말수가 적은', why: '마음 한쪽을 떼어 두고 다 내주지 않는다.', ex: [
      { s: 'Many parents have reservations about the new policy.', k: '많은 부모가 새 정책에 **의구심**을 갖고 있다.' },
      { s: 'He seems reserved at first, but he is friendly once you know him.', k: '그는 처음엔 **말수가 적어** 보이지만 알고 나면 다정하다.' }] }
  ],
  ch: [
    { s: 'Most experts supported the plan, but some had serious reservations about its cost.', k: '대부분의 전문가가 그 계획을 지지했지만 몇몇은 비용에 대해 심각한 **우려**를 가졌다.', a: 3 },
    { s: 'The government keeps emergency food reserves in case of disaster.', k: '정부는 재난에 대비해 비상 식량 **비축분**을 둔다.', a: 2 }
  ] },

{ id: 'sense', no: 11, c: 1, step: 1, w: 'sense', f: ['sense', 'senses', 'sensed', 'sensing'], cap: '몸과 마음으로 느껴서 안다',
  core: '**몸이나 마음으로 느껴서 알아차리다.** 몸으로 느끼는 힘은 감각, 마음에 드는 느낌은 ~감, 옳고 그름을 느끼는 힘은 분별력(make sense = 말이 되다), 말에서 느껴지는 것은 의미, 동사로는 감지하다.',
  s: [
    { m: '감각', why: '몸으로 느끼는 힘. 다섯 가지 감각 = the five senses.', ex: [
      { s: 'Dogs have a much better sense of smell than humans.', k: '개는 사람보다 냄새 **감각**(후각)이 훨씬 뛰어나다.' },
      { s: 'Babies learn about the world through their senses.', k: '아기들은 **감각**을 통해 세상을 배운다.' }] },
    { m: '(a sense of) ~감, ~하다는 느낌', why: '마음에 드는 느낌. a sense of humor = 유머 감각, a sense of belonging = 소속감.', ex: [
      { s: 'The group has a sense of moral community based on years of trust and sharing.', src: '2024학년도 6월 모평 32번', k: '그 집단에는 오랜 신뢰와 나눔에 바탕을 둔 도덕 공동체 **의식**이 있다.' },
      { s: 'And though craftsmanship can reward an individual with a sense of pride in work, this reward is not simple.', src: '2023학년도 수능 40번', k: '그리고 장인 정신은 개인에게 일에 대한 자부**심**이라는 보상을 줄 수 있지만, 이 보상은 단순하지 않다.' }] },
    { m: '분별, 판단력; (make sense) 말이 되다', why: '무엇이 맞는지 느끼는 힘. common sense = 상식, make sense = 이치에 맞다, 이해가 되다.', ex: [
      { s: 'This makes sense from the perspective of information reliability.', src: '2023학년도 6월 모평 34번', k: '이것은 정보 신뢰성의 관점에서 보면 **말이 된다**.' },
      { s: 'She had the sense to call for help right away.', k: '그녀는 곧바로 도움을 청할 만큼 **분별력**이 있었다.' }] },
    { m: '의미, 뜻', why: '말에서 느껴지는 것. in a sense = 어떤 의미에서는.', ex: [
      { s: 'Industrial capitalism not only created work, it also created ‘leisure’ in the modern sense of the term.', src: '2019학년도 수능 41번', k: '산업 자본주의는 일만 만든 것이 아니라 그 말의 현대적 **의미**의 ‘여가’도 만들어 냈다.' },
      { s: 'In a sense, every reader rewrites the book.', k: '어떤 **의미**에서는 모든 독자가 책을 다시 쓴다.' }] },
    { m: '감지하다, 느끼다 (동사)', why: '느껴서 알아차리는 일 그 자체.', ex: [
      { s: 'Some animals can sense an earthquake before it happens.', k: '어떤 동물은 지진이 일어나기 전에 그것을 **감지할** 수 있다.' }] }
  ],
  ch: [
    { s: 'He sensed that something was wrong as soon as he entered the room.', k: '그는 방에 들어서자마자 뭔가 잘못되었다는 것을 **느꼈다**.', a: 4 },
    { s: 'It makes no sense to buy a car you cannot afford to drive.', k: '몰 형편도 안 되는 차를 사는 것은 **말이 안 된다**.', a: 2 },
    { s: 'The word “free” is used here in a different sense.', k: '여기서 “free”라는 말은 다른 **뜻**으로 쓰였다.', a: 3 }
  ] },

{ id: 'serve', no: 12, c: 1, step: 1, w: 'serve', f: ['serve', 'serves', 'served', 'serving', 'service', 'services'], cap: '남을 위해 일하고, 내어 준다',
  core: '**남을 위해 일하다, 내어 주다.** 음식을 내어 주면 (음식을) 내다, 나라나 단체를 위해 일하면 근무(복무)하다, 어떤 목적을 위해 일하면 (~의) 역할을 하다, 도움이 되다.',
  s: [
    { m: '(음식을) 내다; (손님을) 모시다', why: '가장 기본 그림 그대로.', ex: [
      { s: 'Breakfast is served from 7 to 10 a.m.', k: '아침 식사는 오전 7시부터 10시까지 **나온다**.' },
      { s: 'At the Natural Jade Resort, we are continually improving our facilities to better serve our guests.', src: '2023학년도 수능 25번', k: 'Natural Jade 리조트는 손님을 더 잘 **모시기** 위해 시설을 계속 개선하고 있습니다.' }] },
    { m: '근무하다, 복무하다', why: '나라나 단체를 위해 일한다.', ex: [
      { s: 'During World War II, however, he served in the British military for about five years.', src: '2027학년도 6월 모평 26번', k: '그러나 제2차 세계 대전 동안 그는 약 5년간 영국군에서 **복무했다**.' },
      { s: 'She served two terms on the city council.', k: '그녀는 시의회 의원으로 두 번의 임기를 **지냈다**.' }] },
    { m: '(~의) 역할을 하다, (목적에) 쓰이다, 도움이 되다', why: '어떤 목적을 위해 일한다. serve as A = A 역할을 하다, serve to V = ~하는 역할을 하다(~하는 데 도움이 되다), serve a purpose = 목적에 쓰이다. 수능에서 가장 많이 나오는 뜻.', ex: [
      { s: 'Instances of humor serve to enact bonds among organization members.', src: '2021학년도 수능 35번', k: '유머의 사례들은 조직 구성원 사이에 유대를 만드는 **역할을 한다**.' },
      { s: '“Being in social media” serves no purpose in and of itself.', src: '2022학년도 수능 20번', k: '“소셜 미디어 안에 있는 것” 그 자체는 아무 **목적에도 쓰이지** 않는다.' },
      { s: 'The old school building now serves as a museum.', k: '옛 학교 건물은 지금 박물관 **역할을 한다**.' }] },
    { m: '(service) 봉사, (교통 등의) 운행, 서비스', why: '남을 위해 하는 일 그 자체.', ex: [
      { s: 'The bus service runs every fifteen minutes.', k: '버스는 15분마다 **운행한다**.' }] }
  ],
  ch: [
    { s: 'New, inspiring interpretations help us to expand our understanding, which serves to enrich and animate the music scene.', src: '2023학년도 9월 모평 24번', k: '새롭고 영감을 주는 해석은 우리의 이해를 넓혀 주며, 이것은 음악계를 풍요롭고 활기차게 하는 **역할을 한다**.', a: 2 },
    { s: 'He served in the navy before becoming a teacher.', k: '그는 교사가 되기 전 해군에서 **복무했다**.', a: 1 }
  ] },

{ id: 'question', no: 13, c: 1, step: 1, w: 'question', f: ['question*'], cap: '무엇에든 물음표를 붙인다',
  core: '**어떤 것에 물음표를 붙이다.** 사람에게 붙이면 질문(하다), 맞는지에 붙이면 의심하다(이의를 제기하다), 함께 풀어야 할 물음표는 문제(사안).',
  s: [
    { m: '질문; 질문하다, 심문하다', why: '가장 기본 그림 그대로.', ex: [
      { s: 'Philosophy allows us to ask much broader questions than many other scientific disciplines.', src: '2026학년도 수능 34번', k: '철학은 다른 많은 과학 분야보다 훨씬 폭넓은 **질문**을 던지게 해 준다.' },
      { s: 'The police questioned the witness for two hours.', k: '경찰은 목격자를 두 시간 동안 **심문했다**.' }] },
    { m: '의심하다, 이의를 제기하다; questionable 의심스러운', why: '맞다고 그냥 받아들이지 않고 물음표를 붙인다. 지문에서 앞의 생각을 뒤집는 신호가 된다. beyond question = 의심할 여지 없이.', ex: [
      { s: 'Few people questioned the expert’s opinion at the time.', k: '그때는 그 전문가의 의견에 **의문을 제기한** 사람이 거의 없었다.' },
      { s: 'From a cross-cultural perspective the equation between public leadership and dominance is questionable.', src: '2021학년도 수능 40번', k: '여러 문화를 비교하는 관점에서 보면 공적 지도력과 지배를 같은 것으로 보는 것은 **의심스럽다**.' }] },
    { m: '문제, 사안', why: '함께 풀어야 할 물음. the question of ~ = ~의 문제, in question = 문제의(지금 말하는), out of the question = 불가능한.', ex: [
      { s: 'Rather than irrelevant, moral questions are fundamental to the imposition of tax.', src: '2023학년도 9월 모평 24번', k: '도덕적 **문제**는 세금 부과와 무관하기는커녕 그 바탕이다.' },
      { s: 'The person in question has already left the company.', k: '**문제의** 그 사람은 이미 회사를 떠났다.' },
      { s: 'Going out in this storm is out of the question.', k: '이 폭풍 속에 나가는 건 **불가능하다**.' }] }
  ],
  ch: [
    { s: 'Recent studies have questioned the idea that multitasking saves time.', k: '최근 연구들은 멀티태스킹이 시간을 아껴 준다는 생각에 **의문을 제기했다**.', a: 1 },
    { s: 'The question of who should pay for the damage remains unsolved.', k: '누가 피해를 물어야 하는가 하는 **문제**는 아직 풀리지 않았다.', a: 2 }
  ] }
);
