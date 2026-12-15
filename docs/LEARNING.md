# 학습 원칙 — 연구에서 가져온 것

이 사이트의 모든 공부 화면은 아래 원칙으로 만든다. 새 과목을 만들 때 먼저 읽는다.
"재미있어 보이는 것"이 아니라 **나중에 시험장에서 꺼낼 수 있게 되는 것**이 기준이다.

## 근거 표

| # | 원칙 | 연구 | 이 사이트에서 |
|---|---|---|---|
| 1 | **꺼내 보기(인출 연습)가 다시 읽기보다 오래 남는다** | Roediger & Karpicke (2006, *Psychological Science*): 시험을 본 집단이 다시 읽은 집단보다 1주 뒤 더 많이 기억. Karpicke & Blunt (2011, *Science*): 인출 연습이 개념도 그리기보다 나음. Dunlosky 외 (2013, *PSPI*): 10가지 공부법 중 '연습 시험'과 '분산 학습'만 효용 높음 | 모든 단원은 문제로 끝난다. 개념 화면에도 중간중간 짧은 질문 |
| 2 | **간격을 두고 다시 꺼내기** | Cepeda 외 (2006, *Psychological Bulletin*) 메타분석, Cepeda 외 (2008): 시험까지 남은 기간이 길수록 복습 간격도 길게. Rawson & Dunlosky (2011): 한 번 맞힐 때까지 하고, 며칠 간격으로 다시(연속 재학습) | 복습 일정은 `js/srs.js`. 틀린 건 같은 날 몇 장 뒤에 다시, 맞힌 건 점점 긴 간격 |
| 3 | **복습 간격은 기억 모형으로 계산** | Settles & Meeder (2016, ACL, 듀오링고 반감기 회귀), Ye 외 (2022, KDD, FSRS) | FSRS를 줄인 모형: 기억 강도 S, 어려움 D. 목표 기억률 90%가 되는 날 다시 |
| 4 | **섞어 풀기** | Rohrer & Taylor (2007): 유형을 섞어 푼 집단 63% vs 한 유형씩 푼 집단 20% (1주 뒤). Rohrer, Dedrick & Stershic (2015): 중학교 교실 실험 72% vs 38% | 단원 안에서는 차례로 배우되, 복습과 기출 풀이는 단원을 섞는다. 문제 앞에 단원 이름을 안 보여 주는 모드. 수학: 소주제는 교재 순서, 복습과 [섞어 풀기]는 단원 이름 없이 섞음 |
| 5 | **풀이 예제 → 단계 지우기 → 혼자 풀기** | Sweller & Cooper (1985) 풀이 예제 효과, Renkl & Atkinson (2003) 단계적 지우기, Kalyuga 외 (2003) 전문성 역전: 잘하게 되면 예제가 오히려 방해 | 수학: 예제는 처음에만. 맞히기 시작하면 바로 혼자 풀기로. 기출 풀이는 소주제 안에서 쉬운 것부터(○ 교과서 예제 → ○○ 연습 → ○○○ 비킬러 상), 준킬러·킬러는 켜야 나옴. 막히면 [모르겠어, 해설 보기]: 해설이 예제 역할, 다음 날 다시 |
| 6 | **먼저 맞혀 보기** | Richland, Kornell & Kao (2009), Kornell, Hays & Bjork (2009): 배우기 전에 틀리게 답해 봐도 그 뒤 학습이 좋아진다 | 새 단어는 기출 문장에서 뜻을 먼저 추측 (점수에 안 넣음) |
| 7 | **확신했는데 틀린 것은 오히려 잘 고쳐진다** | Butterfield & Metcalfe (2001) 과잉 교정 효과 | 문제마다 "확실 / 애매"를 고르게 하고, '확실했는데 틀림'을 오답노트 맨 위에. 수학: 답 다음에 [확실해, 채점] [애매해, 채점]. 맞음+확실+목표 시간 안 = easy, 맞음+확실 = good, 맞음+애매 = hard, 틀림 = again (`js/srs.js`) |
| 8 | **군더더기는 학습을 방해한다** | Mayer의 일관성 원리, Harp & Mayer (1998) 흥미 위주 세부 정보, Sundararajan & Adesope (2020) 메타분석: 장식 정보는 학습을 떨어뜨림 (g = −0.33) | 장식 캐릭터, 효과음, 콘페티, 떠오르는 점수는 쓰지 않는다. 3D는 원리가 보일 때만 |
| 9 | **그림과 말을 함께** | Mayer 멀티미디어 원리, Pashler 외 (2007, 미국 교육부 IES 지침) 권고 3 | 그래프, 연표, 도식은 설명 바로 옆에. 따로 떨어뜨리지 않는다 |
| 10 | **지문 단어를 95~98% 알아야 읽힌다** | Hu & Nation (2000), Laufer & Ravenhorst-Kalovski (2010) | 영어 4등급의 첫 과제는 단어. 기출 빈도순으로 |
| 11 | **'안다'는 느낌은 믿기 어렵다** | Nelson & Dunlosky (1991) 지연 판단, Bjork 외 (2013) | "외웠어?"를 묻지 않고 문제로 확인. 다시 읽기, 형광펜은 쓰지 않는다 (Dunlosky 2013: 효용 낮음) |
| 12 | **게임 요소의 효과는 작고 설계에 따라 갈린다** | Sailer & Homner (2020, *Educational Psychology Review*) 메타분석 | 점수 장식 대신 진짜 기록(정답률, 연속 일수, 남은 복습)과 도전(시간 재기, 실전 세트) |
| 13 | **아는 단어로 된 숙어도 따로 배워야 한다** | Martinez & Murphy (2011, *TESOL Quarterly*): 아는 단어로 된 숙어가 든 글에서 이해 점수가 떨어졌고, 학습자는 이해했다고 과대평가. Boers & Lindstromberg (2012, *ARAL*) 리뷰: 덩어리를 눈에 띄게 하고 의도적으로 외우게 하면 남는다 | 기출에 나온 숙어를 지문 수 순서로 (단어와 같은 추측 → 뜻 → 꺼내 보기, 같은 복습 목록). 예문 속 숙어 단어를 누르면 숙어째로 밑줄 + 뜻 |
| 14 | **문장 구조를 아는 게 단어 양만큼 독해를 좌우한다** | Shiotsu & Weir (2007, *Language Testing*): 구문 지식이 어휘 폭보다 독해 점수를 더 잘 예측. Jeon & Yamashita (2014, *Language Learning*) 메타분석: L2 독해와 상관이 가장 큰 것이 문법 지식과 어휘 지식. O'Shea & Sindelar (1983, *RRQ*): 글을 구 단위로 끊어 보여 주면 이해가 오름 | 예문마다 [구조 보기]: 주어, 진짜 동사(굵게), 꾸미는 말( ), 끊는 곳(/). 구문 연습은 사람이 끊은 덩어리로 직접 끊고 해석 |
| 15 | **다의어·전치사는 핵심 그림 하나에서 뜻을 넓혀 가며 배운다** | Verspoor & Lowie (2003, *Language Learning*): 핵심 뜻과 이어서 배운 학생이 처음 보는 비유적 뜻을 더 잘 맞히고 2주 뒤에도 더 기억. Tyler, Mueller & Ho (2010, *AILA Review*): to·for·at을 공간 그림으로 설명받은 집단이 더 많이 늘었다. Boers & Demecheleer (1998, *ELT Journal*), Morimoto & Loewen (2007, *LTR*): 전치사·구동사의 공간 그림 설명이 효과. Boers 외 (2009, *LTR*): 그림을 곁들이면 기억에 남지만 그림이 글을 가리면 안 된다. Paivio 이중 부호화 | 영어 개념서 어휘편: 단어마다 핵심 한 줄과 직접 그린 도식 그림 하나 → 뜻 ❶❷❸마다 그 그림에서 어떻게 나왔는지(why) → 예문(기출 우선) → 뜻 고르기 도전 문장. 그림은 장식 없이 선과 점만 |
| 16 | **문법은 규칙을 직접 가르치고 바로 써 보게 한다** | Norris & Ortega (2000, *Language Learning*) 메타분석: 명시적 문법 지도가 암시적 지도보다 효과 크고 오래감. Spada & Tomita (2010, *Language Learning*) 메타분석: 쉬운 규칙·어려운 규칙 모두 명시적 지도가 효과 | 영어 개념서 문법편: 단원마다 개념(대조 문장, 표, 덩어리 만들기 그림) → 잠깐 확인 → 예문에서 진짜 동사 찾기와 역할 고르기 → 실제 기출 도전 문장. 틀린 문항은 내일 섞어서 다시 (4번, 6번과 같은 복습 목록) |
| 17 | **하루 몫을 정하고, 하루 빠져도 기록이 안 끊기게** | Bandura & Schunk (1981, *JPSP*): 먼 목표만 받은 아이들보다 날마다 가까운 목표를 받은 아이들이 뺄셈을 더 빨리 익히고 자신감과 흥미도 높았다. Sharif & Shu (2021, *OBHDP*): 빠져도 되는 날(비상 여유분)이 있는 목표가 한 번 실패한 뒤에도 더 이어 가게 한다. Silverman & Barasch (2023, *JCR*): 끊긴 연속 기록을 보면 그 행동을 덜 하게 된다 | 첫 화면 [오늘 몫]: 끝낼 달까지 남은 양 ÷ 남은 공부일 (7일에 하루 뺌), 끝낼 달은 직접 고름. 연속 기록은 7일에 하루 빠져도 이어짐 (`js/srs.js` chain) |
| 18 | **설명 전에 먼저 풀어 보기** | Sinha & Kapur (2021, *Review of Educational Research*) 메타분석: 먼저 문제를 풀어 보고(대개 실패) 설명을 들은 쪽이 개념 이해에서 앞섰다. 설명을 먼저 들은 쪽보다 낫고, 충실하게 설계할수록 효과가 컸다 | 수학 개념서 Theme마다 '먼저 해 보기' 한 문제. 점수에 넣지 않고 '모르겠어'도 있다 |
| 19 | **풀이 예제의 줄마다 이유를 대게 하기** | Aleven & Koedinger (2002, *Cognitive Science*): 기하 풀이 줄마다 쓴 정리를 용어집에서 고르게 한 학생이 처음 보는 문제를 더 잘 풀었다. Bisra 외 (2018, *Educational Psychology Review*) 자기 설명 메타분석 g = 0.55 | 수학 예제는 한 줄씩 나오고 "이 줄에서 쓴 것은?"을 골라야 다음 줄이 열린다. 빈칸 글쓰기 대신 고르기라 폰에서도 된다 |
| 20 | **두 풀이를 나란히 비교** | Rittle-Johnson & Star (2007, *Journal of Educational Psychology*): 같은 문제의 두 풀이를 나란히 비교한 학생이 따로 본 학생보다 절차 지식과 유연성이 높았다 | 수학 개념서 '두 풀이 비교': 지수로 푼 것과 근호로 푼 것, 밑변환과 뜻으로 푼 것 |
| 21 | **틀린 풀이에서 틀린 곳 찾기** | Booth 외 (2013, *Learning and Instruction*): 맞는 예제와 틀린 예제를 같이 본 학생이 개념 이해가 더 높았다. Große & Renkl (2007, *Learning and Instruction*) | 자주 하는 실수(음수 밑에 지수법칙, 로그 진수끼리 더하기, 자릿수 하나 차이)를 넣은 풀이에서 처음 틀린 줄을 누른다 |
| 22 | **그림은 원리가 보일 때만, 움직여 볼 수 있게** | Ainsworth (2006, *Learning and Instruction*) 여러 표현의 역할(DeFT), Rau (2017, *Educational Psychology Review*): 그림이 원리와 이어질 때만 도움이 되고 아니면 부담만 늘린다 | $y = x^n$과 $y = a$(실근 개수), $y = 2^x$와 $y = N$(로그는 지수, 진수 조건)처럼 조작하면 규칙이 보이는 곳에만 |
| 23 | **막혔을 때는 '지금 뭘 하는지'부터, 도움은 한 줄씩** | Schoenfeld (1992, *Handbook of Research on Mathematics Teaching and Learning*): 문제를 못 푸는 학생은 지식보다 자기 풀이를 점검하지 않아서 막힌다. '지금 정확히 뭘 하고 있지? 왜? 그게 답에 어떻게 도움이 되지?'를 묻게 하자 나아졌다. Mevarech & Kramarski (1997, *American Educational Research Journal*): 이해·연결·전략·반성 질문을 스스로 묻게 한 반의 수학 성적이 더 높았다 | 기출 [막혔어]: 구하는 것, 조건마다 식 하나, 지금 어디까지를 펜으로 쓰게 하고, 그래도 막히면 해설을 한 줄씩 열어 보고 다시 내 풀이로. 도움을 본 문제는 맞아도 복습이 일찍 |

## 한 과목의 모양

1. **개념**: 짧게. 그림이나 조작이 원리를 보여 줄 때만 넣는다. 중간에 질문 1~2개 (원칙 1).
2. **예제**: 풀이 단계가 다 보이는 예제 1개 → 마지막 단계를 비운 예제 (원칙 5).
3. **문제**: 실제 기출·교재 사진. 확신도 고르기 → 답 → 채점 → 풀이 (원칙 1, 7).
4. **복습**: 틀린 문제와 개념 질문, 단어가 하나의 복습 목록으로 모인다. 과목과 단원을 섞어서 (원칙 2, 3, 4).
5. **실전**: 시간을 재고 기출 한 세트. 성적은 표로 남긴다.

## 하지 않는 것

- 다시 읽기만 하게 하는 화면, 요약만 보여 주는 화면
- "외웠어?"를 스스로 판단하게 하고 그걸로 일정을 정하기
- 한 유형만 몰아서 푸는 연습 (처음 배울 때 말고)
- 점수와 효과음으로만 버티게 하는 재미

## 참고 문헌

- Ainsworth, S. (2006). DeFT: A conceptual framework for considering learning with multiple representations. *Learning and Instruction*, 16(3), 183–198.
- Aleven, V., & Koedinger, K. R. (2002). An effective metacognitive strategy: Learning by doing and explaining with a computer-based Cognitive Tutor. *Cognitive Science*, 26(2), 147–179.
- Bisra, K., Liu, Q., Nesbit, J. C., Salimi, F., & Winne, P. H. (2018). Inducing self-explanation: A meta-analysis. *Educational Psychology Review*, 30, 703–725.
- Booth, J. L., Lange, K. E., Koedinger, K. R., & Newton, K. J. (2013). Using example problems to improve student learning in algebra: Differentiating between correct and incorrect examples. *Learning and Instruction*, 25, 24–34.
- Große, C. S., & Renkl, A. (2007). Finding and fixing errors in worked examples: Can this foster learning outcomes? *Learning and Instruction*, 17(6), 612–634.
- Rau, M. A. (2017). Conditions for the effectiveness of multiple visual representations in enhancing STEM learning. *Educational Psychology Review*, 29, 717–761.
- Rittle-Johnson, B., & Star, J. R. (2007). Does comparing solution methods facilitate conceptual and procedural knowledge? *Journal of Educational Psychology*, 99(3), 561–574.
- Sinha, T., & Kapur, M. (2021). When problem solving followed by instruction works: Evidence for productive failure. *Review of Educational Research*, 91(5), 761–798.

- Bandura, A., & Schunk, D. H. (1981). Cultivating competence, self-efficacy, and intrinsic interest through proximal self-motivation. *Journal of Personality and Social Psychology*, 41(3).
- Boers, F., & Demecheleer, M. (1998). A cognitive semantic approach to teaching prepositions. *ELT Journal*, 52(3).
- Boers, F., & Lindstromberg, S. (2012). Experimental and intervention studies on formulaic sequences in a second language. *Annual Review of Applied Linguistics*, 32.
- Boers, F., Piquer Píriz, A. M., Stengers, H., & Eyckmans, J. (2009). Does pictorial elucidation foster recollection of idioms? *Language Teaching Research*, 13(4).
- Butterfield, B., & Metcalfe, J. (2001). Errors committed with high confidence are hypercorrected. *JEP: LMC*, 27(6).
- Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks. *Psychological Bulletin*, 132(3).
- Cepeda, N. J., Vul, E., Rohrer, D., Wixted, J. T., & Pashler, H. (2008). Spacing effects in learning: A temporal ridgeline of optimal retention. *Psychological Science*, 19(11).
- Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). Improving students' learning with effective learning techniques. *Psychological Science in the Public Interest*, 14(1).
- Harp, S. F., & Mayer, R. E. (1998). How seductive details do their damage. *Journal of Educational Psychology*, 90(3).
- Hu, M., & Nation, I. S. P. (2000). Unknown vocabulary density and reading comprehension. *Reading in a Foreign Language*, 13(1).
- Jeon, E. H., & Yamashita, J. (2014). L2 reading comprehension and its correlates: A meta-analysis. *Language Learning*, 64(1).
- Kalyuga, S., Ayres, P., Chandler, P., & Sweller, J. (2003). The expertise reversal effect. *Educational Psychologist*, 38(1).
- Karpicke, J. D., & Blunt, J. R. (2011). Retrieval practice produces more learning than elaborative studying with concept mapping. *Science*, 331.
- Kornell, N., Hays, M. J., & Bjork, R. A. (2009). Unsuccessful retrieval attempts enhance subsequent learning. *JEP: LMC*, 35(4).
- Laufer, B., & Ravenhorst-Kalovski, G. C. (2010). Lexical threshold revisited. *Reading in a Foreign Language*, 22(1).
- Martinez, R., & Murphy, V. A. (2011). Effect of frequency and idiomaticity on second language reading comprehension. *TESOL Quarterly*, 45(2).
- Morimoto, S., & Loewen, S. (2007). A comparison of the effects of image-schema-based instruction and translation-based instruction on the acquisition of L2 polysemous words. *Language Teaching Research*, 11(3).
- Norris, J. M., & Ortega, L. (2000). Effectiveness of L2 instruction: A research synthesis and quantitative meta-analysis. *Language Learning*, 50(3).
- O'Shea, L. J., & Sindelar, P. T. (1983). The effects of segmenting written discourse on the reading comprehension of low- and high-performance readers. *Reading Research Quarterly*, 18(4).
- Paivio, A. (1991). Dual coding theory: Retrospect and current status. *Canadian Journal of Psychology*, 45(3).
- Pashler, H., et al. (2007). *Organizing Instruction and Study to Improve Student Learning* (NCER 2007-2004). IES.
- Rawson, K. A., & Dunlosky, J. (2011). Optimizing schedules of retrieval practice for durable and efficient learning. *JEP: General*, 140(3).
- Renkl, A., & Atkinson, R. K. (2003). Structuring the transition from example study to problem solving. *Educational Psychologist*, 38(1).
- Richland, L. E., Kornell, N., & Kao, L. S. (2009). The pretesting effect. *JEP: Applied*, 15(3).
- Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning. *Psychological Science*, 17(3).
- Rohrer, D., & Taylor, K. (2007). The shuffling of mathematics problems improves learning. *Instructional Science*, 35.
- Rohrer, D., Dedrick, R. F., & Stershic, S. (2015). Interleaved practice improves mathematics learning. *Journal of Educational Psychology*, 107(3).
- Sailer, M., & Homner, L. (2020). The gamification of learning: A meta-analysis. *Educational Psychology Review*, 32.
- Settles, B., & Meeder, B. (2016). A trainable spaced repetition model for language learning. *ACL*.
- Sharif, M. A., & Shu, S. B. (2021). Nudging persistence after failure through emergency reserves. *Organizational Behavior and Human Decision Processes*, 163.
- Shiotsu, T., & Weir, C. J. (2007). The relative significance of syntactic knowledge and vocabulary breadth in the prediction of reading comprehension test performance. *Language Testing*, 24(1).
- Silverman, J., & Barasch, A. (2023). On or off track: How (broken) streaks affect consumer decisions. *Journal of Consumer Research*, 49(6).
- Spada, N., & Tomita, Y. (2010). Interactions between type of instruction and type of language feature: A meta-analysis. *Language Learning*, 60(2).
- Mevarech, Z. R., & Kramarski, B. (1997). IMPROVE: A multidimensional method for teaching mathematics in heterogeneous classrooms. *American Educational Research Journal*, 34(2).
- Schoenfeld, A. H. (1992). Learning to think mathematically: Problem solving, metacognition, and sense making in mathematics. In D. Grouws (Ed.), *Handbook of Research on Mathematics Teaching and Learning*.
- Sundararajan, N., & Adesope, O. (2020). Keep it coherent: A meta-analysis of the seductive details effect. *Educational Psychology Review*, 32.
- Sweller, J., & Cooper, G. A. (1985). The use of worked examples as a substitute for problem solving in learning algebra. *Cognition and Instruction*, 2(1).
- Tyler, A., Mueller, C., & Ho, V. (2010). Applying cognitive linguistics to learning the semantics of English to, for and at. *AILA Review*, 23.
- Verspoor, M., & Lowie, W. (2003). Making sense of polysemous words. *Language Learning*, 53(3).
- Ye, J., Su, J., & Cao, Y. (2022). A stochastic shortest path algorithm for optimizing spaced repetition scheduling. *KDD*.
