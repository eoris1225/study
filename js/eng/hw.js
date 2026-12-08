/* 펜 글씨 인식 (영어 한 단어). window.HW
   펜으로 쓴 획(x, y, 시간)을 구글 입력 도구의 필기 인식 서버로 보내 글자 후보를 받는다.
   요청 형식은 ChenYuHo/handwriting.js (MIT)와 같다. 구글 키보드 필기 입력과 같은 엔진이라 흘려 써도 잘 읽는다.
   - 보내는 것은 획 좌표뿐이다 (기록, 이름 등은 안 보냄).
   - 공식 공개 API가 아니라 언젠가 막힐 수 있다 → 실패하면 onError, 키보드 칸은 그대로 쓴다.
   - 영어 사전으로 보정하는 엔진이라 아주 작은 철자 실수는 고쳐서 읽을 수 있다.
   - S펜이 한 번이라도 닿으면 그 칸에서는 손가락·손바닥 터치를 무시한다 (펜은 쓰기, 손은 무시). 펜이 없는 폰은 손가락으로 쓴다.

   var p = HW.pad(상자, { onText: function (후보들) {}, onBusy: function (b) {}, onError: function (e) {} });
   p.undo(); p.clear(); p.count(); p.lock(); */
(function () {
  var URL = 'https://inputtools.google.com/request?ime=handwriting&app=mobilesearch&cs=1&oe=UTF-8';
  function recognize(ink, w, h, lang) {
    return fetch(URL, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ options: 'enable_pre_space', requests: [{ writing_guide: { writing_area_width: w, writing_area_height: h }, ink: ink, language: lang || 'en' }] }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j || j[0] !== 'SUCCESS') throw new Error(String(j && j[0])); return (j[1] && j[1][0] && j[1][0][1]) || []; });
  }

  function pad(box, o) {
    o = o || {};
    var cv = document.createElement('canvas'), ctx = cv.getContext('2d'), ink = [], cur = null, curId = null, t0 = 0, timer = 0, seq = 0;
    var penSeen = false, penUpT = 0, locked = false, dpr = 1;
    cv.className = 'hw-cv'; box.appendChild(cv);
    function size() { var r = box.getBoundingClientRect(); dpr = window.devicePixelRatio || 1;
      cv.width = Math.max(1, Math.round(r.width * dpr)); cv.height = Math.max(1, Math.round(r.height * dpr)); draw(); }
    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = getComputedStyle(box).color;
      ink.concat(cur ? [cur] : []).forEach(function (s) { ctx.beginPath(); ctx.moveTo(s[0][0], s[1][0]);
        if (s[0].length === 1) ctx.lineTo(s[0][0] + 0.1, s[1][0]); for (var i = 1; i < s[0].length; i++) ctx.lineTo(s[0][i], s[1][i]); ctx.stroke(); });
    }
    function pt(e) { var r = cv.getBoundingClientRect(); return [Math.round(e.clientX - r.left), Math.round(e.clientY - r.top), Math.round(performance.now() - t0)]; }
    function ignore(e) { if (locked) return true; if (e.pointerType === 'pen') { penSeen = true; return false; }
      return penSeen || Date.now() - penUpT < 400; }   /* 펜을 쓰는 사람의 손바닥 */
    cv.addEventListener('pointerdown', function (e) { if (e.button > 0 || ignore(e) || cur) return; e.preventDefault();
      try { cv.setPointerCapture(e.pointerId); } catch (x) { }
      if (!ink.length) t0 = performance.now(); clearTimeout(timer); seq++;
      var p = pt(e); cur = [[p[0]], [p[1]], [p[2]]]; curId = e.pointerId; draw(); });
    cv.addEventListener('pointermove', function (e) { if (!cur || e.pointerId !== curId) return; e.preventDefault();
      (e.getCoalescedEvents ? e.getCoalescedEvents() : [e]).forEach(function (ev) { var p = pt(ev); cur[0].push(p[0]); cur[1].push(p[1]); cur[2].push(p[2]); });
      draw(); });
    function up(e) { if (!cur || e.pointerId !== curId) return; if (e.pointerType === 'pen') penUpT = Date.now();
      ink.push(cur); cur = null; curId = null; draw(); clearTimeout(timer); timer = setTimeout(run, 500); }
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    function run() {
      if (!ink.length) { if (o.onText) o.onText([]); return; }
      var my = ++seq, r = cv.getBoundingClientRect(); if (o.onBusy) o.onBusy(true);
      recognize(ink, Math.round(r.width), Math.round(r.height), o.lang).then(function (c) { if (my !== seq) return; if (o.onBusy) o.onBusy(false); if (o.onText) o.onText(c); },
        function (err) { if (my !== seq) return; if (o.onBusy) o.onBusy(false); if (o.onError) o.onError(err); });
    }
    if (window.ResizeObserver) new ResizeObserver(size).observe(box); else addEventListener('resize', size);
    size();
    return {
      undo: function () { ink.pop(); draw(); clearTimeout(timer); seq++; timer = setTimeout(run, 200); },
      clear: function () { ink = []; cur = null; clearTimeout(timer); seq++; draw(); if (o.onText) o.onText([]); },
      count: function () { return ink.length; },
      lock: function () { locked = true; clearTimeout(timer); seq++; }
    };
  }
  window.HW = { pad: pad, recognize: recognize };
})();
