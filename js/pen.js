/* 펜 필기 — 모든 과목이 같이 쓴다. window.Pen
   - S펜은 언제나 쓰기, 손가락은 스크롤 (docs/USER.md). 필기 칸은 브라우저 스크롤을 끄고(touch-action: none)
     손가락 스크롤을 직접 처리한다 → 펜 선이 스크롤로 바뀌어 끊기는 일이 없다 (js/ko/ink.js에서 검증한 방식).
   - 펜이 닿아 있는 동안과 뗀 뒤 0.3초는 손바닥 터치를 무시한다.
   - 선은 '그림 픽셀' 좌표로 저장한다 → 스크롤하면 같이 움직이고, [크게 보기]로 그림이 커지면 필기도 같이 커진다.
   - S펜 옆 단추를 누른 채 그으면 지우개 (선 단위). 마우스는 왼쪽 단추로 쓴다.
   - 저장: localStorage 'pen:<key>' = [{w, p:[x,y,...]}]. 꽉 차면 오래된 필기부터 지운다 ('pen_idx').

   var c = Pen.attach(종이 요소, 'ma:A001', { scale: function () { return 화면 px / 그림 px; }, change: function (n) {} });
   c.undo(); c.clear(); c.count(); c.bottom() (가장 아래 선의 y, 그림 px); c.fit(); c.detach(); */
(function () {
  function LS(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function SS(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function RM(k) { try { localStorage.removeItem(k); } catch (e) { } }

  var cur = null, drawing = null, fs = null, raf = 0, penDown = false, penUpT = 0;
  var palm = {}, ro = null;

  addEventListener('pointerdown', function (e) { if (e.pointerType === 'pen') penDown = true; }, true);
  function penUp(e) { if (e.pointerType === 'pen') { penDown = false; penUpT = Date.now(); } }
  addEventListener('pointerup', penUp, true); addEventListener('pointercancel', penUp, true);
  addEventListener('wheel', function () { cancelAnimationFrame(raf); }, { passive: true });

  function inkColor() { return getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#16191f'; }

  function attach(paper, key, opt) {
    detach();
    var cv = document.createElement('canvas'); cv.className = 'ink'; paper.appendChild(cv);
    var strokes = []; try { strokes = JSON.parse(LS('pen:' + key) || '[]') || []; } catch (e) { }
    cur = { paper: paper, key: key, opt: opt || {}, cv: cv, strokes: strokes, undo: [], W: 0, H: 0, k: 0, s: 0 };
    paper.addEventListener('pointerdown', start);
    paper.addEventListener('pointermove', move, { passive: false });
    paper.addEventListener('pointerup', end); paper.addEventListener('pointercancel', end);
    paper.addEventListener('contextmenu', prevent);
    ro = new ResizeObserver(function () { if (cur && !drawing) fit(); }); ro.observe(paper);
    fit(true);
    var c = cur;
    return {
      undo: function () { if (cur !== c) return; var op = c.undo.pop(); if (!op) return;
        if (op.add) c.strokes.splice(c.strokes.indexOf(op.add), 1); if (op.del) c.strokes.push.apply(c.strokes, op.del); redraw(); store(); },
      clear: function () { if (cur !== c || !c.strokes.length) return; c.undo.push({ del: c.strokes.slice() }); c.strokes = []; redraw(); store(); },
      count: function () { return c.strokes.length; },
      eraser: function (on) { if (on !== undefined) c.er = !!on; return !!c.er; },   /* 지우개 단추: 켜 두면 펜으로 그은 자리가 지워짐 */
      bottom: function () { var m = 0; c.strokes.forEach(function (s) { for (var i = 1; i < s.p.length; i += 2) if (s.p[i] > m) m = s.p[i]; }); return m; },
      fit: function () { if (cur === c) fit(true); },
      detach: function () { if (cur === c) detach(); }
    };
  }
  function prevent(e) { e.preventDefault(); }
  function detach() {
    if (!cur) return; var p = cur.paper;
    p.removeEventListener('pointerdown', start); p.removeEventListener('pointermove', move);
    p.removeEventListener('pointerup', end); p.removeEventListener('pointercancel', end); p.removeEventListener('contextmenu', prevent);
    if (ro) ro.disconnect(); cur.cv.remove(); cur = null; drawing = null; fs = null; cancelAnimationFrame(raf);
  }

  /* 캔버스 크기: 종이 크기 × 화면 배율 (너무 크면 줄임) */
  function fit(force) {
    var p = cur.paper, W = p.clientWidth, H = p.clientHeight, s = cur.opt.scale ? cur.opt.scale() : 1;   /* 테두리 안쪽 */
    if (!force && W === cur.W && H === cur.H && s === cur.s) return;
    var k = Math.min(devicePixelRatio || 1, 3, 16000 / Math.max(1, H), Math.sqrt(16e6 / Math.max(1, W * H)));   /* 캔버스는 1600만 화소 안 (태블릿 메모리) */
    cur.W = W; cur.H = H; cur.k = k; cur.s = s;
    cur.cv.width = Math.round(W * k); cur.cv.height = Math.round(H * k); cur.cv.style.width = W + 'px'; cur.cv.style.height = H + 'px';
    redraw();
  }
  function path(g, p) {
    g.beginPath(); g.moveTo(p[0], p[1]); if (p.length === 2) g.lineTo(p[0] + 0.1, p[1] + 0.1);
    for (var i = 2; i < p.length - 2; i += 2) g.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[i + 2]) / 2, (p[i + 1] + p[i + 3]) / 2);
    if (p.length > 2) g.lineTo(p[p.length - 2], p[p.length - 1]);
  }
  function paint(g, s, col) { g.strokeStyle = col; g.lineWidth = s.w; g.lineCap = g.lineJoin = 'round'; path(g, s.p); g.stroke(); }
  function ctx() { var g = cur.cv.getContext('2d'), m = cur.k * cur.s; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cur.cv.width, cur.cv.height); g.setTransform(m, 0, 0, m, 0, 0); return g; }
  function redraw() { if (!cur) return; var g = ctx(), col = inkColor(); cur.strokes.forEach(function (s) { paint(g, s, col); }); }
  /* 그리는 중: 새 점까지 한 토막만 덧그림 (큰 종이를 매번 다시 그리지 않게) */
  function piece(fin) {
    var d = drawing, q = d.s.p, n = q.length / 2, g = cur.cv.getContext('2d'), m = cur.k * cur.s;
    g.setTransform(m, 0, 0, m, 0, 0); g.strokeStyle = d.col; g.lineWidth = d.s.w; g.lineCap = g.lineJoin = 'round'; g.beginPath();
    if (fin) { if (n === 1) { g.moveTo(q[0], q[1]); g.lineTo(q[0] + 0.1, q[1] + 0.1); } else if (n === 2) { g.moveTo(q[0], q[1]); g.lineTo(q[2], q[3]); }
      else { g.moveTo((q[2 * n - 4] + q[2 * n - 2]) / 2, (q[2 * n - 3] + q[2 * n - 1]) / 2); g.lineTo(q[2 * n - 2], q[2 * n - 1]); } g.stroke(); return; }
    if (n < 3) return;
    var a = n - 3, b = n - 2, c = n - 1;   /* 앞 토막 끝(가운데점) → 이번 가운데점, 조절점 = 앞 점 */
    if (a === 0) g.moveTo(q[0], q[1]); else g.moveTo((q[2 * a] + q[2 * b]) / 2, (q[2 * a + 1] + q[2 * b + 1]) / 2);
    g.quadraticCurveTo(q[2 * b], q[2 * b + 1], (q[2 * b] + q[2 * c]) / 2, (q[2 * b + 1] + q[2 * c + 1]) / 2); g.stroke();
  }
  function store() {
    if (!cur) return; var k = 'pen:' + cur.key, idx = {};
    try { idx = JSON.parse(LS('pen_idx') || '{}') || {}; } catch (e) { }
    if (!cur.strokes.length) { RM(k); delete idx[cur.key]; SS('pen_idx', JSON.stringify(idx)); if (cur.opt.change) cur.opt.change(0); return; }
    idx[cur.key] = Date.now(); var v = JSON.stringify(cur.strokes), n = 0;
    /* 필기는 다 합쳐 150만 글자까지만 (저장 공간을 남겨 둬야 푼 기록이 써진다). 넘으면 오래된 필기부터 */
    var keys = Object.keys(idx).filter(function (x) { return x !== cur.key; }).sort(function (a, b) { return idx[a] - idx[b]; }), tot = v.length;
    keys.forEach(function (x) { tot += (LS('pen:' + x) || '').length; });
    while (tot > 1.5e6 && keys.length) { var o = keys.shift(); tot -= (LS('pen:' + o) || '').length; RM('pen:' + o); delete idx[o]; }
    while (!SS(k, v) && n++ < 20) {   /* 저장 공간이 꽉 참: 가장 오래된 필기부터 지움 */
      var old = Object.keys(idx).filter(function (x) { return x !== cur.key; }).sort(function (a, b) { return idx[a] - idx[b]; })[0];
      if (!old) break; RM('pen:' + old); delete idx[old];
    }
    SS('pen_idx', JSON.stringify(idx)); if (cur.opt.change) cur.opt.change(cur.strokes.length);
  }

  /* 입력 */
  function pt(e) { var p = cur.paper, r = p.getBoundingClientRect(), s = cur.s || 1; return [Math.round((e.clientX - r.left - p.clientLeft) / s * 10) / 10, Math.round((e.clientY - r.top - p.clientTop) / s * 10) / 10]; }
  function isPalm(e) { return e.pointerType === 'touch' && (penDown || Date.now() - penUpT < 300 || (e.width >= 100 && e.height >= 100)); }
  function eraseBtn(e) { return e.button === 5 || (e.buttons & 32) || (e.pointerType === 'pen' && (e.button === 2 || (e.buttons & 2))); }
  function hscroller() { var el = cur.paper.parentElement; while (el && el !== document.body) { if (el.scrollWidth > el.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(el).overflowX)) return el; el = el.parentElement; } return null; }

  function start(e) {
    if (!cur) return;
    if (isPalm(e)) { palm[e.pointerId] = 1; e.preventDefault(); return; }
    if (e.pointerType === 'touch') {   /* 손가락: 스크롤 */
      if (fs) return; cancelAnimationFrame(raf);
      fs = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now(), vx: 0, vy: 0, moved: false, h: hscroller() };
      e.preventDefault(); return;
    }
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault(); try { cur.paper.setPointerCapture(e.pointerId); } catch (er) { }
    cancelAnimationFrame(raf);
    var p = pt(e), s = cur.s || 1;
    drawing = { id: e.pointerId, er: eraseBtn(e) || !!cur.er, gone: [], x0: e.clientX, y0: e.clientY, moved: false, col: inkColor(), wset: e.pointerType !== 'pen', s: { w: Math.round(2.2 / s * 10) / 10, p: [p[0], p[1]] } };
    if (drawing.er) eraseAt(p);
  }
  function move(e) {
    if (!cur) return;
    if (palm[e.pointerId]) { e.preventDefault(); return; }
    if (drawing && e.pointerId === drawing.id) {
      e.preventDefault();
      if (!drawing.moved && Math.hypot(e.clientX - drawing.x0, e.clientY - drawing.y0) < 2) return;
      drawing.moved = true;
      var evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [], s = cur.s || 1;
      if (!evs.length) evs = [e];
      for (var i = 0; i < evs.length; i++) {
        var ev = evs[i], p = pt(ev);
        if (drawing.er) { eraseAt(p); continue; }
        var q = drawing.s.p, n = q.length;
        if (Math.hypot(p[0] - q[n - 2], p[1] - q[n - 1]) < 0.8 / s) continue;
        if (!drawing.wset && ev.pressure > 0) { drawing.wset = true; drawing.s.w = Math.round(Math.max(1.5, Math.min(3, 1.2 + ev.pressure * 2)) / s * 10) / 10; }   /* 굵기는 처음 누른 힘으로 한 번 */
        q.push(p[0], p[1]); piece();
      }
      return;
    }
    if (fs && e.pointerId === fs.id) {
      e.preventDefault();
      if (!fs.moved && Math.hypot(e.clientX - fs.x0, e.clientY - fs.y0) < 6) return;
      fs.moved = true;
      var dx = e.clientX - fs.x, dy = e.clientY - fs.y, now = performance.now(), dt = Math.max(1, now - fs.t);
      scrollBy2(fs.h, dx, dy);
      fs.vx = dx / dt * 0.8 + fs.vx * 0.2; fs.vy = dy / dt * 0.8 + fs.vy * 0.2;
      fs.x = e.clientX; fs.y = e.clientY; fs.t = now;
    }
  }
  function scrollBy2(h, dx, dy) { if (h && dx) h.scrollLeft -= dx; if (dy) window.scrollBy(0, -dy); }
  function eraseAt(p) {
    var r = 12 / (cur.s || 1), keep = [];
    cur.strokes.forEach(function (s) {
      var hit = false; for (var i = 0; i < s.p.length; i += 2) if (Math.abs(s.p[i] - p[0]) < r && Math.abs(s.p[i + 1] - p[1]) < r) { hit = true; break; }
      if (hit) drawing.gone.push(s); else keep.push(s);
    });
    if (keep.length !== cur.strokes.length) { cur.strokes = keep; redraw(); }
  }
  function end(e) {
    if (!cur) return;
    if (palm[e.pointerId]) { delete palm[e.pointerId]; return; }
    if (drawing && e.pointerId === drawing.id) {
      var d = drawing; drawing = null;
      if (d.er) { if (d.gone.length) { cur.undo.push({ del: d.gone }); store(); } return; }
      if (d.moved || e.pointerType === 'pen') { drawing = d; piece(true); drawing = null; cur.strokes.push(d.s); cur.undo.push({ add: d.s }); store(); }
      return;
    }
    if (fs && e.pointerId === fs.id) {
      var f = fs; fs = null; if (!f.moved || e.type === 'pointercancel') return;
      var vx = f.vx * 16, vy = f.vy * 16, last = performance.now();
      if (performance.now() - f.t > 80) return;   /* 멈췄다 뗐으면 미끄러지지 않음 */
      var glide = function (t) {
        var k = Math.min(40, t - last) / 16; last = t; if (!cur) return;
        scrollBy2(f.h, vx * k, vy * k); vx *= Math.pow(0.94, k); vy *= Math.pow(0.94, k);
        if (Math.abs(vx) > 0.4 || Math.abs(vy) > 0.4) raf = requestAnimationFrame(glide);
      };
      raf = requestAnimationFrame(glide);
    }
  }

  try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () { if (cur) redraw(); }); } catch (e) { }

  window.Pen = { attach: attach, detach: detach, has: function (k) { return !!LS('pen:' + k); } };
})();
