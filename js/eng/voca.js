/* 영어: 기출 단어 + 구문. docs/LEARNING.md
   - 새 단어: 기출 문장에서 뜻 먼저 추측(6번, 점수 없음) → 뜻과 예문 → 꺼내 보기 2번(1번)
   - 복습: js/srs.js 일정(2·3번), 카드 종류와 단어를 섞어서(4번). 틀리면 몇 장 뒤에 다시(연속 재학습)
   - 채점은 빨간 펜 ○ / ／ (docs/DESIGN.md 3장). 점수 장식, 효과음, 캐릭터 없음(8번) */
(function () {
  var $ = function (s, el) { return (el || document).querySelector(s); }, main = $('#main');
  var G = window.GICHUL, W = G.words, IDX = {}; W.forEach(function (w, i) { IDX[w.w] = i; });
  var GM = window.GUMUN || [];
  var KEY = 'voca_v2', SV = { newPerDay: 20, say: false, newDay: -1, newToday: 0, gmNext: 0 };
  try { var j = JSON.parse(localStorage.getItem(KEY)); if (j) for (var k in j) SV[k] = j[k]; } catch (e) { }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(SV)); } catch (e) { } }
  var wid = function (w) { return 'en:w:' + w.w; }, gid = function (i) { return 'en:g:' + i; };
  /* 내 단어장: 예문에서 모른다고 체크한 단어. { 원형: { t: 시각, s: 체크한 문장, src: 출처, f: [본 형태], m: 직접 적은 뜻 } } */
  if (!SV.mine) SV.mine = {};
  var LEX = window.LEX || {}, LEXN = window.LEXN || {}, EASY = window.EASY || {};
  function lemmaOf(surface) { var t = surface.toLowerCase().replace(/[’']s$/, ''); if (LEX[t]) return LEX[t]; if (LEXN[t] != null || IDX[t] != null) return t;
    var c = [], m;
    if (/ies$/.test(t)) c.push(t.slice(0, -3) + 'y'); if (/ied$/.test(t)) c.push(t.slice(0, -3) + 'y');
    if (/es$/.test(t)) c.push(t.slice(0, -2)); if (/s$/.test(t)) c.push(t.slice(0, -1));
    if (/ed$/.test(t)) { c.push(t.slice(0, -2), t.slice(0, -1)); if ((m = t.match(/(.)\1ed$/))) c.push(t.slice(0, -3)); }
    if (/ing$/.test(t)) { c.push(t.slice(0, -3), t.slice(0, -3) + 'e'); if ((m = t.match(/(.)\1ing$/))) c.push(t.slice(0, -4)); }
    for (var i = 0; i < c.length; i++) if (LEXN[c[i]] != null || IDX[c[i]] != null) return c[i]; return t; }
  function meaningOf(l) { return IDX[l] != null ? W[IDX[l]].m : SV.mine[l] && SV.mine[l].m || EASY[l] || ''; }
  /* 공부 카드로 쓸 단어 객체: 기출 단어 목록에 있으면 그것, 아니면 내가 뜻을 적은 단어 */
  function wordObj(l) { if (IDX[l] != null) return W[IDX[l]]; var x = SV.mine[l], mm = x && (x.m || EASY[l]); if (!mm) return null;
    return { w: l, p: '', m: mm, n: LEXN[l] || 0, f: [l].concat(x.f || []), ex: x.s ? [[x.src || '내가 체크한 문장', x.s]] : [], mine: true }; }

  /* 예전 기록(voca_v1, 상자 방식) 옮기기 — 한 번만 */
  (function migrate() { if (SV.migrated) return; try { var o = JSON.parse(localStorage.getItem('voca_v1')); if (o && o.S) {
    for (var w in o.S) { var s = o.S[w]; SRS.importBox('en:w:' + w, 'en', s.b, s.due, s.ok, s.no); }
    if (o.gm) for (var g in o.gm) SRS.importBox('en:g:' + g, 'en', 2, SRS.today() + 2, 1, 0);
    if (o.newPerDay) SV.newPerDay = o.newPerDay; SV.say = !!o.say; SRS.save(); } } catch (e) { } SV.migrated = 1; save(); })();

  var shuffle = function (a) { var b = a.slice(); for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = b[i]; b[i] = b[j]; b[j] = t; } return b; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var first = function (w) { return w.m.split(/[,(]/)[0].trim(); };
  var NUM = ['①', '②', '③', '④', '⑤'];
  function speak(t) { try { var u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = 0.9; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { } }
  function today() { return SRS.today(); }
  function newLeft() { if (SV.newDay !== today()) { SV.newDay = today(); SV.newToday = 0; save(); } return Math.max(0, SV.newPerDay - SV.newToday); }
  function mineList() { return Object.keys(SV.mine).sort(function (a, b) { return SV.mine[a].t - SV.mine[b].t; }); }
  function fresh() { var out = [], seen = {};
    mineList().forEach(function (l) { var o = wordObj(l); if (o && !SRS.card('en:w:' + l)) { out.push(o); seen[l] = 1; } });
    W.forEach(function (w) { if (!seen[w.w] && !SRS.card(wid(w))) out.push(w); }); return out; }
  function dueIds() { return SRS.due('en'); }

  /* 빨간 펜: ○ 맞음, ／ 틀림 */
  function pen(el, ok) { var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'mark-svg mk'); s.setAttribute('viewBox', '0 0 40 40');
    s.innerHTML = ok ? '<ellipse class="draw" pathLength="1" cx="20" cy="20" rx="17" ry="15" style="--len:1" transform="rotate(-8 20 20)"/>' : '<path class="draw" pathLength="1" d="M8 34 L32 6" style="--len:1"/>';
    el.appendChild(s); }

  /* 문장 속 단어: 공부할 그 단어는 형광펜, 내가 모른다고 누른 단어는 남색 밑줄 + 밑에 작은 뜻.
     밑줄과 뜻은 '그 문장에서 누른 것만' 보인다. 같은 단어라도 다른 문장에서는 안 누르면 안 나온다.
     SV.chk = { 문장키: { 원형: 1 } } */
  if (!SV.chk) SV.chk = {};
  function skey(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>>0).toString(36); }
  (function migrateChk() { if (SV.chkMig) return; for (var l in SV.mine) { var x = SV.mine[l]; if (x.s) { var k = skey(x.s); (SV.chk[k] = SV.chk[k] || {})[l] = 1; } } SV.chkMig = 1; save(); })();
  function gloss(l) { var m = meaningOf(l); return m ? m.split(/[,(]/)[0].trim() : ''; }
  function wdHTML(t, l, on) { var g = on ? gloss(l) : ''; return on ? (g ? '<ruby class="wd chk" data-l="' + esc(l) + '" data-t="' + esc(t) + '"><span class="b">' + esc(t) + '</span><rt>' + esc(g) + '</rt></ruby>'
      : '<span class="wd chk" data-l="' + esc(l) + '" data-t="' + esc(t) + '"><span class="b">' + esc(t) + '</span></span>')
    : '<span class="wd" data-l="' + esc(l) + '" data-t="' + esc(t) + '">' + esc(t) + '</span>'; }
  function taps(text, key) { var on = SV.chk[key] || {}; return text.replace(/[A-Za-z]+(?:[’'-][A-Za-z]+)*|[^A-Za-z]+/g, function (t) {
      if (!/^[A-Za-z]/.test(t)) return esc(t); if (/[’'](t|re|ve|ll|d|m)$/i.test(t)) return esc(t);
      var l = lemmaOf(t); return wdHTML(t, l, !!on[l]); }); }
  function mark(w, sent, blank) { var key = skey(sent), forms = w.f.slice().sort(function (a, b) { return b.length - a.length; }).map(function (f) { return f.replace(/[-]/g, '\\-'); });
    var m = sent.match(new RegExp('\\b(' + forms.join('|') + ')\\b', 'i')); if (!m) return taps(sent, key);
    return taps(sent.slice(0, m.index), key) + (blank ? '<span class="blank">' + m[0][0] + ' _ _ _</span>' : '<mark>' + esc(m[0]) + '</mark>') + taps(sent.slice(m.index + m[0].length), key); }
  function exHTML(w, e, blank) { return '<div class="passage" data-src="' + esc(e[0]) + '" data-s="' + esc(e[1]) + '" data-k="' + skey(e[1]) + '">' + mark(w, e[1], blank) + '<span class="src">' + e[0] + '</span></div>'; }
  function others(w, n, key) { var seen = {}, out = []; seen[key(w)] = 1;
    var pool = shuffle(W.filter(function (x) { return x !== w && x.p === w.p; })).concat(shuffle(W.filter(function (x) { return x !== w && x.p !== w.p; })));
    for (var i = 0; i < pool.length && out.length < n; i++) { var k = key(pool[i]); if (!seen[k]) { seen[k] = 1; out.push(pool[i]); } } return out; }

  /* ── 카드 하나 ── kind: guess(새 단어 추측, 점수 없음) / mean(단어→뜻) / word(뜻→단어) / blank(기출 빈칸) */
  var LABEL = { guess: '새 단어. 문맥으로 추측', mean: '뜻 고르기', word: '단어 고르기', blank: '기출 빈칸' };
  var curAbort = null;
  function card(w, kind, top) { return new Promise(function (res) { curAbort = function () { res(null); };
    var ex = w.ex[Math.floor(Math.random() * Math.min(2, w.ex.length))] || w.ex[0];
    var opts = shuffle([w].concat(others(w, 3, kind === 'mean' || kind === 'guess' ? first : function (x) { return x.w; })));
    var h = top + '<div class="card-meta"><span class="kind">' + LABEL[kind] + '</span><span>' + (w.mine && !w.n ? '내 단어장' : '기출 ' + w.n + '개 지문에 나옴') + '</span></div>';
    if (kind === 'guess') h += exHTML(w, ex) + '<p class="note">처음 보는 단어야. 문장을 읽고 형광펜 친 단어의 뜻을 추측해 봐. 문장 속 다른 모르는 단어는 누르면 밑에 뜻이 나와. 틀려도 점수에 안 들어가.</p>';
    if (kind === 'mean') h += '<div class="word-line"><span class="word-big">' + w.w + '</span><span class="pos">' + w.p + '</span><button class="btn small quiet" data-say>발음 듣기</button></div>' + (ex ? exHTML(w, ex) : '');
    if (kind === 'word') h += '<p class="meaning"><span class="pos">' + w.p + '</span>' + esc(w.m) + '</p>';
    if (kind === 'blank') h += exHTML(w, ex, true) + '<p class="note">빈칸에 들어갈 단어. 뜻: ' + esc(first(w)) + '</p>';
    h += '<div class="opts">' + opts.map(function (x, i) { return '<button class="opt' + (kind === 'word' || kind === 'blank' ? ' en' : '') + '" data-i="' + i + '"><span class="n">' + NUM[i] + '</span><span>' + (kind === 'mean' || kind === 'guess' ? esc(x.m) : x.w) + '</span></button>'; }).join('') + '</div>' +
      (kind === 'guess' ? '' : '<button class="btn quiet" data-idk>모르겠어. 답 보기</button>') + '<div class="after"></div>';
    main.innerHTML = h; window.scrollTo(0, 0); hideBar();
    if (SV.say && kind === 'mean') speak(w.w);
    var sb = $('[data-say]'); if (sb) sb.onclick = function () { speak(w.w); };
    function fin(i) { var ok = i >= 0 && opts[i] === w;
      main.querySelectorAll('.opt').forEach(function (b, k) { b.disabled = true; if (opts[k] === w) pen(b, true); else if (k === i) pen(b, false); else b.classList.add('dim'); });
      var idk = $('[data-idk]'); if (idk) idk.hidden = true;
      $('.after').innerHTML = '<p class="verdict' + (ok ? '' : ' no') + '">' + (kind === 'guess' ? (ok ? '추측 맞음' : '추측 틀림. 괜찮아, 이제 외우면 돼') : ok ? '맞음' : '틀림. 정답 ' + NUM[opts.indexOf(w)]) + '</p>' +
        '<div class="explain"><div class="word-line"><span class="word-big">' + w.w + '</span><span class="pos">' + w.p + '</span><button class="btn small quiet" data-say2>발음 듣기</button></div>' +
        '<p class="meaning">' + esc(w.m) + '</p><div class="examples">' + w.ex.map(function (e) { return exHTML(w, e); }).join('') + '</div></div>' +
        '<div class="row"><button class="btn primary grow" data-next>다음 카드</button></div>';
      $('[data-say2]').onclick = function () { speak(w.w); };
      var nx = $('[data-next]'); nx.focus({ preventScroll: true }); nx.onclick = function () { res(ok); }; }
    $('.opts').onclick = function (e) { var b = e.target.closest('.opt'); if (!b || b.disabled) return; b.classList.add('sel'); fin(+b.dataset.i); };
    var idk = $('[data-idk]'); if (idk) idk.onclick = function () { fin(-1); };
  }); }

  /* ── 구문 한 문장: ① 진짜 동사 ② 끊어 읽기 ③ 덩어리 해석 ④ 정리 ── */
  function gmPrep(g) { var tok = g.s.split(' '), norm = function (t) { return t.replace(/[^\w’']/g, '').toLowerCase(); }, vi = {}, p = 0;
    g.v.forEach(function (v) { for (var k = p; k < tok.length; k++) if (norm(tok[k]) === v.toLowerCase()) { vi[k] = 1; p = k + 1; break; } });
    var cut = {}, n = 0; g.c.slice(0, -1).forEach(function (c) { n += c[0].split(' ').length; cut[n] = 1; }); return { tok: tok, vi: vi, cut: cut, ncut: Object.keys(cut).length }; }
  function gumunOne(i, top) { return new Promise(function (done) { curAbort = function () { done(null); };
    var g = GM[i], P = gmPrep(g), score = { verb: false, cut: 0, ko: 0 };
    var head = function (step) { return top + '<div class="card-meta"><span class="kind">구문 ' + (i + 1) + '. ' + ['진짜 동사 찾기', '끊어 읽기', '덩어리 해석', '정리'][step] + '</span><span>' + g.src + '</span></div>'; };
    /* ① 진짜 동사 */
    main.innerHTML = head(0) + '<p class="q">문장 전체의 진짜 동사(서술어)를 눌러 봐.</p><div class="toks">' + P.tok.map(function (t, k) { return '<button class="tok" data-k="' + k + '">' + esc(t) + '</button>'; }).join(' ') + '</div><div class="after"></div>';
    window.scrollTo(0, 0); var tries = 0;
    $('.toks').onclick = function (e) { var b = e.target.closest('.tok'); if (!b || b.disabled) return; var k = +b.dataset.k, ok = !!P.vi[k];
      if (!ok && ++tries < 2) { pen(b, false); b.disabled = true; return; }
      score.verb = ok && tries === 0;
      main.querySelectorAll('.tok').forEach(function (x) { x.disabled = true; if (P.vi[+x.dataset.k]) { x.classList.add('verb'); if (x === b) pen(x, true); } });
      if (!ok) pen(b, false);
      $('.after').innerHTML = '<p class="verdict' + (ok ? '' : ' no') + '">' + (ok ? '맞음' : '틀림') + '. 진짜 동사: <b>' + Object.keys(P.vi).map(function (k) { return P.tok[k]; }).join(' ') + '</b></p><p class="note">' + esc(g.tip.split('.')[0]) + '.</p><div class="row"><button class="btn primary grow" data-next>끊어 읽기로</button></div>';
      $('[data-next]').onclick = step2; };
    /* ② 끊어 읽기 */
    function step2() { var on = {};
      main.innerHTML = head(1) + '<p class="q">의미 덩어리가 끝나는 곳의 틈을 눌러 / 를 그어 봐. 맞는 곳은 ' + P.ncut + '군데.</p><div class="toks">' +
        P.tok.map(function (t, k) { return '<span' + (P.vi[k] ? ' class="tok verb"' : '') + '>' + esc(t) + '</span>' + (k < P.tok.length - 1 ? '<button class="gap" data-g="' + (k + 1) + '" aria-label="여기서 끊기">/</button>' : ''); }).join('') +
        '</div><div class="after"><div class="row"><button class="btn primary grow" data-chk>끊은 곳 채점</button></div></div>';
      window.scrollTo(0, 0);
      $('.toks').onclick = function (e) { var b = e.target.closest('.gap'); if (!b || b.disabled) return; var g2 = b.dataset.g; on[g2] = !on[g2]; b.classList.toggle('on', !!on[g2]); };
      $('[data-chk]').onclick = function () { var good = 0, extra = 0;
        main.querySelectorAll('.gap').forEach(function (b) { var g2 = b.dataset.g; b.disabled = true; if (P.cut[g2] && on[g2]) { b.className = 'gap ok'; good++; } else if (P.cut[g2]) b.className = 'gap miss'; else if (on[g2]) { b.className = 'gap bad'; extra++; } });
        score.cut = good - extra;
        $('.after').innerHTML = '<p class="verdict' + (good === P.ncut && !extra ? '' : ' no') + '">' + P.ncut + '군데 중 ' + good + '군데 맞음' + (extra ? ', 끊으면 안 되는 곳 ' + extra + '군데' : '') + '</p><p class="help">검정 / 맞음, 빨강 /? 놓친 곳, 빨간 줄 / 끊으면 안 되는 곳</p><div class="row" style="margin-top:12px"><button class="btn primary grow" data-next>덩어리 해석으로</button></div>';
        $('[data-next]').onclick = step3; }; }
    /* ③ 덩어리 해석: 앞에서부터 차례로 */
    function step3() { var k = 0, wrong = 0;
      main.innerHTML = head(2) + '<p class="q">앞에서부터 덩어리마다 뜻을 골라 (직독직해).</p><table class="sheet chunks"><tbody>' + g.c.map(function (c, j) { return '<tr data-r="' + j + '"><td class="en">' + esc(c[0]) + '</td><td class="ko"></td></tr>'; }).join('') + '</tbody></table><div class="opts" style="margin-top:16px"></div><div class="after"></div>';
      window.scrollTo(0, 0); next();
      function next() { main.querySelectorAll('tr[data-r]').forEach(function (tr) { tr.classList.toggle('now', +tr.dataset.r === k); });
        if (k >= g.c.length) { $('.opts').innerHTML = ''; score.ko = g.c.length - wrong; $('.after').innerHTML = '<div class="row"><button class="btn primary grow" data-next>정리 보기</button></div>'; $('[data-next]').onclick = step4; return; }
        var pool = shuffle([k].concat(shuffle(g.c.map(function (_, j) { return j; }).filter(function (j) { return j !== k; })).slice(0, 3))), tr2 = 0;
        $('.opts').innerHTML = pool.map(function (j, n) { return '<button class="opt" data-j="' + j + '"><span class="n">' + NUM[n] + '</span><span>' + esc(g.c[j][1]) + '</span></button>'; }).join('');
        $('.opts').onclick = function (e) { var b = e.target.closest('.opt'); if (!b || b.disabled) return; var ok = +b.dataset.j === k;
          if (!ok && ++tr2 < 2) { b.disabled = true; pen(b, false); return; }
          if (!ok || tr2) wrong++; var td = $('tr[data-r="' + k + '"] .ko'); td.textContent = g.c[k][1]; if (!ok) td.classList.add('no'); k++; next(); }; } }
    /* ④ 정리 */
    function step4() {
      main.innerHTML = head(3) + '<div class="passage" data-src="' + esc(g.src) + '" data-s="' + esc(g.s) + '" data-k="' + skey(g.s) + '">' + g.c.map(function (c) { return taps(c[0], skey(g.s)); }).join(' <span class="slash">/</span> ') + '<span class="src">' + g.src + '</span></div><p class="help" style="margin:-8px 0 12px">모르는 단어를 누르면 밑에 뜻이 나오고 내 단어장에 들어가.</p>' +
        '<div class="explain"><h3>해석</h3><p>' + esc(g.ko) + '</p></div><div class="explain"><h3>' + esc(g.tag) + '</h3><p>' + esc(g.tip) + '</p></div>' +
        '<div class="row" style="margin-top:16px"><button class="btn primary grow" data-next>다음</button></div>';
      window.scrollTo(0, 0);
      var r = score.verb && score.cut >= P.ncut - 1 && score.ko >= g.c.length - 1 ? 'good' : score.ko >= g.c.length - 2 ? 'hard' : 'again';
      SRS.grade(gid(i), r, 'en');
      $('[data-next]').onclick = function () { done(r !== 'again'); }; }
  }); }

  /* ── 공부 한 판: 복습(섞어서) → 새 단어 10개씩 ── */
  async function session(mode) {
    var Q = [], res = {}, tries = {}, wrongs = [];
    if (mode !== 'new') shuffle(dueIds()).forEach(function (id) { var p = id.split(':');
      var o = p[1] === 'w' ? wordObj(p.slice(2).join(':')) : null;
      if (o) Q.push({ w: o, kind: shuffle(o.ex.length ? ['mean', 'mean', 'word', 'blank'] : ['mean', 'word'])[0] });
      else if (p[1] === 'g' && GM[+p[2]]) Q.push({ gm: +p[2] }); });
    if (mode !== 'review') { var nw = fresh().slice(0, newLeft());
      for (var i = 0; i < nw.length; i += 10) { var ch = nw.slice(i, i + 10);
        ch.forEach(function (w) { Q.push({ w: w, kind: 'guess', isNew: true }); });
        shuffle(ch).forEach(function (w) { Q.push({ w: w, kind: 'mean' }); });
        shuffle(ch).forEach(function (w) { Q.push({ w: w, kind: Math.random() < 0.5 || !w.ex.length ? 'word' : 'blank' }); }); } }
    if (!Q.length) return home(mode === 'review' ? '오늘 복습할 카드가 없어.' : '오늘 새 단어는 다 했어. 하루 새 단어 수를 늘리거나 내일 이어서.');
    var total = Q.length, n = 0;
    while (Q.length) { var it = Q.shift();
      var top = '<div class="sess-top"><span class="count">' + (n + 1) + ' / ' + total + '</span><button class="btn small quiet" data-stop>그만하기</button></div><div class="progress"><i style="width:' + (n / total * 100) + '%"></i></div>';
      n++;
      if (it.gm != null) { var p = gumunOne(it.gm, top); bindStop(); if (await p === null) break; continue; }
      var pr = card(it.w, it.kind, top); bindStop(); var ok = await pr; if (ok === null) break;
      if (it.kind === 'guess') { SV.newToday++; save(); continue; }
      var key = it.w.w; (res[key] = res[key] || []).push(ok);
      if (!ok) { if (wrongs.indexOf(it.w) < 0) wrongs.push(it.w); if ((tries[key] = (tries[key] || 0) + 1) <= 2) { Q.splice(Math.min(Q.length, 3), 0, { w: it.w, kind: it.kind === 'mean' ? 'word' : 'mean' }); total++; } }
    }
    for (var w in res) { var r = res[w], last = r[r.length - 1]; SRS.grade('en:w:' + w, r.every(Boolean) ? 'good' : last ? 'hard' : 'again', 'en'); }
    hideBar();
    summary(Object.keys(res).length, Object.keys(res).filter(function (w) { return res[w][0]; }).length, wrongs);
  }
  function bindStop() { var b = $('[data-stop]'); if (b) b.onclick = function () { if (confirm('여기서 그만할까? 지금까지 푼 것은 저장돼.') && curAbort) curAbort(); }; }

  function summary(cards, firstOk, wrongs) { var tomorrow = SRS.forecast('en', 2)[1] || 0;
    main.innerHTML = '<h2 style="margin-bottom:16px">오늘 한 것</h2><table class="sheet stat-table"><tbody>' +
      '<tr><td>단어</td><td class="num"><b>' + cards + '</b>개</td></tr><tr><td>처음에 바로 맞힘</td><td class="num"><b>' + firstOk + '</b>개</td></tr>' +
      '<tr><td>연속 공부</td><td class="num"><b>' + SRS.streak() + '</b>일</td></tr><tr><td>내일 복습</td><td class="num"><b>' + tomorrow + '</b>장</td></tr></tbody></table>' +
      (wrongs.length ? '<h3 style="margin:24px 0 8px">틀린 단어</h3><table class="sheet"><tbody>' + wrongs.map(function (w) { return '<tr><td class="w-en">' + w.w + '</td><td>' + esc(w.m) + '</td></tr>'; }).join('') + '</tbody></table><p class="help" style="margin-top:8px">틀린 단어는 내일 다시 나와. 맞힌 단어는 기억이 약해질 때쯤 돌아와.</p>' : '') +
      '<div class="row" style="margin-top:24px"><a class="btn primary grow" href="index.html">첫 화면으로</a><button class="btn" data-h>영어 처음으로</button></div>';
    window.scrollTo(0, 0); $('[data-h]').onclick = function () { home(); }; }

  /* ── 구문 목록 ── */
  function gumunList() { location.hash = 'gumun';
    main.innerHTML = '<h2 style="margin-bottom:8px">구문</h2><p class="help" style="margin-bottom:16px">기출 문장으로 진짜 동사 찾기, 끊어 읽기, 덩어리 해석. 쉬운 구문부터 어려운 구문 순서.</p>' +
      '<table class="sheet"><thead><tr><th class="num">번호</th><th>구문</th><th>출처</th><th class="num">상태</th></tr></thead><tbody>' +
      GM.map(function (g, i) { var c = SRS.card(gid(i)); return '<tr class="go" data-i="' + i + '"><td class="num">' + (i + 1) + '</td><td>' + esc(g.tag) + '</td><td class="state">' + g.src + '</td><td class="num state">' + (c ? (c.due <= today() ? '복습할 때' : (c.due - today()) + '일 뒤') : '안 함') + '</td></tr>'; }).join('') + '</tbody></table>' +
      '<div class="row" style="margin-top:16px"><button class="btn" data-h>영어 처음으로</button></div>';
    window.scrollTo(0, 0);
    main.querySelectorAll('tr.go').forEach(function (tr) { tr.onclick = function () { gumunRun(+tr.dataset.i); }; });
    $('[data-h]').onclick = function () { home(); }; }
  async function gumunRun(start) { for (var i = start; i < GM.length; i++) { SV.gmNext = i; save();
      var top = '<div class="sess-top"><span class="count">구문 ' + (i + 1) + ' / ' + GM.length + '</span><button class="btn small quiet" data-stop>그만하기</button></div><div class="progress"><i style="width:' + (i / GM.length * 100) + '%"></i></div>';
      var p = gumunOne(i, top); bindStop(); if (await p === null) break; SV.gmNext = i + 1; save(); }
    gumunList(); }

  /* ── 예문 속 모르는 단어 체크 → 그 문장에서만 밑줄 + 밑에 작은 뜻, 그리고 내 단어장 ──
     뜻이 없는 단어만 아래 칸을 띄워 사전 링크를 준다 (뜻이 있으면 밑에 바로 보이니까 칸은 안 띄움) */
  var bar = $('#wbar');
  function hideBar() { bar.hidden = true; document.body.classList.remove('has-bar'); }
  function showBar(l) {
    bar.innerHTML = '<div class="wbar-in"><div class="wbar-word"><span class="w-en">' + esc(l) + '</span><span class="help">뜻이 아직 없어. 사전에서 보고 내 단어장에서 적으면 다음부터 밑에 나와.</span></div>' +
      '<div class="row" style="margin-top:8px"><a class="btn small" target="_blank" rel="noopener" href="https://en.dict.naver.com/#/search?query=' + encodeURIComponent(l) + '">사전에서 보기</a><button class="btn small quiet" data-x>닫기</button></div></div>';
    bar.hidden = false; document.body.classList.add('has-bar'); $('[data-x]', bar).onclick = hideBar; }
  function checkedAnywhere(l) { for (var k in SV.chk) if (SV.chk[k][l]) return true; return false; }
  function toggle(el) { var l = el.dataset.l, surface = el.dataset.t || l, ps = el.closest('.passage'); if (!ps || !ps.dataset.k) return;
    var key = ps.dataset.k, set = SV.chk[key] || (SV.chk[key] = {}), on = !set[l];
    if (on) { set[l] = 1;
      if (!SV.mine[l]) SV.mine[l] = { t: Date.now(), s: ps.dataset.s || '', src: ps.dataset.src || '', f: [surface.toLowerCase()] };
      else if ((SV.mine[l].f || []).indexOf(surface.toLowerCase()) < 0) (SV.mine[l].f = SV.mine[l].f || []).push(surface.toLowerCase()); }
    else { delete set[l]; if (!Object.keys(set).length) delete SV.chk[key];
      var x = SV.mine[l]; if (x && !x.m && !x.manual && !checkedAnywhere(l)) delete SV.mine[l]; }
    save();
    /* 같은 문장이 화면에 두 번 있을 수 있어서(문제 칸, 풀이 칸) 그 문장의 그 단어만 다시 그림 */
    document.querySelectorAll('.passage[data-k="' + key + '"] .wd[data-l="' + l.replace(/"/g, '') + '"]').forEach(function (x) { x.outerHTML = wdHTML(x.dataset.t || l, l, on); });
    if (on && !meaningOf(l)) showBar(l); else hideBar(); }
  document.addEventListener('click', function (e) { var el = e.target.closest('.wd'); if (!el) return; toggle(el); });

  /* ── 단어장 ── */
  function stateOf(w) { var c = SRS.card(wid(w)); if (!c) return '새 단어'; if (c.s >= 21) return '단단함'; return c.due <= today() ? '복습할 때' : (c.due - today()) + '일 뒤 복습'; }
  function list(tab) { tab = tab || 'all'; location.hash = tab === 'mine' ? 'mine' : 'list'; hideBar();
    var mine = mineList();
    main.innerHTML = '<div class="row" style="margin-bottom:16px"><button class="btn small' + (tab === 'all' ? ' primary' : '') + '" data-t="all">기출 단어 ' + W.length + '</button><button class="btn small' + (tab === 'mine' ? ' primary' : '') + '" data-t="mine">내 단어장 ' + mine.length + '</button></div>' +
      (tab === 'mine' ? '<p class="help" style="margin-bottom:12px">예문을 읽다가 모르는 단어를 누르면 여기로 와. 뜻이 있는 단어는 새 단어보다 먼저 배워. 뜻이 없는 단어는 눌러서 직접 적어.</p>' : '') +
      '<input class="list-search" placeholder="단어나 뜻으로 찾기" data-q><table class="sheet"><thead><tr><th>단어</th><th>뜻</th><th class="num">' + (tab === 'mine' ? '' : '지문') + '</th><th class="num">상태</th></tr></thead><tbody data-l></tbody></table>' +
      '<div class="row" style="margin-top:16px"><button class="btn" data-h>영어 처음으로</button></div>';
    var rows = tab === 'mine' ? mine.slice().reverse().map(function (l) { return { w: l, m: meaningOf(l), n: LEXN[l] || 0 }; }) : W;
    var draw = function (q) { var f = rows.filter(function (w) { return !q || w.w.indexOf(q) >= 0 || (w.m || '').indexOf(q) >= 0; });
      $('[data-l]').innerHTML = f.length ? f.slice(0, 300).map(function (w) { var o = wordObj(w.w);
        return '<tr class="go" data-w="' + esc(w.w) + '"><td class="w-en">' + esc(w.w) + '</td><td>' + (w.m ? esc(w.m) : '<span class="help">뜻 적기</span>') + '</td><td class="num">' + (tab === 'mine' ? '' : w.n) + '</td><td class="num state">' + (o ? stateOf(o) : '뜻 없음') + '</td></tr>'; }).join('')
        : '<tr><td colspan="4" class="help">' + (tab === 'mine' ? '아직 없어. 공부하다가 예문 속 모르는 단어를 눌러 봐.' : '찾는 단어가 없어.') + '</td></tr>'; };
    draw(''); $('[data-q]').oninput = function (e) { draw(e.target.value.trim().toLowerCase()); };
    $('[data-l]').onclick = function (e) { var tr = e.target.closest('[data-w]'); if (tr) detail(tr.dataset.w, tab); };
    main.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { list(b.dataset.t); }; });
    $('[data-h]').onclick = function () { home(); }; window.scrollTo(0, 0); }
  function detail(l, tab) { var w = typeof l === 'string' ? (wordObj(l) || { w: l, p: '', m: '', n: LEXN[l] || 0, f: [l].concat((SV.mine[l] || {}).f || []), ex: SV.mine[l] && SV.mine[l].s ? [[SV.mine[l].src || '내가 체크한 문장', SV.mine[l].s]] : [] }) : l;
    var x = SV.mine[w.w], c = SRS.card(wid(w)), custom = IDX[w.w] == null; hideBar();
    main.innerHTML = '<div class="word-line"><span class="word-big">' + esc(w.w) + '</span><span class="pos">' + w.p + '</span><button class="btn small quiet" data-say>발음 듣기</button></div>' +
      (custom ? '<label class="help" for="mm">뜻 (사전에서 보고 적어)</label><input id="mm" class="list-search" style="margin:4px 0 8px" value="' + esc(w.m || '') + '" placeholder="예: 불확실한">' +
        '<div class="row" style="margin-bottom:12px"><button class="btn primary" data-sv>뜻 저장</button><a class="btn" target="_blank" rel="noopener" href="https://en.dict.naver.com/#/search?query=' + encodeURIComponent(w.w) + '">사전에서 보기</a></div>' : '<p class="meaning">' + esc(w.m) + '</p>') +
      '<p class="help" style="margin-bottom:12px">' + (w.n ? '기출 ' + w.n + '개 지문에 나옴. ' : '') + (x ? '내 단어장에 있음. ' : '') + (c ? '기억 강도 ' + Math.round(c.s) + '일, 다음 복습 ' + (c.due <= today() ? '오늘' : (c.due - today()) + '일 뒤') : '아직 안 배움') + '</p>' +
      '<div class="examples">' + w.ex.map(function (e) { return exHTML(w, e); }).join('') + '</div>' +
      '<div class="row" style="margin-top:16px"><button class="btn" data-b>단어장으로</button>' + (x ? '<button class="btn quiet" data-rm>내 단어장에서 빼기</button>' : '<button class="btn quiet" data-add>내 단어장에 넣기</button>') + '</div>';
    $('[data-say]').onclick = function () { speak(w.w); }; $('[data-b]').onclick = function () { list(tab); };
    var sv = $('[data-sv]'); if (sv) sv.onclick = function () { var v = $('#mm').value.trim(); if (!SV.mine[w.w]) SV.mine[w.w] = { t: Date.now(), s: '', src: '', f: [w.w] }; SV.mine[w.w].m = v; save(); detail(w.w, tab); };
    var rm = $('[data-rm]'); if (rm) rm.onclick = function () { delete SV.mine[w.w]; for (var k in SV.chk) { delete SV.chk[k][w.w]; if (!Object.keys(SV.chk[k]).length) delete SV.chk[k]; } save(); detail(w.w, tab); };
    var ad = $('[data-add]'); if (ad) ad.onclick = function () { SV.mine[w.w] = { t: Date.now(), s: '', src: '', f: [w.w], manual: 1 }; save(); detail(w.w, tab); };
    window.scrollTo(0, 0); }

  /* ── 영어 처음 화면 ── */
  function home(msg) { if (location.hash) history.replaceState(null, '', location.pathname); hideBar();
    var due = dueIds().length, left = Math.min(newLeft(), fresh().length), cnt = SRS.count('en'), gmDone = GM.filter(function (_, i) { return SRS.card(gid(i)); }).length;
    var seenW = W.filter(function (w) { return SRS.card(wid(w)); }).length, strongW = W.filter(function (w) { var c = SRS.card(wid(w)); return c && c.s >= 21; }).length;
    var main1 = due ? '<a class="btn primary" href="#review" data-go="review">복습 ' + due + '장 시작</a>' : left ? '<a class="btn primary" href="#new" data-go="new">새 단어 ' + left + '개 배우기</a>' : '<a class="btn primary" href="#gumun" data-go="gumun">구문 이어서 하기</a>';
    main.innerHTML = (msg ? '<p class="verdict" style="margin-bottom:16px">' + msg + '</p>' : '') +
      '<section><div class="row" style="justify-content:space-between;align-items:center"><p style="font-size:var(--t2);font-weight:600">' + (due ? '복습할 카드 <b>' + due + '</b>장' : left ? '오늘 새 단어 <b>' + left + '</b>개 남음' : '오늘 단어는 끝') + '</p>' + main1 + '</div>' +
      '<div class="row" style="margin-top:12px">' + (due && left ? '<a class="btn" href="#new" data-go="new">새 단어 ' + left + '개 배우기</a>' : '') + '<a class="btn" href="#gumun" data-go="gumun">구문 ' + GM.length + '문장</a><a class="btn" href="#list" data-go="list">단어장</a></div></section>' +
      '<hr class="rule thick"><table class="sheet"><thead><tr><th>기록</th><th class="num">개수</th></tr></thead><tbody>' +
      '<tr><td>기출 단어 본 것</td><td class="num">' + seenW + ' / ' + W.length + '</td></tr><tr><td>단단히 외운 단어 (기억 3주 이상)</td><td class="num">' + strongW + '</td></tr>' +
      '<tr class="go" data-mine><td>내 단어장 (예문에서 체크한 단어)</td><td class="num">' + mineList().length + '</td></tr>' +
      '<tr><td>구문 해 본 문장</td><td class="num">' + gmDone + ' / ' + GM.length + '</td></tr><tr><td>오늘 한 카드</td><td class="num">' + SRS.doneToday('en') + '</td></tr><tr><td>내일 복습</td><td class="num">' + (SRS.forecast('en', 2)[1] || 0) + '</td></tr></tbody></table>' +
      '<hr class="rule"><h3 style="margin-bottom:8px">설정</h3><div class="row"><span class="small" style="min-width:7em">하루 새 단어</span>' + [10, 20, 30, 40].map(function (n) { return '<button class="btn small' + (SV.newPerDay === n ? ' primary' : '') + '" data-n="' + n + '">' + n + '개</button>'; }).join('') + '</div>' +
      '<div class="row" style="margin-top:8px"><span class="small" style="min-width:7em">영어 발음</span><button class="btn small' + (SV.say ? ' primary' : '') + '" data-say>카드마다 자동으로</button><button class="btn small' + (SV.say ? '' : ' primary') + '" data-nosay>누를 때만</button></div>' +
      '<hr class="rule"><p class="help">평가원 수능과 6월·9월 모의평가 19회분(2019~2027학년도) 독해 지문 ' + G.passages + '개에서 뽑은 단어를 나온 지문 수 순서로 공부해. 예문은 전부 실제 기출 문장이야.<br>새 단어는 문맥으로 먼저 추측하고, 뜻을 본 뒤, 두 번 꺼내 보며 익혀. 그 뒤는 기억이 약해질 때쯤 다시 나와. 예문 속 모르는 단어는 눌러서 내 단어장에 넣으면 먼저 배워. 근거는 docs/LEARNING.md.</p>';
    window.scrollTo(0, 0);
    main.querySelectorAll('[data-go]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); route(a.dataset.go); }; });
    main.querySelectorAll('[data-n]').forEach(function (b) { b.onclick = function () { SV.newPerDay = +b.dataset.n; save(); home(); }; });
    $('[data-mine]').onclick = function () { list('mine'); };
    $('[data-say]').onclick = function () { SV.say = true; save(); home(); }; $('[data-nosay]').onclick = function () { SV.say = false; save(); home(); }; }

  function route(r) { if (r === 'review') session('review'); else if (r === 'new') session('new'); else if (r === 'gumun') gumunList(); else if (r === 'list') list('all'); else if (r === 'mine') list('mine'); else home(); }
  addEventListener('hashchange', function () { route((location.hash || '').slice(1)); });
  route((location.hash || '').slice(1));
})();
