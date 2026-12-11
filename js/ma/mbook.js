/* 수학 개념서 (mbook.html) — 시발점 강의의 Theme 순서를 따라 개념을 새로 쓴 화면. 교재와 강의의 글·그림은 옮기지 않았다.
   한 Theme의 모양 (docs/LEARNING.md 18~22번):
   먼저 해 보기 (설명 전에 풀어 보기, Sinha & Kapur 2021) → 정의·성질 상자와 '왜 그런지' 한 줄 → 움직이는 그림은 원리가 보일 때만 (Ainsworth 2006)
   → 풀이 예제: 줄마다 "여기서 쓴 것은?" 고르기 (Aleven & Koedinger 2002) → 한 줄 지운 예제 (Renkl & Atkinson 2003)
   → 두 풀이 나란히 비교 (Rittle-Johnson & Star 2007) → 틀린 풀이에서 틀린 줄 찾기 (Booth 외 2013) → 확인 문제 (SRS 과목 'mk', 하루 한 번만 점수).
   글 속 수식은 $...$ (KaTeX, js/vendor/katex). 내용은 js/ma/mb_*.js 의 MBOOK.units.
   저장: localStorage 'mbook_v1' = { at: 마지막으로 연 Theme, c: 목차에서 고른 과목 } */
(function () {
  var $ = function (s, el) { return (el || document).querySelector(s); }, main = $('#main');
  var U = (window.MBOOK || { units: [] }).units, UI = {}; U.forEach(function (u, i) { UI[u.id] = i; });
  var KEY = 'mbook_v1', ST = { at: '', c: 0 };
  try { var j = JSON.parse(localStorage.getItem(KEY)); if (j) for (var k in j) ST[k] = j[k]; } catch (e) { }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { } }
  var today = SRS.today, SUB = 'mk', NUM = ['①', '②', '③', '④', '⑤', '⑥'];
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var shuffle = function (a) { var b = a.slice(); for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = b[i]; b[i] = b[j]; b[j] = t; } return b; };
  function tex(s, d) { try { return katex.renderToString(s, { displayMode: !!d, throwOnError: false }); } catch (e) { return esc(s); } }
  /* 글: $수식$, $$가운데 수식$$, **굵게** */
  function md(t) { var mx = [], s = esc(String(t).replace(/\$\$[\s\S]+?\$\$|\$[^$]+\$/g, function (x) { mx.push(x); return '\u0001' + (mx.length - 1) + '\u0002'; }));
    return s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\u0001(\d+)\u0002/g, function (_, i) { var x = mx[+i];
      return x.charAt(1) === '$' ? tex(x.slice(2, -2), true) : tex(x.slice(1, -1)); }); }

  /* ── 강의 목록 (js/ma/gate.js 가 시발점 강의 제목을 갖고 있다) → 과목별 Theme ── */
  var L = window.MGATE && MGATE.list ? MGATE.list() : { C: [['대수', 0], ['미적분Ⅰ', 0], ['확률과 통계', 0]], OFF: [0, 0, 0], T: [[], [], []] };
  var CN = L.C.map(function (c) { return c[0]; });
  var CH = [[[1, 'Ⅰ. 지수함수와 로그함수'], [12, 'Ⅱ. 삼각함수'], [23, 'Ⅲ. 수열']],
    [[1, 'Ⅰ. 함수의 극한과 연속'], [12, 'Ⅱ. 미분'], [35, 'Ⅲ. 적분']],
    [[0, 'Ⅰ. 경우의 수'], [8, 'Ⅱ. 확률'], [15, 'Ⅲ. 통계']]];
  function themes(c) { var out = [], by = {};
    (L.T[c] || []).forEach(function (t, i) { var m = /^Theme (\d+)\. (.+?)(?: [①-⑨])?$/.exec(t); if (!m) return; var n = +m[1];
      if (!by[n]) out.push(by[n] = { c: c, n: n, t: m[2], a: i + 1, b: i + 1 }); else by[n].b = i + 1; });
    return out; }
  var TH = CN.map(function (_, c) { return themes(c); });
  function thOf(u) { return (TH[u.c] || []).filter(function (t) { return t.n === u.th; })[0]; }
  function lecTxt(t) { return t ? (t.a === t.b ? t.a : t.a + '~' + t.b) + '강' : ''; }
  function heard(t) { var n = window.MGATE ? MGATE.done() : null; return n !== null && t && L.OFF[t.c] + t.b <= n; }
  function uTag(u) { return CN[u.c] + ' Theme ' + u.th; }

  /* ── 빨간 펜 ── */
  function pen(el, ok) { var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'mark-svg mk'); s.setAttribute('viewBox', '0 0 40 40');
    s.innerHTML = ok ? '<ellipse class="draw" pathLength="1" cx="20" cy="20" rx="17" ry="15" style="--len:1" transform="rotate(-8 20 20)"/>' : '<path class="draw" pathLength="1" d="M8 34 L32 6" style="--len:1"/>';
    el.appendChild(s); }
  function grade(id, r) { if (!id) return; var c = SRS.card(id); if (c && c.last === today()) return; SRS.grade(id, r, SUB); }

  /* 고르기. opt.quick: 고르자마자 채점(점수 없음). opt.idk: '모르겠어' 단추. opt.cid: SRS 카드 (확실해 / 애매해 고르게) */
  function mc(el, it, opt) { opt = opt || {};
    var order = shuffle(it.o.map(function (_, i) { return i; })), sel = -1, a = it.a || 0;
    el.innerHTML = (it.q ? '<p class="qq">' + md(it.q) + '</p>' : '') +
      '<div class="opts">' + order.map(function (oi, k) { return '<button class="opt" data-o="' + oi + '"><span class="n">' + NUM[k] + '</span><span class="ot">' + md(it.o[oi]) + '</span></button>'; }).join('') + '</div>' +
      (opt.quick ? (opt.idk ? '<div class="row" data-cf><button class="btn quiet" data-idk>모르겠어, 설명 보기</button></div>' : '')
        : '<div class="row" data-cf><button class="btn primary" data-c="1" disabled>확실해, 채점</button><button class="btn" data-c="0" disabled>애매해, 채점</button></div>') + '<div data-res></div>';
    var opts = el.querySelectorAll('.opt');
    function check(sure, idk) { var ok = sel === a; opts.forEach(function (b) { b.disabled = true; var oi = +b.dataset.o;
        if (oi === sel) pen(b, ok); else if (oi === a) { if (!idk) pen(b, true); b.classList.add('sel'); } else b.classList.add('dim'); });
      var cf = $('[data-cf]', el); if (cf) cf.remove();
      $('[data-res]', el).innerHTML = (idk ? '<p class="verdict">정답 ' + NUM[order.indexOf(a)] + '</p>' : '<p class="verdict' + (ok ? '' : ' no') + '">' + (ok ? '맞음' : '틀림 — 정답 ' + NUM[order.indexOf(a)]) + '</p>') +
        (it.why ? '<p class="why">' + md(it.why) + '</p>' : '');
      if (opt.cid) grade(opt.cid, !ok ? 'again' : sure ? 'good' : 'hard');
      if (opt.after) opt.after(ok); }
    opts.forEach(function (b) { b.onclick = function () { sel = +b.dataset.o; opts.forEach(function (x) { x.classList.toggle('sel', x === b); });
      if (opt.quick) return check(true); el.querySelectorAll('[data-c]').forEach(function (c) { c.disabled = false; }); }; });
    el.querySelectorAll('[data-c]').forEach(function (c) { c.onclick = function () { if (sel >= 0) check(c.dataset.c === '1'); }; });
    var idk = $('[data-idk]', el); if (idk) idk.onclick = function () { sel = -1; check(false, true); };
  }

  /* ── 움직이는 그림 두 개: 원리가 조작으로 보이는 곳에만 ── */
  var SVGN = 'http://www.w3.org/2000/svg';
  function plot(fx, X0, X1, Y0, Y1, W, H) { var sx = function (x) { return (x - X0) / (X1 - X0) * W; }, sy = function (y) { return H - (y - Y0) / (Y1 - Y0) * H; }, d = '', on = false;
    for (var x = X0; x <= X1 + 1e-9; x += (X1 - X0) / 300) { var y = fx(x), ok = y >= Y0 - 2 && y <= Y1 + 2;
      if (ok) { d += (on ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(Math.max(Y0 - 2, Math.min(Y1 + 2, y))).toFixed(1); } on = ok; }
    return { d: d, sx: sx, sy: sy }; }
  function nf(v) { return (Math.round(v * 100) / 100).toString(); }
  var FIG = {
    /* y = x^n 과 y = a: n이 홀수냐 짝수냐에 따라 만나는 점(실수인 n제곱근)의 개수 */
    root: function (el) { var n = 3, a = 2, W = 300, H = 240, X0 = -2.5, X1 = 2.5, Y0 = -5, Y1 = 5;
      el.innerHTML = '<div class="row fig-ctl"><button class="btn small" data-n="3">n이 홀수 (n = 3)</button><button class="btn small" data-n="4">n이 짝수 (n = 4)</button></div>' +
        '<figure class="pic mfig"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="y = x의 n제곱 그래프와 직선 y = a"></svg></figure>' +
        '<label class="slide"><span data-al></span><input type="range" min="-4" max="4" step="0.5" value="2"></label><p class="fig-out" data-out></p>';
      var svg = $('svg', el), inp = $('input', el);
      function draw() { var P = plot(function (x) { return Math.pow(x, n); }, X0, X1, Y0, Y1, W, H), sx = P.sx, sy = P.sy, s = '';
        s += '<line class="th" x1="0" y1="' + sy(0) + '" x2="' + W + '" y2="' + sy(0) + '"/><line class="th" x1="' + sx(0) + '" y1="0" x2="' + sx(0) + '" y2="' + H + '"/>';
        s += '<text class="tx" x="' + (W - 12) + '" y="' + (sy(0) - 6) + '">x</text><text class="tx" x="' + (sx(0) + 6) + '" y="14">y</text>';
        s += '<path class="ln" d="' + P.d + '"/><line class="ds" x1="0" y1="' + sy(a) + '" x2="' + W + '" y2="' + sy(a) + '"/>';
        s += '<text class="tx" x="6" y="' + (sy(a) + (a > 3 ? 16 : -6)) + '">y = ' + nf(a) + '</text>';
        var xs = a === 0 ? [0] : n % 2 ? [Math.sign(a) * Math.pow(Math.abs(a), 1 / n)] : a > 0 ? [-Math.pow(a, 1 / n), Math.pow(a, 1 / n)] : [];
        xs.forEach(function (x) { s += '<line class="th" x1="' + sx(x) + '" y1="' + sy(a) + '" x2="' + sx(x) + '" y2="' + sy(0) + '" stroke-dasharray="3 4"/><circle class="fi" cx="' + sx(x) + '" cy="' + sy(a) + '" r="5"/>'; });
        svg.innerHTML = s;
        $('[data-al]', el).innerHTML = md('$a = ' + nf(a) + '$');
        el.querySelectorAll('[data-n]').forEach(function (b) { b.classList.toggle('primary', +b.dataset.n === n); });
        var A = nf(a), out;
        if (a === 0) out = '실근 1개: $x = 0$';
        else if (n % 2) out = '실근 1개: $x = \\sqrt[3]{' + A + '} \\approx ' + nf(xs[0]) + '$. 홀수 제곱은 부호를 그대로 두니까 $a$가 음수여도 하나 있다.';
        else if (a > 0) out = '실근 2개: $x = \\pm\\sqrt[4]{' + A + '} \\approx \\pm ' + nf(xs[1]) + '$. 짝수 제곱은 부호를 지우니까 양수와 음수 하나씩.';
        else out = '실근 0개: $x^4$는 0 이상이라 직선 $y = ' + A + '$와 만나지 않는다.';
        $('[data-out]', el).innerHTML = md(out); }
      el.querySelectorAll('[data-n]').forEach(function (b) { b.onclick = function () { n = +b.dataset.n; draw(); }; });
      inp.oninput = function () { a = +inp.value; draw(); }; draw(); },
    /* y = 2^x 와 y = N: 만나는 점의 x좌표가 log₂N. N ≤ 0 이면 만나지 않는다 */
    log: function (el) { var V = [-1, 0, 0.25, 0.5, 1, 2, 3, 4, 5, 6, 8], vi = 7, W = 300, H = 240, X0 = -3, X1 = 3.5, Y0 = -2, Y1 = 10;
      el.innerHTML = '<figure class="pic mfig"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="y = 2의 x제곱 그래프와 직선 y = N"></svg></figure>' +
        '<label class="slide"><span data-al></span><input type="range" min="0" max="' + (V.length - 1) + '" step="1" value="' + vi + '"></label><p class="fig-out" data-out></p>';
      var svg = $('svg', el), inp = $('input', el), EX = { 0.25: '-2', 0.5: '-1', 1: '0', 2: '1', 4: '2', 8: '3' };
      function draw() { var N = V[vi], P = plot(function (x) { return Math.pow(2, x); }, X0, X1, Y0, Y1, W, H), sx = P.sx, sy = P.sy, s = '';
        s += '<line class="th" x1="0" y1="' + sy(0) + '" x2="' + W + '" y2="' + sy(0) + '"/><line class="th" x1="' + sx(0) + '" y1="0" x2="' + sx(0) + '" y2="' + H + '"/>';
        s += '<text class="tx" x="' + (W - 12) + '" y="' + (sy(0) - 6) + '">x</text><text class="tx" x="' + (sx(0) + 6) + '" y="14">y</text>';
        s += '<path class="ln" d="' + P.d + '"/><line class="ds" x1="0" y1="' + sy(N) + '" x2="' + W + '" y2="' + sy(N) + '"/>';
        s += '<text class="tx" x="6" y="' + (sy(N) + (N > 7 ? 16 : -6)) + '">y = ' + N + '</text>';
        if (N > 0) { var x = Math.log(N) / Math.LN2; s += '<line class="th" x1="' + sx(x) + '" y1="' + sy(N) + '" x2="' + sx(x) + '" y2="' + sy(0) + '" stroke-dasharray="3 4"/><circle class="fi" cx="' + sx(x) + '" cy="' + sy(N) + '" r="5"/><circle class="fi" cx="' + sx(x) + '" cy="' + sy(0) + '" r="3.5"/>'; }
        svg.innerHTML = s; $('[data-al]', el).innerHTML = md('$N = ' + N + '$');
        var out = N <= 0 ? '$2^x$는 언제나 양수라 $y = ' + N + '$와 만나지 않는다. 그래서 $\\log_2 (' + N + ')$은 없다. 진수는 양수여야 한다.'
          : EX[N] !== undefined ? '$2^{' + EX[N] + '} = ' + N + '$이니까 $\\log_2 ' + N + ' = ' + EX[N] + '$'
          : '$2^x = ' + N + '$인 $x$는 깔끔한 수가 아니지만 하나 있다. 그 수가 $\\log_2 ' + N + ' \\approx ' + nf(Math.log(N) / Math.LN2) + '$';
        $('[data-out]', el).innerHTML = md(out); }
      inp.oninput = function () { vi = +inp.value; draw(); }; draw(); }
  };

  /* ── 블록 그리기: 블록마다 div 하나를 만들고 바로 묶는다 ── */
  function lines(s) { return s.map(function (x) { return '<div class="ml">' + md(x) + '</div>'; }).join(''); }
  function steps(s) { return '<ol class="steps">' + s.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ol>'; }
  function draw(b, el, ctx) {
    if (b.sec) { el.outerHTML = '<h3 class="sec">' + md(b.sec) + '</h3>'; return; }
    if (b.h) { el.outerHTML = '<h3 class="bh">' + md(b.h) + '</h3>'; return; }
    if (b.p) { el.outerHTML = '<p class="bp">' + md(b.p) + '</p>'; return; }
    if (b.li) { el.outerHTML = '<ul class="bl">' + b.li.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ul>'; return; }
    if (b.m) { el.className = 'mm'; el.innerHTML = lines(b.m); return; }
    if (b.ml) { el.outerHTML = '<ol class="mlist">' + b.ml.map(function (x, i) { return '<li><span class="n">' + NUM[i] + '</span><span class="ml">' + tex('\\displaystyle ' + x) + '</span></li>'; }).join('') + '</ol>'; return; }
    if (b.tb) { el.outerHTML = '<div class="tbw"><table class="sheet tb"><thead><tr>' + b.tb.h.map(function (x) { return '<th>' + md(x) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      b.tb.r.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + md(x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; return; }
    if (b.box) { el.className = 'mbox'; el.innerHTML = '<p class="mbox-t">' + md(b.box.t) + '</p>'; b.box.b.forEach(function (x) { var d = document.createElement('div'); el.appendChild(d); draw(x, d, ctx); }); return; }
    if (b.fig) { el.className = 'fig'; (FIG[b.fig.k] || function () { })(el); if (b.fig.cap) el.insertAdjacentHTML('afterbegin', '<p class="help fig-cap">' + md(b.fig.cap) + '</p>'); return; }
    if (b.pre) { el.className = 'blk pre'; el.innerHTML = '<p class="blk-t">먼저 해 보기</p><p class="help">설명을 보기 전에 풀어 봐. 틀려도 돼.</p><div></div>'; mc(el.lastChild, b.pre, { quick: true, idk: true }); return; }
    if (b.qk) { el.className = 'blk'; el.innerHTML = '<p class="blk-t">잠깐 확인</p><div></div>'; mc(el.lastChild, b.qk, { quick: true }); return; }
    if (b.ex) return worked(b.ex, el);
    if (b.fade) return faded(b.fade, el);
    if (b.cmp) return compare(b.cmp, el);
    if (b.err) return wrongLine(b.err, el);
    if (b.chk) { var k = ctx.k++; el.className = 'item'; el.innerHTML = '<p class="ino">' + (k + 1) + '.</p><div class="ibody"></div>';
      mc(el.lastChild, b.chk, { cid: 'mk:' + ctx.u.id + ':' + k }); return; }
  }
  /* 풀이 예제: 한 줄씩. 물음이 달린 줄은 "여기서 쓴 것은?"을 골라야 다음 줄이 나온다 */
  function worked(x, el) { el.className = 'blk wk'; el.innerHTML = '<p class="blk-t">풀이 예제</p><p class="wq">' + md(x.q) + '</p><ol class="steps"></ol>';
    var ol = $('ol', el), i = 0;
    (function more() { while (i < x.s.length) { var s = x.s[i++], li = document.createElement('li'); li.innerHTML = '<div class="ml">' + md(s.m || s) + '</div>'; ol.appendChild(li);
        if (s.ask) { var q = document.createElement('div'); q.className = 'ask'; li.appendChild(q);
          mc(q, { q: s.ask.q || '이 줄에서 쓴 것은?', o: s.ask.o, a: s.ask.a, why: s.ask.why }, { quick: true, after: function () { more(); } }); return; } }
      if (x.end) el.insertAdjacentHTML('beforeend', '<p class="why wend">' + md(x.end) + '</p>'); })(); }
  /* 한 줄 지운 예제: 빈 줄에 들어갈 것을 고른다 */
  function faded(x, el) { el.className = 'blk wk'; el.innerHTML = '<p class="blk-t">빈 줄 채우기</p><p class="wq">' + md(x.q) + '</p>' +
      '<ol class="steps">' + x.s.map(function (s, i) { return '<li' + (i === x.b ? ' data-gap' : '') + '>' + (i === x.b ? '<span class="gap">?</span>' : '<div class="ml">' + md(s) + '</div>') + '</li>'; }).join('') + '</ol><div class="ask"></div>';
    mc($('.ask', el), { q: '빈 줄에 들어갈 것은?', o: x.o, a: x.a, why: x.why }, { quick: true, after: function () { $('[data-gap]', el).innerHTML = '<div class="ml">' + md(x.s[x.b]) + '</div>'; } }); }
  /* 두 풀이 나란히: 무엇이 같고 무엇이 다른지 묻는다 */
  function compare(x, el) { el.className = 'blk cmp'; el.innerHTML = '<p class="blk-t">두 풀이 비교</p><p class="wq">' + md(x.q) + '</p><div class="two">' +
      [x.a, x.b].map(function (w) { return '<div class="way"><p class="way-t">' + md(w.t) + '</p>' + steps(w.s) + '</div>'; }).join('') + '</div><div class="ask"></div>';
    mc($('.ask', el), x.ask, { quick: true }); }
  /* 틀린 풀이: 처음 틀린 줄을 누른다 */
  function wrongLine(x, el) { el.className = 'blk err'; el.innerHTML = '<p class="blk-t">틀린 곳 찾기</p><p class="wq">' + md(x.q) + '</p>' +
      '<div class="elines">' + x.s.map(function (s, i) { return '<button class="eline" data-i="' + i + '"><span class="n">' + NUM[i] + '</span><span class="ml">' + md(s) + '</span></button>'; }).join('') + '</div><div data-res></div>';
    var bs = el.querySelectorAll('.eline'), done = false;
    bs.forEach(function (b) { b.onclick = function () { if (done) return; done = true; var i = +b.dataset.i, ok = i === x.bad;
      bs.forEach(function (o) { o.disabled = true; if (+o.dataset.i === x.bad) o.classList.add('sel'); });
      pen(b, ok); if (!ok) pen(bs[x.bad], true);
      $('[data-res]', el).innerHTML = '<p class="verdict' + (ok ? '' : ' no') + '">' + (ok ? '맞음' : '틀림 — 처음 틀린 줄은 ' + NUM[x.bad]) + '</p><p class="why">' + md(x.why) + '</p>'; }; }); }

  /* ── Theme 화면 ── */
  function chkIds(u) { var n = 0; u.body.forEach(function (b) { if (b.chk) n++; }); var out = []; for (var i = 0; i < n; i++) out.push('mk:' + u.id + ':' + i); return out; }
  function stateOf(ids) { var seen = 0, dueN = 0, t = today(); ids.forEach(function (id) { var c = SRS.card(id); if (c) { seen++; if (c.due <= t) dueN++; } });
    if (!seen) return '안 함'; if (dueN) return '복습 ' + dueN; return seen < ids.length ? seen + ' / ' + ids.length + ' 풂' : '다 풂'; }
  function unit(id) { var u = U[UI[id]]; if (!u) return home(); ST.at = id; ST.c = u.c; save();
    var t = thOf(u), nx = U[UI[id] + 1];
    main.innerHTML = '<p class="help">' + esc(CN[u.c]) + ' ' + esc(chName(u.c, u.th)) + ' — 시발점 ' + esc(CN[u.c]) + ' ' + lecTxt(t) + '</p>' +
      '<h2 class="u-title">Theme ' + u.th + '. ' + esc(u.t) + '</h2>' + (u.st ? '<p class="u-sub">' + md(u.st) + '</p>' : '') + '<div data-body></div>' +
      '<hr class="rule thick"><div class="row">' + (u.go ? '<a class="btn" href="math.html' + u.go[0] + '">이 Theme 기출 풀기: ' + esc(u.go[1]) + '</a>' : '') +
      (nx ? '<a class="btn primary" href="#u/' + nx.id + '">다음: Theme ' + nx.th + '. ' + esc(nx.t) + '</a>' : '') + '<a class="btn" href="#">목차로</a></div>';
    var root = $('[data-body]'), ctx = { u: u, k: 0 };
    root.insertAdjacentHTML('beforeend', '<h3 class="sec">1. 개념</h3>');
    u.body.forEach(function (b) { var d = document.createElement('div'); root.appendChild(d); draw(b, d, ctx); });
    window.scrollTo(0, 0); }
  function chName(c, n) { var r = ''; (CH[c] || []).forEach(function (x) { if (n >= x[0]) r = x[1]; }); return r; }

  /* ── 복습: 'mk' 카드를 Theme 섞어서. Theme 이름은 채점 뒤에 ── */
  function resolve(id) { var p = id.split(':'), u = U[UI[p[1]]]; if (!u) return null; var n = +p[2], k = -1, it = null;
    u.body.forEach(function (b) { if (b.chk && ++k === n) it = b.chk; }); return it ? { u: u, it: it } : null; }
  function review() { var ids = shuffle(SRS.due(SUB).filter(resolve));
    if (!ids.length) return home('복습할 문제가 없어. 새 Theme으로 가자.');
    var i = 0, ok = 0, wrong = [];
    (function one() { if (i >= ids.length) return done();
      var id = ids[i], R = resolve(id), name = uTag(R.u) + '. ' + R.u.t;
      main.innerHTML = '<div class="sess-top"><span class="count">복습 ' + (i + 1) + ' / ' + ids.length + '</span><a class="btn small quiet" href="#">그만하기</a></div><div class="progress"><i style="width:' + (i / ids.length * 100) + '%"></i></div><div data-it></div><div data-nx></div>';
      window.scrollTo(0, 0);
      mc($('[data-it]'), R.it, { cid: id, after: function (r) { if (r) ok++; else wrong.push(name);
        $('[data-nx]').innerHTML = '<p class="help" style="margin-top:12px">' + esc(name) + ' — <a href="#u/' + R.u.id + '">개념 다시 보기</a></p><div class="row" style="margin-top:12px"><button class="btn primary" data-next>' + (i + 1 < ids.length ? '다음 문제' : '끝내기') + '</button></div>';
        $('[data-next]').onclick = function () { i++; one(); }; } }); })();
    function done() { main.innerHTML = '<h2 style="margin-bottom:16px">복습 끝</h2><table class="sheet"><tbody><tr><td>푼 문제</td><td class="num"><b>' + ids.length + '</b>개</td></tr><tr><td>맞힌 문제</td><td class="num"><b>' + ok + '</b>개</td></tr>' +
      '<tr><td>내일 복습</td><td class="num"><b>' + (SRS.forecast(SUB, 2)[1] || 0) + '</b>개</td></tr></tbody></table>' +
      (wrong.length ? '<h3 style="margin:24px 0 8px">틀린 곳</h3><ul class="bl">' + wrong.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul>' : '') +
      '<div class="row" style="margin-top:24px"><a class="btn primary" href="#">목차로</a><a class="btn" href="index.html">첫 화면으로</a></div>'; window.scrollTo(0, 0); }
  }

  /* ── 목차: 과목 하나씩, 단원 → Theme. 아직 안 쓴 Theme도 숨기지 않는다 ── */
  function home(msg, c) { if (c !== undefined) { ST.c = c; save(); } c = ST.c || 0;
    var by = {}; U.forEach(function (u) { by[u.c + ':' + u.th] = u; });
    var due = SRS.due(SUB).filter(resolve).length, at = U[UI[ST.at]] || U[0], n = window.MGATE ? MGATE.done() : null;
    var lead = due ? '<p class="lead-what">복습할 문제 <b>' + due + '</b>개</p><a class="btn primary" href="#review">복습 ' + due + '개 시작</a>'
      : at ? '<p class="lead-what">' + (ST.at ? '이어서: ' : '처음부터: ') + esc(uTag(at)) + '. ' + esc(at.t) + '</p><a class="btn primary" href="#u/' + at.id + '">' + (ST.at ? '이어서 공부하기' : '시작하기') + '</a>' : '';
    var html = (msg ? '<p class="verdict" style="margin-bottom:16px">' + esc(msg) + '</p>' : '') + '<section class="lead row">' + lead + '</section>' +
      '<div class="row" style="margin:16px 0">' + CN.map(function (nm, i) { return '<a class="btn small' + (i === c ? ' primary' : '') + '" href="#c/' + i + '">' + esc(nm) + '</a>'; }).join('') + '</div>';
    if (n) { var w = MGATE.where(n); if (w) html += '<p class="help" style="margin-bottom:8px">시발점 ' + esc(w.c) + ' ' + w.k + '강까지 들었어. 들은 Theme은 \'들음\'으로 표시했어. 강의를 듣고 그 Theme을 여기서 바로 확인하면 돼.</p>'; }
    html += '<table class="sheet toc"><thead><tr><th class="num">Theme</th><th>제목</th><th class="num">시발점</th><th class="num">상태</th></tr></thead><tbody>';
    var lastG = '';
    TH[c].forEach(function (t) { var g = chName(c, t.n), u = by[c + ':' + t.n];
      if (g !== lastG) { html += '<tr class="grp"><th colspan="4">' + esc(g) + '</th></tr>'; lastG = g; }
      html += '<tr class="' + (u ? 'go' : 'soon') + '"' + (u ? ' data-h="u/' + u.id + '"' : '') + '><td class="num">' + t.n + '</td><td>' + (u ? '<a href="#u/' + u.id + '">' + esc(t.t) + '</a>' : esc(t.t)) + '</td>' +
        '<td class="num">' + lecTxt(t) + (heard(t) ? '<span class="toc-sub">들음</span>' : '') + '</td><td class="num state">' + (u ? stateOf(chkIds(u)) : '준비 중') + '</td></tr>'; });
    html += '</tbody></table>';
    html += '<hr class="rule"><h3 style="margin-bottom:8px">이 개념서로 공부하는 방법</h3><ul class="bl help-list">' +
      '<li><b>먼저 해 보기</b>는 설명 전에 풀어 보는 문제야. 틀려도 괜찮아. 설명을 듣기 전에 먼저 머리를 써 본 학생이 개념을 더 깊이 이해했어 (Sinha & Kapur 2021, 메타분석).</li>' +
      '<li><b>풀이 예제</b>는 한 줄씩 나오고, 줄마다 "여기서 쓴 것은?"을 골라야 다음 줄이 나와. 풀이를 읽기만 하지 않고 각 줄의 이유를 대 본 학생이 처음 보는 문제를 더 잘 풀었어 (Aleven & Koedinger 2002, Bisra 외 2018).</li>' +
      '<li><b>빈 줄 채우기</b>는 예제에서 한 줄을 지운 것. 다 보여 주는 예제에서 혼자 푸는 문제로 조금씩 넘어가는 게 바로 넘어가는 것보다 나아 (Renkl & Atkinson 2003).</li>' +
      '<li><b>두 풀이 비교</b>는 같은 문제의 두 풀이를 나란히 놓은 것. 나란히 비교한 학생이 따로 본 학생보다 풀이를 더 유연하게 골랐어 (Rittle-Johnson & Star 2007).</li>' +
      '<li><b>틀린 곳 찾기</b>는 자주 하는 실수를 넣은 풀이. 틀린 예제를 같이 본 학생이 개념 이해 점수가 더 높았어 (Booth 외 2013).</li>' +
      '<li>그림은 움직여서 원리가 보일 때만 넣었어 (Ainsworth 2006). <b>확인 문제</b>는 확실해 / 애매해를 고르고, 기억이 약해질 때쯤 Theme을 섞어서 다시 나와. 근거는 docs/LEARNING.md.</li></ul>';
    main.innerHTML = html; window.scrollTo(0, 0);
    main.querySelectorAll('tr.go').forEach(function (tr) { tr.onclick = function (e) { if (!e.target.closest('a')) location.hash = tr.dataset.h; }; });
  }

  function route() { var h = (location.hash || '').slice(1), p = h.split('/');
    if (p[0] === 'u' && p[1]) unit(p[1]); else if (h === 'review') review(); else if (p[0] === 'c' && CN[+p[1]]) home('', +p[1]); else home(); }
  addEventListener('hashchange', route);
  route();
})();
