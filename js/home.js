/* 첫 화면 */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var C = window.CONTENT || { en: {} };

  /* 수능까지: 2028학년도 수능은 2027년 11월. 날짜는 평가원 발표 전이라 지어내지 않는다 */
  var months = Math.floor((new Date(2027, 10, 15) - new Date()) / 864e5 / 30.44);
  $('#dday').innerHTML = '2028학년도 수능까지 <b>약 ' + Math.max(0, months) + '개월</b><br>2027년 11월 (날짜는 평가원 발표 전)';

  /* 과목: 내용이 있는 것만 연결, 없는 것은 숨기지 않고 '준비 중'과 다음 계획 */
  var SUBS = [
    { id: 'en', name: '영어', href: 'voca.html', lines: ['기출 단어 ' + (C.en.words || 0) + '개', '구문 ' + (C.en.gumun || 0) + '문장'], extra: '<a href="ebook.html">영어 개념서</a> 문법 35단원, 다의어·전치사 64개' },
    { id: 'ma', name: '수학', href: 'math.html', lines: ['이동훈 기출 (평가원 편) 1,159문제', 'IMPROVE N제 대수·미적분Ⅰ 200문제', '대수, 미적분Ⅰ, 확률과 통계 교재 순서대로'] },
    { id: 'ko', name: '국어', lines: ['독서, 문학, 화법과 언어, 독서와 작문'], plan: '준비 중' },
    { id: 'hi', name: '한국사', lines: ['절대평가'], plan: '준비 중. 연표와 사건 순서 맞추기로 만들 예정' },
    { id: 'so', name: '통합사회', lines: [], plan: '준비 중' },
    { id: 'sc', name: '통합과학', href: 'sci.html', lines: ['하프모의고사 1회 실전 (12문항 20분)'], plan: '개념은 준비 중' },
  ];
  var dueAll = SRS.due(), dueBy = {};
  dueAll.forEach(function (id) { var s = SRS.card(id).sub; dueBy[s] = (dueBy[s] || 0) + 1; });
  $('#subs').innerHTML = SUBS.map(function (s) {
    var cnt = SRS.count(s.id), live = !!s.href;
    return '<tr class="' + (live ? 'go' : 'soon') + '"' + (live ? ' data-href="' + s.href + '"' : '') + '>' +
      '<td>' + (live ? '<a class="go-link" href="' + s.href + '">' + s.name + '</a>' : s.name) + '</td>' +
      '<td>' + s.lines.map(function (l) { return '<span class="what-line">' + l + '</span>'; }).join('') +
        (s.plan ? '<span class="plan">' + s.plan + '</span>' : '') + (s.extra ? '<span class="plan">' + s.extra + '</span>' : '') + '</td>' +
      '<td class="num">' + (live ? (dueBy[s.id] || 0) + (s.id === 'en' ? dueBy.eb || 0 : 0) + ({ ma: '문제', sc: '문항' }[s.id] || '장') : '') + '</td>' +
      '<td class="num">' + (live ? cnt.seen : '') + '</td></tr>';
  }).join('');
  document.querySelectorAll('tr.go').forEach(function (tr) { tr.onclick = function (e) { if (!e.target.closest('a')) location.href = tr.dataset.href; }; });

  /* 오늘: 판단 하나 */
  var done = SRS.doneToday(), streak = SRS.streak(), html;
  /* 복습은 과목마다 그 과목 화면으로. 많은 쪽이 주 단추 */
  var REV = { en: ['영어', 'voca.html#review', '장'], eb: ['영어 개념서', 'ebook.html#review', '문제'], ma: ['수학', 'math.html#review', '문제'], sc: ['통합과학', 'sci.html#review', '문항'] };
  var revs = Object.keys(REV).filter(function (k) { return dueBy[k]; }).sort(function (a, b) { return dueBy[b] - dueBy[a]; });
  var due = revs.reduce(function (n, k) { return n + dueBy[k]; }, 0);
  if (due > 0) {
    html = '<div class="todo-main"><p class="what">복습할 것 <b>' + due + '</b>개' + (revs.length > 1 ? '<br><span class="small">' + revs.map(function (k) { return REV[k][0] + ' ' + dueBy[k] + REV[k][2]; }).join(', ') + '</span>' : '') + '</p>' +
      '<div class="row">' + revs.map(function (k, i) { return '<a class="btn' + (i ? '' : ' primary') + '" href="' + REV[k][1] + '">' + REV[k][0] + ' 복습 ' + dueBy[k] + REV[k][2] + (i ? '' : ' 시작') + '</a>'; }).join('') + '</div></div>';
  } else if (SRS.count().seen === 0) {
    html = '<div class="todo-main"><p class="what">처음이면 영어 기출 단어부터.<br><span class="small">지문 단어의 95% 이상을 알아야 해석이 된다 (docs/LEARNING.md 10번)</span></p>' +
      '<a class="btn primary" href="voca.html#new">기출 단어 시작</a></div>';
  } else {   /* 새로 배우기: 오늘 덜 한 과목이 주 단추 (영어·수학 둘 다 4등급) */
    var NEW = { en: ['영어 새 단어 배우기', 'voca.html#new'], ma: ['수학 이어서 풀기', 'math.html'] };
    var order = ['en', 'ma'].sort(function (a, b) { return SRS.doneToday(a) - SRS.doneToday(b); });
    html = '<div class="todo-main"><p class="what">오늘 복습은 끝났어.<br><span class="small">새로 배울 차례. 오늘 덜 한 과목부터</span></p>' +
      '<div class="row">' + order.map(function (k, i) { return '<a class="btn' + (i ? '' : ' primary') + '" href="' + NEW[k][1] + '">' + NEW[k][0] + '</a>'; }).join('') + '</div></div>';
  }
  html += '<div class="todo-sub"><span>오늘 한 것 <b>' + done + '</b>개</span><span>연속 <b>' + streak + '</b>일</span>' +
    '<span>내일 복습 <b>' + (SRS.forecast(null, 2)[1] || 0) + '</b>개</span></div>';
  $('#todo').innerHTML = html;

  /* 화면 밝기 */
  var cur = window.getTheme ? getTheme() : 'auto';
  $('#theme').innerHTML = [['auto', '기기 설정'], ['light', '밝게'], ['dark', '어둡게']].map(function (t) {
    return '<button class="btn small' + (t[0] === cur ? ' primary' : '') + '" data-t="' + t[0] + '">' + t[1] + '</button>'; }).join('');
  $('#theme').onclick = function (e) { var b = e.target.closest('[data-t]'); if (!b) return; setTheme(b.dataset.t);
    $('#theme').querySelectorAll('.btn').forEach(function (x) { x.classList.toggle('primary', x === b); }); };
})();
