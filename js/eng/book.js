/* 영어 개념서 (ebook.html) — 두 교재의 순서와 구성을 따라 만든 화면. 교재 사진은 쓰지 않고 글과 그림은 새로 썼다.
   문법: 『시작해! 수능영어 처음부터 ①』 1부 품사편(단원마다 개념 → 확인 문제), 2부 문장편(개념·덩어리 그림·동사 표 → 예문 → 도전 문장)
   어휘: 『괜찮아! 어휘편』 1장 다의어(그림 → 뜻 ❶❷❸과 예문 → 도전 문장), 2장 전치사(핵심 그림 → 뜻과 예문 → 도전 문장)
   공부 방법은 docs/LEARNING.md: 개념은 짧게 + 중간 질문(1번), 문제는 확신도 고르기(7번), 복습은 js/srs.js 과목 'eb'로 섞어서(2·3·4번),
   다의어·전치사는 핵심 그림에서 뜻을 넓혀 가기(15번), 예문 속 모르는 단어는 눌러서 내 단어장으로(js/eng/tap.js).
   저장: localStorage 'ebook_v1' = { at: 마지막으로 연 곳 } (진도와 결과는 SRS 카드가 기억) */
(function () {
  var $ = function (s, el) { return (el || document).querySelector(s); }, main = $('#main');
  var B = window.EBOOK || { gram: [], voc: [] }, GR = B.gram, VO = B.voc, PICS = window.EPICS || {};
  var GI = {}, VI = {}; GR.forEach(function (u, i) { GI[u.id] = i; }); VO.forEach(function (v, i) { VI[v.id] = i; });
  var KEY = 'ebook_v1', ST = { at: '' };
  try { var j = JSON.parse(localStorage.getItem(KEY)); if (j) for (var k in j) ST[k] = j[k]; } catch (e) { }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { } }
  var esc = Tap.esc, today = SRS.today, SUB = 'eb';
  var NUM = ['①', '②', '③', '④', '⑤'], SN = ['❶', '❷', '❸', '❹', '❺', '❻'];
  var shuffle = function (a) { var b = a.slice(); for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = b[i]; b[i] = b[j]; b[j] = t; } return b; };
  /* 한국어 설명 속 표시: **굵게**, `영어` (세리프) */
  function md(t) { return esc(t).replace(/__(.+?)__/g, '<u>$1</u>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<span class="en-in">$1</span>'); }
  var isEn = function (t) { return /^[A-Za-z(~"“]/.test(t) && !/[가-힣]/.test(t.slice(0, 12)); };
  var CH2 = { 1: '문장의 기본 구조', 2: '문장이 길어지는 경우', 3: '절의 축약', 4: '특수한 문장' };
  var VCH = { '1-1': '1장 어휘 — 1단계 그림을 넓혀야 할 어휘', '1-2': '1장 어휘 — 2단계 아는 뜻을 깨야 할 어휘', '2-0': '2장 전치사(부사) — 핵심 그림' };
  function uTag(u) { return u.part === 1 ? '1부 품사편 ' + u.no + '단원' : '2부 문장편 ' + u.ch + '장 ' + u.no + '단원'; }
  function uName(u) { return u.t; }

  function pen(el, ok) { var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'mark-svg mk'); s.setAttribute('viewBox', '0 0 40 40');
    s.innerHTML = ok ? '<ellipse class="draw" pathLength="1" cx="20" cy="20" rx="17" ry="15" style="--len:1" transform="rotate(-8 20 20)"/>' : '<path class="draw" pathLength="1" d="M8 34 L32 6" style="--len:1"/>';
    el.appendChild(s); }
  /* 하루에 한 번만 점수에 넣는다 (같은 날 다시 풀어 맞혀도 기억이 강해진 게 아니라서) */
  function grade(id, r) { if (!id) return; var c = SRS.card(id); if (c && c.last === today()) return; SRS.grade(id, r, SUB); }

  /* ── 문항 세 가지: 고르기(mc), 문장 구조(sent), 다의어 뜻 고르기(voc). 단원 화면과 복습에서 같이 쓴다 ── */
  /* 고르기: 고른 뒤 [확실해, 채점] [애매해, 채점] (LEARNING 7번). quick이면 고르자마자 채점(개념 중간 확인, 점수 없음) */
  function mc(el, it, cid, quick, after) {
    var order = shuffle(it.o.map(function (_, i) { return i; })), sel = -1;
    var sHTML = it.s ? '<div class="qs">' + esc(it.s).replace(/_{2,}/g, '<span class="blank">&nbsp;</span>') + '</div>' : '';
    el.innerHTML = (it.q ? '<p class="qq">' + md(it.q) + '</p>' : '') + sHTML +
      '<div class="opts">' + order.map(function (oi, k) { return '<button class="opt' + (isEn(it.o[oi]) ? ' en' : '') + '" data-o="' + oi + '"><span class="n">' + NUM[k] + '</span><span>' + md(it.o[oi]) + '</span></button>'; }).join('') + '</div>' +
      (quick ? '' : '<div class="row" data-cf><button class="btn primary" data-c="1" disabled>확실해, 채점</button><button class="btn" data-c="0" disabled>애매해, 채점</button></div>') + '<div data-res></div>';
    var opts = el.querySelectorAll('.opt');
    function check(sure) { var ok = sel === it.a; opts.forEach(function (b) { b.disabled = true; var oi = +b.dataset.o;
        if (oi === sel) pen(b, ok); else if (oi === it.a) pen(b, true); else b.classList.add('dim'); });
      var cf = $('[data-cf]', el); if (cf) cf.remove();
      $('[data-res]', el).innerHTML = '<p class="verdict' + (ok ? '' : ' no') + '">' + (ok ? '맞음' : '틀림 — 정답 ' + NUM[order.indexOf(it.a)]) + '</p>' + (it.why ? '<p class="why">' + md(it.why) + '</p>' : '');
      grade(cid, !ok ? 'again' : sure ? 'good' : 'hard'); if (after) after(ok); }
    opts.forEach(function (b) { b.onclick = function () { sel = +b.dataset.o; opts.forEach(function (x) { x.classList.toggle('sel', x === b); });
      if (quick) return check(true); el.querySelectorAll('[data-c]').forEach(function (c) { c.disabled = false; }); }; });
    el.querySelectorAll('[data-c]').forEach(function (c) { c.onclick = function () { if (sel >= 0) check(c.dataset.c === '1'); }; });
  }

  /* 문장 구조: ① 진짜 동사 누르기 ② 밑줄 친 덩어리의 역할 고르기 ③ 구조와 해석 (해석은 머릿속으로 먼저) — LEARNING 14번 */
  var ROLES = { C: ['보어', '목적어', '수식어'], O: ['목적어', '보어', '수식어'], OC: ['목적격 보어', '목적어', '수식어'], I: ['받는 대상', '목적어', '수식어'],
    M: ['수식어', '목적어', '보어'], S: ['주어', '목적어', '보어'], RS: ['진주어', '주어', '목적어'], RO: ['진목적어', '목적어', '수식어'], ES: ['가주어', '진주어', '목적어'], X: ['연결어', '주어', '수식어'] };
  function sentItem(el, it, cid, src, after) {
    var st = Tap.parse(it.s), s = st.s, re = /[A-Za-z0-9À-ÖØ-öø-ÿ]+(?:[’'-][A-Za-z0-9À-ÖØ-öø-ÿ]+)*/g, m, out = '', last = 0;
    while ((m = re.exec(s))) { out += esc(s.slice(last, m.index)) + '<button class="tok" data-a="' + m.index + '" data-b="' + (m.index + m[0].length) + '">' + esc(m[0]) + '</button>'; last = m.index + m[0].length; }
    out += esc(s.slice(last));
    el.innerHTML = '<p class="qq">진짜 동사(이 문장 전체의 서술어)를 눌러.</p><div class="toks">' + out + '</div><div data-s2></div><div data-s3></div>';
    var ok1 = null, ok2 = null, inV = function (a, b) { return st.vb.some(function (r) { return r[0] <= a && b <= r[1]; }); };
    el.querySelectorAll('.tok').forEach(function (t) { t.onclick = function () { if (ok1 !== null) return; var a = +t.dataset.a, b = +t.dataset.b; ok1 = inV(a, b); pen(t, ok1);
      el.querySelectorAll('.tok').forEach(function (x) { if (inV(+x.dataset.a, +x.dataset.b)) x.classList.add('verb'); x.style.cursor = 'default'; });
      var vs = st.vb.map(function (r) { return s.slice(r[0], r[1]); }).join(', ');
      $('[data-s2]', el).innerHTML = '<p class="verdict' + (ok1 ? '' : ' no') + '">' + (ok1 ? '맞음 — 진짜 동사는 ' : '틀림 — 진짜 동사는 ') + '<span class="en-in">' + esc(vs) + '</span></p>';
      step2(); }; });
    function step2() { if (st.key < 0) return step3();
      var c = st.ch[st.key], set = ROLES[c[3]] || [c[2], '목적어', '수식어'], q = it.q || { t: '밑줄 친 덩어리는 문장에서 무슨 역할을 할까?', o: set, a: 0 };
      var box = document.createElement('div'); box.className = 'step';
      box.innerHTML = '<div class="qs">' + esc(s.slice(0, c[0])) + '<u class="key">' + esc(s.slice(c[0], c[1])) + '</u>' + esc(s.slice(c[1])) + '</div>';
      var q2 = document.createElement('div'); box.appendChild(q2); $('[data-s2]', el).appendChild(box);
      mc(q2, { q: q.t, o: q.o, a: q.a, why: q.why }, null, true, function (ok) { ok2 = ok; step3(); }); }
    function step3() { var r = ok1 && ok2 !== false;
      grade(cid, r ? 'good' : 'again');
      $('[data-s3]', el).innerHTML = '<div class="reveal"><p class="help">구조 (덩어리 / 와 역할, 진짜 동사 굵게, 꾸미는 말 ( )). 모르는 단어는 눌러 봐.</p>' +
        Tap.box(src || it.src || '', s, st, { sx: true }) +
        '<details class="tr"><summary>머릿속으로 해석해 보고, 해석 보기</summary><p class="ko">' + md(it.k) + '</p>' + (it.n ? '<p class="why">' + md(it.n) + '</p>' : '') + '</details></div>';
      if (after) after(r); }
  }

  /* 다의어·전치사: 문장 속 그 말(형광펜)의 뜻 고르기 */
  /* f: 형광펜 칠할 꼴. 끝에 * 가 붙으면 그 줄기로 시작하는 낱말 전부 (assum* → assume, assumed, assumption) */
  function formsRe(v) { var f = (v.f || [v.w + '*']).map(function (x) { var st = /\*$/.test(x); x = x.replace(/\*$/, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+'); return x + (st ? '\\w*' : ''); });
    return new RegExp('\\b(' + f.join('|') + ')\\b', 'gi'); }
  /* 한 문장에 같은 말이 두 번 나오면 x.h 번째(0부터)만 칠한다 */
  function hlOf(v, s, x) { var re = formsRe(v), m, out = []; while ((m = re.exec(s))) out.push([m.index, m.index + m[0].length]); return x && x.h != null ? [out[x.h]].filter(Boolean) : out; }
  function vocItem(el, v, x, cid, after) {
    var ids = v.s.map(function (_, i) { return i; }).filter(function (i) { return i !== x.a; });
    var pick = [x.a].concat(shuffle(ids).slice(0, 3)), it = { q: '이 문장에서 형광펜 칠한 말의 뜻은?', o: [], a: 0 };
    pick.forEach(function (i, k) { it.o.push(v.s[i].m); }); /* a = 0 (첫 번째가 정답), 화면에서는 섞인다 */
    el.innerHTML = '<p class="qq">' + md(it.q) + '</p>' + Tap.box(x.src || '', x.s, null, { hl: hlOf(v, x.s, x) }) + '<div data-q></div>';
    var q = $('[data-q]', el); mc(q, { o: it.o, a: 0 }, cid, false, function (ok) {
      var r = document.createElement('div'); r.className = 'reveal';
      r.innerHTML = '<p class="ko">' + md(x.k) + '</p>' + (x.n ? '<p class="why">' + md(x.n) + '</p>' : '');
      el.appendChild(r); if (after) after(ok); });
  }

  /* ── 개념 블록 그리기 ── */
  function exLine(e) { var st = Tap.parse(e[0]); return '<div class="exl">' + Tap.box('', st.s, st, { cls: 'bare', bold: true }) + (e[1] ? '<p class="ex-ko">' + md(e[1]) + '</p>' : '') + '</div>'; }
  /* 덩어리 만들기 그림 (시작해 2부의 방식): 문장 → 덩어리 → 자리에 넣기 → 합친 문장 */
  function diaLine(t) { return esc(t).replace(/~~(.+?)~~/g, '<s>$1</s>').replace(/\(\((.+?)\)\)/g, '<span class="slot">$1</span>').replace(/__(.+?)__/g, '<u>$1</u>'); }
  var QN = 0;
  function blocks(list) { return list.map(function (b) {
    if (b.h) return '<h3 class="bh">' + md(b.h) + '</h3>';
    if (b.h2) return '<p class="bh2">' + md(b.h2) + '</p>';
    if (b.p) return '<p class="bp">' + md(b.p) + '</p>';
    if (b.li) return '<ul class="bl">' + b.li.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ul>';
    if (b.k) return '<ol class="bk">' + b.k.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ol>';
    if (b.e) return '<div class="exs">' + b.e.map(exLine).join('') + '</div>';
    if (b.tb) return '<table class="sheet tb"><thead><tr>' + b.tb.h.map(function (x) { return '<th>' + md(x) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      b.tb.r.map(function (r) { return '<tr>' + r.map(function (x) { return '<td' + (isEn(x) ? ' class="en"' : '') + '>' + md(x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    if (b.dia) return '<div class="dia">' + b.dia.map(function (d, i) { return (i ? '<div class="arr">↓</div>' : '') + '<div class="dl"><span class="dt">' + diaLine(d[0]) + '</span>' + (d[1] ? '<span class="dlab">' + esc(d[1]) + '</span>' : '') + '</div>'; }).join('') + '</div>';
    if (b.chk) return '<div class="chk" data-chk="' + (QN++) + '"></div>';
    if (b.note) return '<p class="help bn">' + md(b.note) + '</p>';
    return ''; }).join(''); }
  function bindChecks(list) { var n = 0, start = QN - list.filter(function (b) { return b.chk; }).length;
    list.forEach(function (b) { if (!b.chk) return; var el = $('[data-chk="' + (start + n++) + '"]'); if (!el) return;
      el.innerHTML = '<p class="help">잠깐 확인</p><div></div>'; mc(el.lastChild, b.chk, null, true); }); }

  /* ── 단원 화면 ── */
  function sentList(u) { var out = []; (u.ex || []).forEach(function (x) { if (x.s) out.push(x); }); (u.ch2 || []).forEach(function (x) { out.push(x); }); return out; }
  function itemIds(u) { if (u.part === 1) return (u.ex || []).map(function (_, i) { return 'eb:q:' + u.id + ':' + i; });
    return sentList(u).map(function (_, i) { return 'eb:s:' + u.id + ':' + i; }); }
  function vIds(v) { return (v.ch || []).map(function (_, i) { return 'eb:v:' + v.id + ':' + i; }); }
  function stateOf(ids) { var seen = 0, dueN = 0, t = today(); ids.forEach(function (id) { var c = SRS.card(id); if (c) { seen++; if (c.due <= t) dueN++; } });
    if (!ids.length) return '준비 중'; if (!seen) return '안 함'; if (dueN) return '복습 ' + dueN; return seen < ids.length ? seen + ' / ' + ids.length + ' 풂' : '다 풂'; }

  function unit(id) { var u = GR[GI[id]]; if (!u) return home(); ST.at = 'g/' + id; save(); Tap.hideBar(); QN = 0;
    var nx = GR[GI[id] + 1], sl = sentList(u), html = '<p class="help">' + uTag(u) + ' — 『시작해! 수능영어 처음부터 ①』 순서</p>' +
      '<h2 class="u-title">' + esc(u.t) + '</h2>' + (u.st ? '<p class="u-sub">' + md(u.st) + '</p>' : '');
    html += '<h3 class="sec">1. 개념</h3>' + blocks(u.body || []);
    if (u.part === 1) {
      html += '<h3 class="sec">2. 확인 문제</h3><p class="help" style="margin-bottom:12px">답을 고르고 확실한지 골라. 틀린 문제는 내일 복습에 다시 나와.</p>' +
        u.ex.map(function (_, i) { return '<div class="item"><p class="ino">' + (i + 1) + '.</p><div class="ibody" data-q="' + i + '"></div></div>'; }).join('');
    } else {
      html += '<h3 class="sec">2. 예문</h3><p class="help" style="margin-bottom:12px">문장마다 진짜 동사를 누르고, 밑줄 친 덩어리의 역할을 고른 뒤, 해석을 떠올려 봐.</p>';
      var n = 0;
      (u.ex || []).forEach(function (x) { if (x.h) { html += '<p class="bh2">' + md(x.h) + '</p>'; return; }
        html += '<div class="item"><p class="ino">' + (++n) + '.</p><div class="ibody" data-s="' + (n - 1) + '"></div></div>'; });
      if (u.ch2 && u.ch2.length) { html += '<h3 class="sec">3. 도전 문장</h3><p class="help" style="margin-bottom:12px">실제 수능·모평 문장. 길어도 진짜 동사부터 찾으면 뼈대가 보여.</p>';
        u.ch2.forEach(function () { html += '<div class="item"><p class="ino">' + (++n) + '.</p><div class="ibody" data-s="' + (n - 1) + '"></div></div>'; }); }
    }
    html += '<hr class="rule thick"><div class="row">' + (nx ? '<a class="btn primary" href="#g/' + nx.id + '">다음 단원: ' + esc(nx.t) + '</a>' : '') + '<a class="btn" href="#">목차로</a></div>';
    main.innerHTML = html; window.scrollTo(0, 0); bindChecks(u.body || []);
    if (u.part === 1) u.ex.forEach(function (it, i) { mc($('[data-q="' + i + '"]'), it, 'eb:q:' + u.id + ':' + i); });
    else sl.forEach(function (it, i) { sentItem($('[data-s="' + i + '"]'), it, 'eb:s:' + u.id + ':' + i, it.src); });
  }

  /* ── 어휘 화면: 번호와 단어, 그림, 핵심, 뜻 ❶❷❸ + 예문(해석은 눌러서), 도전 문장 ── */
  function picHTML(v) { var p = PICS[v.pic || v.id]; return p ? '<figure class="pic">' + p + (v.cap ? '<figcaption>' + md(v.cap) + '</figcaption>' : '') + '</figure>' : ''; }
  function word(id) { var v = VO[VI[id]]; if (!v) return home('voc'); ST.at = 'v/' + id; save(); Tap.hideBar();
    var i0 = VI[id], nx = VO[i0 + 1], tag = VCH[v.c + '-' + (v.step || 0)] || '';
    var html = '<p class="help">' + tag + ' — 『괜찮아! 어휘편』 순서</p><div class="w-title"><span class="w-no">' + v.no + '.</span><span class="word-big">' + esc(v.title || v.w) + '</span></div>' +
      picHTML(v) + (v.core ? '<p class="core"><b>핵심</b> ' + md(v.core) + '</p>' : '');
    v.s.forEach(function (s, i) { html += '<h3 class="sense"><span class="sn">' + SN[i] + '</span>' + md(s.m) + '</h3>' + (s.why ? '<p class="help sw">' + md(s.why) + '</p>' : '') +
      s.ex.map(function (x, k) { return '<div class="vex"><span class="vno">' + (k + 1) + ')</span><div class="vbody">' + Tap.box(x.src || '', x.s, null, { hl: hlOf(v, x.s, x), cls: 'bare' }) +
        '<details class="tr"><summary>해석 보기</summary><p class="ko">' + md(x.k) + '</p>' + (x.n ? '<p class="why">' + md(x.n) + '</p>' : '') + '</details></div></div>'; }).join(''); });
    if (v.ch && v.ch.length) html += '<h3 class="sec">도전 문장</h3><p class="help" style="margin-bottom:12px">위 뜻 가운데 어느 것인지 골라. 틀리면 내일 다시 나와.</p>' +
      v.ch.map(function (_, k) { return '<div class="item"><p class="ino">' + (k + 1) + '.</p><div class="ibody" data-v="' + k + '"></div></div>'; }).join('');
    html += '<hr class="rule thick"><div class="row">' + (nx ? '<a class="btn primary" href="#v/' + nx.id + '">다음: ' + esc(nx.title || nx.w) + '</a>' : '') + '<a class="btn" href="#voc">어휘 목차로</a></div>';
    main.innerHTML = html; window.scrollTo(0, 0);
    (v.ch || []).forEach(function (x, k) { vocItem($('[data-v="' + k + '"]'), v, x, 'eb:v:' + v.id + ':' + k); });
  }

  /* ── 복습: 과목 'eb' 카드를 단원 섞어서. 문제 앞에 단원 이름은 안 보여 주고 채점 뒤에 (LEARNING 4번) ── */
  function resolve(id) { var p = id.split(':'), t = p[1], n = +p[3];
    if (t === 'q') { var u = GR[GI[p[2]]]; return u && u.ex && u.ex[n] ? { t: 'q', u: u, it: u.ex[n] } : null; }
    if (t === 's') { var u2 = GR[GI[p[2]]]; var L = u2 ? sentList(u2) : []; return L[n] ? { t: 's', u: u2, it: L[n] } : null; }
    if (t === 'v') { var v = VO[VI[p[2]]]; return v && v.ch && v.ch[n] ? { t: 'v', v: v, it: v.ch[n] } : null; }
    return null; }
  function review() { var ids = shuffle(SRS.due(SUB).filter(resolve)); ST.at = ''; save(); Tap.hideBar();
    if (!ids.length) return home('', '복습할 문제가 없어. 새 단원으로 가자.');
    var i = 0, ok = 0, wrong = [];
    (function one() { if (i >= ids.length) return done();
      var id = ids[i], R = resolve(id), back = R.t === 'v' ? '#v/' + R.v.id : '#g/' + R.u.id, name = R.t === 'v' ? '어휘 ' + (R.v.title || R.v.w) : uTag(R.u) + ' ' + uName(R.u);
      main.innerHTML = '<div class="sess-top"><span class="count">복습 ' + (i + 1) + ' / ' + ids.length + '</span><a class="btn small quiet" href="#">그만하기</a></div><div class="progress"><i style="width:' + (i / ids.length * 100) + '%"></i></div><div data-it></div><div data-nx></div>';
      window.scrollTo(0, 0);
      var el = $('[data-it]'), after = function (r) { if (r) ok++; else wrong.push(name);
        $('[data-nx]').innerHTML = '<p class="help" style="margin-top:12px">' + esc(name) + ' — <a href="' + back + '">개념 다시 보기</a></p><div class="row" style="margin-top:12px"><button class="btn primary" data-next>' + (i + 1 < ids.length ? '다음 문제' : '끝내기') + '</button></div>';
        $('[data-next]').onclick = function () { i++; one(); }; };
      if (R.t === 'q') mc(el, R.it, id, false, after); else if (R.t === 's') sentItem(el, R.it, id, R.it.src, after); else vocItem(el, R.v, R.it, id, after); })();
    function done() { main.innerHTML = '<h2 style="margin-bottom:16px">복습 끝</h2><table class="sheet"><tbody><tr><td>푼 문제</td><td class="num"><b>' + ids.length + '</b>개</td></tr><tr><td>맞힌 문제</td><td class="num"><b>' + ok + '</b>개</td></tr>' +
      '<tr><td>내일 복습</td><td class="num"><b>' + (SRS.forecast(SUB, 2)[1] || 0) + '</b>개</td></tr></tbody></table>' +
      (wrong.length ? '<h3 style="margin:24px 0 8px">틀린 곳</h3><ul class="bl">' + wrong.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul>' : '') +
      '<div class="row" style="margin-top:24px"><a class="btn primary" href="#">목차로</a><a class="btn" href="index.html">첫 화면으로</a></div>'; window.scrollTo(0, 0); }
  }

  /* ── 목차 ── */
  function home(tab, msg) { tab = tab || 'gram'; if (location.hash && location.hash !== '#' + (tab === 'voc' ? 'voc' : '')) history.replaceState(null, '', location.pathname + (tab === 'voc' ? '#voc' : '')); Tap.hideBar();
    var due = SRS.due(SUB).filter(resolve).length, at = ST.at, atName = '';
    if (at) { var p = at.split('/'); if (p[0] === 'g' && GR[GI[p[1]]]) atName = uTag(GR[GI[p[1]]]) + ' ' + GR[GI[p[1]]].t; else if (p[0] === 'v' && VO[VI[p[1]]]) atName = '어휘 ' + (VO[VI[p[1]]].title || VO[VI[p[1]]].w); else at = ''; }
    if (!at) { var f = GR.filter(function (u) { return u.body; })[0]; if (f) { at = 'g/' + f.id; atName = uTag(f) + ' ' + f.t; } }
    var lead = due ? '<p class="lead-what">복습할 문제 <b>' + due + '</b>개</p><a class="btn primary" href="#review">복습 ' + due + '개 시작</a>'
      : '<p class="lead-what">' + (ST.at ? '이어서: ' : '처음부터: ') + esc(atName) + '</p><a class="btn primary" href="#' + at + '">이어서 공부하기</a>';
    var html = (msg ? '<p class="verdict" style="margin-bottom:16px">' + esc(msg) + '</p>' : '') + '<section class="lead row">' + lead + '</section>' +
      '<div class="row" style="margin:16px 0"><a class="btn small' + (tab === 'gram' ? ' primary' : '') + '" href="#">문법 ' + GR.length + '단원</a><a class="btn small' + (tab === 'voc' ? ' primary' : '') + '" href="#voc">어휘 ' + VO.length + '개</a><a class="btn small" href="voca.html">기출 단어장</a></div>';
    if (tab === 'gram') {
      html += '<p class="help" style="margin-bottom:8px">『시작해! 수능영어 처음부터 ①』 순서. 1부는 품사, 2부는 문장의 뼈대와 덩어리.</p><table class="sheet toc"><thead><tr><th class="num">단원</th><th>제목</th><th class="num">문제</th><th class="num">상태</th></tr></thead><tbody>';
      var lastG = '';
      GR.forEach(function (u) { var g = u.part === 1 ? '1부 품사편' : '2부 문장편 ' + u.ch + '장 ' + CH2[u.ch];
        if (g !== lastG) { html += '<tr class="grp"><th colspan="4">' + g + '</th></tr>'; lastG = g; }
        var ids = itemIds(u), live = !!u.body;
        html += '<tr class="' + (live ? 'go' : 'soon') + '" data-h="' + (live ? 'g/' + u.id : '') + '"><td class="num">' + u.no + '</td><td>' + (live ? '<a href="#g/' + u.id + '">' + esc(u.t) + '</a>' : esc(u.t)) + (u.st ? '<span class="toc-sub">' + esc(u.st) + '</span>' : '') + '</td><td class="num">' + (ids.length || '') + '</td><td class="num state">' + (live ? stateOf(ids) : '준비 중') + '</td></tr>'; });
      html += '</tbody></table>';
    } else {
      html += '<p class="help" style="margin-bottom:8px">『괜찮아! 어휘편』 순서. 뜻이 여러 개인 말은 핵심 그림 하나에서 뜻이 뻗어 나간다. 그림은 새로 그렸다.</p><table class="sheet toc"><thead><tr><th class="num">번호</th><th>말</th><th>뜻</th><th class="num">상태</th></tr></thead><tbody>';
      var lastV = '';
      VO.forEach(function (v) { var g = VCH[v.c + '-' + (v.step || 0)]; if (g !== lastV) { html += '<tr class="grp"><th colspan="4">' + g + '</th></tr>'; lastV = g; }
        html += '<tr class="go" data-h="v/' + v.id + '"><td class="num">' + v.no + '</td><td class="w-en"><a href="#v/' + v.id + '">' + esc(v.title || v.w) + '</a></td><td class="small">' + esc(v.s.map(function (s) { return s.m.split(/[,(]/)[0].trim(); }).join(', ')) + '</td><td class="num state">' + stateOf(vIds(v)) + '</td></tr>'; });
      html += '</tbody></table>';
    }
    html += '<hr class="rule"><h3 style="margin-bottom:8px">이 개념서로 공부하는 방법</h3><ul class="bl help-list">' +
      '<li>개념은 규칙을 짧게 읽고, 중간의 <b>잠깐 확인</b>을 바로 풀어. 규칙을 직접 배우고 써 보는 게 감으로 익히는 것보다 효과가 커 (Norris & Ortega 2000). 읽기만 하는 것보다 꺼내 보는 게 오래 남아 (Roediger & Karpicke 2006).</li>' +
      '<li>문제는 답을 고른 뒤 <b>확실해 / 애매해</b>를 골라. 확실했는데 틀린 건 오히려 잘 고쳐져 (Butterfield & Metcalfe 2001).</li>' +
      '<li>2부 예문은 <b>진짜 동사부터</b> 찾고 덩어리 역할을 고른 다음 해석해. 문장 구조 지식이 단어 양만큼 독해를 좌우해 (Shiotsu & Weir 2007).</li>' +
      '<li>뜻이 여러 개인 말과 전치사는 <b>핵심 그림 하나</b>에서 뜻이 어떻게 뻗는지 보고 외워. 뜻을 따로따로 외우는 것보다 처음 보는 문장에서 뜻을 더 잘 맞혀 (Verspoor & Lowie 2003, Tyler 외 2010).</li>' +
      '<li>예문 속 모르는 단어는 눌러. 그 문장에 뜻이 나오고 <a href="voca.html">기출 단어장</a>의 내 단어장에 들어가 같은 복습으로 돌아.</li>' +
      '<li>푼 문제는 기억이 약해질 때쯤 단원을 섞어서 다시 나와 (Cepeda 외 2006, Rohrer & Taylor 2007). 근거는 docs/LEARNING.md.</li></ul>';
    main.innerHTML = html; window.scrollTo(0, 0);
    main.querySelectorAll('tr.go').forEach(function (tr) { tr.onclick = function (e) { if (!e.target.closest('a')) location.hash = tr.dataset.h; }; });
  }

  function route() { var h = (location.hash || '').slice(1), p = h.split('/');
    if (p[0] === 'g' && p[1]) unit(p[1]); else if (p[0] === 'v' && p[1]) word(p[1]); else if (h === 'review') review(); else if (h === 'voc') home('voc'); else home('gram'); }
  addEventListener('hashchange', route);
  route();
})();
