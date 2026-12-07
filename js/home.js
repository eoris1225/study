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

  /* 오늘 몫 (docs/LEARNING.md 17번): 끝낼 달까지 남은 양 ÷ 남은 공부일 (7일에 하루는 쉬는 날로 뺌).
     오늘 아침 기준이라 하는 동안 줄지 않고, 오늘 더 하면 내일 몫이 준다.
     총량: 영어 = 기출 단어 + 숙어 299 (js/eng/phrase.js) + 구문, 개념서 = 문법 문제 258 + 어휘 도전 문장 147 (js/eng/book_*.js),
     수학 = 이동훈 기출 중 비킬러(○ ~ ○○○) 888 (js/ma/bank.js). 준킬러·킬러와 N제는 켜야 나오는 것이라 몫에 안 넣는다 */
  var PLAN = [
    { id: 'en', name: '영어 기출 단어·숙어', short: '영어 단어', total: (C.en.words || 0) + 299 + (C.en.gumun || 0), end: '2027-05', why: '6월 모의평가 전', href: 'voca.html#new', unit: '개' },
    { id: 'eb', name: '영어 개념서', short: '영어 개념서', total: 405, end: '2027-01', why: '겨울방학 안에', href: 'ebook.html', unit: '문제' },
    { id: 'ma', name: '수학 기출 (준킬러 전까지)', short: '수학 기출', total: 888, end: '2027-08', why: '9월 모의평가 전', href: 'math.html', unit: '문제' }
  ];
  var PKEY = 'plan_v1', PS = {}; try { PS = JSON.parse(localStorage.getItem(PKEY)) || {}; } catch (e) { }
  function ym(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2); }
  function monthEnd(m) { return Math.floor(Date.UTC(+m.slice(0, 4), +m.slice(5, 7), 0) / 864e5); }
  var T = SRS.today(), NOWM = ym(new Date()), MS = [];
  for (var md = new Date(new Date().getFullYear(), new Date().getMonth(), 1); ym(md) <= '2027-10'; md.setMonth(md.getMonth() + 1)) MS.push(ym(md));
  if (!MS.length) MS.push(NOWM);
  function quota(p) { var end = Math.max(monthEnd(PS[p.id] || p.end), monthEnd(NOWM)), days = Math.max(1, Math.round((end - T + 1) * 6 / 7)),
      fr = SRS.fresh(p.id), left0 = Math.max(0, p.total - (SRS.count(p.id).seen - fr)), q = Math.min(left0, Math.ceil(left0 / days));
    return { fr: fr, q: q, left: Math.max(0, q - fr), rest: Math.max(0, left0 - fr) }; }

  /* 복습은 과목마다 그 과목 화면으로. 많은 쪽이 주 단추 */
  var REV = { en: ['영어', 'voca.html#review', '장'], eb: ['영어 개념서', 'ebook.html#review', '문제'], ma: ['수학', 'math.html#review', '문제'], sc: ['통합과학', 'sci.html#review', '문항'] };
  function drawToday() {
    var done = SRS.doneToday(), ch = SRS.chain(), html, Q = {};
    PLAN.forEach(function (p) { Q[p.id] = quota(p); });
    var revs = Object.keys(REV).filter(function (k) { return dueBy[k]; }).sort(function (a, b) { return dueBy[b] - dueBy[a]; });
    var due = revs.reduce(function (n, k) { return n + dueBy[k]; }, 0);
    if (due > 0) {
      html = '<div class="todo-main"><p class="what">복습할 것 <b>' + due + '</b>개' + (revs.length > 1 ? '<br><span class="small">' + revs.map(function (k) { return REV[k][0] + ' ' + dueBy[k] + REV[k][2]; }).join(', ') + '</span>' : '') + '</p>' +
        '<div class="row">' + revs.map(function (k, i) { return '<a class="btn' + (i ? '' : ' primary') + '" href="' + REV[k][1] + '">' + REV[k][0] + ' 복습 ' + dueBy[k] + REV[k][2] + (i ? '' : ' 시작') + '</a>'; }).join('') + '</div></div>';
    } else if (SRS.count().seen === 0) {
      html = '<div class="todo-main"><p class="what">처음이면 영어 기출 단어부터.<br><span class="small">지문 단어의 95% 이상을 알아야 해석이 된다 (docs/LEARNING.md 10번)</span></p>' +
        '<a class="btn primary" href="voca.html#new">기출 단어 시작</a></div>';
    } else {   /* 새로 배우기: 몫을 덜 채운 것이 주 단추. 몫을 다 했으면 더 하기 */
      var todo = PLAN.filter(function (p) { return Q[p.id].left > 0; }).sort(function (a, b) { return Q[a.id].fr / Q[a.id].q - Q[b.id].fr / Q[b.id].q; });
      var sum = todo.reduce(function (n, p) { return n + Q[p.id].left; }, 0), more = todo.length ? todo : PLAN.filter(function (p) { return Q[p.id].rest > 0; });
      html = '<div class="todo-main"><p class="what">' + (todo.length ? '오늘 복습은 끝났어.<br><span class="small">오늘 몫이 ' + sum + '개 남았어. 덜 한 것부터</span>' : '오늘 몫 끝.<br><span class="small">더 하면 내일 몫이 줄어</span>') + '</p>' +
        '<div class="row">' + more.map(function (p, i) { return '<a class="btn' + (i ? '' : ' primary') + '" href="' + p.href + '">' + p.short + (todo.length ? ' ' + Q[p.id].left + p.unit + ' 더' : ' 더 하기') + '</a>'; }).join('') + '</div></div>';
    }
    /* 연속 기록: 7일에 하루는 쉬어도 이어진다. 오늘 아직 안 했으면 오늘이, 했으면 내일이 쉴 수 있는 날인지 */
    var rest = '';
    if (ch.n) {
      var k = ch.rest === null ? 0 : ch.rest + 7 - (done ? T + 1 : T);
      rest = !done && ch.rest === T - 1 ? '어제 쉬었어. 오늘 하면 이어져' : k <= 0 ? '하루 쉬어도 이어져' : '쉬는 날은 ' + k + '일 뒤에 다시';
    }
    html += '<div class="todo-sub"><span>오늘 한 것 <b>' + done + '</b>개</span><span>연속 <b>' + ch.n + '</b>일' + (rest ? ' <span class="rest">' + rest + '</span>' : '') + '</span>' +
      '<span>내일 복습 <b>' + (SRS.forecast(null, 2)[1] || 0) + '</b>개</span></div>';
    html += '<table class="sheet quota"><thead><tr><th>오늘 몫</th><th class="num">오늘</th><th>끝낼 때</th></tr></thead><tbody>' +
      '<tr><td>복습<span class="plan">틀린 것, 잊을 때가 된 것</span></td><td class="num">' + (due ? '남은 <b>' + due + '</b>' : '<b>끝</b>') + '</td><td>매일</td></tr>' +
      PLAN.map(function (p) { var q = Q[p.id], cur = PS[p.id] || p.end;
        return '<tr class="go" data-href="' + p.href + '"><td><a class="go-link" href="' + p.href + '">' + p.name + '</a><span class="plan">남은 ' + q.rest.toLocaleString() + p.unit + (cur === p.end ? ', ' + p.why : '') + '</span></td>' +
          '<td class="num">' + (!q.q && !q.rest ? '<b>다 했어</b>' : (q.left ? '' : '<b>끝</b> ') + q.fr + ' / ' + q.q) + '</td>' +
          '<td><select data-plan="' + p.id + '" aria-label="' + p.name + ' 끝낼 때">' + MS.map(function (m) { return '<option value="' + m + '"' + (m === cur ? ' selected' : '') + '>' + m.slice(0, 4) + '년 ' + (+m.slice(5)) + '월</option>'; }).join('') + '</select></td></tr>';
      }).join('') + '</tbody></table>' +
      '<p class="help quota-note">하루 몫은 끝낼 때까지 남은 양을 공부할 날로 나눈 것 (7일에 하루는 쉬는 날로 뺌). 연속 기록도 7일에 하루는 빠져도 안 끊겨.</p>';
    $('#todo').innerHTML = html;
    $('#todo').querySelectorAll('tr.go').forEach(function (tr) { tr.onclick = function (e) { if (!e.target.closest('a, select')) location.href = tr.dataset.href; }; });
  }
  drawToday();
  $('#todo').onchange = function (e) { var s = e.target.closest('[data-plan]'); if (!s) return; PS[s.dataset.plan] = s.value;
    try { localStorage.setItem(PKEY, JSON.stringify(PS)); } catch (x) { } drawToday(); };

  /* 화면 밝기 */
  var cur = window.getTheme ? getTheme() : 'auto';
  $('#theme').innerHTML = [['auto', '기기 설정'], ['light', '밝게'], ['dark', '어둡게']].map(function (t) {
    return '<button class="btn small' + (t[0] === cur ? ' primary' : '') + '" data-t="' + t[0] + '">' + t[1] + '</button>'; }).join('');
  $('#theme').onclick = function (e) { var b = e.target.closest('[data-t]'); if (!b) return; setTheme(b.dataset.t);
    $('#theme').querySelectorAll('.btn').forEach(function (x) { x.classList.toggle('primary', x === b); }); };
})();
