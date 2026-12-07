/* 예문 속 단어 누르기 — voca.html과 같은 기록(localStorage 'voca_v2'의 mine, minep, chk)을 쓴다.
   그래서 여기서 누른 단어도 voca.html의 '내 단어장'에 들어가고, 새 단어보다 먼저 배우고, 같은 복습 목록으로 돈다.
   눌린 단어는 그 문장에서만 남색 밑줄 + 밑에 작은 뜻 (docs/DESIGN.md 4장). 숙어 속 단어는 숙어째로 (LEARNING.md 13번).
   규칙은 js/eng/voca.js의 lemmaOf, taps, sentHTML, toggle과 같다. 저쪽을 고치면 여기도 같이 고친다.
   필요한 것: js/eng/gichul.js, lex.js, phrase.js, 그리고 화면에 <div id="wbar" class="wbar" hidden></div>
   window.Tap = { box(src, s, st, opt), sent(s, st, opt), parse(markup), skey, esc, rerender, sx() } */
(function () {
  var KEY = 'voca_v2';
  var G = window.GICHUL || { words: [] }, W = G.words, IDX = {}; W.forEach(function (w, i) { IDX[w.w] = i; });
  var PHR = window.PHRASE || [], PIX = {}; PHR.forEach(function (p, i) { PIX[p.id] = i; });
  var SENT = window.SENT || {}, LEX = window.LEX || {}, LEXN = window.LEXN || {}, EASY = window.EASY || {};
  function load() { var o = {}; try { o = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { } if (!o.mine) o.mine = {}; if (!o.minep) o.minep = {}; if (!o.chk) o.chk = {}; return o; }
  /* 다른 화면(voca.html)이 같은 기록을 쓰므로 고칠 때마다 새로 읽고, 고친 칸만 바꿔 저장 */
  function edit(f) { var o = load(); f(o); try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { } SV = o; }
  var SV = load();
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function skey(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function lemmaOf(surface) { var t = surface.toLowerCase().replace(/[’']s$/, ''); if (LEX[t]) return LEX[t]; if (LEXN[t] != null || IDX[t] != null) return t;
    var c = [];
    if (/ies$/.test(t)) c.push(t.slice(0, -3) + 'y'); if (/ied$/.test(t)) c.push(t.slice(0, -3) + 'y');
    if (/es$/.test(t)) c.push(t.slice(0, -2)); if (/s$/.test(t)) c.push(t.slice(0, -1));
    if (/ed$/.test(t)) { c.push(t.slice(0, -2), t.slice(0, -1)); if (/(.)\1ed$/.test(t)) c.push(t.slice(0, -3)); }
    if (/ing$/.test(t)) { c.push(t.slice(0, -3), t.slice(0, -3) + 'e'); if (/(.)\1ing$/.test(t)) c.push(t.slice(0, -4)); }
    for (var i = 0; i < c.length; i++) if (LEXN[c[i]] != null || IDX[c[i]] != null) return c[i]; return t; }
  function meaningOf(l) { return IDX[l] != null ? W[IDX[l]].m : SV.mine[l] && SV.mine[l].m || EASY[l] || ''; }
  function gloss(l) { var m = meaningOf(l); return m ? m.split(/[,(]/)[0].trim() : ''; }
  function pgloss(id) { var p = PHR[PIX[id]]; return p ? p.m.split(/[,(]/)[0].trim() : ''; }
  function wdHTML(t, l, on) { var g = on ? gloss(l) : ''; return on ? (g ? '<ruby class="wd chk" data-l="' + esc(l) + '" data-t="' + esc(t) + '"><span class="b">' + esc(t) + '</span><rt>' + esc(g) + '</rt></ruby>'
      : '<span class="wd chk" data-l="' + esc(l) + '" data-t="' + esc(t) + '"><span class="b">' + esc(t) + '</span></span>')
    : '<span class="wd" data-l="' + esc(l) + '" data-t="' + esc(t) + '">' + esc(t) + '</span>'; }
  function phHTML(t, id, withGloss) { var g = withGloss ? pgloss(id) : '';
    return g ? '<ruby class="wd chk ph" data-p="' + id + '"><span class="b">' + esc(t) + '</span><rt>' + esc(g) + '</rt></ruby>'
      : '<span class="wd chk ph" data-p="' + id + '"><span class="b">' + esc(t) + '</span></span>'; }
  var overlap = function (a, b) { return a[0] < b[1] && b[0] < a[1]; };
  function phrasesIn(key, hl) { var d = SENT[key], out = [];
    if (d && d[0]) d[0].forEach(function (r) { var p = PHR[r[0]], parts = []; if (!p) return;
      for (var i = 1; i < r.length; i += 2) parts.push([r[i], r[i + 1]]);
      if (hl && hl.some(function (h) { return parts.some(function (q) { return overlap(q, h); }); })) return;
      out.push({ id: p.id, parts: parts }); });
    return out; }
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

  /* 손으로 표시한 문장: {S 주어} {V 동사} {O 목적어} {C 보어} {M 수식어} {I 받는 대상} {OC 목적격 보어} {X 연결어}
     덩어리 안의 [ ]는 앞말을 꾸미는 말, ~~ ~~는 지운 말(덩어리 만들기 그림), !를 붙인 덩어리({O! …})는 그 단원에서 물어볼 덩어리 */
  var ROLE = { S: '주어', V: '동사', O: '목적어', C: '보어', M: '수식어', I: '받는 대상', OC: '목적격 보어', X: '연결어', ES: '가주어', RS: '진주어', RO: '진목적어', E: '강조되는 말', A: '' };
  function parse(mk) { var out = '', ch = [], pa = [], vb = [], bd = [], key = -1, stack = [], i = 0, m, b0 = -1;
    while (i < mk.length) { var c = mk[i];
      if (c === '*' && mk[i + 1] === '*') { if (b0 < 0) b0 = out.length; else { bd.push([b0, out.length]); b0 = -1; } i += 2; continue; }
      if (c === '{' && (m = /^\{([A-Z]{1,2})(!?) /.exec(mk.slice(i)))) { stack.push({ t: 'c', r: m[1], a: out.length, k: !!m[2] }); i += m[0].length; continue; }
      if (c === '[') { stack.push({ t: 'p', a: out.length }); i++; continue; }
      if (c === '}' || c === ']') { var o = stack.pop();
        if (o && o.t === 'c') { ch.push([o.a, out.length, ROLE[o.r] != null ? ROLE[o.r] : o.r, o.r]); if (o.r === 'V') vb.push([o.a, out.length]); if (o.k) key = ch.length - 1; }
        else if (o) pa.push([o.a, out.length]);
        i++; continue; }
      out += c; i++; }
    return { s: out, ch: ch, pa: pa, vb: vb, bd: bd, key: key }; }

  /* 문장 한 줄 그리기. st = parse() 결과(또는 null), opt = { sx: 구조 보이기, hl: [[a,b]] 형광펜, words: 단어 누르기 }
     구조: 덩어리 사이 / , 덩어리 뒤 작은 성분 이름, 진짜 동사 굵게, 꾸미는 말 ( ) — voca.js sentHTML과 같은 모양 */
  function sent(s, st, opt) { opt = opt || {}; var key = skey(s), hl = opt.hl || [];
    var sx = opt.sx && st, ch = sx ? st.ch.slice().sort(function (a, b) { return a[0] - b[0] || b[1] - a[1]; }) : [], pa = sx ? st.pa.slice() : [], vb = sx ? st.vb : [], bd = st && st.bd || [], n = 0;
    pa.sort(function (a, b) { return a[0] - b[0] || b[1] - a[1]; });
    var pts = [0, s.length]; [ch, pa, vb, bd, hl].forEach(function (L) { L.forEach(function (r) { pts.push(r[0], r[1]); }); });
    pts = pts.filter(function (x, k) { return pts.indexOf(x) === k && x >= 0 && x <= s.length; }).sort(function (a, b) { return a - b; });
    var out = '', stk = [], inside = function (r, a, b) { return r[0] <= a && b <= r[1]; };
    function open(t) { if (t[0] === 'c') return (n++ ? '<span class="sl">/</span> ' : '') + '<span class="ch">';
      if (t[0] === 'p') return '<span class="md"><span class="pa">(</span>'; if (t[0] === 'v' || t[0] === 'b') return '<b class="vb">'; return '<mark>'; }
    function close(t) { if (t[0] === 'c') { var r = ch[+t.slice(1)][2]; return '</span>' + (r ? '<sub class="rl">' + r + '</sub>' : ''); }
      if (t[0] === 'p') return '<span class="pa">)</span></span>'; if (t[0] === 'v' || t[0] === 'b') return '</b>'; return '</mark>'; }
    for (var j = 0; j + 1 < pts.length; j++) { var a = pts[j], b = pts[j + 1], want = [];
      ch.forEach(function (r, k) { if (inside(r, a, b)) want.push('c' + k); });
      pa.forEach(function (r, k) { if (inside(r, a, b)) want.push('p' + k); });
      var isV = vb.some(function (r) { return inside(r, a, b); }); if (isV) want.push('v');
      if (!isV && bd.some(function (r) { return inside(r, a, b); })) want.push('b');
      var isH = hl.some(function (r) { return inside(r, a, b); }); if (isH) want.push('h');
      var c = 0; while (c < stk.length && c < want.length && stk[c] === want[c]) c++;
      while (stk.length > c) out += close(stk.pop());
      while (stk.length < want.length) { var t = want[stk.length]; if (t[0] === 'c' && n && / $/.test(out)) out = out.slice(0, -1) + '&nbsp;'; out += open(t); stk.push(t); }
      var piece = s.slice(a, b);
      out += opt.words === false || isH ? esc(piece) : taps(piece, key, a, hl); }
    while (stk.length) out += close(stk.pop());
    return out; }

  /* 예문 칸 (.passage). 누르면 같은 문장 칸을 전부 다시 그린다 */
  var RN = 0, REN = {};
  function box(src, s, st, opt) { opt = opt || {}; var n = ++RN, key = skey(s);
    REN[n] = function () { var sx = opt.sx === 'toggle' ? SV.sx : !!opt.sx;
      var can = opt.sx === 'toggle' && st && st.ch.length;
      return sent(s, st, { sx: sx, hl: opt.hl, words: opt.words }) + (opt.after ? opt.after() : '') +
        (src || can ? '<span class="src-row"><span class="src">' + esc(src || '') + '</span>' + (can ? '<button class="sx-btn" data-sx>' + (SV.sx ? '구조 끄기' : '구조 보기') + '</button>' : '') + '</span>' : ''); };
    return '<div class="passage' + (opt.cls ? ' ' + opt.cls : '') + '" data-r="' + n + '" data-src="' + esc(src || '') + '" data-s="' + esc(s) + '" data-k="' + key + '">' + REN[n]() + '</div>'; }
  function rerender(sel) { document.querySelectorAll(sel || '.passage[data-r]').forEach(function (ps) { var f = REN[ps.dataset.r]; if (f) ps.innerHTML = f(); }); }

  /* 아래 칸: 뜻이 없는 단어만 띄워 직접 적게 */
  var bar = document.getElementById('wbar');
  function hideBar() { if (!bar) return; bar.hidden = true; document.body.classList.remove('has-bar'); }
  function showBar(l) { if (!bar) return;
    bar.innerHTML = '<div class="wbar-in"><div class="wbar-word"><span class="w-en">' + esc(l) + '</span><span class="help">뜻이 아직 없어. 여기 적으면 이 문장 밑에 바로 나와.</span></div>' +
      '<form class="wbar-form" data-mf><input class="list-search" name="m" autocomplete="off" enterkeyhint="done" placeholder="뜻 적기 (예: 참여)" aria-label="' + esc(l) + ' 뜻"><button class="btn small">저장</button></form>' +
      '<div class="row" style="margin-top:8px"><a class="btn small" target="_blank" rel="noopener" href="https://en.dict.naver.com/#/search?query=' + encodeURIComponent(l) + '">사전에서 보기</a><button type="button" class="btn small quiet" data-x>닫기</button></div></div>';
    bar.hidden = false; document.body.classList.add('has-bar'); bar.querySelector('[data-x]').onclick = hideBar;
    bar.querySelector('[data-mf]').onsubmit = function (e) { e.preventDefault(); var v = this.elements.m.value.trim(); if (!v) return;
      edit(function (o) { if (!o.mine[l]) o.mine[l] = { t: Date.now(), s: '', src: '', f: [l] }; o.mine[l].m = v; }); hideBar(); rerender(); }; }
  function checkedAnywhere(o, f) { for (var k in o.chk) if (o.chk[k][f]) return true; return false; }
  function toggle(el) { var l = el.dataset.l, surface = (el.dataset.t || l).toLowerCase(), ps = el.closest('.passage'); if (!ps || !ps.dataset.k) return;
    var key = ps.dataset.k, on;
    edit(function (o) { var set = o.chk[key] || (o.chk[key] = {}); on = !set[l];
      if (on) { set[l] = 1;
        if (!o.mine[l]) o.mine[l] = { t: Date.now(), s: ps.dataset.s || '', src: ps.dataset.src || '', f: [surface] };
        else if ((o.mine[l].f || []).indexOf(surface) < 0) (o.mine[l].f = o.mine[l].f || []).push(surface); }
      else { delete set[l]; if (!Object.keys(set).length) delete o.chk[key];
        var x = o.mine[l]; if (x && !x.m && !x.manual && !checkedAnywhere(o, l)) delete o.mine[l]; } });
    rerender('.passage[data-k="' + key + '"]');
    if (on && !meaningOf(l)) showBar(l); else hideBar(); }
  function togglePh(el) { var id = el.dataset.p, ps = el.closest('.passage'); if (!ps || !ps.dataset.k) return;
    var key = ps.dataset.k, f = 'p:' + id;
    edit(function (o) { var set = o.chk[key] || (o.chk[key] = {});
      if (!set[f]) { set[f] = 1; if (!o.minep[id]) o.minep[id] = { t: Date.now(), s: ps.dataset.s || '', src: ps.dataset.src || '' }; }
      else { delete set[f]; if (!Object.keys(set).length) delete o.chk[key]; var x = o.minep[id]; if (x && !x.manual && !checkedAnywhere(o, f)) delete o.minep[id]; } });
    rerender('.passage[data-k="' + key + '"]'); hideBar(); }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-sx]')) { edit(function (o) { o.sx = !o.sx; }); rerender(); return; }
    var el = e.target.closest('.passage .wd'); if (!el) return; if (el.dataset.p) togglePh(el); else toggle(el); });

  window.Tap = { box: box, sent: sent, parse: parse, skey: skey, esc: esc, rerender: rerender, hideBar: hideBar, lemmaOf: lemmaOf, meaningOf: meaningOf,
    mineCount: function () { SV = load(); return Object.keys(SV.mine).length; } };
})();
