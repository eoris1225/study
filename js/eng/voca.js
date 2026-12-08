/* 영어: 기출 단어 + 기출 숙어 + 구문. docs/LEARNING.md
   - 새 단어·숙어: 기출 문장에서 뜻 먼저 추측(6번, 점수 없음) → 뜻과 예문 → 꺼내 보기 2번(1번)
   - 복습: js/srs.js 일정(2·3번), 카드 종류와 단어·숙어를 섞어서(4번). 틀리면 몇 장 뒤에 다시(연속 재학습)
   - 예문: 모르는 단어·숙어를 누르면 그 문장에서만 밑줄 + 밑에 뜻(13번). [구조 보기]로 주어·진짜 동사·꾸밈말(14번)
   - 채점은 빨간 펜 ○ / ／ (docs/DESIGN.md 3장). 점수 장식, 효과음, 캐릭터 없음(8번) */
(function () {
  var $ = function (s, el) { return (el || document).querySelector(s); }, main = $('#main');
  var G = window.GICHUL, W = G.words, IDX = {}; W.forEach(function (w, i) { IDX[w.w] = i; });
  var GM = window.GUMUN || [];
  /* 숙어(js/eng/phrase.js, tools/eng_sent.py): PHRASE = [{id, p 모양, m 뜻, n 지문 수, ez 쉬움, ex}], SENT = 문장키 → [숙어 위치, 덩어리, 괄호, 진짜 동사] */
  var PHR = window.PHRASE || [], PIX = {}, SENT = window.SENT || {};
  var PITEMS = PHR.map(function (p, i) { PIX[p.id] = i; return { t: 'p', id: p.id, w: p.p, m: p.m, p: '', n: p.n, ex: p.ex, ez: !!p.ez }; });
  var KEY = 'voca_v2', SV = { newPerDay: 20, say: false, newDay: -1, newToday: 0, gmNext: 0, phPerDay: 10, phDay: -1, phToday: 0, sx: false };
  try { var j = JSON.parse(localStorage.getItem(KEY)); if (j) for (var k in j) SV[k] = j[k]; } catch (e) { }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(SV)); } catch (e) { } }
  var wid = function (w) { return 'en:w:' + w.w; }, gid = function (i) { return 'en:g:' + i; };
  var itemId = function (it) { return it.t === 'p' ? 'en:p:' + it.id : 'en:w:' + it.w; };
  /* 내 단어장: 예문에서 모른다고 체크한 단어. { 원형: { t: 시각, s: 체크한 문장, src: 출처, f: [본 형태], m: 직접 적은 뜻 } }
     내 숙어: 예문에서 누른 숙어. { id: { t, s, src } } — 새 숙어보다 먼저 배운다 */
  if (!SV.mine) SV.mine = {};
  if (!SV.minep) SV.minep = {};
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
  function phObj(id) { return PIX[id] != null ? PITEMS[PIX[id]] : null; }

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
  /* 오늘 새로 배운 수 = 오늘 처음 생긴 복습 카드 수 (먼저 맞혀 보기만 하고 나간 단어는 안 셈 → 다음에 그 단어부터 다시) */
  function madeToday(pfx) { var D = SRS.data().cards, t = today(), n = 0; for (var id in D) if (D[id].f === t && id.indexOf(pfx) === 0) n++; return n; }
  function newLeft() { return Math.max(0, SV.newPerDay - madeToday('en:w:')); }
  function phLeft() { return Math.max(0, SV.phPerDay - madeToday('en:p:')); }
  /* 푼 결과는 한 장 풀 때마다 저장한다 (SV.pend). 그 단어가 세션에 더 안 나오면 바로 복습 일정에 넣고,
     세션 도중에 나가서 남은 것은 다음에 단어장을 열 때 넣는다. 세션을 끝까지 안 풀어도 진도가 남는다 */
  function gradeRes(id, r) { SRS.grade(id, r.every(Boolean) ? 'good' : r[r.length - 1] ? 'hard' : 'again', 'en'); if (SV.gs) delete SV.gs[id]; }
  function flushPend() { var P = SV.pend, any = 0; if (!P) return; for (var id in P) { if (P[id] && P[id].length) gradeRes(id, P[id]); any = 1; } SV.pend = {}; if (any) save(); }
  flushPend();
  function mineList() { return Object.keys(SV.mine).sort(function (a, b) { return SV.mine[a].t - SV.mine[b].t; }); }
  function minepList() { return Object.keys(SV.minep).filter(function (id) { return PIX[id] != null; }).sort(function (a, b) { return SV.minep[a].t - SV.minep[b].t; }); }
  function fresh() { var out = [], seen = {};
    mineList().forEach(function (l) { var o = wordObj(l); if (o && !SRS.card('en:w:' + l)) { out.push(o); seen[l] = 1; } });
    W.forEach(function (w) { if (!seen[w.w] && !SRS.card(wid(w))) out.push(w); }); return out; }
  /* 새 숙어: 내가 누른 숙어 먼저, 그다음 기출에 많이 나온 순서. '쉬움'은 내가 누른 것만 */
  function phFresh() { var out = [], seen = {};
    minepList().forEach(function (id) { var it = phObj(id); if (!SRS.card(itemId(it))) { out.push(it); seen[id] = 1; } });
    PITEMS.forEach(function (it) { if (!seen[it.id] && !it.ez && !SRS.card(itemId(it))) out.push(it); }); return out; }
  function dueIds() { return SRS.due('en'); }

  /* 빨간 펜: ○ 맞음, ／ 틀림 */
  function pen(el, ok) { var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'mark-svg mk'); s.setAttribute('viewBox', '0 0 40 40');
    s.innerHTML = ok ? '<ellipse class="draw" pathLength="1" cx="20" cy="20" rx="17" ry="15" style="--len:1" transform="rotate(-8 20 20)"/>' : '<path class="draw" pathLength="1" d="M8 34 L32 6" style="--len:1"/>';
    el.appendChild(s); }

  /* ── 문장 그리기 ──
     공부할 단어·숙어는 형광펜(또는 빈칸). 내가 모른다고 누른 단어·숙어는 남색 밑줄 + 밑에 작은 뜻.
     밑줄과 뜻은 '그 문장에서 누른 것만' 보인다. 같은 말이라도 다른 문장에서는 안 누르면 안 나온다.
     숙어 속 단어를 누르면 숙어째로 (result in을 '결과 안에'로 읽지 않게). SV.chk = { 문장키: { 원형: 1, 'p:숙어': 1 } }
     구조 보기(SV.sx): 덩어리마다 / 와 성분 이름, 진짜 동사는 굵게, 앞말을 꾸미는 말은 ( ) */
  if (!SV.chk) SV.chk = {};
  function skey(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  (function migrateChk() { if (SV.chkMig) return; for (var l in SV.mine) { var x = SV.mine[l]; if (x.s) { var k = skey(x.s); (SV.chk[k] = SV.chk[k] || {})[l] = 1; } } SV.chkMig = 1; save(); })();
  function gloss(l) { var m = meaningOf(l); return m ? m.split(/[,(]/)[0].trim() : ''; }
  function pgloss(id) { var p = PHR[PIX[id]]; return p ? p.m.split(/[,(]/)[0].trim() : ''; }
  function wdHTML(t, l, on) { var g = on ? gloss(l) : ''; return on ? (g ? '<ruby class="wd chk" data-l="' + esc(l) + '" data-t="' + esc(t) + '"><span class="b">' + esc(t) + '</span><rt>' + esc(g) + '</rt></ruby>'
      : '<span class="wd chk" data-l="' + esc(l) + '" data-t="' + esc(t) + '"><span class="b">' + esc(t) + '</span></span>')
    : '<span class="wd" data-l="' + esc(l) + '" data-t="' + esc(t) + '">' + esc(t) + '</span>'; }
  function phHTML(t, id, withGloss) { var g = withGloss ? pgloss(id) : '';
    return g ? '<ruby class="wd chk ph" data-p="' + id + '"><span class="b">' + esc(t) + '</span><rt>' + esc(g) + '</rt></ruby>'
      : '<span class="wd chk ph" data-p="' + id + '"><span class="b">' + esc(t) + '</span></span>'; }
  var overlap = function (a, b) { return a[0] < b[1] && b[0] < a[1]; };
  /* 그 문장 속 숙어들. 형광펜 친 곳과 겹치는 숙어는 뺀다 (공부하는 그 말을 미리 풀어 주지 않게) */
  function phrasesIn(key, hl) { var d = SENT[key], out = [];
    if (d && d[0]) d[0].forEach(function (r) { var p = PHR[r[0]], parts = []; if (!p) return;
      for (var i = 1; i < r.length; i += 2) parts.push([r[i], r[i + 1]]);
      if (hl && hl.some(function (h) { return parts.some(function (q) { return overlap(q, h); }); })) return;
      out.push({ id: p.id, parts: parts }); });
    return out; }
  /* text는 문장의 off번째 글자부터. 단어마다 누를 수 있는 칸으로 */
  function taps(text, key, off, hl) { off = off || 0;
    var on = SV.chk[key] || {}, P = phrasesIn(key, hl), out = '', re = /[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[’'-][A-Za-zÀ-ÖØ-öø-ÿ]+)*|[^A-Za-zÀ-ÖØ-öø-ÿ]+/g, m, T = [];
    while ((m = re.exec(text))) T.push([m[0], off + m.index]);
    for (var i = 0; i < T.length; i++) { var t = T[i][0], a = T[i][1], b = a + t.length, hit = null;
      if (!/^[A-Za-zÀ-ÖØ-öø-ÿ]/.test(t)) { out += esc(t); continue; }
      P.some(function (x) { return x.parts.some(function (q) { if (overlap(q, [a, b])) { hit = { x: x, q: q }; return true; } return false; }); });
      if (hit) { var id = hit.x.id;
        if (on['p:' + id]) { var jj = i, end = b; while (jj + 1 < T.length && T[jj + 1][1] < hit.q[1]) { jj++; end = T[jj][1] + T[jj][0].length; }
          var f0 = hit.x.parts[0][0]; out += phHTML(text.slice(a - off, end - off), id, a <= f0 && f0 < end); i = jj; continue; }
        out += '<span class="wd" data-p="' + id + '">' + esc(t) + '</span>'; continue; }
      if (/[’'](t|re|ve|ll|d|m)$/i.test(t)) { out += esc(t); continue; }
      out += wdHTML(t, lemmaOf(t), !!on[lemmaOf(t)]); }
    return out; }
  var ROLE = ['주어', '동사', '목적어', '보어', '수식어', '', '가주어', '진주어'];
  function sentHTML(s, key, hl, blank) {
    var d = SENT[key], sx = SV.sx && d && d[1], ch = [], pa = [], vb = [], i;
    if (sx) { for (i = 0; i < d[1].length; i += 3) ch.push([d[1][i], d[1][i + 1], d[1][i + 2]]);
      if (d[2]) for (i = 0; i < d[2].length; i += 2) pa.push([d[2][i], d[2][i + 1]]);
      if (d[3]) for (i = 0; i < d[3].length; i += 2) vb.push([d[3][i], d[3][i + 1]]); }
    pa.sort(function (a, b) { return a[0] - b[0] || b[1] - a[1]; });
    var pts = [0, s.length]; [ch, pa, vb, hl].forEach(function (L) { L.forEach(function (r) { pts.push(r[0], r[1]); }); });
    pts = pts.filter(function (x, k) { return pts.indexOf(x) === k && x >= 0 && x <= s.length; }).sort(function (a, b) { return a - b; });
    var out = '', st = [], done = {}, n = 0, inside = function (r, a, b) { return r[0] <= a && b <= r[1]; };
    function open(t) { if (t[0] === 'c') return (n++ ? '<span class="sl">/</span> ' : '') + '<span class="ch">';
      if (t[0] === 'p') return '<span class="md"><span class="pa">(</span>'; if (t[0] === 'v') return '<b class="vb">'; return blank ? '' : '<mark>'; }
    function close(t) { if (t[0] === 'c') { var r = ROLE[ch[+t.slice(1)][2]]; return '</span>' + (r ? '<sub class="rl">' + r + '</sub>' : ''); }
      if (t[0] === 'p') return '<span class="pa">)</span></span>'; if (t[0] === 'v') return '</b>'; return blank ? '' : '</mark>'; }
    for (var j = 0; j + 1 < pts.length; j++) { var a = pts[j], b = pts[j + 1], want = [], h = -1;
      ch.forEach(function (r, k) { if (inside(r, a, b)) want.push('c' + k); });
      pa.forEach(function (r, k) { if (inside(r, a, b)) want.push('p' + k); });
      if (vb.some(function (r) { return inside(r, a, b); })) want.push('v');
      hl.forEach(function (r, k) { if (h < 0 && inside(r, a, b)) { want.push('h' + k); h = k; } });
      var c = 0; while (c < st.length && c < want.length && st[c] === want[c]) c++;
      while (st.length > c) out += close(st.pop());
      while (st.length < want.length) { var t = want[st.length];
        if (t[0] === 'c' && n && / $/.test(out)) out = out.slice(0, -1) + '&nbsp;';   // 줄이 바뀌어도 / 는 앞 덩어리 끝에 남게
        out += open(t); st.push(t); }
      if (h >= 0) { if (blank) { if (!done[h]) { out += blank(h); done[h] = 1; } } else out += esc(s.slice(a, b)); }
      else out += taps(s.slice(a, b), key, a, hl); }
    while (st.length) out += close(st.pop());
    return out; }
  /* 예문 한 칸. 다시 그릴 수 있게 그리는 방법을 REN에 기억해 둔다 (누르면 같은 문장 칸을 전부 다시 그림) */
  var RN = 0, REN = {};
  /* 예문 해석 (js/eng/trans.js): 문제로 나온 문장(q)은 답이 보이니 버튼을 안 단다. 연 문장 번호는 TRON에 (다시 그려도 열린 채로) */
  var TRON = {};
  function trOf(key) { return window.TRANS && TRANS[key] || ''; }
  function srcRow(src, key, nosx, n, q) { var can = !nosx && SENT[key] && SENT[key][1], tr = !nosx && !q && trOf(key);
    return '<span class="src-row"><span class="src">' + esc(src) + '</span><span class="src-btns">' + (tr ? '<button class="sx-btn" data-tr>' + (TRON[n] ? '해석 닫기' : '해석 보기') + '</button>' : '') +
      (can ? '<button class="sx-btn" data-sx>' + (SV.sx ? '구조 끄기' : '구조 보기') + '</button>' : '') + '</span></span>' + (tr && TRON[n] ? '<p class="tr">' + esc(tr) + '</p>' : ''); }
  function psg(src, s, inner, cls, nosx, q) { var n = ++RN, key = skey(s);
    REN[n] = function () { return inner(key) + srcRow(src, key, nosx, n, q); };
    return '<div class="passage' + (cls || '') + '" data-r="' + n + '" data-src="' + esc(src) + '" data-s="' + esc(s) + '" data-k="' + key + '">' + REN[n]() + '</div>'; }
  function rerender(sel) { document.querySelectorAll(sel).forEach(function (ps) { var f = REN[ps.dataset.r]; if (f) ps.innerHTML = f(); }); }
  /* 공부하는 말이 그 문장 어디에 있는지 */
  function hlOf(it, s) {
    if (it.t === 'p') { var d = SENT[skey(s)], out = [], k = PIX[it.id];
      if (d && d[0]) d[0].forEach(function (r) { if (r[0] === k) for (var i = 1; i < r.length; i += 2) out.push([r[i], r[i + 1]]); });
      return out; }
    var forms = it.f.slice().sort(function (a, b) { return b.length - a.length; }).map(function (f) { return f.replace(/[-]/g, '\\-'); });
    var m = s.match(new RegExp('\\b(' + forms.join('|') + ')\\b', 'i')); return m ? [[m.index, m.index + m[0].length]] : []; }
  function exHTML(it, e, blank, q) { var s = e[1], hl = hlOf(it, s);
    var bl = blank ? function () { return '<span class="blank">' + (it.t === 'p' ? '' : esc(s.charAt(hl[0][0])) + ' ') + '_ _ _</span>'; } : null;
    return psg(e[0], s, function (key) { return sentHTML(s, key, hl, bl); }, '', 0, q); }
  function others(w, n, key) { var seen = {}, out = []; seen[key(w)] = 1;
    var pool = w.t === 'p'
      ? shuffle(PITEMS.filter(function (x) { return x !== w && x.w.split(' ')[0] === w.w.split(' ')[0]; })).slice(0, 2).concat(shuffle(PITEMS.filter(function (x) { return x !== w; })))   /* result in ↔ result from처럼 헷갈리는 것 먼저 */
      : shuffle(W.filter(function (x) { return x !== w && x.p === w.p; })).concat(shuffle(W.filter(function (x) { return x !== w && x.p !== w.p; })));
    for (var i = 0; i < pool.length && out.length < n; i++) { var k = key(pool[i]); if (!seen[k]) { seen[k] = 1; out.push(pool[i]); } } return out; }

  /* ── 카드 하나 ── kind: guess(새 말 추측, 점수 없음) / mean(말→뜻) / word(뜻→말) / blank(기출 빈칸) */
  var LABEL = { guess: '새 단어. 문맥으로 추측', mean: '뜻 고르기', word: '단어 고르기', blank: '기출 빈칸', spell: '철자 쓰기' };
  var PLABEL = { guess: '새 숙어. 문맥으로 추측', mean: '숙어 뜻 고르기', word: '숙어 고르기', blank: '기출 빈칸 (숙어)' };
  var curAbort = null, SESS = 0;
  function card(w, kind, top) { return new Promise(function (res) { curAbort = function () { res(null); };
    var isP = w.t === 'p', ex = w.ex[Math.floor(Math.random() * Math.min(2, w.ex.length))] || w.ex[0];
    if ((kind === 'blank' || kind === 'spell') && !(ex && hlOf(w, ex[1]).length)) kind = kind === 'spell' && !isP ? 'spellw' : 'word';
    if (kind === 'guess' && !(ex && hlOf(w, ex[1]).length)) kind = 'mean';
    var byMean = kind === 'mean' || kind === 'guess', opts = shuffle([w].concat(others(w, 3, byMean ? first : function (x) { return x.w; })));
    var h = top + '<div class="card-meta"><span class="kind">' + (isP ? PLABEL : LABEL)[kind] + '</span><span>' + (w.mine && !w.n ? '내 단어장' : '기출 ' + w.n + '개 지문에 나옴') + '</span></div>';
    if (kind === 'guess') h += exHTML(w, ex, false, 1) + '<p class="note">' + (isP ? '처음 보는 숙어야. 형광펜 친 묶음이 무슨 뜻일지 문장으로 추측해 봐.' : '처음 보는 단어야. 문장을 읽고 형광펜 친 단어의 뜻을 추측해 봐.') + ' 문장 속 다른 모르는 단어나 숙어는 누르면 밑에 뜻이 나와. 틀려도 점수에 안 들어가.</p>';
    if (kind === 'mean') h += '<div class="word-line"><span class="word-big' + (isP ? ' phr' : '') + '">' + esc(w.w) + '</span><span class="pos">' + w.p + '</span>' + (isP ? '' : '<button class="btn small quiet" data-say>발음 듣기</button>') + '</div>' + (ex ? exHTML(w, ex, false, 1) : '');
    if (kind === 'word') h += '<p class="meaning"><span class="pos">' + w.p + '</span>' + esc(w.m) + '</p>';
    if (kind === 'blank') h += exHTML(w, ex, true, 1) + '<p class="note">빈칸에 들어갈 ' + (isP ? '숙어' : '단어') + '. 뜻: ' + esc(first(w)) + '</p>';
    /* 철자 쓰기 (익숙해진 단어, 복습에서): 뜻과 기출 빈칸을 보고 직접 쓴다. 탭에서는 S펜으로 칸에 쓰면 기기가 글자로 바꿔 준다 */
    var spell = kind === 'spell' || kind === 'spellw', sf = spell && kind === 'spell' ? ex[1].slice(hlOf(w, ex[1])[0][0], hlOf(w, ex[1])[0][1]) : w.w;
    if (spell) h += '<p class="meaning"><span class="pos">' + w.p + '</span>' + esc(w.m.replace(/\s*\([^)]*[A-Za-z][^)]*\)/g, '')) + '</p>'   /* 뜻풀이 괄호 속 영어(provide A with B)는 답이 보여서 뺌 */ + (kind === 'spell' ? exHTML(w, ex, true, 1) : '') +
      '<div class="hw"><div class="hw-pad" data-hwp aria-label="펜으로 쓰는 칸"></div><div class="row hw-tools"><button type="button" class="btn small quiet" data-hwu>한 획 지우기</button>' +
      '<button type="button" class="btn small quiet" data-hwc>다 지우기</button><span class="help" data-hws>여기에 펜으로 써. 잠깐 멈추면 아래 칸에 글자로 바뀌어</span></div></div>' +
      '<form class="spell" data-sp><span class="spell-box"><input name="a" class="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="영어로 쓰기" placeholder="영어로 쓰기"></span>' +
      '<button class="btn primary">채점</button></form><p class="help">' + (kind === 'spell' ? '빈칸에 들어갈 꼴 그대로 (첫 글자는 보여 줌). ' : '') + '키보드로 써도 돼.</p>';
    if (!spell) h += '<div class="opts">' + opts.map(function (x, i) { return '<button class="opt' + (byMean ? '' : ' en') + '" data-i="' + i + '"><span class="n">' + NUM[i] + '</span><span>' + esc(byMean ? x.m : x.w) + '</span></button>'; }).join('') + '</div>';
    h += (kind === 'guess' ? '' : '<button class="btn quiet" data-idk>모르겠어. 답 보기</button>') + '<div class="after"></div>';
    main.innerHTML = h; window.scrollTo(0, 0); hideBar();
    if (SV.say && kind === 'mean' && !isP) speak(w.w);
    var sb = $('[data-say]'); if (sb) sb.onclick = function () { speak(w.w); };
    function fin(i) { var ok = i >= 0 && opts[i] === w;
      main.querySelectorAll('.opt').forEach(function (b, k) { b.disabled = true; if (opts[k] === w) pen(b, true); else if (k === i) pen(b, false); else b.classList.add('dim'); });
      after(ok, kind === 'guess' ? (ok ? '추측 맞음' : '추측 틀림. 괜찮아, 이제 외우면 돼') : ok ? '맞음' : '틀림. 정답 ' + NUM[opts.indexOf(w)]); }
    /* 철자 채점: 대소문자·앞뒤 빈칸·곧은/굽은 따옴표는 안 따진다. 문장 속 꼴, 기본형, 그 단어의 다른 꼴(f)은 맞음 */
    function norm(x) { return String(x || '').trim().toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' '); }
    function finSpell(v) { var a = norm(v), ok = !!a && [sf, w.w].concat(w.f || []).some(function (x) { return norm(x) === a; }), box = $('.spell-box');
      box.querySelector('input').disabled = true; $('.spell .btn').disabled = true; pen(box, ok);
      if (hwp) { hwp.lock(); main.querySelectorAll('.hw-tools .btn').forEach(function (b) { b.disabled = true; }); }
      after(ok, (ok ? '맞음' : '틀림') + (ok && a !== norm(sf) ? '. 이 문장에서는 ' + esc(sf) : ''), ok ? '' : '<p class="spell-ans">' + (a ? '쓴 것 <s class="en">' + esc(v.trim()) + '</s>, ' : '') + '정답 <b class="en">' + esc(sf) + '</b></p>'); }
    function after(ok, verdict, extra) {
      var idk = $('[data-idk]'); if (idk) idk.hidden = true;
      var tg = kind === 'guess' && trOf(skey(ex[1]));   /* 추측한 문장은 해석을 바로 */
      $('.after').innerHTML = '<p class="verdict' + (ok ? '' : ' no') + '">' + verdict + '</p>' + (extra || '') + (tg ? '<p class="tr">' + esc(tg) + '</p>' : '') +
        '<div class="explain"><div class="word-line"><span class="word-big' + (isP ? ' phr' : '') + '">' + esc(w.w) + '</span><span class="pos">' + w.p + '</span>' + (isP ? '' : '<button class="btn small quiet" data-say2>발음 듣기</button>') + '</div>' +
        '<p class="meaning">' + esc(w.m) + '</p><div class="examples">' + w.ex.map(function (e) { return exHTML(w, e); }).join('') + '</div></div>' +
        '<div class="row"><button class="btn primary grow" data-next>다음 카드</button></div>';
      var s2 = $('[data-say2]'); if (s2) s2.onclick = function () { speak(w.w); };
      var nx = $('[data-next]'); nx.focus({ preventScroll: true }); nx.onclick = function () { res(ok); }; }
    if (!spell) $('.opts').onclick = function (e) { var b = e.target.closest('.opt'); if (!b || b.disabled) return; b.classList.add('sel'); fin(+b.dataset.i); };
    var idk = $('[data-idk]'); if (idk) idk.onclick = function () { if (spell) finSpell(''); else fin(-1); };
    /* 펜 칸 (js/eng/hw.js): 쓰고 멈추면 인식한 글자가 입력 칸에 들어간다. 채점은 입력 칸 글자로 */
    var hwp = null, hws = $('[data-hws]');
    if (spell && window.HW && $('[data-hwp]')) {
      hwp = HW.pad($('[data-hwp]'), { onText: function (c) { $('[data-sp]').elements.a.value = c[0] || ''; if (c[0]) hws.textContent = '다르게 읽었으면 다시 쓰거나 칸에서 고쳐'; },
        onBusy: function (b) { if (b) hws.textContent = '알아보는 중'; }, onError: function () { hws.textContent = '글씨 인식 서버에 연결이 안 돼. 키보드로 써 줘'; } });
      $('[data-hwu]').onclick = function () { hwp.undo(); }; $('[data-hwc]').onclick = function () { hwp.clear(); };
    }
    var sp = $('[data-sp]'); if (sp) { sp.onsubmit = function (e) { e.preventDefault(); var v = sp.elements.a.value; if (!v.trim()) { sp.elements.a.focus(); return; } finSpell(v); };
      if (matchMedia('(pointer: fine)').matches) sp.elements.a.focus(); }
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
    /* ④ 정리: 사람이 끊은 덩어리 그대로, 단어·숙어는 눌러서 뜻 */
    function step4() {
      main.innerHTML = head(3) + psg(g.src, g.s, function (key) { var pos = 0;
        return g.c.map(function (c) { var o = g.s.indexOf(c[0], pos); if (o < 0) o = pos; pos = o + c[0].length; return taps(c[0], key, o); }).join(' <span class="slash">/</span> '); }, '', 1) +
        '<p class="help" style="margin:-8px 0 12px">모르는 단어나 숙어를 누르면 밑에 뜻이 나오고 내 단어장에 들어가.</p>' +
        '<div class="explain"><h3>해석</h3><p>' + esc(g.ko) + '</p></div><div class="explain"><h3>' + esc(g.tag) + '</h3><p>' + esc(g.tip) + '</p></div>' +
        '<div class="row" style="margin-top:16px"><button class="btn primary grow" data-next>다음</button></div>';
      window.scrollTo(0, 0);
      var r = score.verb && score.cut >= P.ncut - 1 && score.ko >= g.c.length - 1 ? 'good' : score.ko >= g.c.length - 2 ? 'hard' : 'again';
      SRS.grade(gid(i), r, 'en');
      $('[data-next]').onclick = function () { done(r !== 'again'); }; }
  }); }

  /* ── 공부 한 판 ── review: 복습(단어·숙어·구문 섞어서) / new: 새 단어 10개씩 / phr: 새 숙어 5개씩 */
  async function session(mode) {
    var Q = [], res = {}, tries = {}, wrongs = [], items = {}, graded = {}, my = ++SESS;
    if (mode === 'review') shuffle(dueIds()).forEach(function (id) { var p = id.split(':'), o = null;
      if (p[1] === 'w') o = wordObj(p.slice(2).join(':')); else if (p[1] === 'p') o = phObj(p.slice(2).join(':'));
      var c = SRS.card(id);   /* 익숙해진 단어(기억 강도 4일 이상)는 절반쯤 철자 쓰기 */
      if (o) Q.push({ w: o, kind: shuffle(o.t !== 'p' && c && c.s >= 4 ? ['spell', 'spell', 'mean', o.ex.length ? 'blank' : 'word'] : o.ex.length ? ['mean', 'mean', 'word', 'blank'] : ['mean', 'word'])[0] });
      else if (p[1] === 'g' && GM[+p[2]]) Q.push({ gm: +p[2] }); });
    function chunks(list, size) { for (var i = 0; i < list.length; i += size) { var ch = list.slice(i, i + size);
      ch.forEach(function (w) { if (!(SV.gs && SV.gs[itemId(w)])) Q.push({ w: w, kind: 'guess' }); });   /* 추측은 한 번만: 하다 나갔다 와도 다시 안 함 */
      shuffle(ch).forEach(function (w) { Q.push({ w: w, kind: 'mean' }); });
      shuffle(ch).forEach(function (w) { Q.push({ w: w, kind: Math.random() < 0.5 || !w.ex.length ? 'word' : 'blank' }); }); } }
    if (mode === 'new') chunks(fresh().slice(0, newLeft()), 10);
    if (mode === 'phr') chunks(phFresh().slice(0, phLeft()), 5);
    if (!Q.length) return home(mode === 'review' ? '오늘 복습할 카드가 없어.' : mode === 'phr' ? '오늘 새 숙어는 다 했어. 하루 새 숙어 수를 늘리거나 내일 이어서.' : '오늘 새 단어는 다 했어. 하루 새 단어 수를 늘리거나 내일 이어서.');
    var total = Q.length, n = 0;
    while (Q.length) { var it = Q.shift();
      var top = '<div class="sess-top"><span class="count">' + (n + 1) + ' / ' + total + '</span><button class="btn small quiet" data-stop>그만하기</button></div><div class="progress"><i style="width:' + (n / total * 100) + '%"></i></div>';
      n++;
      if (it.gm != null) { var p = gumunOne(it.gm, top); bindStop(); if (await p === null) break; continue; }
      var pr = card(it.w, it.kind, top); bindStop(); var ok = await pr; if (ok === null) break;
      if (it.kind === 'guess') { (SV.gs = SV.gs || {})[itemId(it.w)] = today(); save(); continue; }
      var key = itemId(it.w); items[key] = it.w; (res[key] = res[key] || []).push(ok);
      if (!ok) { if (wrongs.indexOf(it.w) < 0) wrongs.push(it.w); if ((tries[key] = (tries[key] || 0) + 1) <= 2) { Q.splice(Math.min(Q.length, 3), 0, { w: it.w, kind: it.kind === 'spell' ? 'spell' : it.kind === 'mean' ? 'word' : 'mean' }); total++; } }
      SV.pend = SV.pend || {};
      if (Q.some(function (x) { return x.w && itemId(x.w) === key; })) SV.pend[key] = res[key];
      else { gradeRes(key, res[key]); graded[key] = 1; delete SV.pend[key]; }
      save();
    }
    for (var id in res) if (!graded[id] && SV.pend && SV.pend[id]) { gradeRes(id, res[id]); delete SV.pend[id]; }
    save();
    if (my !== SESS) return;   /* 뒤로 가기 등으로 다른 화면으로 감: 저장만 하고 요약은 안 그림 */
    hideBar();
    var ids = Object.keys(res);
    summary(ids.filter(function (id) { return items[id].t !== 'p'; }).length, ids.filter(function (id) { return items[id].t === 'p'; }).length, ids.filter(function (id) { return res[id][0]; }).length, wrongs);
  }
  function bindStop() { var b = $('[data-stop]'); if (b) b.onclick = function () { if (confirm('여기서 그만할까? 지금까지 푼 것은 저장돼.') && curAbort) curAbort(); }; }

  function summary(nw, np, firstOk, wrongs) { var tomorrow = SRS.forecast('en', 2)[1] || 0;
    main.innerHTML = '<h2 style="margin-bottom:16px">오늘 한 것</h2><table class="sheet stat-table"><tbody>' +
      (nw || !np ? '<tr><td>단어</td><td class="num"><b>' + nw + '</b>개</td></tr>' : '') + (np ? '<tr><td>숙어</td><td class="num"><b>' + np + '</b>개</td></tr>' : '') +
      '<tr><td>처음에 바로 맞힘</td><td class="num"><b>' + firstOk + '</b>개</td></tr>' +
      '<tr><td>연속 공부</td><td class="num"><b>' + SRS.streak() + '</b>일</td></tr><tr><td>내일 복습</td><td class="num"><b>' + tomorrow + '</b>장</td></tr></tbody></table>' +
      (wrongs.length ? '<h3 style="margin:24px 0 8px">틀린 것</h3><table class="sheet"><tbody>' + wrongs.map(function (w) { return '<tr><td class="w-en">' + esc(w.w) + '</td><td>' + esc(w.m) + '</td></tr>'; }).join('') + '</tbody></table><p class="help" style="margin-top:8px">틀린 것은 내일 다시 나와. 맞힌 것은 기억이 약해질 때쯤 돌아와.</p>' : '') +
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

  /* ── 예문 속 모르는 단어·숙어 체크 → 그 문장에서만 밑줄 + 밑에 작은 뜻, 그리고 내 단어장·내 숙어 ──
     뜻이 없는 단어만 아래 칸을 띄워 사전 링크를 준다 (뜻이 있으면 밑에 바로 보이니까 칸은 안 띄움) */
  var bar = $('#wbar');
  function hideBar() { bar.hidden = true; document.body.classList.remove('has-bar'); }
  function showBar(l) {
    bar.innerHTML = '<div class="wbar-in"><div class="wbar-word"><span class="w-en">' + esc(l) + '</span><span class="help">뜻이 아직 없어. 여기 적으면 이 문장 밑에 바로 나와.</span></div>' +
      '<form class="wbar-form" data-mf><input class="list-search" name="m" autocomplete="off" enterkeyhint="done" placeholder="뜻 적기 (예: 참여)" aria-label="' + esc(l) + ' 뜻"><button class="btn small">저장</button></form>' +
      '<div class="row" style="margin-top:8px"><a class="btn small" target="_blank" rel="noopener" href="https://en.dict.naver.com/#/search?query=' + encodeURIComponent(l) + '">사전에서 보기</a><button type="button" class="btn small quiet" data-x>닫기</button></div></div>';
    bar.hidden = false; document.body.classList.add('has-bar'); $('[data-x]', bar).onclick = hideBar;
    $('[data-mf]', bar).onsubmit = function (e) { e.preventDefault(); var v = this.elements.m.value.trim(); if (!v) return;
      if (!SV.mine[l]) SV.mine[l] = { t: Date.now(), s: '', src: '', f: [l] };
      SV.mine[l].m = v; save(); hideBar(); rerender('.passage[data-r]'); }; }
  function checkedAnywhere(f) { for (var k in SV.chk) if (SV.chk[k][f]) return true; return false; }
  function toggle(el) { var l = el.dataset.l, surface = el.dataset.t || l, ps = el.closest('.passage'); if (!ps || !ps.dataset.k) return;
    var key = ps.dataset.k, set = SV.chk[key] || (SV.chk[key] = {}), on = !set[l];
    if (on) { set[l] = 1;
      if (!SV.mine[l]) SV.mine[l] = { t: Date.now(), s: ps.dataset.s || '', src: ps.dataset.src || '', f: [surface.toLowerCase()] };
      else if ((SV.mine[l].f || []).indexOf(surface.toLowerCase()) < 0) (SV.mine[l].f = SV.mine[l].f || []).push(surface.toLowerCase()); }
    else { delete set[l]; if (!Object.keys(set).length) delete SV.chk[key];
      var x = SV.mine[l]; if (x && !x.m && !x.manual && !checkedAnywhere(l)) delete SV.mine[l]; }
    save();
    rerender('.passage[data-k="' + key + '"]');   /* 같은 문장이 화면에 두 번 있을 수 있어서(문제 칸, 풀이 칸) 그 문장 칸을 다 다시 그림 */
    if (on && !meaningOf(l)) showBar(l); else hideBar(); }
  function togglePh(el) { var id = el.dataset.p, ps = el.closest('.passage'); if (!ps || !ps.dataset.k) return;
    var key = ps.dataset.k, set = SV.chk[key] || (SV.chk[key] = {}), f = 'p:' + id, on = !set[f];
    if (on) { set[f] = 1; if (!SV.minep[id]) SV.minep[id] = { t: Date.now(), s: ps.dataset.s || '', src: ps.dataset.src || '' }; }
    else { delete set[f]; if (!Object.keys(set).length) delete SV.chk[key]; var x = SV.minep[id]; if (x && !x.manual && !checkedAnywhere(f)) delete SV.minep[id]; }
    save(); rerender('.passage[data-k="' + key + '"]'); hideBar(); }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-sx]')) { SV.sx = !SV.sx; save(); rerender('.passage[data-r]'); return; }
    var tb = e.target.closest('[data-tr]'), tp = tb && tb.closest('.passage'); if (tp) { TRON[tp.dataset.r] = !TRON[tp.dataset.r]; rerender('.passage[data-r="' + tp.dataset.r + '"]'); return; }
    var el = e.target.closest('.wd'); if (!el) return; if (el.dataset.p) togglePh(el); else toggle(el); });

  /* ── 단어장 · 숙어 ── */
  function stateOf(w) { var c = SRS.card(itemId(w)); if (!c) return w.t === 'p' ? '새 숙어' : '새 단어'; if (c.s >= 21) return '단단함'; return c.due <= today() ? '복습할 때' : (c.due - today()) + '일 뒤 복습'; }
  function list(tab) { tab = tab || 'all'; location.hash = { mine: 'mine', phr: 'plist' }[tab] || 'list'; hideBar();
    var mine = mineList(), mp = minepList();
    main.innerHTML = '<div class="row" style="margin-bottom:16px">' + [['all', '기출 단어 ' + W.length], ['mine', '내 단어장 ' + mine.length], ['phr', '기출 숙어 ' + PITEMS.length]].map(function (t) {
        return '<button class="btn small' + (tab === t[0] ? ' primary' : '') + '" data-t="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      (tab === 'mine' ? '<p class="help" style="margin-bottom:12px">예문을 읽다가 모르는 단어를 누르면 여기로 와. 뜻이 있는 단어는 새 단어보다 먼저 배워. 뜻이 없는 단어는 눌러서 직접 적어.</p>' : '') +
      (tab === 'phr' ? '<p class="help" style="margin-bottom:12px">기출에 나온 지문 수 순서. 예문에서 숙어 속 단어를 누르면 숙어째로 뜻이 나오고, 누른 숙어(' + mp.length + '개)는 새 숙어보다 먼저 배워.</p>' : '') +
      '<input class="list-search" placeholder="' + (tab === 'phr' ? '숙어나 뜻으로 찾기' : '단어나 뜻으로 찾기') + '" data-q><table class="sheet"><thead><tr><th>' + (tab === 'phr' ? '숙어' : '단어') + '</th><th>뜻</th><th class="num">' + (tab === 'mine' ? '' : '지문') + '</th><th class="num">상태</th></tr></thead><tbody data-l></tbody></table>' +
      '<div class="row" style="margin-top:16px"><button class="btn" data-h>영어 처음으로</button></div>';
    var rows = tab === 'mine' ? mine.slice().reverse().map(function (l) { return { w: l, m: meaningOf(l), n: LEXN[l] || 0 }; })
      : tab === 'phr' ? mp.slice().reverse().map(phObj).concat(PITEMS.filter(function (x) { return !SV.minep[x.id]; })) : W;
    var draw = function (q) { var f = rows.filter(function (w) { return !q || w.w.toLowerCase().indexOf(q) >= 0 || (w.m || '').indexOf(q) >= 0; });
      $('[data-l]').innerHTML = f.length ? f.slice(0, 300).map(function (w) {
        if (tab === 'phr') return '<tr class="go" data-p="' + w.id + '"><td class="w-en">' + esc(w.w) + '</td><td>' + esc(w.m) + '</td><td class="num">' + w.n + '</td><td class="num state">' + (SV.minep[w.id] && !SRS.card(itemId(w)) ? '내가 누름' : w.ez && !SRS.card(itemId(w)) ? '쉬움' : stateOf(w)) + '</td></tr>';
        var o = wordObj(w.w);
        return '<tr class="go" data-w="' + esc(w.w) + '"><td class="w-en">' + esc(w.w) + '</td><td>' + (w.m ? esc(w.m) : '<span class="help">뜻 적기</span>') + '</td><td class="num">' + (tab === 'mine' ? '' : w.n) + '</td><td class="num state">' + (o ? stateOf(o) : '뜻 없음') + '</td></tr>'; }).join('')
        : '<tr><td colspan="4" class="help">' + (tab === 'mine' ? '아직 없어. 공부하다가 예문 속 모르는 단어를 눌러 봐.' : '찾는 말이 없어.') + '</td></tr>'; };
    draw(''); $('[data-q]').oninput = function (e) { draw(e.target.value.trim().toLowerCase()); };
    $('[data-l]').onclick = function (e) { var tr = e.target.closest('[data-w],[data-p]'); if (!tr) return; if (tr.dataset.p) phDetail(tr.dataset.p); else detail(tr.dataset.w, tab); };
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
  function phDetail(id) { var w = phObj(id); if (!w) return list('phr'); var x = SV.minep[id], c = SRS.card(itemId(w)); hideBar();
    main.innerHTML = '<div class="word-line"><span class="word-big phr">' + esc(w.w) + '</span></div><p class="meaning">' + esc(w.m) + '</p>' +
      '<p class="help" style="margin-bottom:12px">기출 ' + w.n + '개 지문에 나옴. ' + (x ? '예문에서 내가 누른 숙어. ' : '') + (c ? '기억 강도 ' + Math.round(c.s) + '일, 다음 복습 ' + (c.due <= today() ? '오늘' : (c.due - today()) + '일 뒤') : w.ez && !x ? '쉬운 숙어라 공부 목록엔 없고, 예문에서 누르면 뜻만 보여.' : '아직 안 배움') + '</p>' +
      '<div class="examples">' + w.ex.map(function (e) { return exHTML(w, e); }).join('') + '</div>' +
      '<div class="row" style="margin-top:16px"><button class="btn" data-b>숙어 목록으로</button>' + (x ? '<button class="btn quiet" data-rm>내가 누른 숙어에서 빼기</button>' : c ? '' : '<button class="btn quiet" data-add>먼저 배우기</button>') + '</div>';
    $('[data-b]').onclick = function () { list('phr'); };
    var rm = $('[data-rm]'); if (rm) rm.onclick = function () { delete SV.minep[id]; for (var k in SV.chk) { delete SV.chk[k]['p:' + id]; if (!Object.keys(SV.chk[k]).length) delete SV.chk[k]; } save(); phDetail(id); };
    var ad = $('[data-add]'); if (ad) ad.onclick = function () { SV.minep[id] = { t: Date.now(), s: '', src: '', manual: 1 }; save(); phDetail(id); };
    window.scrollTo(0, 0); }

  /* ── 영어 처음 화면 ── */
  function home(msg) { if (location.hash) history.replaceState(null, '', location.pathname); hideBar();
    var due = dueIds().length, left = Math.min(newLeft(), fresh().length), pleft = Math.min(phLeft(), phFresh().length), gmDone = GM.filter(function (_, i) { return SRS.card(gid(i)); }).length;
    var seenW = W.filter(function (w) { return SRS.card(wid(w)); }).length, strongW = W.filter(function (w) { var c = SRS.card(wid(w)); return c && c.s >= 21; }).length;
    var studyP = PITEMS.filter(function (p) { return !p.ez; }), seenP = PITEMS.filter(function (p) { return SRS.card(itemId(p)); }).length;
    var main1 = due ? '<a class="btn primary" href="#review" data-go="review">복습 ' + due + '장 시작</a>' : left ? '<a class="btn primary" href="#new" data-go="new">새 단어 ' + left + '개 배우기</a>'
      : pleft ? '<a class="btn primary" href="#phr" data-go="phr">새 숙어 ' + pleft + '개 배우기</a>' : '<a class="btn primary" href="#gumun" data-go="gumun">구문 이어서 하기</a>';
    main.innerHTML = (msg ? '<p class="verdict" style="margin-bottom:16px">' + msg + '</p>' : '') +
      '<section><div class="row" style="justify-content:space-between;align-items:center"><p style="font-size:var(--t2);font-weight:600">' + (due ? '복습할 카드 <b>' + due + '</b>장' : left ? '오늘 새 단어 <b>' + left + '</b>개 남음' : pleft ? '오늘 새 숙어 <b>' + pleft + '</b>개 남음' : '오늘 단어·숙어는 끝') + '</p>' + main1 + '</div>' +
      '<div class="row" style="margin-top:12px">' + (due && left ? '<a class="btn" href="#new" data-go="new">새 단어 ' + left + '개</a>' : '') + ((due || left) && pleft ? '<a class="btn" href="#phr" data-go="phr">새 숙어 ' + pleft + '개</a>' : '') +
      '<a class="btn" href="#gumun" data-go="gumun">구문 ' + GM.length + '문장</a><a class="btn" href="#list" data-go="list">단어장</a><a class="btn" href="#plist" data-go="plist">숙어</a><a class="btn" href="ebook.html">개념서</a></div></section>' +
      '<hr class="rule thick"><table class="sheet"><thead><tr><th>기록</th><th class="num">개수</th></tr></thead><tbody>' +
      '<tr><td>기출 단어 본 것</td><td class="num">' + seenW + ' / ' + W.length + '</td></tr><tr><td>단단히 외운 단어 (기억 3주 이상)</td><td class="num">' + strongW + '</td></tr>' +
      '<tr><td>기출 숙어 본 것</td><td class="num">' + seenP + ' / ' + studyP.length + '</td></tr>' +
      '<tr class="go" data-mine><td>내 단어장 (예문에서 체크한 단어)</td><td class="num">' + mineList().length + '</td></tr>' +
      '<tr><td>구문 해 본 문장</td><td class="num">' + gmDone + ' / ' + GM.length + '</td></tr><tr><td>오늘 한 카드</td><td class="num">' + SRS.doneToday('en') + '</td></tr><tr><td>내일 복습</td><td class="num">' + (SRS.forecast('en', 2)[1] || 0) + '</td></tr></tbody></table>' +
      '<hr class="rule"><h3 style="margin-bottom:8px">설정</h3><div class="row"><span class="small" style="min-width:7em">하루 새 단어</span>' + [10, 20, 30, 40].map(function (n) { return '<button class="btn small' + (SV.newPerDay === n ? ' primary' : '') + '" data-n="' + n + '">' + n + '개</button>'; }).join('') + '</div>' +
      '<div class="row" style="margin-top:8px"><span class="small" style="min-width:7em">하루 새 숙어</span>' + [5, 10, 15, 20].map(function (n) { return '<button class="btn small' + (SV.phPerDay === n ? ' primary' : '') + '" data-pn="' + n + '">' + n + '개</button>'; }).join('') + '</div>' +
      '<div class="row" style="margin-top:8px"><span class="small" style="min-width:7em">영어 발음</span><button class="btn small' + (SV.say ? ' primary' : '') + '" data-say>카드마다 자동으로</button><button class="btn small' + (SV.say ? '' : ' primary') + '" data-nosay>누를 때만</button></div>' +
      '<hr class="rule"><p class="help">평가원 수능과 6월·9월 모의평가 19회분(2019~2027학년도) 독해 지문 ' + G.passages + '개에서 뽑은 단어와 숙어를 나온 지문 수 순서로 공부해. 예문은 전부 실제 기출 문장이야.<br>' +
      '새 단어·숙어는 문맥으로 먼저 추측하고, 뜻을 본 뒤, 두 번 꺼내 보며 익혀. 그 뒤는 기억이 약해질 때쯤 다시 나와. 예문 속 모르는 단어를 누르면 밑에 뜻이 나오고 내 단어장에 들어가. 숙어 속 단어를 누르면 숙어째로 뜻이 나와.<br>' +
      '예문 밑 [구조 보기]는 주어, 진짜 동사(굵게), 꾸미는 말( )을 보여 줘. 컴퓨터가 자동으로 분석한 거라 가끔 틀려. 근거는 docs/LEARNING.md.</p>';
    window.scrollTo(0, 0);
    main.querySelectorAll('[data-go]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); var g = a.dataset.go;   /* 주소에 남겨서 뒤로 가기가 단어장 첫 화면으로 오게 */
      if (location.hash === '#' + g) route(g); else location.hash = g; }; });
    main.querySelectorAll('[data-n]').forEach(function (b) { b.onclick = function () { SV.newPerDay = +b.dataset.n; save(); home(); }; });
    main.querySelectorAll('[data-pn]').forEach(function (b) { b.onclick = function () { SV.phPerDay = +b.dataset.pn; save(); home(); }; });
    $('[data-mine]').onclick = function () { list('mine'); };
    $('[data-say]').onclick = function () { SV.say = true; save(); home(); }; $('[data-nosay]').onclick = function () { SV.say = false; save(); home(); }; }

  /* 화면을 옮기면 하던 세션은 그때까지 푼 것을 저장하고 끝낸다 (뒤로 가기, 다른 단추) */
  function route(r) { if (curAbort) { SESS++; var a = curAbort; curAbort = null; a(); } flushPend();
    if (r === 'review' || r === 'new' || r === 'phr') session(r); else if (r === 'gumun') gumunList(); else if (r === 'list') list('all'); else if (r === 'mine') list('mine'); else if (r === 'plist') list('phr'); else home(); }
  addEventListener('hashchange', function () { route((location.hash || '').slice(1)); });
  route((location.hash || '').slice(1));
})();
