/* 첫 화면 */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var C = window.CONTENT || { en: {} };

  /* 수능까지: 2028학년도 수능은 2027년 11월. 날짜는 평가원 발표 전이라 지어내지 않는다 */
  var months = Math.floor((new Date(2027, 10, 15) - new Date()) / 864e5 / 30.44);
  $('#dday').innerHTML = '2028학년도 수능까지 <b>약 ' + Math.max(0, months) + '개월</b><br>2027년 11월 (날짜는 평가원 발표 전)';

  /* 과목: 내용이 있는 것만 연결, 없는 것은 숨기지 않고 '준비 중'과 다음 계획 */
  var SUBS = [
    { id: 'en', name: '영어', href: 'voca.html', lines: ['기출 단어 ' + (C.en.words || 0) + '개', '구문 ' + (C.en.gumun || 0) + '문장'], extra: '<a href="ebook.html">영어 개념서</a> 문법 35단원, 다의어·전치사 64개' },
    { id: 'ma', name: '수학', href: 'math.html', lines: ['이동훈 기출 (평가원 편) 1,159문제', 'IMPROVE N제 대수·미적분Ⅰ 200문제', '대수, 미적분Ⅰ, 확률과 통계 교재 순서대로'], extra: '<a href="mbook.html">수학 개념서</a> 시발점 Theme 순서, 지금은 대수 Theme 1~4' },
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
      '<td class="num">' + (live ? (dueBy[s.id] || 0) + (s.id === 'en' ? dueBy.eb || 0 : s.id === 'ma' ? dueBy.mk || 0 : 0) + ({ ma: '문제', sc: '문항' }[s.id] || '장') : '') + '</td>' +
      '<td class="num">' + (live ? cnt.seen : '') + '</td></tr>';
  }).join('');
  document.querySelectorAll('tr.go').forEach(function (tr) { tr.onclick = function (e) { if (!e.target.closest('a')) location.href = tr.dataset.href; }; });

  /* 오늘 몫 (docs/LEARNING.md 17번): 끝낼 달까지 남은 양 ÷ 남은 공부일 (7일에 하루는 쉬는 날로 뺌).
     오늘 아침 기준이라 하는 동안 줄지 않고, 오늘 더 하면 내일 몫이 준다.
     총량: 영어 = 기출 단어 + 숙어 299 (js/eng/phrase.js) + 구문, 개념서 = 문법 문제 258 + 어휘 도전 문장 147 (js/eng/book_*.js),
     수학 = 이동훈 기출 중 비킬러(○ ~ ○○○) 888 (js/ma/bank.js). 준킬러·킬러와 N제는 켜야 나오는 것이라 몫에 안 넣는다.
     수학은 시발점 들은 데까지만 열리니 (js/ma/gate.js) 몫도 열린 문제 수를 넘지 않는다 */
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
  /* 남은 양 ÷ 남은 공부일. seen = 지금까지 한 것, fr = 오늘 한 것 (오늘 아침 기준으로 계산) */
  function share(total, seen, fr, endM) { var end = Math.max(monthEnd(endM), monthEnd(NOWM)), days = Math.max(1, Math.round((end - T + 1) * 6 / 7)),
      left0 = Math.max(0, total - (seen - fr)), q = left0 ? Math.min(left0, Math.max(1, Math.round(left0 / days))) : 0;   /* 반올림: 날마다 다시 나누니 밀린 만큼은 저절로 늘어난다 */
    return { fr: fr, q: q, left: Math.max(0, q - fr), rest: Math.max(0, left0 - fr) }; }
  function quota(p) { var q = share(p.total, SRS.count(p.id).seen, SRS.fresh(p.id), PS[p.id] || p.end), a = p.id === 'ma' ? maOpen() : null;
    if (a !== null && q.q > q.fr + a) { q.q = Math.max(q.fr, q.fr + a); q.left = Math.max(0, q.q - q.fr); q.lock = 1; }   /* 강의를 안 들어서 열린 문제가 모자라면 몫도 그만큼만 */
    return q; }
  /* 수학 기출은 시발점 들은 데까지만 (js/ma/gate.js). 열린 비킬러 중 아직 안 푼 수. 진도를 안 따르면 null */
  function maOpen() { var MG = window.MGATE, n = MG && MG.done(), all = 0; try { all = (JSON.parse(localStorage.getItem('ma_v1')) || {}).all; } catch (e) { }
    if (!MG || n === null || all) return null;
    return MG.easy().filter(function (id) { return MG.gate(id) <= n && !SRS.card('ma:' + id); }).length; }
  function maNext() { var MG = window.MGATE, g = MG ? MG.next(MG.done() || 0) : 0; return g ? '시발점 ' + MG.name(g) : '시발점 다음 강'; }
  function maNew(n) { var MG = window.MGATE; return MG ? MG.easy().filter(function (id) { return MG.gate(id) === n; }).length : 0; }   /* 그 강을 들으면 새로 열리는 기출 */

  /* 강의 일정: 메가 앱에서 듣고 여기서 [다 들었어]. 여러 권(대수 → 미적분Ⅰ → 확통)은 한 줄로 이어서 듣는다.
     저장: localStorage 'lec_v1' = { tracks: [{ id, name, parts: [[권 이름, 강 수]], end 끝낼 달, n 들은 강 수, log: {날짜: 강 수} }] } */
  var LKEY = 'lec_v1', LEC = null; try { LEC = JSON.parse(localStorage.getItem(LKEY)); } catch (e) { }
  if (!LEC || !LEC.tracks) LEC = { tracks: [{ id: 'hwj', name: '현우진 시발점', parts: [['대수', 69], ['미적분Ⅰ', 85], ['확률과 통계', 51]], end: '2027-03', n: 0, log: {} }] };
  function lsave() { try { localStorage.setItem(LKEY, JSON.stringify(LEC)); } catch (e) { } }
  /* 단위: 강(강의, 한 강씩 [다 들었어]) / 쪽·문제·단원(교재, [어디까지 했어]에 숫자) */
  var UL = { '강': '강의', '쪽': '교재', '문제': '교재', '단원': '교재' };
  function lu(t) { return t.u || '강'; }
  function ltotal(t) { return t.parts.reduce(function (a, p) { return a + p[1]; }, 0); }
  function lq(t) { return share(ltotal(t), t.n, t.log[T] || 0, t.end); }
  function lnext(t) { var k = t.n; for (var i = 0; i < t.parts.length; i++) { if (k < t.parts[i][1]) return (t.parts.length > 1 ? t.parts[i][0] + ' ' : '') + (k + 1) + '강'; k -= t.parts[i][1]; } return ''; }
  function monthSel(attr, cur, label) { return '<select ' + attr + ' aria-label="' + label + ' 끝낼 때">' + MS.map(function (m) { return '<option value="' + m + '"' + (m === cur ? ' selected' : '') + '>' + m.slice(0, 4) + '년 ' + (+m.slice(5)) + '월</option>'; }).join('') + '</select>'; }

  /* 복습은 과목마다 그 과목 화면으로. 많은 쪽이 주 단추 */
  var REV = { en: ['영어', 'voca.html#review', '장'], eb: ['영어 개념서', 'ebook.html#review', '문제'], ma: ['수학', 'math.html#review', '문제'], mk: ['수학 개념', 'mbook.html#review', '문제'], sc: ['통합과학', 'sci.html#review', '문항'] };
  function drawToday() {
    var done = SRS.doneToday(), ch = SRS.chain(), html, Q = {};
    PLAN.forEach(function (p) { Q[p.id] = quota(p); });
    var LQ = {}; LEC.tracks.forEach(function (t) { LQ[t.id] = lq(t); });
    var revs = Object.keys(REV).filter(function (k) { return dueBy[k]; }).sort(function (a, b) { return dueBy[b] - dueBy[a]; });
    var due = revs.reduce(function (n, k) { return n + dueBy[k]; }, 0);
    if (due > 0) {
      html = '<div class="todo-main"><p class="what">복습할 것 <b>' + due + '</b>개' + (revs.length > 1 ? '<br><span class="small">' + revs.map(function (k) { return REV[k][0] + ' ' + dueBy[k] + REV[k][2]; }).join(', ') + '</span>' : '') + '</p>' +
        '<div class="row">' + revs.map(function (k, i) { return '<a class="btn' + (i ? '' : ' primary') + '" href="' + REV[k][1] + '">' + REV[k][0] + ' 복습 ' + dueBy[k] + REV[k][2] + (i ? '' : ' 시작') + '</a>'; }).join('') + '</div></div>';
    } else if (SRS.count().seen === 0) {
      html = '<div class="todo-main"><p class="what">처음이면 영어 기출 단어부터.<br><span class="small">지문 단어의 95% 이상을 알아야 해석이 된다 (docs/LEARNING.md 10번)</span></p>' +
        '<a class="btn primary" href="voca.html#new">기출 단어 시작</a></div>';
    } else {   /* 새로 배우기: 몫을 덜 채운 것이 주 단추. 몫을 다 했으면 더 하기. 강의는 메가 앱에서 들으니 단추 없이 글로 */
      var todo = PLAN.filter(function (p) { return Q[p.id].left > 0; }).sort(function (a, b) { return Q[a.id].fr / Q[a.id].q - Q[b.id].fr / Q[b.id].q; });
      var sum = todo.reduce(function (n, p) { return n + Q[p.id].left; }, 0), more = todo.length ? todo : PLAN.filter(function (p) { return Q[p.id].rest > 0; });
      var byU = {}, left = [], lsum = 0; LEC.tracks.forEach(function (t) { var n = LQ[t.id].left; if (n) { byU[lu(t)] = (byU[lu(t)] || 0) + n; lsum += n; } });
      ['강', '쪽', '문제', '단원'].forEach(function (u) { if (byU[u]) left.push(UL[u] + ' ' + byU[u] + u); }); if (sum) left.push('사이트 문제 ' + sum + '개');
      html = '<div class="todo-main"><p class="what">' + (left.length ? '오늘 복습은 끝났어.<br><span class="small">오늘 몫이 ' + left.join(', ') + ' 남았어.' + (sum ? ' 덜 한 것부터' : ' 하고 나서 아래 표에 적어') + '</span>' : '오늘 몫 끝.<br><span class="small">더 하면 내일 몫이 줄어</span>') + '</p>' +
        (sum || !left.length ? '<div class="row">' + more.map(function (p, i) { return '<a class="btn' + (i ? '' : ' primary') + '" href="' + p.href + '">' + p.short + (todo.length ? ' ' + Q[p.id].left + p.unit + ' 더' : ' 더 하기') + '</a>'; }).join('') + '</div>' : '') + '</div>';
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
      LEC.tracks.map(function (t) { var q = LQ[t.id], u = lu(t), nx = u === '강' ? lnext(t) : '', all = ltotal(t), btns;
        if (u === '강') btns = (nx ? '<button class="btn small" data-lec="' + t.id + '" data-d="1">' + nx + ' 다 들었어</button>' : '') +
          (t.n ? '<button class="btn small quiet" data-lec="' + t.id + '" data-d="-1">하나 취소</button>' : '');
        else btns = '<label class="small" for="lp-' + t.id + '">어디까지 했어</label><input id="lp-' + t.id + '" data-lpos="' + t.id + '" type="number" min="0" max="' + all + '" inputmode="numeric" value="' + t.n + '">' +
          '<span class="small">/ ' + all + u + '</span><button class="btn small" data-lset="' + t.id + '">적기</button>';
        var op = t.id === 'hwj' && t.n < all ? maNew(t.n + 1) : 0;
        return '<tr><td><b>' + esc(t.name) + '</b><span class="plan">' + (t.n >= all ? '다 했어' : u === '강' ? '다음 ' + nx + ', 남은 ' + q.rest + '강' : '남은 ' + q.rest + u) + (op ? '. 다음 강을 들으면 수학 기출 ' + op + '문제가 열려' : '') + '</span>' +
          '<span class="row lec-btns">' + btns + '</span></td>' +
          '<td class="num">' + (!q.q && !q.rest ? '' : (q.left ? '' : '<b>끝</b> ') + q.fr + ' / ' + q.q + u) + '</td><td>' + monthSel('data-lend="' + t.id + '"', t.end, t.name) + '</td></tr>';
      }).join('') +
      PLAN.map(function (p) { var q = Q[p.id], cur = PS[p.id] || p.end;
        return '<tr class="go" data-href="' + p.href + '"><td><a class="go-link" href="' + p.href + '">' + p.name + '</a><span class="plan">남은 ' + q.rest.toLocaleString() + p.unit + (cur === p.end ? ', ' + p.why : '') + (q.lock ? (q.q ? '. 시발점 들은 데까지만 나와서 오늘은 ' + q.q + p.unit : '. ' + maNext() + ' 들으면 열려') : '') + '</span></td>' +
          '<td class="num">' + (!q.q && !q.rest ? '<b>다 했어</b>' : q.lock && !q.q ? '강의 먼저' : (q.left ? '' : '<b>끝</b> ') + q.fr + ' / ' + q.q) + '</td>' +
          '<td>' + monthSel('data-plan="' + p.id + '"', cur, p.name) + '</td></tr>';
      }).join('') + '</tbody></table>' +
      '<p class="help quota-note">하루 몫은 끝낼 때까지 남은 양을 공부할 날로 나눈 것 (7일에 하루는 쉬는 날로 뺌). 강의 한 강도 공부한 날로 쳐. 연속 기록은 7일에 하루는 빠져도 안 끊겨.</p>' +
      '<details class="lec-edit"><summary>강의, 교재 추가하기와 빼기</summary>' +
        '<div class="row"><input data-ln placeholder="강의나 교재 이름" aria-label="강의나 교재 이름"><input data-lc type="number" min="1" inputmode="numeric" placeholder="양" aria-label="양">' + '<select data-lu aria-label="단위">' + ['강', '쪽', '문제', '단원'].map(function (u) { return '<option>' + u + '</option>'; }).join('') + '</select>' + monthSel('data-le', MS[Math.min(2, MS.length - 1)], '새 강의') +
        '<button class="btn small" data-ladd>추가</button></div>' +
        LEC.tracks.map(function (t) { return '<div class="row lec-item"><span>' + esc(t.name) + ' <span class="help">' + t.parts.map(function (p) { return (t.parts.length > 1 ? p[0] + ' ' : '') + p[1] + lu(t); }).join(', ') + '</span></span><button class="btn small quiet" data-ldel="' + t.id + '">빼기</button></div>'; }).join('') +
      '</details>';
    $('#todo').innerHTML = html;
    $('#todo').querySelectorAll('tr.go').forEach(function (tr) { tr.onclick = function (e) { if (!e.target.closest('a, select')) location.href = tr.dataset.href; }; });
  }
  drawToday();
  function track(id) { return LEC.tracks.filter(function (t) { return t.id === id; })[0]; }
  $('#todo').onchange = function (e) {
    var s = e.target.closest('[data-plan]'); if (s) { PS[s.dataset.plan] = s.value; try { localStorage.setItem(PKEY, JSON.stringify(PS)); } catch (x) { } drawToday(); }
    var l = e.target.closest('[data-lend]'); if (l) { track(l.dataset.lend).end = l.value; lsave(); drawToday(); } };
  $('#todo').onclick = function (e) {
    var open = $('#todo .lec-edit') && $('#todo .lec-edit').open;
    var b = e.target.closest('[data-lec]');
    if (b) { var t = track(b.dataset.lec), d = +b.dataset.d;
      if (d > 0 && t.n < ltotal(t)) { t.n++; t.log[T] = (t.log[T] || 0) + 1; SRS.tick('lec', 1); }
      else if (d < 0 && t.n > 0) { t.n--; if (t.log[T]) { t.log[T]--; SRS.tick('lec', -1); } }
      lsave(); drawToday(); return; }
    var st = e.target.closest('[data-lset]');
    if (st) { var tk = track(st.dataset.lset), v = parseInt($('#todo [data-lpos="' + tk.id + '"]').value, 10); if (isNaN(v)) return;
      v = Math.max(0, Math.min(ltotal(tk), v)); var dd = v - tk.n, was = tk.log[T] || 0, now = Math.max(0, was + dd);
      tk.n = v; tk.log[T] = now; if ((now > 0) !== (was > 0)) SRS.tick('book', now > 0 ? 1 : -1); lsave(); drawToday(); return; }   /* 교재는 한 날 1개로 셈 (쪽 수만큼 '오늘 한 것'이 늘지 않게) */
    if (e.target.closest('[data-ladd]')) { var nm = $('#todo [data-ln]').value.trim(), c = parseInt($('#todo [data-lc]').value, 10);
      if (!nm || !(c > 0)) { $('#todo [data-ln]').focus(); return; }
      LEC.tracks.push({ id: 't' + Date.now().toString(36), name: nm, parts: [[nm, c]], u: $('#todo [data-lu]').value, end: $('#todo [data-le]').value, n: 0, log: {} }); lsave(); drawToday(); $('#todo .lec-edit').open = open; return; }
    var del = e.target.closest('[data-ldel]');
    if (del) { var tt = track(del.dataset.ldel); if (!confirm(tt.name + '을(를) 빼면 들은 기록도 지워져. 뺄까?')) return;
      LEC.tracks = LEC.tracks.filter(function (x) { return x !== tt; }); lsave(); drawToday(); $('#todo .lec-edit').open = open; } };

  /* 화면 밝기 */
  var cur = window.getTheme ? getTheme() : 'auto';
  $('#theme').innerHTML = [['auto', '기기 설정'], ['light', '밝게'], ['dark', '어둡게']].map(function (t) {
    return '<button class="btn small' + (t[0] === cur ? ' primary' : '') + '" data-t="' + t[0] + '">' + t[1] + '</button>'; }).join('');
  $('#theme').onclick = function (e) { var b = e.target.closest('[data-t]'); if (!b) return; setTheme(b.dataset.t);
    $('#theme').querySelectorAll('.btn').forEach(function (x) { x.classList.toggle('primary', x === b); }); };
})();
