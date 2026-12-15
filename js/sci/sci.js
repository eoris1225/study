/* 통합과학: 실전(하프모의고사를 시간 재고 한 세트)과 문항 다시 풀기
   문항·해설 그림: tools/sci_crop.py → img/sci/<key>/NN.png, sNN.png, js/sci/exams.js (window.SEXAMS)
   기록: localStorage 'sci_v1' = {
     x:  { key: { on: 1 푸는 중, used: 쓴 초, qt: { 번호: 초 }, ans: { 번호: '1'~'5' }, chk: { 번호: 1 다시 볼 문제 }, over } },
     xr: { key: [{ at, used, score, ans, chk, qt }] } 지난 실전,
     log: { 'half1-3': [[시각 ms, 낸 답, 맞음 1/0, 's' 확실 | 'u' 애매 | 'x' 모름, 걸린 초]] },
     big: 1 크게 보기 }
   복습: js/srs.js 카드 'sc:half1-3' (과목 'sc'). 실전을 내면 모든 문항이 카드가 된다.
     틀림·안 씀 = again, 맞았지만 '다시 볼 문제'로 표시 = hard, 맞음 = good. 하루에 한 번만 셈 (수학과 같음) */
(function () {
  var $ = function (s) { return document.querySelector(s); }, main = $('#main');
  var XS = window.SEXAMS || {}, XK = Object.keys(XS);
  var NUM = ['', '①', '②', '③', '④', '⑤'], CN = function (k) { return '<span class="cn">' + NUM[+k] + '</span>'; };
  var KEY = 'sci_v1', ST = { x: {}, xr: {}, log: {}, big: 0 };
  try { var j0 = JSON.parse(localStorage.getItem(KEY)); if (j0 && j0.log) ST = j0; } catch (e) { }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function mmss(s) { s = Math.round(s); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function dur(s) { s = Math.round(s); return s < 60 ? s + '초' : Math.floor(s / 60) + '분' + (s % 60 ? ' ' + s % 60 + '초' : ''); }
  function day(ms) { var d = new Date(ms); return d.getFullYear() * 400 + d.getMonth() * 32 + d.getDate(); }
  function lead(what, href, label) { return '<div class="lead"><p class="what">' + what + '</p><a class="btn primary" href="' + href + '">' + label + '</a></div>'; }
  function rowLinks() { main.querySelectorAll('tr.go').forEach(function (tr) { tr.onclick = function (e) { if (!e.target.closest('a')) location.hash = tr.dataset.href; }; }); }
  function credit(key) { return '문제와 해설: 2028학년도 수능 대비 통합과학 하프모의고사 (' + esc(XS[key].title) + ', 받은 PDF)'; }

  /* 문항 번호 'half1-3' ↔ 시험과 문항 */
  function qOf(id) { var m = /^([a-z0-9_]+)-(\d+)$/.exec(id || ''), X = m && XS[m[1]]; return X && X.q[+m[2] - 1] ? { key: m[1], q: X.q[+m[2] - 1], X: X } : null; }
  function qimg(key, n) { return 'img/sci/' + key + '/' + ('0' + n).slice(-2) + '.png'; }
  function simg(key, n) { return 'img/sci/' + key + '/s' + ('0' + n).slice(-2) + '.png'; }
  function dueIds() { return SRS.due('sc').map(function (k) { return k.slice(3); }).filter(qOf); }
  function lastLog(id) { var l = ST.log[id]; return l && l.length ? l[l.length - 1] : null; }
  function wrongList() { return Object.keys(ST.log).filter(function (id) { var l = lastLog(id); return qOf(id) && l && !l[2]; }); }

  /* ── 시험지 그림과 필기 (수학 화면과 같은 방식: 펜은 쓰기, 손가락은 스크롤) ── */
  var cur = null, K = 0.5, workH = 0, pen = null;
  function layout() {
    var wrap = $('.pwrap'); if (!wrap || !cur) return;
    var cw = wrap.clientWidth, full = ST.big ? (cw >= 700 ? cw - 2 : Math.round(cw * 1.6)) : Math.min(cw - 2, 560);
    K = full / 1173; if (!ST.big) K = Math.min(K, (cw - 2) / cur.w);   /* 문항 그림 1140~1173px, 글씨 크기는 같게 */
    var img = $('#qimg'), iw = Math.round(cur.w * K), ih = Math.round(cur.h * K);
    img.style.width = iw + 'px'; img.style.height = ih + 'px';
    $('#paper').style.width = Math.max(cw, iw + 2) + 'px';
    var need = pen ? pen.bottom() * K - ih + 160 : 0;
    workH = Math.max(workH, Math.round(Math.max(cw >= 700 ? 200 : 240, need)));
    $('#work').style.height = workH + 'px';
    if (pen) pen.fit();
    var si = $('.solimg'); if (si) si.style.width = Math.min(si.parentNode.clientWidth, Math.round(+si.getAttribute('width') * Math.min(cw - 2, 560) / 1173)) + 'px';
  }
  function grow() { if (!pen || !cur) return; var ih = Math.round(cur.h * K); if (pen.bottom() * K > ih + workH - 120) { workH += 240; layout(); } }
  var rz = 0; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (cur && $('#paper')) layout(); }, 150); });
  function paperHTML(src, w, h, alt) {
    return '<div class="pwrap"><div class="paper" id="paper"><img class="qimg" id="qimg" src="' + src + '" width="' + w + '" height="' + h + '" alt="' + esc(alt) + '" draggable="false"><div class="work" id="work">풀이</div></div></div>' +
      '<div class="tools"><button class="btn small" data-a="undo">되돌리기</button><button class="btn small" data-a="eraser" aria-pressed="false">지우개</button><button class="btn small" data-a="clear">필기 지우기</button><button class="btn small" data-a="big">' + (ST.big ? '작게 보기' : '크게 보기') + '</button>' +
      '<span class="help">S펜으로 쓰고 손가락으로 넘겨. [지우개]를 켜거나 펜 옆 단추를 누른 채 그으면 지워져.</span></div>';
  }
  function mountPaper(key) { if (pen) pen.detach(); pen = Pen.attach($('#paper'), key, { scale: function () { return K; }, change: grow }); layout(); }
  function toolAct(a, b) {
    if (a === 'undo') { if (pen) pen.undo(); return true; }
    if (a === 'eraser') { if (pen) b.setAttribute('aria-pressed', String(pen.eraser(!pen.eraser()))); return true; }
    if (a === 'clear') { if (pen && pen.count() && confirm('이 문제의 필기를 모두 지울까?')) pen.clear(); return true; }
    if (a === 'big') { ST.big = ST.big ? 0 : 1; save(); b.textContent = ST.big ? '작게 보기' : '크게 보기'; layout(); return true; }
    return false;
  }
  function penMark(el, ok) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'mark-svg mk'); s.setAttribute('viewBox', '0 0 40 40'); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = ok ? '<ellipse class="draw" pathLength="1" cx="20" cy="20" rx="17" ry="15" style="--len:1" transform="rotate(-8 20 20)"/>' : '<path class="draw" pathLength="1" d="M8 34 L32 6" style="--len:1"/>';
    el.appendChild(s);
  }
  function ans5(sel, attr) { return '<div class="ans5" role="group" aria-label="답 고르기">' + [1, 2, 3, 4, 5].map(function (k) { return '<button class="opt' + (String(k) === String(sel) ? ' sel' : '') + '" data-n="' + k + '"' + (attr || '') + ' aria-label="' + k + '번"><span class="n">' + NUM[k] + '</span></button>'; }).join('') + '</div>'; }
  function markAns(given, a, ok) { main.querySelectorAll('.ans5 .opt').forEach(function (o) { o.disabled = true; if (o.dataset.n === String(given)) penMark(o, ok); else if (o.dataset.n === a) penMark(o, true); else o.classList.add('dim'); }); }
  function solHTML(key, q) {
    return '<section class="sol explain"><h3>해설</h3><img class="solimg" src="' + simg(key, q.n) + '" width="' + q.sw + '" height="' + q.sh + '" alt="' + q.n + '번 해설"><p class="src">' + credit(key) + ' ' + q.n + '번</p></section>';
  }

  /* ── 첫 화면 ── */
  function home() {
    var due = dueIds(), wr = wrongList(), html = '';
    var on = XK.filter(function (k) { return xs(k).on; })[0], fresh = XK.filter(function (k) { return !xrecs(k).length; })[0];
    if (due.length) html += lead('다시 풀 문항 <b>' + due.length + '</b>개<br><span class="small">실전에서 푼 문항을 날짜에 맞춰 다시</span>', '#review', '복습 ' + due.length + '문항 시작');
    else if (on) html += lead(esc(XS[on].title) + ' 푸는 중<br><span class="small">남은 시간 ' + mmss(Math.max(0, xleft(on))) + '</span>', '#x/' + on + '/' + xFirstOpen(on), '이어서 풀기');
    else if (fresh) html += lead(esc(XS[fresh].title) + '<br><span class="small">' + XS[fresh].q.length + '문항, ' + XS[fresh].min + '분. 실제 시험처럼 시간 재고 한 세트</span>', '#x/' + fresh, '실전 시작');
    else html += '<div class="lead"><p class="what">오늘 복습할 문항이 없어.<br><span class="small">실전을 다시 풀어서 점수가 오르는지 봐.</span></p></div>';
    html += '<h2 class="sec">실전</h2><table class="sheet runs"><thead><tr><th>시험</th><th class="num">최고</th><th class="num">지난번</th><th class="num hide-s">푼 횟수</th></tr></thead><tbody>' +
      XK.map(function (k) { var X = XS[k], r = xrecs(k), last = r[r.length - 1];
        return '<tr class="go" data-href="#x/' + k + '"><td class="nm"><a href="#x/' + k + '">' + esc(X.title) + '</a> <span class="help">' + X.q.length + '문항 ' + X.min + '분, ' + xtotal(k) + '점' + (xs(k).on ? ', 푸는 중' : '') + '</span></td>' +
          '<td class="num">' + (r.length ? '<b>' + Math.max.apply(null, r.map(function (x) { return x.score; })) + '</b>' : '') + '</td><td class="num">' + (last ? last.score : '') + '</td><td class="num hide-s">' + r.length + '</td></tr>'; }).join('') + '</tbody></table>';
    if (wr.length) html += '<h2 class="sec">아직 못 고친 문항</h2><table class="sheet runs"><thead><tr><th>문항</th><th>그때</th><th class="num">언제</th></tr></thead><tbody>' +
      wr.map(function (id) { var o = qOf(id), l = lastLog(id), d = new Date(l[0]);
        return '<tr class="go" data-href="#q/' + id + '"><td class="nm"><a href="#q/' + id + '">' + esc(o.X.title) + ' ' + o.q.n + '번</a></td><td>' + (l[3] === 's' ? '<b class="no-ink">확실했는데 틀림</b>' : l[3] === 'u' ? '애매했고 틀림' : '안 씀') + '</td><td class="num">' + (d.getMonth() + 1) + '/' + d.getDate() + '</td></tr>'; }).join('') +
      '</tbody></table><p class="help" style="margin-top:8px">다른 날 다시 맞히면 빠져.</p>';
    html += '<hr class="rule"><p class="help">문항 그림과 해설은 받은 하프모의고사 PDF에서 그대로 잘랐어. 실전을 내면 모든 문항이 복습 일정에 들어가.</p>';
    main.innerHTML = html; rowLinks();
  }

  /* ── 실전 (수학 실전과 같은 흐름) ── */
  function xs(key) { return ST.x[key] || (ST.x[key] = { on: 0, used: 0, qt: {}, ans: {}, chk: {} }); }
  function xrecs(key) { return ST.xr[key] || (ST.xr[key] = []); }
  function xleft(key) { return XS[key].min * 60 - xs(key).used; }
  function xright(q, a) { return a != null && String(a) === q.a; }
  function xscore(key, ans) { var s = 0; XS[key].q.forEach(function (q) { if (xright(q, ans[q.n])) s += q.pts; }); return s; }
  function xtotal(key) { return XS[key].q.reduce(function (s, q) { return s + q.pts; }, 0); }
  function xFirstOpen(key) { var st = xs(key), q = XS[key].q; for (var i = 0; i < q.length; i++) if (st.ans[q[i].n] == null) return q[i].n; return 'sheet'; }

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

  function xIntro(key) {
    var X = XS[key], st = xs(key), recs = xrecs(key), html = '<p class="crumb"><a href="#">통합과학</a></p><h2 style="margin-bottom:16px">' + esc(X.title) + '</h2>';
    if (st.on) html += lead(X.q.length + '문항 중 <b>' + Object.keys(st.ans).length + '</b>문항 답함<br><span class="small">남은 시간 ' + mmss(Math.max(0, xleft(key))) + '</span>', '#x/' + key + '/' + xFirstOpen(key), '이어서 풀기');
    else html += '<div class="lead"><p class="what">' + X.q.length + '문항, ' + X.min + '분, ' + xtotal(key) + '점<br><span class="small">실제 시험처럼 처음부터 끝까지. 시간은 이 화면을 보고 있을 때만 흘러서 나갔다 와도 이어져.</span></p><button class="btn primary" data-xgo>' + (recs.length ? '새로 풀기' : '시작') + '</button></div>';
    html += '<p class="small" style="margin:12px 0">답은 고르는 즉시 저장돼. 헷갈리는 문제는 [다시 볼 문제로 표시]를 눌러 두면 답안지에서 한눈에 보여. 다 풀면 답안지에서 [제출하고 채점]. 배점은 문항마다 1.5~2.5점이라 문제 끝 [N점]을 봐.</p>';
    if (recs.length) html += '<h2 class="sec">지난 기록</h2><table class="sheet runs"><thead><tr><th>날짜</th><th class="num">점수</th><th class="num">걸린 시간</th><th class="num hide-s">틀린 문항</th></tr></thead><tbody>' +
      recs.slice().reverse().map(function (r, i) { var d = new Date(r.at), wn = X.q.filter(function (q) { return !xright(q, r.ans[q.n]); }).length;
        return '<tr' + (i ? '' : ' class="go" data-href="#x/' + key + '/result"') + '><td>' + (d.getMonth() + 1) + '/' + d.getDate() + (i ? '' : ' <a href="#x/' + key + '/result">결과표</a>') + '</td><td class="num"><b>' + r.score + '</b> / ' + xtotal(key) + '</td><td class="num">' + dur(r.used) + '</td><td class="num hide-s">' + wn + '개</td></tr>'; }).join('') + '</tbody></table>';
    html += '<hr class="rule"><p class="help">' + credit(key) + '</p>';
    main.innerHTML = html; rowLinks();
    main.onclick = function (e) {
      if (!e.target.closest('[data-xgo]')) return;
      if (recs.length && !confirm('새로 풀면 지난번 필기는 지워져. 점수 기록은 남아. 시작할까?')) return;
      X.q.forEach(function (q) { try { localStorage.removeItem('pen:sx:' + key + ':' + q.n); } catch (er) { } });
      ST.x[key] = { on: 1, used: 0, qt: {}, ans: {}, chk: {} }; save();
      location.hash = '#x/' + key + '/1';
    };
  }

  function xQuestion(key, n) {
    var X = XS[key], st = xs(key), q = X.q[n - 1]; if (!q) { location.replace('#x/' + key + '/sheet'); return; }
    cur = { w: q.w, h: q.h }; workH = 0;
    main.innerHTML = '<div class="sess-top"><span class="count">실전 ' + n + ' / ' + X.q.length + '</span><span class="clock" id="xclock"></span><a class="btn small quiet" href="#x/' + key + '/sheet">답안지</a></div>' +
      paperHTML(qimg(key, n), q.w, q.h, n + '번 문제') + ans5(st.ans[n]) +
      '<div class="row" style="margin-bottom:12px"><button class="btn small" data-xchk aria-pressed="' + !!st.chk[n] + '">' + (st.chk[n] ? '다시 볼 문제: 표시함' : '다시 볼 문제로 표시') + '</button></div>' +
      '<div class="row">' + (n > 1 ? '<a class="btn" href="#x/' + key + '/' + (n - 1) + '">이전 문제</a>' : '') +
      (n < X.q.length ? '<a class="btn primary grow" href="#x/' + key + '/' + (n + 1) + '">다음 문제</a>' : '<a class="btn primary grow" href="#x/' + key + '/sheet">답안지 보고 제출</a>') + '</div>' +
      '<p class="help" style="margin-top:16px">' + credit(key) + '</p>';
    mountPaper('sx:' + key + ':' + n); xstart(key, n);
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
        return '<a href="#x/' + key + '/' + q.n + '" class="' + (st.chk[q.n] ? 'chk' : '') + '"><b>' + q.n + '</b>' + (a == null ? '<span class="help">안 씀</span>' : '<span>' + CN(a) + '</span>') + (st.chk[q.n] ? '<span class="help">다시</span>' : '') + '</a>'; }).join('') + '</div>' +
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
    X.q.forEach(function (q) {
      var id = key + '-' + q.n, a = st.ans[q.n], ok = xright(q, a), log = ST.log[id] = ST.log[id] || [], again = log.some(function (x) { return day(x[0]) === today; });
      log.push([rec.at, a == null ? '' : String(a), ok ? 1 : 0, a == null ? 'x' : st.chk[q.n] ? 'u' : 's', Math.round(st.qt[q.n] || 0)]);
      if (!again) SRS.grade('sc:' + id, !ok ? 'again' : st.chk[q.n] ? 'hard' : 'good', 'sc');
    });
    ST.x[key] = { on: 0, used: 0, qt: {}, ans: {}, chk: {} }; save();
    location.hash = '#x/' + key + '/result';
  }

  function xResult(key) {
    var X = XS[key], recs = xrecs(key), r = recs[recs.length - 1]; if (!r) return xIntro(key);
    var wrong = X.q.filter(function (q) { return !xright(q, r.ans[q.n]); }), lost = wrong.reduce(function (s, q) { return s + q.pts; }, 0);
    var best = Math.max.apply(null, recs.map(function (x) { return x.score; })), tot = xtotal(key);
    main.innerHTML = '<p class="crumb"><a href="#">통합과학</a> › <a href="#x/' + key + '">' + esc(X.title) + '</a></p><h2 style="margin-bottom:16px">채점 결과</h2>' +
      (wrong.length ? lead('<b>' + r.score + '</b>점 / ' + tot + '<br><span class="small">걸린 시간 ' + dur(r.used) + ', 틀린 문항 ' + wrong.length + '개 (' + lost + '점)' + (recs.length > 1 ? ', 최고 ' + best + '점' : '') + '</span>', '#x/' + key + '/r/' + wrong[0].n, '틀린 문제 해설 보기')
        : lead('<b>' + r.score + '</b>점 / ' + tot + '<br><span class="small">걸린 시간 ' + dur(r.used) + '. 다 맞았어.</span>', '#', '통합과학 첫 화면')) +
      '<table class="sheet runs" style="margin-top:16px"><thead><tr><th>번호</th><th>내 답</th><th>정답</th><th class="num">결과</th><th class="num hide-s">시간</th></tr></thead><tbody>' +
      X.q.map(function (q) { var a = r.ans[q.n], ok = xright(q, a);
        return '<tr class="go" data-href="#x/' + key + '/r/' + q.n + '"><td class="nm"><a href="#x/' + key + '/r/' + q.n + '">' + q.n + '번</a> <span class="help">' + q.pts + '점</span></td>' +
          '<td>' + (a == null ? '<span class="help">안 씀</span>' : CN(a)) + (r.chk[q.n] ? ' <span class="help">다시</span>' : '') + '</td><td>' + CN(q.a) + '</td>' +
          '<td class="num res' + (ok ? '' : ' no') + '">' + (ok ? '○' : '／') + '</td><td class="num hide-s">' + mmss(r.qt && r.qt[q.n] || 0) + '</td></tr>'; }).join('') +
      '</tbody></table><p class="help" style="margin-top:8px">번호를 누르면 그 문제와 해설. 틀린 문항은 내일, 맞은 문항은 며칠 뒤 복습에 다시 나와.</p>';
    rowLinks();
  }

  function xReview(key, n) {
    var X = XS[key], recs = xrecs(key), r = recs[recs.length - 1], q = X.q[n - 1]; if (!r || !q) return xIntro(key);
    var a = r.ans[n], ok = xright(q, a);
    cur = { w: q.w, h: q.h }; workH = 0;
    main.innerHTML = '<div class="sess-top"><span class="count">' + n + '번 해설</span><a class="btn small quiet" href="#x/' + key + '/result">결과표</a></div>' +
      paperHTML(qimg(key, n), q.w, q.h, n + '번 문제') + ans5(a, ' disabled') +
      '<p class="verdict' + (ok ? '' : ' no') + '">' + (ok ? '맞음' : (a == null ? '안 씀' : '틀림') + ' — 정답 ' + NUM[+q.a]) + '</p>' +
      '<div class="row" style="margin:12px 0 16px">' + (n > 1 ? '<a class="btn" href="#x/' + key + '/r/' + (n - 1) + '">이전 문항</a>' : '') + (n < X.q.length ? '<a class="btn primary grow" href="#x/' + key + '/r/' + (n + 1) + '">다음 문항</a>' : '<a class="btn primary grow" href="#x/' + key + '/result">결과표로</a>') + '</div>' +
      solHTML(key, q);
    mountPaper('sx:' + key + ':' + n);
    markAns(a, q.a, ok);
    main.onclick = function (e) { var b = e.target.closest('button'); if (b) toolAct(b.dataset.a, b); };
  }

  /* ── 한 문항 다시 풀기 (복습, 오답): 답 고르기 → 확실/애매 채점 → 해설 ── */
  var S = null, sel = 0, done = false, t0 = 0, acc = 0, tick = 0;
  function startClock() { acc = 0; t0 = document.hidden ? 0 : Date.now(); clearInterval(tick); tick = setInterval(showClock, 1000); showClock(); }
  function elapsed() { return (acc + (t0 ? Date.now() - t0 : 0)) / 1000; }
  function showClock() { var c = $('#clock'); if (c) c.textContent = mmss(elapsed()); }
  function stopClock() { acc = elapsed() * 1000; t0 = 0; clearInterval(tick); tick = 0; }
  document.addEventListener('visibilitychange', function () { if (!tick) return; if (document.hidden) { acc += t0 ? Date.now() - t0 : 0; t0 = 0; } else t0 = Date.now(); });
  function stopAll() { xstop(); if (tick) stopClock(); if (pen) { pen.detach(); pen = null; } cur = null; }

  function startReview() { var ids = dueIds(); if (!ids.length) { location.replace('#'); return; } S = { title: '복습', list: ids, i: 0, res: {} }; location.hash = '#q/' + ids[0]; }
  function qView(id) {
    var o = qOf(id); if (!o) { location.replace('#'); return; }
    if (!S || S.list.indexOf(id) < 0) S = { title: '', list: [id], i: 0, res: {} };
    S.i = S.list.indexOf(id);
    var q = o.q; cur = { w: q.w, h: q.h }; workH = 0; sel = 0; done = false;
    main.innerHTML = '<div class="sess-top"><span class="count">' + (S.list.length > 1 ? esc(S.title) + ' ' + (S.i + 1) + ' / ' + S.list.length : esc(o.X.title) + ' ' + q.n + '번') + '</span>' +
      '<span class="clock" id="clock" aria-label="걸린 시간"></span><a class="btn small quiet" href="#">그만하기</a></div>' +
      paperHTML(qimg(o.key, q.n), q.w, q.h, o.X.title + ' ' + q.n + '번 문제') + ans5(0) +
      '<div class="grade-row" id="grade"><button class="btn" data-c="s" disabled>확실해, 채점</button><button class="btn" data-c="u" disabled>애매해, 채점</button></div>' +
      '<div class="row" id="giveup"><button class="btn small quiet" data-c="x">모르겠어, 해설 보기</button>' + (S.i < S.list.length - 1 ? '<button class="btn small quiet" data-a="next">넘어가기</button>' : '') + '</div>' +
      '<div id="after"></div>';
    mountPaper('sc:' + id); startClock();
    main.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.n && !done) { sel = +b.dataset.n; main.querySelectorAll('.ans5 .opt').forEach(function (x) { x.classList.toggle('sel', x === b); }); main.querySelectorAll('#grade .btn').forEach(function (x) { x.disabled = false; }); return; }
      if (b.dataset.c && !done) return qGrade(id, o, b.dataset.c);
      if (toolAct(b.dataset.a, b)) return;
      if (b.dataset.a === 'next') { var i = S.i + 1; location.hash = i < S.list.length ? '#q/' + S.list[i] : '#done'; }
      else if (b.dataset.a === 'again') route();
    };
  }
  function qGrade(id, o, c) {
    var q = o.q, given = c === 'x' ? '' : String(sel); if (c !== 'x' && !sel) return;
    var right = c !== 'x' && given === q.a, secs = Math.min(3600, Math.round(elapsed()));
    stopClock(); done = true;
    var log = ST.log[id] = ST.log[id] || [], today = day(Date.now()), again = log.some(function (x) { return day(x[0]) === today; });
    log.push([Date.now(), given, right ? 1 : 0, c, secs]); save();
    var card = (again && SRS.card('sc:' + id)) || SRS.grade('sc:' + id, !right ? 'again' : c === 'u' ? 'hard' : 'good', 'sc');   /* 하루에 한 번만 */
    S.res[id] = right ? 1 : 0;
    markAns(given, q.a, right);
    $('#grade').hidden = true; $('#giveup').hidden = true;
    var gap = card.due - SRS.today();
    $('#after').innerHTML = '<p class="verdict' + (right ? '' : ' no') + '">' + (right ? '맞음' : c === 'x' ? '정답 ' + NUM[+q.a] : '틀림 — 정답 ' + NUM[+q.a]) + '</p>' +
      '<p class="meta">걸린 시간 ' + dur(secs) + '. ' + (gap <= 1 ? '내일' : gap + '일 뒤에') + ' 다시 나와.</p>' +
      (!right && c === 's' ? '<p class="small">확실했는데 틀린 문항이야. 해설에서 어느 보기를 잘못 판단했는지 필기에 표시해 둬.</p>' : '') +
      '<div class="row" style="margin:12px 0 16px"><button class="btn primary grow" data-a="next">' + (S.i < S.list.length - 1 ? '다음 문항' : '결과 보기') + '</button><button class="btn" data-a="again">다시 풀기</button></div>' +
      solHTML(o.key, q);
    layout();
    var nb = $('[data-a=next]'); if (nb) nb.focus({ preventScroll: true });
  }
  function doneView() {
    if (!S) { location.replace('#'); return; }
    var ids = S.list.filter(function (id) { return id in S.res; }), ok = ids.filter(function (id) { return S.res[id]; }).length;
    main.innerHTML = '<p class="crumb"><a href="#">통합과학</a></p><h2 style="margin-bottom:16px">' + esc(S.title || '풀이') + ' 끝</h2>' +
      lead(ids.length + '문항 중 <b>' + ok + '</b>문항 맞음', '#', '통합과학 첫 화면') +
      '<table class="sheet runs" style="margin-top:16px"><thead><tr><th>문항</th><th class="num">결과</th></tr></thead><tbody>' +
      ids.map(function (id) { var o = qOf(id); return '<tr class="go" data-href="#q/' + id + '"><td class="nm"><a href="#q/' + id + '">' + esc(o.X.title) + ' ' + o.q.n + '번</a></td><td class="num res' + (S.res[id] ? '' : ' no') + '">' + (S.res[id] ? '○' : '／') + '</td></tr>'; }).join('') + '</tbody></table>';
    rowLinks();
  }

  function route() {
    var h = location.hash.slice(1), m;
    stopAll(); main.onclick = null; scrollTo(0, 0);
    if ((m = h.match(/^x\/([a-z0-9_]+)(?:\/(.+))?$/)) && XS[m[1]]) return examRoute(m[1], m[2] || '');
    if ((m = h.match(/^q\/([a-z0-9_]+-\d+)$/))) return qView(m[1]);
    if (h === 'review') return startReview();
    if (h === 'done') return doneView();
    home();
  }
  addEventListener('hashchange', route);
  addEventListener('pagehide', function () { xstop(); save(); });
  route();
})();
