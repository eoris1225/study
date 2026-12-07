/* 수학 — 2028 이동훈 기출문제집(평가원 편)으로 단원별 풀기 → 채점 → 해설 → 섞어서 다시 풀기
   원칙 (docs/LEARNING.md): 교재 순서로 소주제마다 쉬운 것부터(5), 답과 함께 확실/애매를 고르고(7),
   푼 문제는 간격을 두고 다시(2·3), 복습과 섞어 풀기는 단원 이름 없이 섞는다(4).
   기록: localStorage 'ma_v1' = { log: { A001: [[시각 ms, 낸 답, 맞음 1/0, 's' 확실 | 'u' 애매 | 'x' 모름, 걸린 초]] },
                                 hard: 1이면 준킬러·킬러도, big: 1이면 크게 보기, last: { u, n } 마지막 소주제 }
   필기: js/pen.js ('pen:ma:A001'). 복습 일정: js/srs.js ('ma:A001', 과목 'ma') */
(function () {
  var $ = function (s, el) { return (el || document).querySelector(s); }, main = $('#main');
  var B = window.MBANK, UNITS = B.units, BANK = B.bank, BY = {};
  var LV = ['', '○', '○○', '○○○', '●●●', '★★★'], LVN = ['', '교과서 예제', '연습문제', '비킬러 상', '준킬러', '킬러'];
  var NUM = ['', '①', '②', '③', '④', '⑤'], CN = function (k) { return '<span class="cn">' + NUM[+k] + '</span>'; }, GOAL = { 2: 90, 3: 150, 4: 240 };   /* 목표 시간(초): 100분 30문항 기준 */
  var SUBJ = [['대수', 'ABC'], ['미적분Ⅰ', 'DEF'], ['확률과 통계', 'GHI']];
  var CREDIT = '문제와 해설: 2028 이동훈 기출문제집 (평가원 편)';

  var KEY = 'ma_v1', ST = { log: {}, hard: 0, big: 0, last: null };
  try { var j0 = JSON.parse(localStorage.getItem(KEY)); if (j0 && j0.log) ST = j0; } catch (e) { }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var k = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[k]; a[k] = t; } return a; }
  function mmss(s) { s = Math.round(s); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function dur(s) { s = Math.round(s); return s < 60 ? s + '초' : Math.floor(s / 60) + '분' + (s % 60 ? ' ' + s % 60 + '초' : ''); }

  /* 소주제: 교재 순서에서 같은 큰 주제(':' 앞)가 이어지는 묶음. 안에서는 쉬운 것부터 */
  var RUNS = {};
  BANK.forEach(function (p, i) {
    var u = p.id[0], t = p.tp.split(':')[0].trim() || UNITS[u][1], rs = RUNS[u] || (RUNS[u] = []), r = rs[rs.length - 1];
    if (!r || r.t !== t) rs.push(r = { u: u, n: rs.length, t: t, ids: [] });
    r.ids.push(p.id); p.r = r.n; p.i = i; BY[p.id] = p;
  });
  for (var u0 in RUNS) RUNS[u0].forEach(function (r) { r.ids.sort(function (a, b) { return BY[a].lv - BY[b].lv || BY[a].i - BY[b].i; }); });

  function last(id) { var l = ST.log[id]; return l && l.length ? l[l.length - 1] : null; }
  function inPlay(id) { return ST.hard || BY[id].lv <= 3; }
  function play(ids) { return ids.filter(inPlay); }
  function stat(ids) { var n = 0, ok = 0; ids.forEach(function (id) { var l = last(id); if (l) { n++; if (l[2]) ok++; } }); return { n: n, ok: ok }; }
  function pct(s) { return s.n ? Math.round(s.ok / s.n * 100) + '%' : ''; }
  function runOf(id) { var p = BY[id]; return RUNS[p.id[0]][p.r]; }
  function nextRun(u, n) { var rs = RUNS[u]; if (n + 1 < rs.length) return rs[n + 1]; var k = 'ABCDEFGHI'.indexOf(u) + 1; return k < 9 ? RUNS['ABCDEFGHI'[k]][0] : null; }
  function firstOpenRun(u) { var rs = RUNS[u]; for (var i = 0; i < rs.length; i++) if (play(rs[i].ids).some(function (id) { return !last(id); })) return rs[i]; return rs[0]; }
  function dueIds() { return SRS.due('ma').map(function (k) { return k.slice(3); }).filter(function (id) { return BY[id]; }); }

  /* 지금 푸는 묶음: { k: 'run' | 'review' | 'mix' | 'wrong' | 'one', title, u, n, list, i, res } (탭을 닫으면 사라짐, 기록은 ma_v1에 남음) */
  var S = null; try { S = JSON.parse(sessionStorage.getItem('ma_sess')); } catch (e) { }
  function keepS() { try { sessionStorage.setItem('ma_sess', JSON.stringify(S)); } catch (e) { } }

  /* ── 화면 나누기 ── */
  var pen = null;
  function route() {
    var h = decodeURIComponent(location.hash.slice(1)), m;
    if (pen) { pen.detach(); pen = null; } stopClock(); xstop(); cur = null; main.onclick = null; window.scrollTo(0, 0);
    if ((m = h.match(/^u\/([A-I])$/))) return unitView(m[1]);
    if ((m = h.match(/^r\/([A-I])\/(\d+)$/)) && RUNS[m[1]][+m[2]]) return runView(RUNS[m[1]][+m[2]]);
    if ((m = h.match(/^go\/([A-I])\/(\d+)(?:\/([A-I]\d{3}))?$/)) && RUNS[m[1]][+m[2]]) return startRun(RUNS[m[1]][+m[2]], m[3]);
    if ((m = h.match(/^p\/([A-I]\d{3})$/)) && BY[m[1]]) return probView(m[1]);
    if (h === 'review' || h === 'mix' || h === 'wrong-go') return startList(h);
    if (h === 'wrong') return wrongView();
    if (h === 'done' && S) return summary();
    if ((m = h.match(/^x\/([^/]+)(?:\/(.+))?$/)) && XS[m[1]]) return examRoute(m[1], m[2] || '');
    home();
  }
  addEventListener('hashchange', route);

  /* ── 수학 첫 화면 ── */
  function home() {
    var due = dueIds().length, all = stat(Object.keys(ST.log)), html = '', lr = ST.last && RUNS[ST.last.u] && RUNS[ST.last.u][ST.last.n];
    if (due) html = lead('다시 풀 문제 <b>' + due + '</b>개<br><span class="small">전에 푼 문제를 날짜에 맞춰 섞어서 다시 (단원 이름은 안 보여 줌)</span>', '#review', '복습 ' + due + '문제 시작');
    else if (lr) {
      var left = play(lr.ids).filter(function (id) { return !last(id); }).length, nx = left ? lr : nextRun(lr.u, lr.n);
      html = nx ? lead((left ? '이어서: ' : '다음 소주제: ') + esc(UNITS[nx.u][1]) + ' › <b>' + esc(nx.t) + '</b><br><span class="small">' + stat(play(nx.ids)).n + ' / ' + play(nx.ids).length + '문제 풀었음</span>', '#go/' + nx.u + '/' + nx.n, left ? '이어서 풀기' : '다음 소주제 풀기')
        : lead('교재 끝까지 다 풀었어. 이제 복습과 섞어 풀기로 다지기.', '#mix', '섞어서 10문제');
    } else html = lead('처음이면 대수 첫 단원부터 교재 순서대로.<br><span class="small">소주제마다 쉬운 문제부터 나와. 펜으로 풀고, 답을 고르고, 확실한지 골라.</span>', '#go/A/0', '지수함수와 로그함수 시작');
    html += '<div class="lead-sub"><span>오늘 푼 문제 <b>' + SRS.doneToday('ma') + '</b></span><span>지금까지 <b>' + all.n + '</b>문제</span>' +
      (all.n ? '<span>정답률 <b>' + pct(all) + '</b></span>' : '') + '<span>내일 복습 <b>' + (SRS.forecast('ma', 2)[1] || 0) + '</b></span></div>';

    html += '<h2 class="sec">단원</h2><table class="sheet units"><thead><tr><th class="sub">과목</th><th>단원</th><th class="num">문제</th><th class="num">푼 것</th><th class="num">맞힘</th></tr></thead><tbody>' +
      SUBJ.map(function (sj) {
        return sj[1].split('').map(function (u, k) {
          var ids = play(BANK.filter(function (p) { return p.id[0] === u; }).map(function (p) { return p.id; })), s = stat(ids);
          return '<tr class="go" data-href="#u/' + u + '"><td class="sub">' + (k ? '' : sj[0]) + '</td><td class="nm"><a href="#u/' + u + '">' + esc(UNITS[u][1]) + '</a></td>' +
            '<td class="num">' + ids.length + '</td><td class="num">' + s.n + '</td><td class="num">' + pct(s) + '</td></tr>';
        }).join('');
      }).join('') + '</tbody></table>';
    html += hardToggle();

    var mix = mixPool().length, wr = wrongList();
    var xk = Object.keys(XS);
    if (xk.length) html += '<h2 class="sec">실전</h2><p class="small" style="margin-bottom:12px">평가원 시험지 한 세트를 시간 재고 처음부터 끝까지. 점수와 문항별 시간이 표로 남아.</p>' +
      '<table class="sheet runs"><thead><tr><th>시험</th><th class="num">최근</th><th class="num">최고</th></tr></thead><tbody>' + xk.map(function (k) {
        var r = xrecs(k), st = xs(k);
        return '<tr class="go" data-href="#x/' + k + '"><td class="nm"><a href="#x/' + k + '">' + esc(XS[k].title) + '</a> <span class="help">' + XS[k].q.length + '문항 ' + XS[k].min + '분' + (st.on ? ', 푸는 중' : '') + '</span></td>' +
          '<td class="num">' + (r.length ? r[r.length - 1].score + '점' : '') + '</td><td class="num">' + (r.length ? Math.max.apply(null, r.map(function (x) { return x.score; })) + '점' : '') + '</td></tr>';
      }).join('') + '</tbody></table>';
    html += '<h2 class="sec">섞어 풀기</h2><p class="small" style="margin-bottom:12px">풀던 소주제들에서 안 푼 문제를 섞어서 10개. 무슨 단원인지 안 알려 줘서 시험처럼 풀이법을 스스로 골라야 해 (섞어 푼 쪽이 1주 뒤 점수가 높았다: docs/LEARNING.md 4번).</p>' +
      (mix >= 3 ? '<a class="btn" href="#mix">섞어서 ' + Math.min(10, mix) + '문제</a>' : '<p class="help">소주제를 두 개 이상 풀면 열려.</p>');
    html += '<h2 class="sec">오답노트</h2>' + (wr.length ? '<p class="small" style="margin-bottom:12px">아직 못 고친 문제 ' + wr.length + '개' + (wr.filter(function (id) { return lastWrong(id)[3] === 's'; }).length ? ', 그중 확실했는데 틀린 것 ' + wr.filter(function (id) { return lastWrong(id)[3] === 's'; }).length + '개' : '') + '.</p><a class="btn" href="#wrong">오답노트 보기</a>' : '<p class="help">틀린 문제가 생기면 여기 모여. 확실했는데 틀린 것이 맨 위.</p>');
    html += '<hr class="rule"><p class="help">' + CREDIT + '. 난이도 표시는 교재 그대로: ○ 교과서 예제, ○○ 연습문제, ○○○ 비킬러 상, ●●● 준킬러, ★★★ 킬러.</p>';
    main.innerHTML = html; rowLinks(); bindHard();
  }
  function lead(what, href, label) { return '<div class="lead"><p class="what">' + what + '</p><a class="btn primary" href="' + href + '">' + label + '</a></div>'; }
  function rowLinks() { main.querySelectorAll('tr.go').forEach(function (tr) { tr.onclick = function (e) { if (!e.target.closest('a')) location.hash = tr.dataset.href; }; }); }
  function hardToggle() {
    var n = BANK.filter(function (p) { return p.lv > 3; }).length;
    return '<div class="toggle"><span>준킬러·킬러(●●●, ★★★) ' + n + '문제: ' + (ST.hard ? '같이 풀기' : '건너뛰기') + '</span><button class="btn small" data-hard>' + (ST.hard ? '건너뛰기로' : '같이 풀기로') + '</button></div>';
  }
  function bindHard() { var b = $('[data-hard]'); if (b) b.onclick = function () { ST.hard = ST.hard ? 0 : 1; save(); route(); }; }

  /* ── 단원: 소주제 표 ── */
  function unitView(u) {
    var rs = RUNS[u], open = firstOpenRun(u);
    main.innerHTML = '<p class="crumb"><a href="#">수학</a> › ' + UNITS[u][0] + '</p><h2 style="margin-bottom:16px">' + esc(UNITS[u][1]) + '</h2>' +
      lead('소주제 ' + rs.length + '개를 교재 순서대로.<br><span class="small">다음: ' + esc(open.t) + '</span>', '#go/' + u + '/' + open.n, stat(rs.reduce(function (a, r) { return a.concat(r.ids); }, [])).n ? '이어서 풀기' : '첫 소주제부터 풀기') +
      '<table class="sheet runs" style="margin-top:16px"><thead><tr><th class="num hide-s">순서</th><th>소주제</th><th class="num">문제</th><th class="num">푼 것</th><th class="num">맞힘</th></tr></thead><tbody>' +
      rs.map(function (r) {
        var ids = play(r.ids), s = stat(ids);
        return '<tr class="go" data-href="#r/' + u + '/' + r.n + '"><td class="num hide-s">' + (r.n + 1) + '</td><td class="nm"><a href="#r/' + u + '/' + r.n + '">' + esc(r.t) + '</a></td>' +
          '<td class="num">' + ids.length + (ids.length < r.ids.length ? '<span class="help"> +' + (r.ids.length - ids.length) + '</span>' : '') + '</td><td class="num">' + s.n + '</td><td class="num">' + pct(s) + '</td></tr>';
      }).join('') + '</tbody></table>' + hardToggle() +
      '<p class="help">+ 숫자는 건너뛰는 준킬러·킬러 문제. 소주제를 누르면 문제 목록이 나오고, 아무 문제에서나 시작할 수 있어.</p>';
    rowLinks(); bindHard();
  }

  /* ── 소주제: 문제 표 ── */
  function runView(r) {
    var ids = r.ids, s = stat(play(ids)), open = play(ids).filter(function (id) { return !last(id); });
    main.innerHTML = '<p class="crumb"><a href="#">수학</a> › <a href="#u/' + r.u + '">' + esc(UNITS[r.u][1]) + '</a></p><h2 style="margin-bottom:16px">' + esc(r.t) + '</h2>' +
      lead(play(ids).length + '문제 중 <b>' + s.n + '</b>문제 풀었음' + (s.n ? ', 맞힘 ' + pct(s) : '') + '<br><span class="small">쉬운 문제부터 나와</span>',
        '#go/' + r.u + '/' + r.n + (open.length ? '' : '/' + play(ids)[0]), open.length ? (s.n ? '안 푼 문제부터 이어서' : '첫 문제부터 풀기') : '처음부터 다시 풀기') +
      '<table class="sheet runs" style="margin-top:16px"><thead><tr><th>번호</th><th>난이도</th><th class="hide-s">출처</th><th class="num">결과</th></tr></thead><tbody>' +
      ids.map(function (id) {
        var p = BY[id], l = last(id), on = inPlay(id);
        return '<tr class="go" data-href="#go/' + r.u + '/' + r.n + '/' + id + '"><td class="nm"><a href="#go/' + r.u + '/' + r.n + '/' + id + '">' + id + '</a>' + (p.tp.indexOf(':') > 0 ? '<span class="help"> ' + esc(p.tp.split(':').slice(1).join(':').trim()) + '</span>' : '') + '</td>' +
          '<td class="lv' + (on ? '' : ' help') + '">' + LV[p.lv] + (on ? '' : ' 건너뜀') + '</td><td class="src-c hide-s">' + esc(p.src) + '</td>' +
          '<td class="num res' + (l && !l[2] ? ' no' : '') + '">' + (l ? (l[2] ? '○' : '／') + ' <span class="help">' + mmss(l[4]) + '</span>' : '') + '</td></tr>';
      }).join('') + '</tbody></table><p class="help" style="margin-top:8px">○ 맞음, ／ 틀림 (마지막으로 푼 결과). 번호를 누르면 그 문제부터.</p>';
    rowLinks();
  }

  /* ── 묶음 시작 ── */
  function startRun(r, from) {
    var ids = play(r.ids);
    if (from && ids.indexOf(from) < 0) ids = r.ids.slice();     /* 건너뛰는 문제를 직접 눌렀으면 다 넣음 */
    var i = from ? ids.indexOf(from) : ids.findIndex(function (id) { return !last(id); });
    S = { k: 'run', title: r.t, u: r.u, n: r.n, list: ids, i: Math.max(0, i), res: {} }; keepS();
    ST.last = { u: r.u, n: r.n }; save();
    location.replace('#p/' + ids[S.i]);
  }
  function mixPool() {
    var started = {};
    Object.keys(ST.log).forEach(function (id) { if (BY[id]) started[id[0] + BY[id].r] = 1; });
    if (Object.keys(started).length < 2) return [];
    return BANK.filter(function (p) { return started[p.id[0] + p.r] && !last(p.id) && inPlay(p.id); }).map(function (p) { return p.id; });
  }
  /* 오답노트: 마지막으로 틀린 뒤 '다른 날' 맞힌 적이 없는 문제 (해설 보고 바로 다시 맞힌 건 아직 고친 게 아님) */
  function day(ms) { var d = new Date(ms); return d.getFullYear() * 400 + d.getMonth() * 32 + d.getDate(); }
  function lastWrong(id) {
    var l = ST.log[id]; if (!BY[id] || !l) return null;
    for (var i = l.length - 1; i >= 0; i--) if (!l[i][2]) { for (var k = i + 1; k < l.length; k++) if (l[k][2] && day(l[k][0]) > day(l[i][0])) return null; return l[i]; }
    return null;
  }
  function wrongList() {
    return Object.keys(ST.log).filter(lastWrong)
      .sort(function (a, b) { var x = lastWrong(a), y = lastWrong(b); return (y[3] === 's') - (x[3] === 's') || y[0] - x[0]; });
  }
  function startList(k) {
    var list = k === 'review' ? shuffle(dueIds()) : k === 'mix' ? shuffle(mixPool()).slice(0, 10) : wrongList();
    if (!list.length) {
      main.innerHTML = '<p class="verdict" style="margin-bottom:16px">' + (k === 'review' ? '오늘 다시 풀 문제는 없어.' : k === 'mix' ? '섞을 문제가 아직 없어. 소주제를 두 개 이상 풀어 줘.' : '틀린 문제가 없어.') + '</p><a class="btn primary" href="#">수학 첫 화면</a>';
      return;
    }
    S = { k: k === 'wrong-go' ? 'wrong' : k, title: k === 'review' ? '복습' : k === 'mix' ? '섞어 풀기' : '오답 다시 풀기', list: list, i: 0, res: {} }; keepS();
    location.replace('#p/' + list[0]);
  }

  /* ── 오답노트 ── */
  function wrongView() {
    var wr = wrongList();
    main.innerHTML = '<p class="crumb"><a href="#">수학</a></p><h2 style="margin-bottom:16px">오답노트</h2>' +
      (wr.length ? lead('아직 못 고친 문제 <b>' + wr.length + '</b>개<br><span class="small">확실했는데 틀린 것이 맨 위 (이런 건 오히려 잘 고쳐져: docs/LEARNING.md 7번). 다른 날 다시 맞히면 빠져</span>', '#wrong-go', '오답 ' + wr.length + '문제 다시 풀기') +
        '<table class="sheet runs" style="margin-top:16px"><thead><tr><th>번호</th><th class="hide-s">소주제</th><th>그때</th><th class="num">언제</th></tr></thead><tbody>' +
        wr.map(function (id) {
          var l = lastWrong(id), d = new Date(l[0]);
          return '<tr class="go" data-href="#p/' + id + '"><td class="nm"><a href="#p/' + id + '">' + id + '</a></td><td class="hide-s">' + esc(runOf(id).t) + '</td>' +
            '<td>' + (l[3] === 's' ? '<b class="no-ink">확실했는데 틀림</b>' : l[3] === 'u' ? '애매했고 틀림' : '모르겠다고 함') + '</td><td class="num">' + (d.getMonth() + 1) + '/' + d.getDate() + '</td></tr>';
        }).join('') + '</tbody></table>'
        : '<p class="small">틀린 문제가 없어.</p>');
    rowLinks();
  }

  /* ── 문제 풀기 ── */
  var cur = null, sel = 0, done = false, K = 0.5, workH = 0;
  function probView(id) {
    var p = BY[id];
    if (!S || S.list.indexOf(id) < 0) { S = { k: 'one', title: '', list: [id], i: 0, res: {} }; keepS(); }
    S.i = S.list.indexOf(id); keepS();
    cur = p; sel = 0; done = false; workH = 0;
    var mixed = S.k === 'review' || S.k === 'mix';   /* 섞어 풀 때는 단원 이름을 안 보여 줌 */
    main.innerHTML = '<div class="sess-top"><span class="count">' + (S.list.length > 1 ? esc(S.title) + ' ' + (S.i + 1) + ' / ' + S.list.length : esc(S.title || '문제 ' + id)) + '</span>' +
      '<span class="clock" id="clock" aria-label="걸린 시간"></span><a class="btn small quiet" href="' + backHref() + '">그만하기</a></div>' +
      (mixed ? '' : '<p class="meta">' + esc(UNITS[p.id[0]][1]) + ' › ' + esc(p.tp) + '</p>') +
      paperHTML('img/ma/q/' + id + '.png', p.w, p.h, id + ' 문제 (' + p.src + ')') +
      (p.mc ? '<div class="ans5" role="group" aria-label="답 고르기">' + [1, 2, 3, 4, 5].map(function (n) { return '<button class="opt" data-n="' + n + '" aria-label="' + n + '번"><span class="n">' + NUM[n] + '</span></button>'; }).join('') + '</div>'
        : '<label class="help" for="ans" style="display:block">단답형: 답을 숫자로 적어</label><div class="short"><input id="ans" inputmode="decimal" autocomplete="off" enterkeyhint="done" placeholder="답"></div>') +
      '<div class="grade-row" id="grade"><button class="btn" data-c="s" disabled>확실해, 채점</button><button class="btn" data-c="u" disabled>애매해, 채점</button></div>' +
      '<div class="row" id="giveup"><button class="btn small quiet" data-c="x">모르겠어, 해설 보기</button>' +
      (S.i < S.list.length - 1 ? '<button class="btn small quiet" data-a="skip">넘어가기</button>' : '') + '</div>' +
      '<div id="after"></div>';
    mountPaper('ma:' + id); startClock();
    var inp = $('#ans');
    if (inp) inp.oninput = function () { setReady(inp.value.trim() !== '' && !isNaN(num(inp.value))); };
    main.onclick = onClick;
  }
  function backHref() { return S && S.k === 'run' ? '#r/' + S.u + '/' + S.n : S && S.k === 'wrong' ? '#wrong' : '#'; }
  function setReady(on) { main.querySelectorAll('#grade .btn').forEach(function (b) { b.disabled = !on; }); }
  function num(s) { s = String(s).replace(/\s/g, '').replace(/^\+/, ''); return s === '' ? NaN : Number(s); }

  /* 종이 크기: 오른쪽 단 그림(1080px)이 탭에서 560px (글자가 영어 지문과 비슷한 크기). 크게 보기는 화면 폭, 폰은 1.6배 (옆으로 넘김) */
  function layout() {
    var wrap = $('.pwrap'); if (!wrap || !cur) return;
    var cw = wrap.clientWidth, full = ST.big ? (cw >= 700 ? cw - 2 : Math.round(cw * 1.6)) : Math.min(cw - 2, 560);
    K = full / 1080; if (!ST.big) K = Math.min(K, (cw - 2) / cur.w);   /* 시험지 그림(1140~1173px)도 화면 안에 */
    var img = $('#qimg'), iw = Math.round(cur.w * K), ih = Math.round(cur.h * K);
    img.style.width = iw + 'px'; img.style.height = ih + 'px';
    $('#paper').style.width = Math.max(cw, iw + 2) + 'px';
    var need = pen ? pen.bottom() * K - ih + 160 : 0;
    workH = Math.max(workH, Math.round(Math.max(cw >= 700 ? 200 : 240, need)));   /* 탭은 그림 오른쪽도 빈칸이라 아래는 조금만. 쓰다 보면 늘어남 */
    $('#work').style.height = workH + 'px';
    if (pen) pen.fit();
  }
  function grow() { if (!pen || !cur) return; var ih = Math.round(cur.h * K); if (pen.bottom() * K > ih + workH - 120) { workH += 240; layout(); } }
  var rz = 0; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (cur && $('#paper')) layout(); }, 150); });

  function onClick(e) {
    var b = e.target.closest('button'); if (!b || !cur) return;
    if (b.dataset.n && !done) { sel = +b.dataset.n; main.querySelectorAll('.ans5 .opt').forEach(function (o) { o.classList.toggle('sel', o === b); }); setReady(true); return; }
    if (b.dataset.c && !done) return grade(b.dataset.c);
    var a = b.dataset.a;
    if (toolAct(a, b)) return;
    if (a === 'skip') go(1);
    else if (a === 'next') go(1);
    else if (a === 'again') route();
  }
  function toolAct(a, b) {
    if (a === 'undo') { if (pen) pen.undo(); return true; }
    if (a === 'clear') { if (pen && pen.count() && confirm('이 문제의 필기를 모두 지울까?')) pen.clear(); return true; }
    if (a === 'big') { ST.big = ST.big ? 0 : 1; save(); b.textContent = ST.big ? '작게 보기' : '크게 보기'; layout(); return true; }
    return false;
  }
  function paperHTML(src, w, h, alt) {
    return '<div class="pwrap"><div class="paper" id="paper"><img class="qimg" id="qimg" src="' + src + '" width="' + w + '" height="' + h + '" alt="' + esc(alt) + '" draggable="false"><div class="work" id="work">풀이</div></div></div>' +
      '<div class="tools"><button class="btn small" data-a="undo">되돌리기</button><button class="btn small" data-a="clear">필기 지우기</button><button class="btn small" data-a="big">' + (ST.big ? '작게 보기' : '크게 보기') + '</button>' +
      '<span class="help">S펜으로 쓰고 손가락으로 넘겨. 펜 옆 단추를 누른 채 그으면 지워져.</span></div>';
  }
  function mountPaper(key) { pen = Pen.attach($('#paper'), key, { scale: function () { return K; }, change: grow }); layout(); }
  function go(d) {
    var i = S.i + d;
    location.hash = i < S.list.length ? '#p/' + S.list[i] : '#done';
  }

  /* 채점: 확실+맞음+목표 시간 안 = easy, 확실+맞음 = good, 애매+맞음 = hard, 틀림·모름 = again */
  function grade(c) {
    var p = cur, given = c === 'x' ? '' : p.mc ? String(sel) : $('#ans').value.trim();
    if (c !== 'x' && !given) return;
    var right = c !== 'x' && (p.mc ? given === p.a : num(given) === num(p.a)), secs = Math.min(3600, Math.round(elapsed()));
    stopClock(); done = true;
    var log = ST.log[p.id] = ST.log[p.id] || [], today = day(Date.now()), again = log.some(function (x) { return day(x[0]) === today; });
    log.push([Date.now(), given, right ? 1 : 0, c, secs]); save();
    var r = !right ? 'again' : c === 'u' ? 'hard' : secs <= (GOAL[p.pts] || 180) ? 'easy' : 'good';
    var card = (again && SRS.card('ma:' + p.id)) || SRS.grade('ma:' + p.id, r, 'ma');   /* 복습 일정은 하루에 한 번만 (해설 보고 바로 다시 맞힌 건 안 셈) */
    S.res[p.id] = right ? 1 : 0; keepS();

    /* 빨간 펜: 고른 칸에 ○ 또는 ／, 정답 칸에도 ○ */
    if (p.mc) {
      main.querySelectorAll('.ans5 .opt').forEach(function (o) {
        var n = o.dataset.n; o.disabled = true;
        if (n === given) penMark(o, right); else if (n === p.a) penMark(o, true); else o.classList.add('dim');
      });
    } else { var inp = $('#ans'); inp.disabled = true; if (given) penMark($('.short'), right); }
    $('#grade').hidden = true; $('#giveup').hidden = true;

    var ans = p.mc ? NUM[+p.a] : p.a, gap = card.due - SRS.today();
    var html = '<p class="verdict' + (right ? '' : ' no') + '">' + (right ? '맞음' : c === 'x' ? '정답 ' + ans : '틀림 — 정답 ' + ans) + '</p>' +
      '<p class="meta">걸린 시간 ' + dur(secs) + (GOAL[p.pts] ? ' (' + p.pts + '점 문제 목표 ' + dur(GOAL[p.pts]) + ')' : '') + '. ' + (gap <= 1 ? '내일' : gap + '일 뒤에') + ' 다시 나와.</p>' +
      (!right && c === 's' ? '<p class="small">확실했는데 틀린 문제야. 오답노트 맨 위에 둘게.</p>' : !right ? '<p class="small">해설을 보고 어디서 막혔는지 필기에 표시해 둬.</p>' : '');
    if (S.k === 'review' || S.k === 'mix') html += '<p class="meta">' + esc(UNITS[p.id[0]][1]) + ' › ' + esc(p.tp) + '</p>';
    html += '<div class="row" style="margin:12px 0 16px">' + (S.i < S.list.length - 1 ? '<button class="btn primary grow" data-a="next">다음 문제</button>' : '<button class="btn primary grow" data-a="next">결과 보기</button>') +
      '<button class="btn" data-a="again">다시 풀기</button></div>' +
      '<section class="sol explain"><h3>해설</h3>' + (p.sw ? '<img class="solimg" src="img/ma/s/' + p.id + '.png" width="' + p.sw + '" height="' + p.sh + '" alt="' + p.id + ' 해설">' : '<p class="help">해설 그림이 없어.</p>') +
      '<p class="src">' + CREDIT + ', ' + esc(p.src) + '</p></section>';
    $('#after').innerHTML = html;
    var si = $('.solimg'); if (si) { var w = Math.min(si.parentNode.clientWidth, Math.round(p.sw * (Math.min($('.pwrap').clientWidth - 2, 560) / 945))); si.style.width = w + 'px'; }
    var nb = $('[data-a=next]'); if (nb) nb.focus({ preventScroll: true });
  }
  function penMark(el, ok) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'mark-svg mk'); s.setAttribute('viewBox', '0 0 40 40'); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = ok ? '<ellipse class="draw" pathLength="1" cx="20" cy="20" rx="17" ry="15" style="--len:1" transform="rotate(-8 20 20)"/>' : '<path class="draw" pathLength="1" d="M8 34 L32 6" style="--len:1"/>';
    el.appendChild(s);
  }

  /* 묶음 끝: 결과 표 */
  function summary() {
    var ids = S.list.filter(function (id) { return id in S.res; }), ok = ids.filter(function (id) { return S.res[id]; }).length, nx = S.k === 'run' ? nextRun(S.u, S.n) : null;
    main.innerHTML = '<p class="crumb"><a href="#">수학</a></p><h2 style="margin-bottom:16px">' + esc(S.title || '풀이') + ' 끝</h2>' +
      (nx ? lead(ids.length + '문제 중 <b>' + ok + '</b>문제 맞음<br><span class="small">다음 소주제: ' + esc(nx.t) + '</span>', '#go/' + nx.u + '/' + nx.n, '다음 소주제 풀기')
        : lead(ids.length + '문제 중 <b>' + ok + '</b>문제 맞음', '#', '수학 첫 화면')) +
      (ids.length ? '<table class="sheet runs" style="margin-top:16px"><thead><tr><th>번호</th><th class="num">결과</th><th class="num">시간</th></tr></thead><tbody>' +
        ids.map(function (id) { var l = last(id); return '<tr class="go" data-href="#p/' + id + '"><td class="nm"><a href="#p/' + id + '">' + id + '</a></td><td class="num res' + (l[2] ? '' : ' no') + '">' + (l[2] ? '○' : '／') + '</td><td class="num">' + mmss(l[4]) + '</td></tr>'; }).join('') +
        '</tbody></table>' : '') +
      '<div class="row" style="margin-top:16px">' + (S.k === 'run' ? '<a class="btn" href="#r/' + S.u + '/' + S.n + '">소주제 문제 목록</a>' : '') + '<a class="btn quiet" href="#">수학 첫 화면</a></div>';
    rowLinks();
  }

  /* ── 실전: 평가원 시험지 한 세트를 시간 재고 처음부터 끝까지 (docs/LEARNING.md '한 과목의 모양' 5) ──
     ST.x[key] = { on: 1 푸는 중, used: 쓴 초, qt: { 번호: 그 문항에 쓴 초 }, ans: { 번호: 답 }, chk: { 번호: 1 다시 볼 문제 } }
     ST.xr[key] = [{ at, used, score, ans, chk, qt }] 지난 기록. 이동훈 기출에 같은 문제가 있으면 그 기록과 복습에도 넣는다 */
  var XS = window.MEXAMS || {}, SRC = {};
  BANK.forEach(function (p) { SRC[p.src] = p.id; });
  function xs(key) { var x = ST.x || (ST.x = {}); return x[key] || (x[key] = { on: 0, used: 0, qt: {}, ans: {}, chk: {} }); }
  function xrecs(key) { var r = ST.xr || (ST.xr = {}); return r[key] || (r[key] = []); }
  function xbank(key, n) { var b = XS[key].bsrc; return b ? SRC[b + ' ' + n + '번'] || null : null; }
  function xleft(key) { return XS[key].min * 60 - xs(key).used; }
  function xright(q, a) { return a != null && a !== '' && (q.mc ? String(a) === q.a : num(a) === num(q.a)); }
  function xscore(key, ans) { var s = 0; XS[key].q.forEach(function (q) { if (xright(q, ans[q.n])) s += q.pts; }); return s; }
  function xsub(u) { for (var i = 0; i < SUBJ.length; i++) if (SUBJ[i][1].indexOf(u) >= 0) return SUBJ[i][0]; return ''; }
  function ximg(key, n) { return 'img/kice/' + key + '/' + ('0' + n).slice(-2) + '.png'; }
  var XCREDIT = '문제: 한국교육과정평가원';

  /* 시험 시계: 화면을 보고 있을 때만 흐름. 문항마다 쓴 시간도 */
  var xt = 0, xlast = 0, xkey = null, xn = 0, xcount = 0;
  function xstart(key, n) { xstop(); xkey = key; xn = n || 0; xlast = Date.now(); xt = setInterval(xtick, 1000); xtick(); }
  function xtick() {
    var st = xs(xkey), now = Date.now(), d = Math.min(5, (now - xlast) / 1000); xlast = now;
    if (!document.hidden && st.on) { st.used += d; if (xn) st.qt[xn] = (st.qt[xn] || 0) + d; }
    var left = xleft(xkey), c = $('#xclock');
    if (c) { c.textContent = left > 0 ? '남은 시간 ' + mmss(left) : '시간 끝 +' + mmss(-left); c.classList.toggle('no-ink', left <= 0); }
    if (++xcount % 5 === 0) save();
    if (left <= 0 && st.on && !st.over) { st.over = 1; save(); location.hash = '#x/' + xkey + '/sheet'; }
  }
  function xstop() { if (xt) { clearInterval(xt); xt = 0; save(); } }

  function examRoute(key, sub) {
    var st = xs(key), m;
    if ((m = sub.match(/^r\/(\d+)$/))) return xReview(key, +m[1]);
    if (sub === 'result') return xResult(key);
    if (!st.on) return xIntro(key);
    if (sub === 'sheet') return xSheet(key);
    if (/^\d+$/.test(sub)) return xQuestion(key, +sub);
    return xIntro(key);
  }
  function xFirstOpen(key) { var st = xs(key), q = XS[key].q; for (var i = 0; i < q.length; i++) if (st.ans[q[i].n] == null) return q[i].n; return 'sheet'; }

  function xIntro(key) {
    var X = XS[key], st = xs(key), recs = xrecs(key), html = '<p class="crumb"><a href="#">수학</a></p><h2 style="margin-bottom:16px">' + esc(X.title) + '</h2>';
    if (st.on) html += lead(X.q.length + '문항 중 <b>' + Object.keys(st.ans).length + '</b>문항 답함<br><span class="small">남은 시간 ' + mmss(Math.max(0, xleft(key))) + '</span>', '#x/' + key + '/' + xFirstOpen(key), '이어서 풀기');
    else html += '<div class="lead"><p class="what">' + X.q.length + '문항, ' + X.min + '분<br><span class="small">실제 시험처럼 처음부터 끝까지. 시간은 이 화면을 보고 있을 때만 흘러서 나갔다 와도 이어져.</span></p><button class="btn primary" data-xgo>' + (recs.length ? '새로 풀기' : '시작') + '</button></div>';
    html += '<p class="small" style="margin:12px 0">답은 고르는 즉시 저장돼. 헷갈리는 문제는 [다시 볼 문제로 표시]를 눌러 두면 답안지에서 한눈에 보여. 다 풀면 답안지에서 [제출하고 채점].</p>';
    if (recs.length) html += '<h2 class="sec">지난 기록</h2><table class="sheet runs"><thead><tr><th>날짜</th><th class="num">점수</th><th class="num">걸린 시간</th><th class="num hide-s">틀린 문항</th></tr></thead><tbody>' +
      recs.slice().reverse().map(function (r, i) { var d = new Date(r.at), wn = X.q.filter(function (q) { return !xright(q, r.ans[q.n]); }).length;
        return '<tr' + (i ? '' : ' class="go" data-href="#x/' + key + '/result"') + '><td>' + (d.getMonth() + 1) + '/' + d.getDate() + (i ? '' : ' <a href="#x/' + key + '/result">결과표</a>') + '</td><td class="num"><b>' + r.score + '</b>점</td><td class="num">' + dur(r.used) + '</td><td class="num hide-s">' + wn + '개</td></tr>'; }).join('') + '</tbody></table>';
    html += '<hr class="rule"><p class="help">' + XCREDIT + ' (' + esc(X.title) + '). 해설: 같은 문제가 이동훈 기출에 있으면 그 해설.</p>';
    main.innerHTML = html; rowLinks();
    main.onclick = function (e) {
      if (!e.target.closest('[data-xgo]')) return;
      if (recs.length && !confirm('새로 풀면 지난번 필기는 지워져. 점수 기록은 남아. 시작할까?')) return;
      X.q.forEach(function (q) { try { localStorage.removeItem('pen:x:' + key + ':' + q.n); } catch (er) { } });
      ST.x[key] = { on: 1, used: 0, qt: {}, ans: {}, chk: {} }; save();
      location.hash = '#x/' + key + '/1';
    };
  }

  function ans5(sel, attr) { return '<div class="ans5" role="group" aria-label="답 고르기">' + [1, 2, 3, 4, 5].map(function (k) { return '<button class="opt' + (String(k) === String(sel) ? ' sel' : '') + '" data-n="' + k + '"' + (attr || '') + ' aria-label="' + k + '번"><span class="n">' + NUM[k] + '</span></button>'; }).join('') + '</div>'; }

  function xQuestion(key, n) {
    var X = XS[key], st = xs(key), q = X.q[n - 1]; if (!q) { location.replace('#x/' + key + '/sheet'); return; }
    cur = { w: q.w, h: q.h }; workH = 0;
    main.innerHTML = '<div class="sess-top"><span class="count">실전 ' + n + ' / ' + X.q.length + '</span><span class="clock" id="xclock"></span><a class="btn small quiet" href="#x/' + key + '/sheet">답안지</a></div>' +
      paperHTML(ximg(key, n), q.w, q.h, n + '번 문제') +
      (q.mc ? ans5(st.ans[n]) : '<label class="help" for="ans" style="display:block">단답형: 답을 숫자로 적어</label><div class="short"><input id="ans" inputmode="decimal" autocomplete="off" enterkeyhint="done" placeholder="답" value="' + esc(st.ans[n] == null ? '' : st.ans[n]) + '"></div>') +
      '<div class="row" style="margin-bottom:12px"><button class="btn small" data-xchk aria-pressed="' + !!st.chk[n] + '">' + (st.chk[n] ? '다시 볼 문제: 표시함' : '다시 볼 문제로 표시') + '</button></div>' +
      '<div class="row">' + (n > 1 ? '<a class="btn" href="#x/' + key + '/' + (n - 1) + '">이전 문제</a>' : '') +
      (n < X.q.length ? '<a class="btn primary grow" href="#x/' + key + '/' + (n + 1) + '">다음 문제</a>' : '<a class="btn primary grow" href="#x/' + key + '/sheet">답안지 보고 제출</a>') + '</div>' +
      '<p class="help" style="margin-top:16px">' + XCREDIT + '</p>';
    mountPaper('x:' + key + ':' + n); xstart(key, n);
    var inp = $('#ans');
    if (inp) inp.oninput = function () { var v = inp.value.trim(); if (v === '') delete st.ans[n]; else st.ans[n] = v; save(); };
    main.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (toolAct(b.dataset.a, b)) return;
      if (b.dataset.n) { var v = b.dataset.n; if (st.ans[n] === v) delete st.ans[n]; else st.ans[n] = v; save();
        main.querySelectorAll('.ans5 .opt').forEach(function (o) { o.classList.toggle('sel', o.dataset.n === st.ans[n]); }); return; }
      if (b.hasAttribute('data-xchk')) { if (st.chk[n]) delete st.chk[n]; else st.chk[n] = 1; save();
        b.setAttribute('aria-pressed', !!st.chk[n]); b.textContent = st.chk[n] ? '다시 볼 문제: 표시함' : '다시 볼 문제로 표시'; }
    };
  }

  function xSheet(key) {
    var X = XS[key], st = xs(key), got = Object.keys(st.ans).length, chk = Object.keys(st.chk).length;
    main.innerHTML = '<div class="sess-top"><span class="count">실전 답안지</span><span class="clock" id="xclock"></span><a class="btn small quiet" href="#x/' + key + '">나가기</a></div>' +
      (xleft(key) <= 0 ? '<p class="verdict no">' + X.min + '분이 끝났어. 지금까지 쓴 답으로 채점해.</p>' : '') +
      '<div class="lead"><p class="what">' + X.q.length + '문항 중 <b>' + got + '</b>문항 답함' + (chk ? '<br><span class="small">다시 볼 문제 ' + chk + '개</span>' : '') + '</p><button class="btn primary" data-xsubmit>제출하고 채점</button></div>' +
      '<div class="omr">' + X.q.map(function (q) { var a = st.ans[q.n];
        return '<a href="#x/' + key + '/' + q.n + '" class="' + (st.chk[q.n] ? 'chk' : '') + '"><b>' + q.n + '</b>' + (a == null ? '<span class="help">안 씀</span>' : '<span>' + (q.mc ? CN(a) : esc(a)) + '</span>') + (st.chk[q.n] ? '<span class="help">다시</span>' : '') + '</a>'; }).join('') + '</div>' +
      '<p class="help">번호를 누르면 그 문제로. 굵은 테두리와 \'다시\'는 다시 볼 문제.</p>';
    xstart(key, 0);
    main.onclick = function (e) { if (e.target.closest('[data-xsubmit]')) xSubmit(key); };
  }

  function xSubmit(key) {
    var X = XS[key], st = xs(key), miss = X.q.length - Object.keys(st.ans).length;
    if (miss && !confirm('아직 안 쓴 문항이 ' + miss + '개야. 이대로 채점할까?')) return;
    xstop();
    var rec = { at: Date.now(), used: Math.round(st.used), ans: st.ans, chk: st.chk, qt: st.qt, score: xscore(key, st.ans) }, today = day(rec.at);
    xrecs(key).push(rec);
    X.q.forEach(function (q) {    /* 이동훈 기출에 같은 문제가 있으면 그 문제 기록과 복습에도 */
      var id = xbank(key, q.n); if (!id) return;
      var a = st.ans[q.n], ok = xright(q, a), log = ST.log[id] = ST.log[id] || [], again = log.some(function (x) { return day(x[0]) === today; });
      log.push([rec.at, a == null ? '' : String(a), ok ? 1 : 0, a == null ? 'x' : st.chk[q.n] ? 'u' : 's', Math.round(st.qt[q.n] || 0)]);
      if (!again) SRS.grade('ma:' + id, !ok ? 'again' : st.chk[q.n] ? 'hard' : 'good', 'ma');
    });
    ST.x[key] = { on: 0, used: 0, qt: {}, ans: {}, chk: {} }; save();
    location.hash = '#x/' + key + '/result';
  }

  function xResult(key) {
    var X = XS[key], recs = xrecs(key), r = recs[recs.length - 1]; if (!r) return xIntro(key);
    var sub = {}, wrong = [];
    X.q.forEach(function (q) { var k = xsub(q.u) || '기타', o = sub[k] || (sub[k] = [0, 0]), ok = xright(q, r.ans[q.n]); o[1] += q.pts; if (ok) o[0] += q.pts; else wrong.push(q.n); });
    var best = Math.max.apply(null, recs.map(function (x) { return x.score; }));
    main.innerHTML = '<p class="crumb"><a href="#">수학</a> › <a href="#x/' + key + '">' + esc(X.title) + '</a></p><h2 style="margin-bottom:16px">채점 결과</h2>' +
      (wrong.length ? lead('<b>' + r.score + '</b>점 / 100<br><span class="small">걸린 시간 ' + dur(r.used) + ', 틀린 문항 ' + wrong.length + '개' + (recs.length > 1 ? ', 최고 ' + best + '점' : '') + '</span>', '#x/' + key + '/r/' + wrong[0], '틀린 문제 해설 보기')
        : lead('<b>' + r.score + '</b>점 / 100<br><span class="small">걸린 시간 ' + dur(r.used) + '. 다 맞았어.</span>', '#x/' + key, '실전 첫 화면')) +
      '<div class="lead-sub">' + Object.keys(sub).map(function (k) { return '<span>' + k + ' <b>' + sub[k][0] + '</b> / ' + sub[k][1] + '점</span>'; }).join('') + '</div>' +
      '<table class="sheet runs" style="margin-top:16px"><thead><tr><th>번호</th><th class="hide-s">단원</th><th>내 답</th><th>정답</th><th class="num">결과</th><th class="num hide-s">시간</th></tr></thead><tbody>' +
      X.q.map(function (q) { var a = r.ans[q.n], ok = xright(q, a);
        return '<tr class="go" data-href="#x/' + key + '/r/' + q.n + '"><td class="nm"><a href="#x/' + key + '/r/' + q.n + '">' + q.n + '번</a> <span class="help">' + q.pts + '점</span></td><td class="hide-s">' + esc(q.u ? UNITS[q.u][1] : '') + '</td>' +
          '<td>' + (a == null ? '<span class="help">안 씀</span>' : q.mc ? CN(a) : esc(a)) + (r.chk[q.n] ? ' <span class="help">다시</span>' : '') + '</td><td>' + (q.mc ? CN(q.a) : q.a) + '</td>' +
          '<td class="num res' + (ok ? '' : ' no') + '">' + (ok ? '○' : '／') + '</td><td class="num hide-s">' + mmss(r.qt && r.qt[q.n] || 0) + '</td></tr>'; }).join('') +
      '</tbody></table><p class="help" style="margin-top:8px">번호를 누르면 그 문제와 해설. 이동훈 기출에 같은 문제가 있는 것은 수학 복습에도 들어가.</p>';
    rowLinks();
  }

  function xReview(key, n) {
    var X = XS[key], recs = xrecs(key), r = recs[recs.length - 1], q = X.q[n - 1]; if (!r || !q) return xIntro(key);
    var a = r.ans[n], ok = xright(q, a), id = xbank(key, n), p = id && BY[id];
    cur = { w: q.w, h: q.h }; workH = 0;
    main.innerHTML = '<div class="sess-top"><span class="count">' + n + '번 해설</span><a class="btn small quiet" href="#x/' + key + '/result">결과표</a></div>' +
      paperHTML(ximg(key, n), q.w, q.h, n + '번 문제') +
      (q.mc ? ans5(a, ' disabled') : '<div class="short"><input id="ans" disabled value="' + esc(a == null ? '' : a) + '" placeholder="안 씀"></div>') +
      '<p class="verdict' + (ok ? '' : ' no') + '">' + (ok ? '맞음' : a == null ? '안 씀 — 정답 ' + (q.mc ? NUM[+q.a] : q.a) : '틀림 — 정답 ' + (q.mc ? NUM[+q.a] : q.a)) + '</p>' +
      '<div class="row" style="margin:12px 0 16px">' + (n > 1 ? '<a class="btn" href="#x/' + key + '/r/' + (n - 1) + '">이전 문항</a>' : '') + (n < X.q.length ? '<a class="btn primary grow" href="#x/' + key + '/r/' + (n + 1) + '">다음 문항</a>' : '<a class="btn primary grow" href="#x/' + key + '/result">결과표로</a>') + '</div>' +
      '<section class="sol explain"><h3>해설</h3>' + (p && p.sw ? '<img class="solimg" src="img/ma/s/' + id + '.png" width="' + p.sw + '" height="' + p.sh + '" alt="' + n + '번 해설"><p class="src">' + CREDIT + ' (' + id + ')</p>'
        : '<p class="small">이 문제는 이동훈 기출에 없어서 해설 그림이 없어. 정답을 보고 다시 풀어 봐.</p>') + '<p class="src">' + XCREDIT + ' (' + esc(X.title) + ' ' + n + '번)</p></section>';
    mountPaper('x:' + key + ':' + n);
    if (q.mc) main.querySelectorAll('.ans5 .opt').forEach(function (o) { if (o.dataset.n === String(a)) penMark(o, ok); else if (o.dataset.n === q.a) penMark(o, true); else o.classList.add('dim'); });
    else if (a != null) penMark($('.short'), ok);
    var si = $('.solimg'); if (si) si.style.width = Math.min(si.parentNode.clientWidth, Math.round(p.sw * (Math.min($('.pwrap').clientWidth - 2, 560) / 945))) + 'px';
    main.onclick = function (e) { var b = e.target.closest('button'); if (b) toolAct(b.dataset.a, b); };
  }

  /* 걸린 시간: 화면을 보고 있는 동안만 잰다 */
  var t0 = 0, acc = 0, tick = 0;
  function startClock() { acc = 0; t0 = document.hidden ? 0 : Date.now(); clearInterval(tick); tick = setInterval(showClock, 1000); showClock(); }
  function elapsed() { return (acc + (t0 ? Date.now() - t0 : 0)) / 1000; }
  function showClock() { var c = $('#clock'); if (c) c.textContent = mmss(elapsed()); }
  function stopClock() { if (tick) { acc += t0 ? Date.now() - t0 : 0; t0 = 0; } clearInterval(tick); tick = 0; }
  document.addEventListener('visibilitychange', function () { if (!tick) return; if (document.hidden) { acc += t0 ? Date.now() - t0 : 0; t0 = 0; } else t0 = Date.now(); });

  route();
})();
