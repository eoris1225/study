/* 복습 일정 (docs/LEARNING.md 2·3번). 모든 과목이 같이 쓴다. window.SRS
   FSRS(Ye 외 2022)를 줄인 모형:
     기억 강도 S(일) = 기억률이 90%로 떨어지기까지 걸리는 날 수, 어려움 D(1~10).
     t일 뒤 기억률 R = (1 + t / (9S))^-1  →  목표 기억률 90%일 때 다음 복습 간격 = S일.
   결과: again(틀림) / hard(두 번째에 맞힘·애매) / good(바로 맞힘) / easy(확실·빠름)
   저장: localStorage 'srs_v1' = { cards: { id: {sub, s, d, due, last, reps, lapses, f 처음 본 날} }, days: { 날짜: {과목: 개수} } }
   연속 기록: 7일에 하루는 빠져도 이어진다 (docs/LEARNING.md 17번) */
(function () {
  var KEY = 'srs_v1', DATA = { cards: {}, days: {} };
  /* 바꾸기 직전에 저장된 것을 다시 읽는다: 다른 탭이나 다른 기기(동기화)가 그사이 저장한 기록을 덮어쓰지 않게 */
  function load() { try { var j = JSON.parse(localStorage.getItem(KEY)); if (j && j.cards) { DATA = j; if (!DATA.days) DATA.days = {}; } } catch (e) { } }
  load();
  addEventListener('storage', function (e) { if (e.key === KEY) load(); });
  /* 두 기록 합치기 (동기화가 씀): 카드마다 더 많이 푼 쪽(같으면 나중에 푼 쪽), 날마다 과목별 큰 수 */
  function merge(a, b) { var A, B; try { A = JSON.parse(a); B = JSON.parse(b); } catch (e) { return b; } if (!A || !A.cards) return b; if (!B || !B.cards) return a;
    var out = { cards: {}, days: {} }, ids = {}, id, d, k;   /* 결과는 늘 같은 순서로 (같은 내용이면 같은 글자) */
    for (id in A.cards) ids[id] = 1; for (id in B.cards) ids[id] = 1;
    Object.keys(ids).sort().forEach(function (id) { var x = A.cards[id], y = B.cards[id];
      out.cards[id] = !x ? y : !y ? x : (y.reps || 0) > (x.reps || 0) || ((y.reps || 0) === (x.reps || 0) && (y.last || 0) > (x.last || 0)) ? y : x; });
    var days = {}; [A.days || {}, B.days || {}].forEach(function (D) { for (d in D) { var o = days[d] || (days[d] = {}); for (k in D[d]) o[k] = Math.max(o[k] || 0, D[d][k]); } });
    for (d in days) { var o = {}; Object.keys(days[d]).sort().forEach(function (k) { o[k] = days[d][k]; }); out.days[d] = o; }
    return JSON.stringify(out); }
  (window.__cloudMerge = window.__cloudMerge || {})[KEY] = merge;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(DATA)); } catch (e) { } }
  function today() { return Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5); }
  function R(t, s) { return Math.pow(1 + t / (9 * s), -1); }
  var S0 = { again: 0.4, hard: 1.2, good: 2.4, easy: 6 }, D0 = { again: 7, hard: 6, good: 5, easy: 3.5 };
  var DD = { hard: 0.4, good: -0.2, easy: -0.6 }, K = { hard: 0.45, good: 1, easy: 1.4 };
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }

  function grade(id, r, sub) {
    load(); var now = today(), c = DATA.cards[id];
    if (!c) {
      c = DATA.cards[id] = { sub: sub || '', s: S0[r], d: D0[r], reps: 1, lapses: r === 'again' ? 1 : 0, last: now, f: now };
    } else {
      var t = Math.max(0, now - c.last), rr = R(t, c.s);
      if (r === 'again') { c.lapses++; c.s = clamp(Math.min(c.s * 0.3, 0.4 + 0.2 * c.s), 0.3, c.s); c.d = clamp(c.d + 1.2, 1, 10); }
      else {
        var f = 1 + 8 * K[r] * ((11 - c.d) / 10) * Math.pow(c.s, -0.15) * (Math.exp(2.5 * (1 - rr)) - 1);
        c.s = clamp(c.s * Math.max(f, r === 'hard' ? 1 : 1.05), 0.3, 3650); c.d = clamp(c.d + DD[r], 1, 10);
      }
      c.reps++; c.last = now; if (sub) c.sub = sub;
    }
    c.due = now + (r === 'again' ? 1 : Math.max(1, Math.round(c.s)));
    var d = DATA.days[now] || (DATA.days[now] = {}); d[c.sub] = (d[c.sub] || 0) + 1;
    save(); return c;
  }
  function card(id) { return DATA.cards[id] || null; }
  function due(sub, day) { var t = day == null ? today() : day, out = [];
    for (var id in DATA.cards) { var c = DATA.cards[id]; if (c.due <= t && (!sub || c.sub === sub)) out.push(id); }
    return out.sort(function (a, b) { return DATA.cards[a].due - DATA.cards[b].due; }); }
  function count(sub) { var n = 0, strong = 0; for (var id in DATA.cards) { var c = DATA.cards[id]; if (!sub || c.sub === sub) { n++; if (c.s >= 21) strong++; } } return { seen: n, strong: strong }; }
  function doneToday(sub) { var d = DATA.days[today()] || {}; if (sub) return d[sub] || 0; var n = 0; for (var k in d) n += d[k]; return n; }
  /* 연속 공부일. 하루만 빠진 날은 앞뒤 7일 안에 또 빠진 날이 없으면 이어진다. rest = 가장 최근에 쉰 날 */
  function chain() { var t = today(), n = 0, rest = null, prev = null; if (!DATA.days[t]) t--;
    for (;;) {
      if (DATA.days[t]) { n++; t--; }
      else if (n && DATA.days[t - 1] && (prev === null || prev - t >= 7)) { if (rest === null) rest = t; prev = t; t--; }
      else if (!n && t === today() - 1 && DATA.days[t - 1]) { rest = prev = t; t--; }   /* 어제 쉬고 오늘 아직: 오늘 하면 이어짐 */
      else break;
    }
    return { n: n, rest: n ? rest : null }; }
  function streak() { return chain().n; }
  /* 카드 없는 공부(강의 한 강 등)도 그날 공부한 것으로 센다 → 연속 기록에 들어감. d = +1 / -1 */
  function tick(sub, d) { load(); var t = today(), x = DATA.days[t] || (DATA.days[t] = {}); x[sub] = Math.max(0, (x[sub] || 0) + d);
    if (!x[sub]) delete x[sub]; if (!Object.keys(x).length) delete DATA.days[t]; save(); }
  function fresh(sub, day) { var t = day == null ? today() : day, n = 0; for (var id in DATA.cards) { var c = DATA.cards[id]; if (c.f === t && (!sub || c.sub === sub)) n++; } return n; }
  function forecast(sub, days) { var t = today(), out = []; for (var i = 0; i < days; i++) out.push(0);
    for (var id in DATA.cards) { var c = DATA.cards[id]; if (sub && c.sub !== sub) continue; var k = Math.max(0, c.due - t); if (k < days) out[k]++; } return out; }
  /* 예전 기록 옮기기: 상자 번호(라이트너) → 기억 강도 */
  function importBox(id, sub, box, dueDay, ok, no) { load(); if (DATA.cards[id]) return; var GAP = [0, 1, 2, 4, 7, 15, 30, 60], s = Math.max(0.4, GAP[box] || 1);
    DATA.cards[id] = { sub: sub, s: s, d: clamp(5 + (no || 0) * 0.8 - (ok || 0) * 0.3, 1, 10), reps: (ok || 0) + (no || 0), lapses: no || 0, last: (dueDay || today()) - Math.round(s), due: dueDay || today() }; }
  window.SRS = { grade: grade, card: card, due: due, count: count, doneToday: doneToday, streak: streak, chain: chain, fresh: fresh, tick: tick, forecast: forecast, today: today, retention: function (id) { var c = DATA.cards[id]; return c ? R(today() - c.last, c.s) : 0; }, importBox: importBox, save: save, merge: merge, reload: load, data: function () { return DATA; } };
})();
