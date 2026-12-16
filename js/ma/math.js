/* 수학 — 2028 이동훈 기출문제집(평가원 편)으로 단원별 풀기 → 채점 → 해설 → 섞어서 다시 풀기
   원칙 (docs/LEARNING.md): 교재 순서로 소주제마다 쉬운 것부터(5), 답과 함께 확실/애매를 고르고(7),
   푼 문제는 간격을 두고 다시(2·3), 복습과 섞어 풀기는 단원 이름 없이 섞는다(4).
   기록: localStorage 'ma_v1' = { log: { A001: [[시각 ms, 낸 답, 맞음 1/0, 's' 확실 | 'u' 애매 | 'x' 모름, 걸린 초]] },
                                 hard: 1이면 준킬러·킬러도, big: 1이면 크게 보기, last: { u, n } 마지막 소주제, all: 1이면 시발점 진도 상관없이 전부 }
   시발점 진도 (js/ma/gate.js): 첫 화면에서 [다 들었어]를 누른 강의까지만 기출이 나온다. 두 단원에 걸친 소주제는 뒤 단원 강의까지 들어야.
     잠긴 문제는 이어서 풀기, 다음 소주제, 섞어 풀기, 오늘 몫에 안 나온다. 문제 목록에서 직접 누르면 풀 수는 있다
   필기: js/pen.js (저장 안 함, 페이지 연 동안만). 복습 일정: js/srs.js ('ma:A001', 과목 'ma')
   N제: IMPROVE N제 S1 (js/ma/improve.js, 번호 'A1-01'). 기록·복습·오답노트는 기출과 같이 쓴다 ('ma:A1-01').
     교재 학습법대로 시간 재고 풀기 → 막히면 행동영역 → 해설은 한 조각씩 (맞으면 발상 정리부터, 틀리면 문제 정리부터) → 발상 노트.
     log 6번째 칸이 1이면 행동영역을 보고 푼 것 (맞아도 'hard'). ST.note: { 'A1-01': 발상 노트 }, ST.nlast: 마지막 N제 단원 */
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

  /* N제: 단원 A1~A6(대수), B1~B6(미적분Ⅰ). 교재 순서 = 단원 안에서 Semi Killer → Killer → Killer+ */
  var IM = window.IMPROVE || { units: {}, bank: [], all: [] }, IU = IM.units, IUN = Object.keys(IU), IUIDS = {};
  var LVI = { S: 'Semi Killer', K: 'Killer', 'K+': 'Killer+' }, GOALI = { S: 600, K: 900, 'K+': 1200 };   /* 교재 권장 시간 */
  var ICREDIT = '문제와 해설: ' + (IM.credit || 'IMPROVE N제');
  IM.bank.forEach(function (p) { p.im = 1; BY[p.id] = p; (IUIDS[p.u] = IUIDS[p.u] || []).push(p.id); });
  function unitName(p) { return p.im ? p.u + ' ' + IU[p.u].name : UNITS[p.id[0]][1]; }
  function topicOf(id) { var p = BY[id]; return p.im ? 'N제 ' + unitName(p) : runOf(id).t; }

  function last(id) { var l = ST.log[id]; return l && l.length ? l[l.length - 1] : null; }
  var MG = window.MGATE, LN = null;   /* LN: 들은 시발점 강 수 (화면 그릴 때마다 다시 읽음). null이면 다 연다 */
  function gated() { return !!MG && !ST.all && LN !== null; }
  function opened(id) { return !gated() || MG.gate(id) <= LN; }
  function lvOK(id) { return ST.hard || BY[id].lv <= 3; }
  function inPlay(id) { return lvOK(id) && opened(id); }
  function locked(ids) { return ids.filter(function (id) { return lvOK(id) && !opened(id); }); }
  function lockTag(ids, some) { var gs = ids.map(MG.gate), g = Math.min.apply(null, gs), one = gs.every(function (x) { return x === g; });   /* 표에 붙는 '대수 14강 듣고' */
    return '<span class="help lock">' + (some ? '나머지 ' + ids.length + '문제는 ' : '') + esc(MG.name(g)) + (one ? ' 듣고' : '부터') + '</span>'; }
  function lockNote(ids) { var g = Math.min.apply(null, ids.map(MG.gate)), w = MG.where(g); return '시발점 ' + MG.name(g) + (w ? ' (' + w.t + ')' : ''); }   /* 가장 먼저 열리는 강의 */
  var RL = []; 'ABCDEFGHI'.split('').forEach(function (u) { RUNS[u].forEach(function (r) { RL.push(r); }); });
  /* r 다음(inc면 r부터) 소주제 중 지금 풀 수 있는 문제가 있는 첫 소주제 */
  function seekRun(r, inc) { for (var i = r ? RL.indexOf(r) + (inc ? 0 : 1) : 0; i < RL.length; i++) if (play(RL[i].ids).length) return RL[i]; return null; }
  function firstLocked() { for (var i = 0; i < RL.length; i++) { var l = locked(RL[i].ids); if (l.length) return RL[i]; } return null; }
  function play(ids) { return ids.filter(inPlay); }
  function stat(ids) { var n = 0, ok = 0; ids.forEach(function (id) { var l = last(id); if (l) { n++; if (l[2]) ok++; } }); return { n: n, ok: ok }; }
  function pct(s) { return s.n ? Math.round(s.ok / s.n * 100) + '%' : ''; }
  function runOf(id) { var p = BY[id]; return RUNS[p.id[0]][p.r]; }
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
    LN = MG ? MG.done() : null;
    if ((m = h.match(/^u\/([A-I])$/))) return unitView(m[1]);
    if ((m = h.match(/^r\/([A-I])\/(\d+)$/)) && RUNS[m[1]][+m[2]]) return runView(RUNS[m[1]][+m[2]]);
    if ((m = h.match(/^go\/([A-I])\/(\d+)(?:\/([A-I]\d{3}))?$/)) && RUNS[m[1]][+m[2]]) return startRun(RUNS[m[1]][+m[2]], m[3]);
    if ((m = h.match(/^p\/([A-I]\d{3}|[AB]\d-\d\d)$/)) && BY[m[1]]) return probView(m[1]);
    if (h === 'n') return nHome();
    if ((m = h.match(/^n\/([AB]\d)$/)) && IU[m[1]]) return nUnit(m[1]);
    if ((m = h.match(/^ngo\/([AB]\d)(?:\/([AB]\d-\d\d))?$/)) && IU[m[1]]) return startN(m[1], m[2]);
    if (h === 'nmix') return startNMix();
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
      var left = play(lr.ids).filter(function (id) { return !last(id); }).length, nx = left ? lr : seekRun(lr);
      html = nx ? lead((left ? '이어서: ' : '다음 소주제: ') + esc(UNITS[nx.u][1]) + ' › <b>' + esc(nx.t) + '</b><br><span class="small">' + stat(play(nx.ids)).n + ' / ' + play(nx.ids).length + '문제 풀었음</span>', '#go/' + nx.u + '/' + nx.n, left ? '이어서 풀기' : '다음 소주제 풀기')
        : gated() && firstLocked() ? lead('강의 들은 데까지 다 풀었어.<br><span class="small">다음 기출은 ' + esc(lockNote(locked(firstLocked().ids))) + '을 들으면 열려. 그동안은 복습과 섞어 풀기.</span>', mixPool().length >= 3 ? '#mix' : 'index.html', mixPool().length >= 3 ? '섞어서 ' + Math.min(10, mixPool().length) + '문제' : '첫 화면')
        : lead('교재 끝까지 다 풀었어. 이제 복습과 섞어 풀기로 다지기.', '#mix', '섞어서 10문제');
    } else {
      var f0 = seekRun(null, 1);
      html = !f0 ? lead('시발점을 들으면 기출이 열려.<br><span class="small">첫 기출(' + esc(RL[0].t) + ')은 ' + esc(lockNote(locked(RL[0].ids))) + '까지 들으면 나와. 다 들은 강의는 첫 화면 오늘 몫에서 [다 들었어]를 눌러.</span>', 'index.html', '첫 화면')
        : lead('처음이면 ' + (f0 === RL[0] ? '대수 첫 단원부터 ' : '') + '교재 순서대로.<br><span class="small">소주제마다 쉬운 문제부터 나와. 펜으로 풀고, 답을 고르고, 확실한지 골라.</span>', '#go/' + f0.u + '/' + f0.n, esc(f0.t) + ' 시작');
    }
    html += '<div class="lead-sub"><span>오늘 푼 문제 <b>' + SRS.doneToday('ma') + '</b></span><span>지금까지 <b>' + all.n + '</b>문제</span>' +
      (all.n ? '<span>정답률 <b>' + pct(all) + '</b></span>' : '') + '<span>내일 복습 <b>' + (SRS.forecast('ma', 2)[1] || 0) + '</b></span></div>';

    html += '<h2 class="sec">단원</h2>' + gateToggle() + '<table class="sheet units"><thead><tr><th class="sub">과목</th><th>단원</th><th class="num">문제</th><th class="num">푼 것</th><th class="num">맞힘</th></tr></thead><tbody>' +
      SUBJ.map(function (sj) {
        return sj[1].split('').map(function (u, k) {
          var all = BANK.filter(function (p) { return p.id[0] === u; }).map(function (p) { return p.id; }), ids = play(all), s = stat(ids), lk = locked(all);
          return '<tr class="go" data-href="#u/' + u + '"><td class="sub">' + (k ? '' : sj[0]) + '</td><td class="nm"><a href="#u/' + u + '">' + esc(UNITS[u][1]) + '</a>' +
            (lk.length ? lockTag(lk, ids.length) : '') + '</td>' +
            '<td class="num">' + (ids.length || '') + '</td><td class="num">' + s.n + '</td><td class="num">' + pct(s) + '</td></tr>';
        }).join('');
      }).join('') + '</tbody></table>';
    html += hardToggle();

    if (IM.bank.length) {
      var ns = stat(IM.bank.map(function (p) { return p.id; }));
      html += '<h2 class="sec">N제</h2><p class="small" style="margin-bottom:12px">' + esc(IM.credit) + ': 대수 ' + IUN.filter(function (u) { return u[0] === 'A'; }).reduce(function (a, u) { return a + IUIDS[u].length; }, 0) + '문제, 미적분Ⅰ ' +
        IUN.filter(function (u) { return u[0] === 'B'; }).reduce(function (a, u) { return a + IUIDS[u].length; }, 0) + '문제. 모두 4점 단답형이고 준킬러부터 시작해. ' +
        (ns.n ? '지금까지 ' + ns.n + '문제, 맞힘 ' + pct(ns) + '.' : '기출 소주제를 어느 정도 푼 뒤에 권해.') + '</p><a class="btn" href="#n">N제 단원 보기</a>';
    }

    var mix = mixPool().length, wr = wrongList();
    var xk = Object.keys(XS);
    if (xk.length) html += '<h2 class="sec">실전</h2><p class="small" style="margin-bottom:12px">평가원 시험지 한 세트를 시간 재고 처음부터 끝까지. 점수와 문항별 시간이 표로 남아.</p>' +
      '<table class="sheet runs"><thead><tr><th>시험</th><th class="num">최근</th><th class="num">최고</th></tr></thead><tbody>' + xk.map(function (k) {
        var r = xrecs(k), st = xs(k);
        return '<tr class="go" data-href="#x/' + k + '"><td class="nm"><a href="#x/' + k + '">' + esc(XS[k].title) + '</a> <span class="help">' + XS[k].q.length + '문항 ' + XS[k].min + '분' + (st.on ? ', 푸는 중' : '') + '</span></td>' +
          '<td class="num">' + (r.length ? r[r.length - 1].score + '점' : '') + '</td><td class="num">' + (r.length ? Math.max.apply(null, r.map(function (x) { return x.score; })) + '점' : '') + '</td></tr>';
      }).join('') + '</tbody></table>';
    html += '<h2 class="sec">섞어 풀기</h2><p class="small" style="margin-bottom:12px">' + (gated() ? '강의 들은 데까지 열린 소주제들에서' : '풀던 소주제들에서') + ' 안 푼 문제를 섞어서 10개. 무슨 단원인지 안 알려 줘서 시험처럼 풀이법을 스스로 골라야 해 (섞어 푼 쪽이 1주 뒤 점수가 높았다: docs/LEARNING.md 4번).</p>' +
      (mix >= 3 ? '<a class="btn" href="#mix">섞어서 ' + Math.min(10, mix) + '문제</a>' : '<p class="help">' + (gated() ? '열린 소주제가 두 개 이상이고 안 푼 문제가 있으면 열려.' : '소주제를 두 개 이상 풀면 열려.') + '</p>');
    html += '<h2 class="sec">오답노트</h2>' + (wr.length ? '<p class="small" style="margin-bottom:12px">아직 못 고친 문제 ' + wr.length + '개' + (wr.filter(function (id) { return lastWrong(id)[3] === 's'; }).length ? ', 그중 확실했는데 틀린 것 ' + wr.filter(function (id) { return lastWrong(id)[3] === 's'; }).length + '개' : '') + '.</p><a class="btn" href="#wrong">오답노트 보기</a>' : '<p class="help">틀린 문제가 생기면 여기 모여. 확실했는데 틀린 것이 맨 위.</p>');
    html += '<hr class="rule"><p class="help">' + CREDIT + '. 난이도 표시는 교재 그대로: ○ 교과서 예제, ○○ 연습문제, ○○○ 비킬러 상, ●●● 준킬러, ★★★ 킬러.</p>';
    main.innerHTML = html; rowLinks(); bindHard(); bindGate();
  }
  /* 시발점 진도 줄: 들은 데까지만 / 전부 */
  function gateToggle() {
    if (!MG) return '';
    if (LN === null) return '<p class="help" style="margin-bottom:12px">첫 화면에 시발점 일정이 없어서 기출이 전부 나와.</p>';
    var w = LN ? MG.where(LN) : null, open = BANK.filter(function (p) { return lvOK(p.id) && MG.gate(p.id) <= LN; }).length;
    return '<div class="toggle gate"><span>' + (ST.all ? '시발점 진도 상관없이 <b>전부</b> 나와' : '시발점 ' + (w ? '<b>' + esc(w.c) + ' ' + w.k + '강</b>까지 들었어. 기출은 들은 데까지만 나와 (' + open + '문제)' : '<b>아직 0강</b>. 기출은 강의를 들은 데까지만 나와')) + '</span>' +
      '<button class="btn small" data-gate>' + (ST.all ? '들은 데까지만' : '진도 상관없이 전부') + '</button></div>';
  }
  function bindGate() { var b = $('[data-gate]'); if (b) b.onclick = function () { ST.all = ST.all ? 0 : 1; save(); route(); }; }
  function lead(what, href, label) { return '<div class="lead"><p class="what">' + what + '</p><a class="btn primary" href="' + href + '">' + label + '</a></div>'; }
  function rowLinks() { main.querySelectorAll('tr.go').forEach(function (tr) { tr.onclick = function (e) { if (!e.target.closest('a')) location.hash = tr.dataset.href; }; }); }
  function hardToggle() {
    var n = BANK.filter(function (p) { return p.lv > 3; }).length;
    return '<div class="toggle"><span>준킬러·킬러(●●●, ★★★) ' + n + '문제: ' + (ST.hard ? '같이 풀기' : '건너뛰기') + '</span><button class="btn small" data-hard>' + (ST.hard ? '건너뛰기로' : '같이 풀기로') + '</button></div>';
  }
  function bindHard() { var b = $('[data-hard]'); if (b) b.onclick = function () { ST.hard = ST.hard ? 0 : 1; save(); route(); }; }

  /* ── 단원: 소주제 표 ── */
  function unitView(u) {
    var rs = RUNS[u], open = firstOpenRun(u), allU = rs.reduce(function (a, r) { return a.concat(r.ids); }, []);
    main.innerHTML = '<p class="crumb"><a href="#">수학</a> › ' + UNITS[u][0] + '</p><h2 style="margin-bottom:16px">' + esc(UNITS[u][1]) + '</h2>' +
      (!play(allU).length && locked(allU).length ? lead('이 단원은 ' + esc(lockNote(locked(allU))) + '을 들으면 열려.<br><span class="small">다 들은 강의는 첫 화면 오늘 몫에서 [다 들었어]를 눌러. 그래도 풀고 싶으면 소주제를 눌러서 문제 번호를 골라.</span>', 'index.html', '첫 화면')
        : lead('소주제 ' + rs.length + '개를 교재 순서대로.<br><span class="small">다음: ' + esc(open.t) + '</span>', '#go/' + u + '/' + open.n, stat(allU).n ? '이어서 풀기' : '첫 소주제부터 풀기')) +
      '<table class="sheet runs" style="margin-top:16px"><thead><tr><th class="num hide-s">순서</th><th>소주제</th><th class="num">문제</th><th class="num">푼 것</th><th class="num">맞힘</th></tr></thead><tbody>' +
      rs.map(function (r) {
        var ids = play(r.ids), s = stat(ids), lk = locked(r.ids);
        return '<tr class="go" data-href="#r/' + u + '/' + r.n + '"><td class="num hide-s">' + (r.n + 1) + '</td><td class="nm"><a href="#r/' + u + '/' + r.n + '">' + esc(r.t) + '</a>' +
          (lk.length ? lockTag(lk, ids.length) : '') + '</td>' +
          '<td class="num">' + (ids.length || '') + (ids.length < r.ids.length ? '<span class="help"> +' + (r.ids.length - ids.length) + '</span>' : '') + '</td><td class="num">' + s.n + '</td><td class="num">' + pct(s) + '</td></tr>';
      }).join('') + '</tbody></table>' + hardToggle() +
      '<p class="help">+ 숫자는 아직 안 나오는 문제 (건너뛰는 준킬러·킬러, 아직 안 들은 강의). 소주제를 누르면 문제 목록이 나오고, 아무 문제에서나 시작할 수 있어.</p>';
    rowLinks(); bindHard();
  }

  /* ── 소주제: 문제 표 ── */
  function runView(r) {
    var ids = r.ids, s = stat(play(ids)), open = play(ids).filter(function (id) { return !last(id); }), lk = locked(ids);
    main.innerHTML = '<p class="crumb"><a href="#">수학</a> › <a href="#u/' + r.u + '">' + esc(UNITS[r.u][1]) + '</a></p><h2 style="margin-bottom:16px">' + esc(r.t) + '</h2>' +
      (!play(ids).length && lk.length ? lead('이 소주제는 ' + esc(lockNote(lk)) + '을 들으면 열려.<br><span class="small">그래도 풀고 싶으면 아래에서 번호를 눌러.</span>', 'index.html', '첫 화면') : lead(play(ids).length + '문제 중 <b>' + s.n + '</b>문제 풀었음' + (s.n ? ', 맞힘 ' + pct(s) : '') + '<br><span class="small">쉬운 문제부터 나와</span>',
        '#go/' + r.u + '/' + r.n + (open.length ? '' : '/' + play(ids)[0]), open.length ? (s.n ? '안 푼 문제부터 이어서' : '첫 문제부터 풀기') : '처음부터 다시 풀기')) +
      '<table class="sheet runs" style="margin-top:16px"><thead><tr><th>번호</th><th>난이도</th><th class="hide-s">출처</th><th class="num">결과</th></tr></thead><tbody>' +
      ids.map(function (id) {
        var p = BY[id], l = last(id), on = inPlay(id), lt = lvOK(id) && !opened(id);
        return '<tr class="go" data-href="#go/' + r.u + '/' + r.n + '/' + id + '"><td class="nm"><a href="#go/' + r.u + '/' + r.n + '/' + id + '">' + id + '</a>' + (p.tp.indexOf(':') > 0 ? '<span class="help"> ' + esc(p.tp.split(':').slice(1).join(':').trim()) + '</span>' : '') + '</td>' +
          '<td class="lv' + (on ? '' : ' help') + '">' + LV[p.lv] + (on ? '' : lt ? ' ' + esc(MG.name(MG.gate(id))) + ' 듣고' : ' 건너뜀') + '</td><td class="src-c hide-s">' + esc(p.src) + '</td>' +
          '<td class="num res' + (l && !l[2] ? ' no' : '') + '">' + (l ? (l[2] ? '○' : '／') + ' <span class="help">' + mmss(l[4]) + '</span>' : '') + '</td></tr>';
      }).join('') + '</tbody></table><p class="help" style="margin-top:8px">○ 맞음, ／ 틀림 (마지막으로 푼 결과). 번호를 누르면 그 문제부터.</p>';
    rowLinks();
  }

  /* ── 묶음 시작 ── */
  function startRun(r, from) {
    var ids = play(r.ids);
    if (from && ids.indexOf(from) < 0) ids = r.ids.slice();     /* 건너뛰는(잠긴) 문제를 직접 눌렀으면 다 넣음 */
    if (!ids.length) ids = r.ids.filter(lvOK).length ? r.ids.filter(lvOK) : r.ids.slice();
    var i = from ? ids.indexOf(from) : ids.findIndex(function (id) { return !last(id); });
    S = { k: 'run', title: r.t, u: r.u, n: r.n, list: ids, i: Math.max(0, i), res: {} }; keepS();
    ST.last = { u: r.u, n: r.n }; save();
    location.replace('#p/' + ids[S.i]);
  }
  /* 섞어 풀기: 시발점 진도를 따를 때는 들은 강의까지 열린 소주제 전체에서, 아니면 풀던 소주제에서. 소주제가 두 개 이상이어야 */
  function mixPool() {
    var started = {}, runs = {};
    Object.keys(ST.log).forEach(function (id) { if (BY[id] && !BY[id].im) started[id[0] + BY[id].r] = 1; });
    var pool = BANK.filter(function (p) { return (gated() || started[p.id[0] + p.r]) && !last(p.id) && inPlay(p.id); }).map(function (p) { return p.id; });
    pool.forEach(function (id) { runs[id[0] + BY[id].r] = 1; });
    return Object.keys(runs).length < 2 ? [] : pool;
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
      main.innerHTML = '<p class="verdict" style="margin-bottom:16px">' + (k === 'review' ? '오늘 다시 풀 문제는 없어.' : k === 'mix' ? (gated() ? '섞을 문제가 아직 없어. 강의를 더 듣거나 소주제를 끝까지 풀어 줘.' : '섞을 문제가 아직 없어. 소주제를 두 개 이상 풀어 줘.') : '틀린 문제가 없어.') + '</p><a class="btn primary" href="#">수학 첫 화면</a>';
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
          return '<tr class="go" data-href="#p/' + id + '"><td class="nm"><a href="#p/' + id + '">' + id + '</a></td><td class="hide-s">' + esc(topicOf(id)) + '</td>' +
            '<td>' + (l[3] === 's' ? '<b class="no-ink">확실했는데 틀림</b>' : l[3] === 'u' ? '애매했고 틀림' : '모르겠다고 함') + '</td><td class="num">' + (d.getMonth() + 1) + '/' + d.getDate() + '</td></tr>';
        }).join('') + '</tbody></table>'
        : '<p class="small">틀린 문제가 없어.</p>');
    rowLinks();
  }

  /* ── 문제 풀기 ── */
  var cur = null, sel = 0, done = false, K = 0.5, workH = 0, hinted = false;
  function probView(id) {
    var p = BY[id];
    if (!S || S.list.indexOf(id) < 0) { S = { k: 'one', title: '', list: [id], i: 0, res: {} }; keepS(); }
    S.i = S.list.indexOf(id); keepS();
    cur = p; sel = 0; done = false; workH = 0; hinted = false; seen = 0;
    var mixed = S.k === 'review' || S.k === 'mix';   /* 섞어 풀 때는 단원 이름을 안 보여 줌 */
    main.innerHTML = '<div class="sess-top"><span class="count">' + (S.list.length > 1 ? esc(S.title) + ' ' + (S.i + 1) + ' / ' + S.list.length : esc(S.title || '문제 ' + id)) + '</span>' +
      '<span class="clock" id="clock" aria-label="걸린 시간"></span><a class="btn small quiet" href="' + backHref() + '">그만하기</a></div>' +
      (p.im ? '<p class="meta"><b>' + id + '</b> ' + LVI[p.lv] + ', 목표 ' + dur(GOALI[p.lv]) + (mixed ? '' : ' › N제 ' + esc(unitName(p))) + '</p>'
        : mixed ? '' : '<p class="meta">' + esc(UNITS[p.id[0]][1]) + ' › ' + esc(p.tp) + '</p>') +
      paperHTML(p.im ? 'img/ma/im/q/' + id + '.png' : 'img/ma/q/' + id + '.png', p.w, p.h, p.im ? id + ' 문제 (IMPROVE N제)' : id + ' 문제 (' + p.src + ')') +
      (p.mc ? '<div class="ans5" role="group" aria-label="답 고르기">' + [1, 2, 3, 4, 5].map(function (n) { return '<button class="opt" data-n="' + n + '" aria-label="' + n + '번"><span class="n">' + NUM[n] + '</span></button>'; }).join('') + '</div>'
        : '<label class="help" for="ans" style="display:block">단답형: 답을 숫자로 적어</label><div class="short"><input id="ans" inputmode="decimal" autocomplete="off" enterkeyhint="done" placeholder="답"></div>') +
      '<div class="grade-row" id="grade"><button class="btn" data-c="s" disabled>확실해, 채점</button><button class="btn" data-c="u" disabled>애매해, 채점</button></div>' +
      '<div class="row" id="giveup">' + (p.im ? '<button class="btn small" data-a="hint">막혔어, 행동영역 보기</button>' : p.sw && CUT[p.id] ? '<button class="btn small" data-a="stuck">막혔어</button>' : '') + '<button class="btn small quiet" data-c="x">모르겠어, 해설 보기</button>' +
      (S.i < S.list.length - 1 ? '<button class="btn small quiet" data-a="skip">넘어가기</button>' : '') + '</div>' +
      '<div id="hint"></div><div id="after"></div>';
    mountPaper('ma:' + id); startClock();
    var inp = $('#ans');
    if (inp) inp.oninput = function () { setReady(inp.value.trim() !== '' && !isNaN(num(inp.value))); };
    main.onclick = onClick;
  }
  function backHref() { return S && S.im ? (S.k === 'run' ? '#n/' + S.u : '#n') : S && S.k === 'run' ? '#r/' + S.u + '/' + S.n : S && S.k === 'wrong' ? '#wrong' : '#'; }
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
    else if (a === 'hint') { hinted = true; b.hidden = true; $('#hint').innerHTML = hintHTML(cur); }
    else if (a === 'stuck') { b.hidden = true; $('#hint').innerHTML = stuckHTML(cur); seen = 0; }
    else if (a === 'line') lineMore();
    else if (a === 'step') solStep();
    else if (a === 'solall') solAll();
  }
  function toolAct(a, b) {
    if (a === 'undo') { if (pen) pen.undo(); return true; }
    if (a === 'eraser') { if (pen) b.setAttribute('aria-pressed', String(pen.eraser(!pen.eraser()))); return true; }
    if (a === 'clear') { if (pen && pen.count() && confirm('이 문제의 필기를 모두 지울까?')) pen.clear(); return true; }
    if (a === 'big') { ST.big = ST.big ? 0 : 1; save(); b.textContent = ST.big ? '작게 보기' : '크게 보기'; layout(); return true; }
    return false;
  }
  function paperHTML(src, w, h, alt) {
    return '<div class="pwrap"><div class="paper" id="paper"><img class="qimg" id="qimg" src="' + src + '" width="' + w + '" height="' + h + '" alt="' + esc(alt) + '" draggable="false"><div class="work" id="work">풀이</div></div></div>' +
      '<div class="tools"><button class="btn small" data-a="undo">되돌리기</button><button class="btn small" data-a="eraser" aria-pressed="false">지우개</button><button class="btn small" data-a="clear">필기 지우기</button><button class="btn small" data-a="big">' + (ST.big ? '작게 보기' : '크게 보기') + '</button>' +
      '<span class="help">S펜으로 쓰고 손가락으로 넘겨. [지우개]를 켜거나 펜 옆 단추를 누른 채 그으면 지워져.</span></div>';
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
    log.push([Date.now(), given, right ? 1 : 0, c, secs].concat(hinted ? [1] : [])); save();
    var goal = p.im ? GOALI[p.lv] : GOAL[p.pts] || 180;
    var r = !right ? 'again' : c === 'u' || hinted ? 'hard' : secs <= goal ? 'easy' : 'good';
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
      '<p class="meta">걸린 시간 ' + dur(secs) + (p.im ? ' (' + LVI[p.lv] + ' 목표 ' + dur(goal) + ')' : GOAL[p.pts] ? ' (' + p.pts + '점 문제 목표 ' + dur(GOAL[p.pts]) + ')' : '') + '. ' + (gap <= 1 ? '내일' : gap + '일 뒤에') + ' 다시 나와.</p>' +
      (!right && c === 's' ? '<p class="small">확실했는데 틀린 문제야. 오답노트 맨 위에 둘게.</p>' : !right && !p.im ? '<p class="small">해설을 보고 어디서 막혔는지 필기에 표시해 둬.</p>' : '') +
      (right && hinted ? '<p class="small">' + (p.im ? '행동영역' : '해설 ' + seen + '줄') + '을 보고 풀어서 복습은 조금 일찍 나와.</p>' : '');
    if (S.k === 'review' || S.k === 'mix') html += '<p class="meta">' + esc(p.im ? 'N제 ' + unitName(p) : UNITS[p.id[0]][1] + ' › ' + p.tp) + '</p>';
    html += '<div class="row" style="margin:12px 0 16px">' + (S.i < S.list.length - 1 ? '<button class="btn primary grow" data-a="next">다음 문제</button>' : '<button class="btn primary grow" data-a="next">결과 보기</button>') +
      '<button class="btn" data-a="again">다시 풀기</button></div>' +
      (p.im ? imSolHTML(p, right) :
      '<section class="sol explain"><h3>해설</h3>' + (p.sw ? '<img class="solimg" src="img/ma/s/' + p.id + '.png" width="' + p.sw + '" height="' + p.sh + '" alt="' + p.id + ' 해설">' : '<p class="help">해설 그림이 없어.</p>') +
      '<p class="src">' + CREDIT + ', ' + esc(p.src) + '</p></section>');
    $('#after').innerHTML = html;
    if (p.im) imSolBind(p, right);
    var si = $('.solimg'); if (si && !p.im) { var w = Math.min(si.parentNode.clientWidth, Math.round(p.sw * (Math.min($('.pwrap').clientWidth - 2, 560) / 945))); si.style.width = w + 'px'; }
    var nb = $('[data-a=next]'); if (nb) nb.focus({ preventScroll: true });
  }
  function penMark(el, ok) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'mark-svg mk'); s.setAttribute('viewBox', '0 0 40 40'); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = ok ? '<ellipse class="draw" pathLength="1" cx="20" cy="20" rx="17" ry="15" style="--len:1" transform="rotate(-8 20 20)"/>' : '<path class="draw" pathLength="1" d="M8 34 L32 6" style="--len:1"/>';
    el.appendChild(s);
  }

  /* 묶음 끝: 결과 표 */
  function summary() {
    var ids = S.list.filter(function (id) { return id in S.res; }), ok = ids.filter(function (id) { return S.res[id]; }).length, nx = S.k === 'run' && !S.im && RUNS[S.u] ? seekRun(RUNS[S.u][S.n]) : null;
    main.innerHTML = '<p class="crumb"><a href="#">수학</a></p><h2 style="margin-bottom:16px">' + esc(S.title || '풀이') + ' 끝</h2>' +
      (nx ? lead(ids.length + '문제 중 <b>' + ok + '</b>문제 맞음<br><span class="small">다음 소주제: ' + esc(nx.t) + '</span>', '#go/' + nx.u + '/' + nx.n, '다음 소주제 풀기')
        : lead(ids.length + '문제 중 <b>' + ok + '</b>문제 맞음', '#', '수학 첫 화면')) +
      (ids.length ? '<table class="sheet runs" style="margin-top:16px"><thead><tr><th>번호</th><th class="num">결과</th><th class="num">시간</th></tr></thead><tbody>' +
        ids.map(function (id) { var l = last(id); return '<tr class="go" data-href="#p/' + id + '"><td class="nm"><a href="#p/' + id + '">' + id + '</a></td><td class="num res' + (l[2] ? '' : ' no') + '">' + (l[2] ? '○' : '／') + '</td><td class="num">' + mmss(l[4]) + '</td></tr>'; }).join('') +
        '</tbody></table>' : '') +
      '<div class="row" style="margin-top:16px">' + (S.k === 'run' ? (S.im ? '<a class="btn" href="#n/' + S.u + '">N제 단원 문제 목록</a>' : '<a class="btn" href="#r/' + S.u + '/' + S.n + '">소주제 문제 목록</a>') : '') + '<a class="btn quiet" href="#">수학 첫 화면</a></div>';
    rowLinks();
  }

  /* ── N제 (IMPROVE N제 S1) ── */
  function nStat(u) { return stat(u ? IUIDS[u] : IM.bank.map(function (p) { return p.id; })); }
  function nNext(u) { var ids = IUIDS[u]; for (var i = 0; i < ids.length; i++) if (!last(ids[i])) return ids[i]; return null; }
  function nOpen(u) { return opened(IUIDS[u][0]); }
  function nHome() {
    var lu = ST.nlast && IU[ST.nlast] ? ST.nlast : null, all = nStat(), html = '<p class="crumb"><a href="#">수학</a></p><h2 style="margin-bottom:16px">IMPROVE N제 Season 1</h2>';
    if (lu && nNext(lu)) html += lead('이어서: <b>' + esc(lu + ' ' + IU[lu].name) + '</b><br><span class="small">' + nStat(lu).n + ' / ' + IUIDS[lu].length + '문제 풀었음</span>', '#ngo/' + lu, '이어서 풀기');
    else {
      var nu = IUN.filter(function (u) { return nNext(u) && nOpen(u); })[0];
      html += nu ? lead((lu ? '다음 단원: ' : '처음이면 대수 첫 단원부터.<br>') + '<b>' + esc(nu + ' ' + IU[nu].name) + '</b><br><span class="small">문제마다 시간을 재고, 막히면 해설 대신 행동영역부터 봐.</span>', '#ngo/' + nu, nu + ' ' + esc(IU[nu].name) + ' 시작')
        : IUN.some(function (u) { return nNext(u) && !nOpen(u); }) ? lead('강의 들은 데까지 N제 단원이 없어.<br><span class="small">N제 단원은 시발점에서 그 단원을 다 들어야 열려. 표에 단원마다 적어 놨어.</span>', '#', '수학 첫 화면')
        : lead('N제를 다 풀었어. 복습과 오답노트로 다지기.', '#review', '복습 시작');
    }
    html += '<div class="lead-sub"><span>푼 문제 <b>' + all.n + '</b> / ' + IM.bank.length + '</span>' + (all.n ? '<span>정답률 <b>' + pct(all) + '</b></span>' : '') + '</div>';
    html += '<h2 class="sec">단원</h2><table class="sheet units"><thead><tr><th class="sub">과목</th><th>단원</th><th class="num">문제</th><th class="num">푼 것</th><th class="num">맞힘</th></tr></thead><tbody>' +
      IUN.map(function (u, k) {
        var s = nStat(u), first = !k || IU[IUN[k - 1]].part !== IU[u].part;
        return '<tr class="go" data-href="#n/' + u + '"><td class="sub">' + (first ? esc(IU[u].part) : '') + '</td><td class="nm"><a href="#n/' + u + '">' + u + ' ' + esc(IU[u].name) + '</a>' +
          (nOpen(u) ? '' : '<span class="help lock">' + esc(MG.name(MG.gate(IUIDS[u][0]))) + ' 듣고</span>') + '</td>' +
          '<td class="num">' + IUIDS[u].length + '</td><td class="num">' + s.n + '</td><td class="num">' + pct(s) + '</td></tr>';
      }).join('') + '</tbody></table>';
    var mx = nMixPool().length;
    html += '<h2 class="sec">섞어 풀기</h2><p class="small" style="margin-bottom:12px">시작한 단원마다 다음 문제를 하나씩 골라 섞어. 교재도 여러 단원을 함께 할 때는 번갈아 풀라고 권해. 한 단원만 몰아 풀면 \'이 단원 문제\'라는 힌트를 안고 풀게 되거든.</p>' +
      (mx >= 2 ? '<a class="btn" href="#nmix">N제 섞어서 ' + mx + '문제</a>' : '<p class="help">두 단원 이상 시작하면 열려.</p>');
    html += '<h2 class="sec">전범위 행동영역</h2><p class="small" style="margin-bottom:8px">단원을 가리지 않고 모든 문항에서. ★은 특히 중요.</p>' +
      IM.all.map(function (g) { return '<h3 class="acts-h">' + esc(g[0].replace(' · ', '. ')) + '</h3><ol class="acts">' + g[1].map(function (x) { return '<li value="' + x[0] + '">' + esc(x[1]) + (x[2] ? ' <b>★</b>' : '') + '</li>'; }).join('') + '</ol>'; }).join('');
    html += '<hr class="rule"><p class="help">' + esc(ICREDIT) + '. 권장 시간: Semi Killer 10분, Killer 15분, Killer+ 20분. 문제 PDF 대신 받은 글로 다시 짠 그림이라 교재 쪽과 모양이 다를 수 있어 (도형·그래프도 조건대로 다시 그림). 해설은 교재 해설지 그대로. 확률과 통계(C)는 아직 안 받았어.</p>';
    main.innerHTML = html; rowLinks();
  }
  function nUnit(u) {
    var U = IU[u], ids = IUIDS[u], s = nStat(u), nx = nNext(u);
    main.innerHTML = '<p class="crumb"><a href="#">수학</a> › <a href="#n">N제</a></p><h2 style="margin-bottom:16px">' + u + ' ' + esc(U.name) + '</h2>' +
      (!nOpen(u) ? lead('이 단원은 ' + esc(lockNote([IUIDS[u][0]])) + '까지 들으면 열려.<br><span class="small">그래도 풀고 싶으면 아래에서 번호를 눌러.</span>', '#n', 'N제 단원') : '') +
      (!nOpen(u) ? '' : lead(ids.length + '문제 중 <b>' + s.n + '</b>문제 풀었음' + (s.n ? ', 맞힘 ' + pct(s) : '') + '<br><span class="small">교재 순서 (Semi Killer → Killer → Killer+)</span>',
        '#ngo/' + u + (nx ? '' : '/' + ids[0]), nx ? (s.n ? '안 푼 문제부터 이어서' : '첫 문제부터 풀기') : '처음부터 다시 풀기')) +
      '<h2 class="sec">행동영역</h2><p class="small" style="margin-bottom:8px">이 조건을 보면, 이렇게 한다. ★은 특히 중요.</p>' + actHTML(U) +
      '<h2 class="sec">문제</h2><table class="sheet runs"><thead><tr><th>번호</th><th>난이도</th><th class="num">결과</th></tr></thead><tbody>' +
      ids.map(function (id) {
        var p = BY[id], l = last(id);
        return '<tr class="go" data-href="#ngo/' + u + '/' + id + '"><td class="nm"><a href="#ngo/' + u + '/' + id + '">' + id + '</a></td><td class="lv">' + LVI[p.lv] + '</td>' +
          '<td class="num res' + (l && !l[2] ? ' no' : '') + '">' + (l ? (l[2] ? '○' : '／') + ' <span class="help">' + mmss(l[4]) + '</span>' : '') + '</td></tr>';
      }).join('') + '</tbody></table><p class="help" style="margin-top:8px">○ 맞음, ／ 틀림 (마지막으로 푼 결과). 번호를 누르면 그 문제부터.</p>';
    rowLinks();
  }
  function actHTML(U) {
    var h = '', open = false;
    U.act.forEach(function (a) {
      if (a[0]) { if (!open) { h += '<ol class="acts">'; open = true; } h += '<li value="' + a[0] + '">' + esc(a[1]) + (a[2] ? ' <b>★</b>' : '') + '</li>'; }
      else { if (open) { h += '</ol>'; open = false; } h += '<p class="acts-h">' + esc(a[1]) + (a[2] ? ' <b>★</b>' : '') + '</p>'; }
    });
    if (open) h += '</ol>';
    return h + (U.check ? '<p class="small"><b>마무리 때 주의할 점</b> ' + esc(U.check) + '</p>' : '');
  }
  /* 기출 막혔을 때 (docs/LEARNING.md 23번): 먼저 내가 지금 뭘 하는지 세 줄로 적게 하고(메타인지 질문),
     그래도 막히면 해설을 한 줄씩. 한 줄 보고 다시 내 풀이로 돌아간다. 줄 자리는 js/ma/solcut.js (tools/ma_solcut.py) */
  var CUT = window.MSCUT || {}, seen = 0;
  function themeOf(p) {
    var go = '#r/' + p.id[0] + '/' + p.r;
    return ((window.MBOOK || {}).units || []).filter(function (u) { return u.go && u.go[0] === go; })[0];
  }
  function stuckHTML(p) {
    var th = themeOf(p), n = CUT[p.id].length - 1;
    return '<section class="hint"><h3>막혔을 때: 지금 뭘 하는지부터</h3>' +
      '<p class="small">풀이 칸에 펜으로 이 세 줄을 먼저 써. 답이 안 보여도 괜찮아, 쓰다 보면 어디서 끊겼는지 보여.</p>' +
      '<ol class="acts"><li><b>구하는 것</b>: 문제 끝 \'~의 값은?\'에 밑줄. 그게 무엇인지 한 단어로.</li>' +
      '<li><b>조건마다 식 하나</b>: 조건을 하나씩 식으로 바꿔. 아직 식으로 안 바꾼 조건이 남았어?</li>' +
      '<li><b>지금 어디까지</b>: 마지막으로 얻은 식에 ○. 그 식이 구하는 것과 어떻게 이어지지? 모르겠으면 1번으로.</li></ol>' +
      (th ? '<p class="small">뜻이나 조건이 기억 안 나면 <a href="mbook.html#u/' + th.id + '" target="_blank">개념서 Theme ' + th.th + '. ' + esc(th.t) + '</a>를 열어 봐 (새 탭).</p>' : '') +
      '<div class="solwin" id="solwin" hidden><img class="solimg" src="img/ma/s/' + p.id + '.png" width="' + p.sw + '" height="' + p.sh + '" alt="' + p.id + ' 해설 앞부분"></div>' +
      '<div class="row" style="margin-top:12px"><button class="btn" data-a="line">해설 한 줄 보기</button><span class="help" id="linec">' + n + '줄 중 0줄. 한 줄 보고 다시 내 풀이로.</span></div></section>';
  }
  function lineMore() {
    var c = CUT[cur.id], n = c.length - 1, w = $('#solwin'), img = w.firstChild;
    hinted = true; seen = Math.min(n, seen + 1);
    var h = 0; for (var i = 1; i <= seen; i++) h += c[i];
    var wd = Math.min(w.parentNode.clientWidth, Math.round(cur.sw * (Math.min($('.pwrap').clientWidth - 2, 560) / 945)));
    w.hidden = false; w.style.width = wd + 'px'; w.style.height = Math.round(h * wd / cur.sw) + 'px';
    img.style.width = wd + 'px'; img.style.marginTop = -Math.round(c[0] * wd / cur.sw) + 'px';
    $('#linec').textContent = n + '줄 중 ' + seen + '줄.' + (seen < n ? ' 한 줄 보고 다시 내 풀이로.' : ' 다 봤어. 답을 골라 채점해.');
    if (seen >= n) $('[data-a=line]').hidden = true;
  }
  function hintHTML(p) {
    var D = IM.all.filter(function (g) { return g[0][0] === 'D'; })[0];
    return '<section class="hint"><h3>' + esc(unitName(p)) + ' 행동영역</h3>' + actHTML(IU[p.u]) +
      (D ? '<h3>막혔을 때 (전범위 D)</h3><ol class="acts">' + D[1].map(function (x) { return '<li value="' + x[0] + '">' + esc(x[1]) + (x[2] ? ' <b>★</b>' : '') + '</li>'; }).join('') + '</ol>' : '') +
      '<p class="help">미지수와 식의 개수를 세고 안 쓴 조건을 찾아봐. 그래도 막히면 5분만 더, 그다음 [모르겠어, 해설 보기].</p></section>';
  }
  function startN(u, from) {
    var ids = IUIDS[u], i = from ? ids.indexOf(from) : ids.findIndex(function (id) { return !last(id); });
    S = { k: 'run', im: 1, title: 'N제 ' + u, u: u, list: ids, i: Math.max(0, i), res: {} }; keepS();
    ST.nlast = u; save();
    location.replace('#p/' + ids[S.i]);
  }
  function nMixPool() {
    return IUN.filter(function (u) { return nStat(u).n && nNext(u) && nOpen(u); }).map(nNext);
  }
  function startNMix() {
    var list = shuffle(nMixPool()).slice(0, 6);
    if (list.length < 2) { location.replace('#n'); return; }
    S = { k: 'mix', im: 1, title: 'N제 섞어 풀기', list: list, i: 0, res: {} }; keepS();
    location.replace('#p/' + list[0]);
  }

  /* N제 해설: 교재 '해설지 사용설명서'대로 한 조각씩. 맞으면 발상 정리부터, 틀리면 '먼저 문제를 정리해 보자'와 STEP 제목부터 */
  var SOL = null;
  function imSolHTML(p, right) {
    var blk = function (b, k) { return '<div class="blk" data-k="' + k + '" hidden><img class="solimg" src="img/ma/im/s/' + p.id + '_' + (k + 1) + '.png" width="' + b[2] + '" height="' + b[3] + '" alt="' + esc(p.id + ' ' + b[1]) + '" loading="lazy"></div>'; };
    var h = '<section class="sol explain im"><h3>해설</h3><p class="small" id="solguide">' +
      (right ? '맞았으면 발상 정리만 보고 내 풀이와 같은지 확인해.' : '먼저 주어진 것을 하나씩 짚으며 내 풀이에서 안 쓴 조건이 있는지 찾아봐. 찾았으면 해설을 덮고 [다시 풀기]. 아니면 STEP 제목만 읽고 단계마다 할 일을 스스로 채운 뒤, 하나씩 열어.') + '</p>';
    var steps = '';
    p.s.forEach(function (b, k) {
      if (b[0] === 'step') steps += '<li><span class="st">' + esc(b[1]) + '</span>' + blk(b, k) + '</li>';
      else { if (steps) { h += '<ol class="steps"' + (right ? ' hidden' : '') + '>' + steps + '</ol>'; steps = ''; } h += (b[0] === 'sum' ? '' : '<h3 class="blk-h" data-k="' + k + '" hidden>' + esc(b[1]) + '</h3>') + blk(b, k); }
    });
    if (steps) h += '<ol class="steps">' + steps + '</ol>';
    h += '<div class="row" id="solbtn" style="margin-top:12px">' + (right ? '' : '<button class="btn" data-a="step">다음 STEP 보기</button>') + '<button class="btn small quiet" data-a="solall">해설 전부 보기</button></div>' +
      '<h3 style="margin-top:24px">발상 노트</h3><p class="small" style="margin-bottom:8px">발상 정리를 그대로 옮기지 말고, 다른 문제에서 꺼내 쓸 수 있게 내 말로 한 줄. 단원 행동영역 몇 번인지도 같이.</p>' +
      '<textarea class="note" id="inote" rows="3" placeholder="예: 서로 다른 거듭제곱이 같으면 = k로 놓는다 (행동영역 2)">' + esc((ST.note || {})[p.id] || '') + '</textarea>' +
      '<p class="src">' + esc(ICREDIT) + ', ' + p.id + '</p></section>';
    return h;
  }
  function imSolBind(p, right) {
    SOL = { p: p, order: [] };
    p.s.forEach(function (b, k) { if (b[0] !== 'sum') SOL.order.push(k); });
    var sc = Math.min($('.pwrap').clientWidth - 2, 560) / 945, max = $('.sol').clientWidth || 560;   /* 기출 해설(945px)과 같은 글자 크기 */
    main.querySelectorAll('.sol.im .solimg').forEach(function (im) { im.style.width = Math.min(max, Math.round(+im.getAttribute('width') * sc)) + 'px'; });
    if (right) showBlk(p.s.findIndex(function (b) { return b[0] === 'idea'; }));
    else showBlk(0);
    var t = $('#inote'), tm = 0;
    if (t) t.oninput = function () { clearTimeout(tm); tm = setTimeout(function () { var n = ST.note || (ST.note = {}); if (t.value.trim()) n[p.id] = t.value; else delete n[p.id]; save(); }, 400); };
  }
  function showBlk(k) {
    main.querySelectorAll('.sol.im [data-k="' + k + '"]').forEach(function (e) { e.hidden = false; });
    var o = SOL.order.indexOf(k); if (o >= 0) SOL.order.splice(o, 1);
    if (!SOL.order.length) { var r = $('#solbtn'); if (r) r.hidden = true; }
  }
  function solStep() { if (SOL && SOL.order.length) { var k = SOL.order[0]; showBlk(k); var e = main.querySelector('.sol.im .blk[data-k="' + k + '"]'); if (e) e.scrollIntoView({ block: 'nearest' }); } }
  function solAll() { main.querySelectorAll('.sol.im [hidden]').forEach(function (e) { e.hidden = false; }); if (SOL) SOL.order = []; var r = $('#solbtn'); if (r) r.hidden = true; }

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
