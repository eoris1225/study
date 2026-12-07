/* 첫 화면 */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var C = window.CONTENT || { en: {} };

  /* 수능까지: 2028학년도 수능은 2027년 11월. 날짜는 평가원 발표 전이라 지어내지 않는다 */
  var now = new Date(), months = (2027 - now.getFullYear()) * 12 + (10 - now.getMonth()) + (now.getDate() <= 15 ? 0.5 : 0);
  $('#dday').innerHTML = '2028학년도 수능까지 <b>약 ' + Math.max(0, Math.round(months)) + '개월</b><br>2027년 11월 (날짜는 평가원 발표 전)';

  /* 과목: 내용이 있는 것만 연결, 없는 것은 숨기지 않고 '준비 중'과 다음 계획 */
  var SUBS = [
    { id: 'en', name: '영어', href: 'voca.html', lines: ['기출 단어 ' + (C.en.words || 0) + '개', '구문 ' + (C.en.gumun || 0) + '문장'] },
    { id: 'ma', name: '수학', lines: ['대수, 미적분Ⅰ, 확률과 통계'], plan: '다음에 만들 차례. 평가원 기출 공통 문항으로 단원별 개념, 예제, 섞어 풀기', extra: '<a href="calc_1h.html">미적분Ⅰ 자습 프린트</a> (내신용으로 만든 것)' },
    { id: 'ko', name: '국어', lines: ['독서, 문학, 화법과 언어, 독서와 작문'], plan: '준비 중' },
    { id: 'hi', name: '한국사', lines: ['절대평가'], plan: '준비 중. 연표와 사건 순서 맞추기로 만들 예정' },
    { id: 'so', name: '통합사회', lines: [], plan: '준비 중' },
    { id: 'sc', name: '통합과학', lines: [], plan: '준비 중' },
  ];
  var dueAll = SRS.due(), dueBy = {};
  dueAll.forEach(function (id) { var s = SRS.card(id).sub; dueBy[s] = (dueBy[s] || 0) + 1; });
  $('#subs').innerHTML = SUBS.map(function (s) {
    var cnt = SRS.count(s.id), live = !!s.href;
    return '<tr class="' + (live ? 'go' : 'soon') + '"' + (live ? ' data-href="' + s.href + '"' : '') + '>' +
      '<td>' + (live ? '<a class="go-link" href="' + s.href + '">' + s.name + '</a>' : s.name) + '</td>' +
      '<td>' + s.lines.map(function (l) { return '<span class="what-line">' + l + '</span>'; }).join('') +
        (s.plan ? '<span class="plan">' + s.plan + '</span>' : '') + (s.extra ? '<span class="plan">' + s.extra + '</span>' : '') + '</td>' +
      '<td class="num">' + (live ? (dueBy[s.id] || 0) + '장' : '') + '</td>' +
      '<td class="num">' + (live ? cnt.seen : '') + '</td></tr>';
  }).join('');
  document.querySelectorAll('tr.go').forEach(function (tr) { tr.onclick = function (e) { if (!e.target.closest('a')) location.href = tr.dataset.href; }; });

  /* 오늘: 판단 하나 */
  var due = dueAll.length, done = SRS.doneToday(), streak = SRS.streak(), html;
  if (due > 0) {
    html = '<div class="todo-main"><p class="what">복습할 카드 <b>' + due + '</b>장</p>' +
      '<a class="btn primary" href="voca.html#review">복습 ' + due + '장 시작</a></div>';
  } else if (SRS.count().seen === 0) {
    html = '<div class="todo-main"><p class="what">처음이면 영어 기출 단어부터.<br><span class="small">지문 단어의 95% 이상을 알아야 해석이 된다 (docs/LEARNING.md 10번)</span></p>' +
      '<a class="btn primary" href="voca.html#new">기출 단어 시작</a></div>';
  } else {
    html = '<div class="todo-main"><p class="what">오늘 복습은 끝났어.<br><span class="small">새로 배울 차례</span></p>' +
      '<a class="btn primary" href="voca.html#new">영어 새 단어 배우기</a></div>';
  }
  html += '<div class="todo-sub"><span>오늘 한 것 <b>' + done + '</b>장</span><span>연속 <b>' + streak + '</b>일</span>' +
    '<span>내일 복습 <b>' + (SRS.forecast(null, 2)[1] || 0) + '</b>장</span></div>';
  $('#todo').innerHTML = html;

  /* 화면 밝기 */
  var cur = window.getTheme ? getTheme() : 'auto';
  $('#theme').innerHTML = [['auto', '기기 설정'], ['light', '밝게'], ['dark', '어둡게']].map(function (t) {
    return '<button class="btn small' + (t[0] === cur ? ' primary' : '') + '" data-t="' + t[0] + '">' + t[1] + '</button>'; }).join('');
  $('#theme').onclick = function (e) { var b = e.target.closest('[data-t]'); if (!b) return; setTheme(b.dataset.t);
    $('#theme').querySelectorAll('.btn').forEach(function (x) { x.classList.toggle('primary', x === b); }); };
})();
